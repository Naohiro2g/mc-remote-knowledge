#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.10"
# dependencies = [
#   "google-api-python-client>=2.140.0",
#   "google-auth-oauthlib>=1.2.0",
#   "google-auth-httplib2>=0.2.0",
# ]
# ///
"""Build the Gemini Notebook source bundle and sync it to Google Docs, keeping each fileId.

By default this runs tools/build-notebooklm-bundle.py for --source-ref (HEAD) with
--max-bytes 900000, then creates or overwrites one Google Doc per bundle file in the
target Drive folder, and prints the source commit (tagging it is optional).

Secrets and the folder ID stay outside Git, in ~/.config/mc-remote-notebooklm/
(client_secret.json, token.json, manifest.json, config.json).
"""

from __future__ import annotations

import argparse
import datetime
import hashlib
import json
import os
import re
import subprocess
import sys
from pathlib import Path
from typing import Any

from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build
from googleapiclient.errors import HttpError
from googleapiclient.http import MediaFileUpload

SCOPES = ["https://www.googleapis.com/auth/drive"]
GDOC_MIME = "application/vnd.google-apps.document"
FOLDER_MIME = "application/vnd.google-apps.folder"
FALLBACK_HTTP_STATUSES = {400, 413, 500, 502, 503, 504}

REPO_ROOT = Path(__file__).resolve().parent.parent
GENERATOR = REPO_ROOT / "tools" / "build-notebooklm-bundle.py"
DEFAULT_MAX_BYTES = 900000
FOLDER_ID_ENV = "NOTEBOOKLM_GDRIVE_FOLDER_ID"
CAPSULE_NAME = "00-current-state-capsule.md"


def write_secure_json(path: Path, data: Any) -> None:
    """Write JSON with 0o600 permissions without printing secret contents."""
    path.parent.mkdir(parents=True, exist_ok=True)
    os.chmod(path.parent, 0o700)
    fd = os.open(path, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "w", encoding="utf-8") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=2)
        fh.write("\n")
    os.chmod(path, 0o600)


def resolve_folder_id(cli_value: str | None, config_dir: Path) -> str | None:
    """--folder-id, then the environment variable, then config.json."""
    if cli_value:
        return cli_value
    env_value = os.environ.get(FOLDER_ID_ENV)
    if env_value:
        return env_value
    config_path = config_dir / "config.json"
    if config_path.exists():
        value = json.loads(config_path.read_text(encoding="utf-8")).get("folder_id")
        if value:
            return value
    return None


def git_commit(ref: str) -> str:
    """Resolve a ref to its full commit SHA in this repository."""
    return subprocess.run(
        ["git", "-C", str(REPO_ROOT), "rev-parse", "--verify", f"{ref}^{{commit}}"],
        check=True,
        capture_output=True,
        text=True,
    ).stdout.strip()


def build_bundle(commit: str, max_bytes: int, bundle_dir: Path) -> None:
    subprocess.run(
        [
            sys.executable,
            str(GENERATOR),
            "--source-ref",
            commit,
            "--max-bytes",
            str(max_bytes),
            "--out",
            str(bundle_dir),
        ],
        cwd=REPO_ROOT,
        check=True,
    )


def bundle_commit(bundle_dir: Path) -> str | None:
    """Read the source commit that the capsule says it was built from."""
    capsule = bundle_dir / CAPSULE_NAME
    if not capsule.exists():
        return None
    match = re.search(r"commit `([0-9a-f]{7,40})`", capsule.read_text(encoding="utf-8"))
    if not match:
        return None
    try:
        return git_commit(match.group(1))
    except subprocess.CalledProcessError:
        return match.group(1)


def next_tag_name() -> str:
    """Suggest notebooklm/YYYY-MM-DD, or the next free -NN on the same day."""
    base = f"notebooklm/{datetime.date.today().isoformat()}"
    existing = set(
        subprocess.run(
            ["git", "-C", str(REPO_ROOT), "tag", "-l", f"{base}*"],
            check=True,
            capture_output=True,
            text=True,
        ).stdout.split()
    )
    if base not in existing:
        return base
    n = 2
    while f"{base}-{n:02d}" in existing:
        n += 1
    return f"{base}-{n:02d}"


