# Unity箱庭候補の公開VPS配備・Stack返却

- knowledge contract path: `00-hub/unity-sandbox-vps-instructions_ja.md`
- 実際に読んだ knowledge commit: `890945bebd45061d4013e77675a4fd0425ced272`（`DEC 2026-11-17-02`・`2026-11-17-04` 反映済み）
- 種別: `unit/deterministic`（Stack PR #90・687 passed）＋ 公開 VPS への配備＋公開網越し `live-auto` 検証。実ブラウザ GUI の目視・正式 evidence authoring は対象外／後続。

---

## 1. PR と公開 VPS 上のイメージ digest

- **Stack PR**: [#90 — Add Unity sandbox standalone template and vps-server@19 co-location](https://github.com/Naohiro2g/mc-remote-stack/pull/90)
  - branch / head: `agent/unity-sandbox-deployment` @ `63b5370140fe2bce42c4279ffb5b0c91e58e0455`
  - merge commit（`main`）: `0ebf1de8e874a1384c77a28ab20e1baa89b80a57`（`2026-11-17T14:49:43Z`）
- **公開 VPS 更新メタデータ**:
  - profile / preset: `vps-server@18` / `public-web-paper@18` → `vps-server@19` / `public-web-paper@18`（in-place 更新）
  - plan ID: `sha256:4b1d610ee3f59aa406b4d91c213bcb98b020fdd80edc91390f218012a7a6e895`
  - lock: `sha256:cb5793011d7160edaf321ef1072d1affeb89d300ed8acb058ac3bbc75ab6c5c7` → `sha256:8711043e832dbbace03277a5e31b7d6a4ca8a5dee761af3264727f82eb7c00b9`
- **公開 VPS 上の Unity箱庭イメージ／コンテナ実測（`docker image inspect`・`docker inspect`・`docker exec`）**:
  - `RepoDigests`: `["ghcr.io/naohiro2g/mc-remote-unity-sandbox@sha256:eef8787de7f61f17e155742900a25013057e06a3b6c879f17d724e490b13460c"]`
  - Image `Id` / Container `.Image`: `sha256:eef8787de7f61f17e155742900a25013057e06a3b6c879f17d724e490b13460c`
  - OCI labels: `version="2321.2.0"`, `revision="be17313007155227a46098e7b8c85c381a0dd3f3"`, `licenses="MIT"`, `created="2026-11-17T12:05:42Z"`
  - `Config.User`: `"1654"`、コンテナ実行プロセス `/proc/1/status` `Uid`: `1654 1654 1654 1654`
  - `HostConfig.PortBindings`: `{}`（外部 TCP 非公開）
  - 内部 `app` ネットワーク aliases: `unity-sb.mc-remote.com`・`unity-sb-lts.mc-remote.com`
  - `docker stats` 観測メモリ: `27.57 MiB`（適用後ホスト `free -h` 空き `available 2.1Gi`）
- **同居中のその他 4 コンテナ `RepoDigests`**:
  - `caddy`: `caddy@sha256:98eb57d882ccd5213d1688764db10c1ca2c58a1ca3a6717a3411ad798f7a423a`（`2.11.4-alpine`）
  - `scratch`: `ghcr.io/naohiro2g/mc-remote-scratch@sha256:f3bcf6a6e9ae939e8a8781628ad1e9b40507286da34224f91dfba711a4920c67`（`2321.1.0`）
  - `bridge`: `ghcr.io/naohiro2g/mc-remote-bridge@sha256:305d6e38b36e195a0e158522f32f3a8c45d39da2aeec7b7e46f785c920406acf`（`2321.0.0`）
  - `minecraft`: `ghcr.io/naohiro2g/mc-remote-paper-runtime-temurin@sha256:69b73187717bf509fa30937b4e4c202dddf18e523cc9668dcf31dd62851a66f0`（`temurin-25.0.5-8`、healthy）

---

## 2. `/healthz` の応答と `hello` の応答

### `/healthz`（`https://unity-sb.mc-remote.com/healthz` / `https://unity-sb-lts.mc-remote.com/healthz`）

双方とも HTTP 200 で同一の JSON を返す（詳細：`materials/result.json`）。

```json
{
  "status": "ok",
  "version": "2321.2.0",
  "protocol": "23.3.0",
  "worldEpoch": 1,
  "seq": 0,
  "connections": 0,
  "tcpPort": 25575
}
```

### `hello` 応答（Bridge 経由、サニタイズ済み）

- 認証なし `hello`（`{"protocol": "23.2.1"}`）: `-32000 auth required`（`data.reason = "auth_required"`）
- 認証あり `hello`（`wss://bridge.mc-remote.com/?sandbox=unity-sb.mc-remote.com` および `wss://bridge.mc-remote.com/?sandbox=unity-sb-lts.mc-remote.com` の双方、発行した session token を共用して成功）：
  - `server`: `{"name": "mc-remote-unity-sandbox", "version": "2321.2.0"}`
  - `protocol`: `"23.3.0"`
  - `mc_version`: `"1.21.11"`（`supported_mc_versions = ["1.21.11"]`）
  - `world_constants`: `{"y_sea": 62}`
  - `permissions`: `{"online": true, "offline": true, "buildRange": 1000}`
  - （`session`・`player` の識別子は `materials/result.json` 上でも `<redacted>` 化）

---

## 3. 項目 1・2 で確かめたこと／確かめられなかったこと

### 使った Scratch と Bridge の版・`scratch` の組の一覧へ追加したもの

- **Scratch / Bridge の版**: 稼働中セットの `mc-remote-scratch` `2321.1.0`（`sha256:f3bcf6a6...`）と `mc-remote-bridge` `2321.0.0`（`sha256:305d6e38...`）を使用。
- **`scratch.mc-remote.com` の接続先一覧（`mc-remote-runtime-config.json`、`default_sandbox = "sb.mc-remote.com"` 維持）**:
  1. `id = "stable"`, `label = "安定版"`, `sandbox = "sb.mc-remote.com"`（既定）
  2. `id = "beta"`, `label = "公開ベータ"`, `sandbox = "sb-beta.mc-remote.com"`
  3. `id = "unity"`, `label = "Unity箱庭（最新版）"`, `sandbox = "unity-sb.mc-remote.com"` 【追加】
  4. `id = "unity-lts"`, `label = "Unity箱庭（LTS）"`, `sandbox = "unity-sb-lts.mc-remote.com"` 【追加】
- `scratch-beta.mc-remote.com` の接続先一覧（`beta` 既定・`stable`）は変更なし。

### 確かめたこと（`live-auto`・`mcrctl doctor`）

1. **`mcrctl doctor`**: 全項目 PASS（`OK doctor unity-sandbox=healthy count=1` — 両 URL の `/healthz`、`homepage=current`、`scratch-runtime=current web-pairs=2`、`wirescope=current handoff=cross-origin web-pairs=2`、`protocol=responsive auth=required`）。
2. **静的ファイル・ライセンス配布**: `https://unity-sb.mc-remote.com/`・`https://unity-sb-lts.mc-remote.com/` ともルート HTML（HTTP 200・6,895 bytes）および `/THIRD-PARTY-NOTICES.txt`（HTTP 200・8,661 bytes・SHA-256 `b8473eb944d98f2b38d65353ff163f1c0fd5b21c5049df4bb68c41988f2164e0`、`SIL OPEN FONT LICENSE Version 1.1` 本文含む）の取得を確認。
3. **WSS 表示同期＋Bridge ペアリング＋建築（`world.setBlock`）往復**:
   - `wss://unity-sb.mc-remote.com/ws/sync`（Viewer A）と `wss://unity-sb-lts.mc-remote.com/ws/sync`（Viewer B）が同じ `worldEpoch: 1` の `snapshot` を受信。
   - `Origin: https://scratch.mc-remote.com` で `wss://bridge.mc-remote.com/?sandbox=unity-sb.mc-remote.com` へ接続し、`auth.pairBegin` → Viewer A 側 `/ws/sync` から `/mcremote pair NNN-NNN` 送信・承認（`approved: true`）→ `auth.pairPoll` で session token を取得。
   - 取得した同一 token で `unity-sb.mc-remote.com` と `unity-sb-lts.mc-remote.com` の双方へ Bridge 経由 `hello` が通り、`(0, 70, 0)` への `world.setBlock`（`minecraft:gold_block`）に対して Viewer A・Viewer B 双方の `/ws/sync` が同一の `blockDelta`（`seq: 1`）を受信したことで、両ホスト名が同一コンテナへ到達し即時表示同期されることを確認。確認後、`(0, 70, 0)` は `minecraft:air` へ復元し `world.getBlock` で一致を確認済み。

### 確かめられなかったこと

- **実ブラウザ（GUI）による Scratch 画面からのペアリング・ブロック配置と WebGL 3D 描画の目視確認**（agent の自動検証は公開 HTTPS/WSS・JSON-RPC 層まで。ブラウザ上の UI・描画確認は human owner 確認待ち）。
- **`scratch-lts.mc-remote.com` の組への接続先追加**（`DEC 2026-11-17-04` のとおり、12/1 切り替え票 `00-hub/sandbox-lts-names-instructions_ja.md` の別 PR で実施するため今回は未構成）。
- **`2321.2` の新 Scratch / 新 Bridge（`connection-targets.json`・`schema_version: 2`）との結合**（`2321.2` gate 凍結・リリース後の対応）。

---

## 4. 項目 3〜5 の案と理由

### 項目 3：`uid 1654` 動作による PR #90 構成（Caddy・network・doctor）への影響

- **案**：変更不要。
- **理由**：コンテナ内でバインドするのは非特権ポート（`8080/tcp`・`25575/tcp`）のみで、永続ボリュームやホスト側 bind mount を持たずイメージ内の `/app/wwwroot`（`/THIRD-PARTY-NOTICES.txt` 含む）を読むだけのため、non-root UID `1654` でも Caddy リバースプロキシ・内部 `app` ネットワーク疎通・`mcrctl doctor` のいずれにも構成変更は不要でした（実機で UID `1654` 稼働と疎通を確認済み）。

### 項目 4：`2321.2` の Bridge 移行後の TCP ポート案

- **案**：**現行の公開 Bridge（`2321.0.0`）と同居する間は `--tcp-port 25575` のままとし、`2321.2` の新 Bridge（`connection-targets.json` で接続先ごとに `{host, port}` 指定可、`2026-11-16-01`）へ移行する次 profile / renderer からはコンテナ規定の `25585` へ移す**。
- **理由**：`--tcp-port 25575` 上書きは単一 `BRIDGE_SANDBOX_PORT` 前提の現行 Bridge に合わせるための暫定措置です。`2321.2` 以降は新 Bridge が接続先別ポートを持てるため、`mc-remote-unity-sandbox` のデフォルト `25585`（`ENTRYPOINT` 無変更、Stack 側は `command` 上書き削除と `doctor` の期待 `tcpPort` 更新）に揃えることで、単体 Compose・LAN セット・公開 VPS のすべてで「Minecraft = `25575` / Unity箱庭 = `25585`」と表記が統一されます。

### 項目 5：`unity-sb` と `unity-sb-lts` を同じ container へ向ける形

- **案**：**`unity-sandboxes@1` の各エントリに任意の `aliases = [...]` を持たせ、版が分かれるまでは 1 コンテナへ `hostname = "unity-sb.mc-remote.com"` と `aliases = ["unity-sb-lts.mc-remote.com"]` の両方を束ねる**（PR #90 に収録・実機適用済み）。
- **理由**：`[[sandboxes]]` を 1 エントリのまま `aliases` を与えることで、Stack は 1 コンテナ（`unity-sandbox-unity`）に対して ① Caddy サイトブロックの複数ホスト名（`unity-sb.mc-remote.com, unity-sb-lts.mc-remote.com {`）、② Docker 内部 `app` ネットワーク DNS 別名（両方とも登録し、`minecraft` 側の別名から両方除外）、③ Bridge 許可リスト（両方収容）、④ `mcrctl doctor` による全ホスト名の `/healthz` 検査（`count=1` のまま両方検証）、を一貫して自動生成・検証できます。また `2400` で最新版と LTS の版が分かれる際は、`sandboxes.toml` を 2 エントリ（`aliases` なし）へ書き換えるだけで、新しい profile / renderer なしで 2 コンテナ独立へそのまま移行できます。

---

## 5. Stack 側ユニット検証・関連記録

- **Stack PR #90 検証（`63b5370` 時）**: `uv sync --extra dev`、`uv run pytest`（687 passed）、`uv run ruff check .`（All checks passed）、`uv run tools/rebuild-preset-catalog.py --check`（unchanged）、`git diff --check`（exit 0）。
- **private ops 記録**: `Naohiro2g/mc-remote-backstage` `main@1e7272ea8ae248287b846a73616a79dcae746f58`（`server-environment-inventory_ja.md`）。
- **注記**: 本返却は `00-hub/unity-sandbox-vps-instructions_ja.md` に対する Stack の事実報告と案であり、2321.2 gate の凍結や `12/1` 切り替え票（`00-hub/sandbox-lts-names-instructions_ja.md`）の完了主張は行わない。
