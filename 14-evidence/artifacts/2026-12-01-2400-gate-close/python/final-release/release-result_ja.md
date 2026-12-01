# Python `2400.0.0` 公開 返却

- 読んだ knowledge commit: `863f19c305b4f9057af11993ca6845cfaafccf31`
- 参照契約: `00-hub/release-gate-notes_ja.md`（「最後のgo（2026-11-30）」）、`00-hub/2400-gate-candidate-instructions_ja.md`
- 対象: `Naohiro2g/minecraft-remote-api` / tag `v2400.0.0`（tag object `f45b74f1a8a1d9a5375d1a71b09d210f23aeae7a` → commit `4548ecb7d3fb15401417e07b031909c1d35c8da1`）/ Release ID `461689858`
- 公開時刻: `2026-11-30T15:03:17Z`（`2026-12-01 00:03:17 JST`）

## 1. 公開の run

- `release.yml` run: <https://github.com/Naohiro2g/minecraft-remote-api/actions/runs/46445840999>（`event=release`, `head_branch=v2400.0.0`, `head_sha=4548ecb7d3fb15401417e07b031909c1d35c8da1`, `status=completed`, `conclusion=success`）
  - `promote`（ID `141942911552`）: `completed` / `success`（`2026-11-30T15:03:34Z`）
  - `prepare-publication`（ID `141943052414`）: `completed` / `success`（`2026-11-30T15:03:55Z`）
  - `publish-testpypi`（ID `141943282178`）: `completed` / `success`（`2026-11-30T15:04:12Z`）
  - `publish-pypi`（ID `141943282163`）: `completed` / `success`（`2026-11-30T15:06:42Z`、human owner による `pypi` environment 承認後完了）

## 2. TestPyPI と PyPI の wheel / sdist の bytes と SHA-256

凍結値（`wheel: 196,387 bytes / 37be1235c606be6c779b480ff28e9e4bca91eb37e1cdfc326774b1a472680ee1`、`sdist: 190,582 bytes / c86f0285220409c77edd820f4936c8b4bf4fdb861ab6d480b6ab57fab75ef1c9`）と GitHub Release・TestPyPI・PyPI.org のすべてで全桁一致（`yanked=False`）。

| 配布先 | file | bytes | SHA-256 | 凍結値との照合 |
| --- | --- | ---: | --- | --- |
| GitHub Release | `minecraft_remote_api-2400.0.0-py3-none-any.whl` | `196,387` | `37be1235c606be6c779b480ff28e9e4bca91eb37e1cdfc326774b1a472680ee1` | PASS |
| GitHub Release | `minecraft_remote_api-2400.0.0.tar.gz` | `190,582` | `c86f0285220409c77edd820f4936c8b4bf4fdb861ab6d480b6ab57fab75ef1c9` | PASS |
| TestPyPI | `minecraft_remote_api-2400.0.0-py3-none-any.whl` | `196,387` | `37be1235c606be6c779b480ff28e9e4bca91eb37e1cdfc326774b1a472680ee1` | PASS |
| TestPyPI | `minecraft_remote_api-2400.0.0.tar.gz` | `190,582` | `c86f0285220409c77edd820f4936c8b4bf4fdb861ab6d480b6ab57fab75ef1c9` | PASS |
| PyPI.org | `minecraft_remote_api-2400.0.0-py3-none-any.whl` | `196,387` | `37be1235c606be6c779b480ff28e9e4bca91eb37e1cdfc326774b1a472680ee1` | PASS |
| PyPI.org | `minecraft_remote_api-2400.0.0.tar.gz` | `190,582` | `c86f0285220409c77edd820f4936c8b4bf4fdb861ab6d480b6ab57fab75ef1c9` | PASS |

## 3. Release の `manifest.json`

- `675` bytes / SHA-256 `eb860b0071ac850473cadf09bed9483d4e3b4aeddc18626cf2bf3eb79c1d6d11`

```json
{
  "schema": "mc-remote.release-manifest",
  "schema_version": 1,
  "release_tag": "v2400.0.0",
  "source_commit": "4548ecb7d3fb15401417e07b031909c1d35c8da1",
  "bundled_wirescope_source_commit": "6447f6e8cbfbeeb9d229990b5c4f6e82a5875666",
  "artifacts": [
    {
      "role": "wheel",
      "kind": "https-file",
      "file": "minecraft_remote_api-2400.0.0-py3-none-any.whl",
      "sha256": "37be1235c606be6c779b480ff28e9e4bca91eb37e1cdfc326774b1a472680ee1"
    },
    {
      "role": "sdist",
      "kind": "https-file",
      "file": "minecraft_remote_api-2400.0.0.tar.gz",
      "sha256": "c86f0285220409c77edd820f4936c8b4bf4fdb861ab6d480b6ab57fab75ef1c9"
    }
  ]
}
```

## 4. Latest と版を指定しない取得

- GitHub `releases/latest`: `v2400.0.0`（ID `461689858`, `draft=false`, `prerelease=false`, <https://github.com/Naohiro2g/minecraft-remote-api/releases/tag/v2400.0.0>）
- PyPI JSON API (`https://pypi.org/pypi/minecraft-remote-api/json`): `info.version == "2400.0.0"`（<https://pypi.org/project/minecraft-remote-api/2400.0.0/>）
- 版を指定しない取得（クリーンな一時ディレクトリで `uv init --python 3.13` → `uv add --refresh minecraft-remote-api`）:
  - `minecraft-remote-api==2400.0.0` が解決・インストールされた
  - `version('minecraft-remote-api') == '2400.0.0'`, `PROTOCOL == '24.0.0'`, `Minecraft.__name__ == 'Minecraft'` を確認

## 5. うまく行かなかったところ

- **なし**（手元の `work/local-drafts-before-stable-2321` 作業ツリーも未改変のまま保持）。