def get_drive_service(config_dir: Path):
    """Authenticate with OAuth 2.0 desktop client and return a Drive v3 service."""
    client_secret_path = config_dir / "client_secret.json"
    token_path = config_dir / "token.json"

    creds: Credentials | None = None
    if token_path.exists():
        creds = Credentials.from_authorized_user_file(str(token_path), SCOPES)

    if creds and creds.expired and creds.refresh_token:
        creds.refresh(Request())
        write_secure_json(token_path, json.loads(creds.to_json()))
    elif not creds or not creds.valid:
        if not client_secret_path.exists():
            raise FileNotFoundError(
                f"OAuth client secret not found: {client_secret_path}"
            )
        flow = InstalledAppFlow.from_client_secrets_file(
            str(client_secret_path), SCOPES
        )
        print(
            "ブラウザで Google アカウントの認証を進めてください (timeout: 180s)...",
            flush=True,
        )
        creds = flow.run_local_server(
            port=0, open_browser=True, timeout_seconds=180
        )
        write_secure_json(token_path, json.loads(creds.to_json()))

    return build("drive", "v3", credentials=creds, cache_discovery=False)


def verify_folder(service: Any, folder_id: str) -> dict[str, Any]:
    """Ensure target folder exists and is actually a folder."""
    meta = (
        service.files()
        .get(
            fileId=folder_id,
            fields="id, name, mimeType, trashed",
            supportsAllDrives=True,
        )
        .execute()
    )
    if meta.get("trashed"):
        raise RuntimeError(f"Target folder is in trash: {folder_id}")
    if meta.get("mimeType") != FOLDER_MIME:
        raise RuntimeError(
            f"Target ID is not a folder ({meta.get('mimeType')}): {folder_id}"
        )
    return meta


def list_folder_items(service: Any, folder_id: str) -> list[dict[str, Any]]:
    """List all non-trashed files inside folder_id with pagination."""
    items: list[dict[str, Any]] = []
    page_token: str | None = None
    query = f"'{folder_id}' in parents and trashed = false"
    while True:
        resp = (
            service.files()
            .list(
                q=query,
                fields=(
                    "nextPageToken, "
                    "files(id, name, mimeType, webViewLink, modifiedTime)"
                ),
                pageSize=1000,
                pageToken=page_token,
                supportsAllDrives=True,
                includeItemsFromAllDrives=True,
                orderBy="name",
            )
            .execute()
        )
        items.extend(resp.get("files", []))
        page_token = resp.get("nextPageToken")
        if not page_token:
            break
    return items


def index_gdocs(items: list[dict[str, Any]]) -> tuple[dict[str, dict[str, Any]], list[dict[str, Any]]]:
    """Split folder items into unique Google Docs map and other files."""
    gdocs_by_name: dict[str, dict[str, Any]] = {}
    duplicates: dict[str, list[str]] = {}
    others: list[dict[str, Any]] = []

    for item in items:
        if item.get("mimeType") == GDOC_MIME:
            name = item["name"]
            if name in gdocs_by_name:
                duplicates.setdefault(name, [gdocs_by_name[name]["id"]]).append(
                    item["id"]
                )
            else:
                gdocs_by_name[name] = item
        else:
            others.append(item)

    if duplicates:
        details = "; ".join(
            f"{name}: {', '.join(ids)}" for name, ids in sorted(duplicates.items())
        )
        raise RuntimeError(
            f"Duplicate Google Docs found in folder (aborting): {details}"
        )
    return gdocs_by_name, others


def print_folder_listing(
    folder_meta: dict[str, Any], items: list[dict[str, Any]]
) -> None:
    print(f"Folder: {folder_meta['name']} (id={folder_meta['id']})")
    if not items:
        print("  (empty)")
        return
    gdocs = [i for i in items if i.get("mimeType") == GDOC_MIME]
    others = [i for i in items if i.get("mimeType") != GDOC_MIME]
    print(f"  Total items: {len(items)} (Google Docs: {len(gdocs)}, Others: {len(others)})")
    for item in items:
        print(
            f"  - {item['name']} | {item['mimeType']} | id={item['id']} | "
            f"modified={item.get('modifiedTime', '-')}"
        )


def verify_export_doc(
    service: Any, gdocs_by_name: dict[str, dict[str, Any]], doc_name: str
) -> int:
    target = gdocs_by_name.get(doc_name)
    if not target:
        print(
            f"Error: Google Doc {doc_name!r} not found in folder.",
            file=sys.stderr,
        )
        return 1
    raw = (
        service.files()
        .export(fileId=target["id"], mimeType="text/plain")
        .execute()
    )
    text = raw.decode("utf-8", errors="replace") if isinstance(raw, bytes) else str(raw)
    lines = text.splitlines()
    print(
        f"Exported {doc_name!r} (id={target['id']}): "
        f"{len(text)} chars, {len(lines)} lines"
    )
    print("--- Head (first 10 lines) ---")
    for line in lines[:10]:
        print(f"  {line}")
    return 0


def upload_one(
    service: Any,
    folder_id: str,
    md_path: Path,
    doc_name: str,
    existing_doc: dict[str, Any] | None,
) -> tuple[str, dict[str, Any], str]:
    """Create or update a Google Doc from md_path, falling back to text/plain on import error."""
    last_exc: HttpError | None = None
    for upload_mime in ("text/markdown", "text/plain"):
        media = MediaFileUpload(str(md_path), mimetype=upload_mime, resumable=True)
        try:
            if existing_doc is None:
                body = {
                    "name": doc_name,
                    "parents": [folder_id],
                    "mimeType": GDOC_MIME,
                }
                res = (
                    service.files()
                    .create(
                        body=body,
                        media_body=media,
                        fields="id, name, mimeType, webViewLink, modifiedTime",
                        supportsAllDrives=True,
                    )
                    .execute()
                )
                action = "CREATED"
            else:
                existing_id = existing_doc["id"]
                body = {
                    "name": doc_name,
                    "mimeType": GDOC_MIME,
                }
                res = (
                    service.files()
                    .update(
                        fileId=existing_id,
                        body=body,
                        media_body=media,
                        fields="id, name, mimeType, webViewLink, modifiedTime",
                        supportsAllDrives=True,
                    )
                    .execute()
                )
                if res.get("id") != existing_id:
                    raise RuntimeError(
                        f"fileId changed unexpectedly: {existing_id} -> {res.get('id')}"
                    )
                if res.get("mimeType") != GDOC_MIME:
                    raise RuntimeError(
                        f"mimeType changed unexpectedly: {res.get('mimeType')}"
                    )
                action = "UPDATED"
            return action, res, upload_mime
        except HttpError as exc:
            last_exc = exc
            status = getattr(exc.resp, "status", None)
            if upload_mime == "text/markdown" and status in FALLBACK_HTTP_STATUSES:
                print(
                    f"  [WARN] {doc_name}: text/markdown import failed (HTTP {status}); "
                    "retrying as text/plain...",
                    file=sys.stderr,
                    flush=True,
                )
                continue
            raise
    assert last_exc is not None
    raise last_exc


def file_sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def load_manifest(path: Path) -> dict[str, Any]:
    if path.exists():
        return json.loads(path.read_text(encoding="utf-8"))
    return {}


def main() -> int:
    parser = argparse.ArgumentParser(
        description=(
            "Build the Gemini Notebook source bundle and create or update "
            "one Google Doc per bundle file, keeping each fileId."
        )
    )
    parser.add_argument(
        "--source-ref",
        default="HEAD",
        help="Git ref or commit to build the bundle from (default: HEAD).",
    )
    parser.add_argument(
        "--max-bytes",
        type=int,
        default=DEFAULT_MAX_BYTES,
        help=f"Split size passed to build-notebooklm-bundle.py (default: {DEFAULT_MAX_BYTES}).",
    )
    parser.add_argument(
        "--no-build",
        action="store_true",
        help="Skip building and sync the files already in --bundle-dir.",
    )
    parser.add_argument(
        "--folder-id",
        help=(
            f"Target Google Drive folder ID. Defaults to ${FOLDER_ID_ENV}, "
            "then folder_id in <config-dir>/config.json."
        ),
    )
    parser.add_argument(
        "--bundle-dir",
        default=str(REPO_ROOT / "dist" / "notebooklm"),
        help="Directory for the generated .md bundle files.",
    )
    parser.add_argument(
        "--config-dir",
        default=str(Path.home() / ".config" / "mc-remote-notebooklm"),
        help="Directory storing client_secret.json, token.json, manifest.json and config.json.",
    )
    parser.add_argument(
        "--list",
        action="store_true",
        help="List existing files in the Drive folder and exit (no build).",
    )
    parser.add_argument(
        "--only",
        nargs="+",
        help="Sync only the specified bundle filenames or stems.",
    )
    parser.add_argument(
        "--verify-export",
        metavar="DOC_NAME",
        help="Export the named Google Doc as text/plain, print a summary and exit (no build).",
    )
    args = parser.parse_args()

    config_dir = Path(args.config_dir).expanduser().resolve()
    folder_id = resolve_folder_id(args.folder_id, config_dir)
    if not folder_id:
        print(
            f"Error: no folder ID. Pass --folder-id, set ${FOLDER_ID_ENV}, "
            f"or put {{\"folder_id\": \"...\"}} in {config_dir / 'config.json'}.",
            file=sys.stderr,
        )
        return 2

    bundle_dir = Path(args.bundle_dir).expanduser().resolve()
    syncing = not (args.list or args.verify_export)

    commit: str | None = None
    if syncing and not args.no_build:
        commit = git_commit(args.source_ref)
        print(f"Building bundle from {args.source_ref} ({commit}) with --max-bytes {args.max_bytes}")
        build_bundle(commit, args.max_bytes, bundle_dir)

    service = get_drive_service(config_dir)
    folder_meta = verify_folder(service, folder_id)
    items = list_folder_items(service, folder_id)

    if args.list:
        print_folder_listing(folder_meta, items)
        return 0

    gdocs_by_name, others = index_gdocs(items)

    if args.verify_export:
        return verify_export_doc(service, gdocs_by_name, args.verify_export)

    if not bundle_dir.is_dir():
        print(f"Error: bundle directory not found: {bundle_dir}", file=sys.stderr)
        return 2

    md_files = sorted(bundle_dir.glob("*.md"))
    if not md_files:
        print(f"Error: no .md files found in {bundle_dir}", file=sys.stderr)
        return 2

    if args.only:
        targets = {name[:-3] if name.endswith(".md") else name for name in args.only}
        md_files = [p for p in md_files if p.stem in targets]
        found_stems = {p.stem for p in md_files}
        missing = sorted(targets - found_stems)
        if missing:
            print(
                f"Error: requested bundle files not found: {', '.join(missing)}",
                file=sys.stderr,
            )
            return 2

    manifest_path = config_dir / "manifest.json"
    manifest = load_manifest(manifest_path)
    manifest["folder_id"] = folder_id
    manifest["folder_name"] = folder_meta["name"]
    docs_manifest = manifest.setdefault("docs", {})

    print(
        f"Syncing {len(md_files)} file(s) from {bundle_dir} -> "
        f"folder {folder_meta['name']}"
    )
    created: list[str] = []
    for md_path in md_files:
        doc_name = md_path.stem
        existing_doc = gdocs_by_name.get(doc_name)
        action, res, upload_mime = upload_one(
            service, folder_id, md_path, doc_name, existing_doc
        )
        if action == "CREATED":
            created.append(doc_name)
        print(
            f"  [{action}] {doc_name} <- {md_path.name} "
            f"(mime={upload_mime}, id={res['id']}, modified={res.get('modifiedTime', '-')})"
        )
        docs_manifest[doc_name] = {
            "id": res["id"],
            "name": res["name"],
            "mimeType": res["mimeType"],
            "webViewLink": res.get("webViewLink"),
            "modifiedTime": res.get("modifiedTime"),
            "upload_mime": upload_mime,
            "local_filename": md_path.name,
            "sha256": file_sha256(md_path),
        }

    write_secure_json(manifest_path, manifest)

    if created:
        print(
            f"Note: {len(created)} new Google Doc(s) created; add them as sources "
            f"in Gemini Notebook: {', '.join(created)}"
        )

    bundle_stems = {p.stem for p in sorted(bundle_dir.glob("*.md"))}
    extra_gdocs = sorted(name for name in gdocs_by_name if name not in bundle_stems)
    if extra_gdocs:
        print(
            f"Note: {len(extra_gdocs)} other Google Doc(s) in folder not in current bundle "
            "(left untouched):"
        )
        for name in extra_gdocs:
            print(f"  - {name} (id={gdocs_by_name[name]['id']})")

    if others:
        print(
            f"Note: {len(others)} non-Google-Doc file(s) in folder (left untouched)."
        )

    if commit is None:
        commit = bundle_commit(bundle_dir)
    if commit:
        tag = next_tag_name()
        print(f"Source commit: {commit}")
        print("Optional: to tag this upload after checking the sources in Gemini Notebook:")
        print(f"  git tag -a {tag} {commit} -m \"Gemini Notebook source bundle {tag.split('/', 1)[1]} (...)\"")
        print(f"  git push origin {tag}")
    else:
        print("Note: source commit not found in the bundle capsule; tag by hand.")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
