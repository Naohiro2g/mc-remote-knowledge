# `#52` `2400.3` 仮 LTS 切り替え・`-beta` 停止・周辺プラグイン更新・ホームページ同期の実測記録（2026-12-27）

> test class: `live-auto` + `live-human`。`00-hub/provisional-lts-switch-instructions_ja.md` に基づく `#52`（新規 `X.Y` 不採番、運用切り替え回）について、Stack による公開 VPS 一括 `deployment update apply`・周辺プラグイン 3 本更新・`homepage sync` 完了後、human owner が外部 `sb-lts` の `mc-remote-2400.3.0.jar`＋周辺プラグイン更新・再起動と `-beta` DNS 4 レコード削除を実施し、coordinator が外向き TCP／HTTPS／Geyser／権威 DNS 応答を実測照合した。検証機名・公開 VPS ホスト名・生 IP・手元の path・秘密実値は収録しない。

## identity

- `mc-remote-knowledge`: `00ecdbf06836ccc6af446efb545d3baf917c3930`（`homepage sync` 実行時点の `main` は `0f91884045956bafa606918ef71699f8aa93c6c4`、`30-広告宣伝/homepage/` は無変更）
- `mc-remote-stack`: `abf2da58e5840aefc79bf60ee1fa1c798821688c`（[PR #106](https://github.com/Naohiro2g/mc-remote-stack/pull/106) マージ、`vps-server@25` / `compose@27` / `public-web-paper@22` `content_sha256: 184583795e4801c0516f952c57d5a2d7fe01886518f76af1d4c50840de1408e5`）
- `mc-remote-backstage`: `bf5b5c41822cb92d0e28f2612981a2b8b9b243c8`
- `plan_id`: `sha256:9e6a9c14b3c4f9e86529c2798725a4396c71c399586297954d1e207dd85c1a0f`
- `lock_identity`: `sha256:50e0bb96890027936e38a1ad0377fb86751b3ec6466ebfc0961257f526953cca` → `sha256:6196072ce6d80625ec27386815ad02bc95f10e156947fe4c4f079b3109ce6630`
- 仮 LTS `2400.3` 固定成果物:
  - `mc-remote-2400.3.0.jar`：`366,926` bytes、`ee4d0d2dea013edced998a090735f5ab94d353023a4bac373a130c29570de2c6`
  - `ghcr.io/naohiro2g/mc-remote-unity-sandbox:v2400.3.0`：`sha256:495effd6c847b7dfa025d9a2568532d624c611e09348161d4d8fda9f38ad26f7`
  - Scratch：`v2400.2.0`（`sha256:f52ef2a0fbf00c6fe9fa8334426018efa8c401bbc18e15d8630d93da19608286`）
  - Bridge / WireScope：`v2400.0.0`
  - Bevy Web：`preview-20261220`（`8,182,729` bytes、`ff910f5126fbd569175fd8fcd55fe3344169b0b7060fbf840026273c45f06c43`）
- 周辺プラグイン 9 本（Paper `26.3-262`、`2026-12-19-03` 定例最新化、2026-12-27 07:37 JST 確認、`sb`・外部 `sb-lts` 同一セット同期）:

| プラグイン | 更新有無 | 旧版 → 現行版 | ファイル名 | SHA-256 |
| --- | --- | --- | --- | --- |
| `Geyser-Spigot` | 更新 | `2.12.2-b1344` → `2.13.0-b1357` | `Geyser-Spigot.jar` | `ecbb216ab4148f45eff170108ee27f39f1f419381776b3484217e860fd87e947` |
| `LuckPerms` | 更新 | `5.5.96` → `5.5.98` | `LuckPerms-Bukkit-5.5.98.jar` | `834460be9730b36647c5c5b27fdbd06c4f67499df476775059a2fc5c477689c7` |
| `DiscordSRV` | 更新 | `1.30.5` → `1.30.6`（セキュリティ修正） | `DiscordSRV-Build-1.30.6.jar` | `4bb07ba9277613a9d5124b4ce071ecd437e5da1688a6c02d02754a7e615e84b9` |
| `floodgate` | なし | `2.2.5-b143` | `floodgate-spigot.jar` | `139e2cf7fbe5cc58f2533c1fc560395cbf1b7cd304667c6b19537e1486c628f1` |
| `ViaVersion` | なし | `5.13.2`（SNAPSHOT 除外） | `ViaVersion-5.13.2.jar` | `76868b1f77c0dfafe844120ff8048e26f899b21e3e8e1653111e4ffdff7cf67e` |
| `ViaBackwards` | なし | `5.13.2`（SNAPSHOT 除外） | `ViaBackwards-5.13.2.jar` | `160582b694ceb3353bcaec726bab11570c52b5349e5dec457f2ce8263c00dc85` |
| `WorldEdit` | なし | `7.4.6`（beta 除外） | `worldedit-bukkit-7.4.6.jar` | `e0ce67d870ad1fef8a40dd9d7926360caf3bb44722438545d6b20b55f82a0c91` |
| `AdvancedPortals` | なし | `2.8.1` | `advanced-portals-2.8.1-spigot.jar` | `003d1700776f9a8e78afdf61c17cc828bb95707e66ce0f1653c4c4a33a970109` |
| `ServerBackup` | なし | `2.10.0` | `ServerBackup-2.10.0.jar` | `961e77895a31980b129307f14081231b6b12e84f064a8b74765478d526d4fc1e` |

## 結果

| 段 | 見えたこと |
| --- | --- |
| 1. 検証機での事前実起動（Stack 報告） | Paper `26.3-262`＋`mc-remote-2400.3.0.jar`＋周辺 9 本（更新 3 本含む）を同時起動し、`/v1/join` HTTP `200` JSON・TCP `25575` `hello(24.1.0)` `auth_required` を確認後、検証機残余物を撤去済み。外部 `sb-lts` 同期用検証済み JAR セット（更新 3 本＋`SHA256SUMS`）を用意済み |
| 2. 公開 VPS 一括 `deployment update apply`（Stack 報告） | `2026-12-27 09:00:55.528〜09:01:54.915 JST`（停止約 `53.7s`、`doctor-target` まで `46.3s`、全体 `59.435s`）。全 8 コンテナ `restarts=0`・`minecraft-1` `healthy`・権限 `600`/`700`・全 10 JAR SHA-256 一致・`ViaVersion block-versions` 維持・`DiscordSRV 1.30.6` 設定移行＋JDA 接続・`LuckPerms` 接続確認。`mcrctl doctor` 全 11 行 PASS（`web-pairs=2`、`unity-sandbox=healthy count=2`、`bevy-web=healthy count=2`、`lts-web=current`、`external-targets=healthy count=1`）。戻し先（旧 Unity LTS `sha256:0737c28a…`・Scratch `v2321.1.0`・Bridge `v2321.0.0`・旧プラグイン 3 本 JAR・旧 `public-web-paper@18` `mc-remote-2321.1.0.jar` `cd1fff72…`）を CAS 保持 |
| 3. `mcrctl homepage sync`（Stack 報告＋coordinator 実測） | `09:04:01.865〜09:04:12.493 JST`（`10.628s`、`546` ファイル、`caddy-1` のみ再作成・他 7 台無停止）。日英更新頁（`/`, `/lts/`, `/releases/`, `/en/`, `/en/lts/`, `/en/releases/`）の HTTP `200`・仮 LTS `2400.3` 表記一致を確認。`01-portal` favicon 3 ファイル（`/favicon.svg` `image/svg+xml` `955` B `cc0241e1b08b4cd412e700a4b2aae841df61cdae7ee98982edd1a4f3e2cf394d`、`/favicon.ico` `image/vnd.microsoft.icon` `6,178` B `0aa38fe1581b75638c82e5844d4a027859eda19263d18fc212f8fcb0c75c4c3b`、`/apple-touch-icon.png` `image/png` `7,666` B `2e87c7a0d26185c5461c06c0c40299e695b03d36557019971d463618e3defc49`）も HTTP `200`・SHA-256 完全一致 |
| 4. 外部 `sb-lts` 更新・再起動後の外向き実測（coordinator `12:03 JST`） | TCP `sb-lts.mc-remote.com:25575`（`24.1.0`・`24.0.0` とも `-32000` `auth_required`）、TCP `sb.mc-remote.com:25575`・`dotnet-sb.mc-remote.com:25585`・`dotnet-sb-lts.mc-remote.com:25586`（`24.1.0` `auth_required`）。HTTP `http://sb.mc-remote.com:19132/v1/join`・`http://sb-lts.mc-remote.com:19132/v1/join`（ともに HTTP `200`、`protocol: 2259, version: "26.71"`）。HTTPS `unity-app`・`unity-app-lts`・`bevy-app`・`bevy-app-lts` `/healthz`（すべて HTTP `200`、`version: "2400.3.0", protocol: "24.1.0"`）。`scratch-lts.mc-remote.com/mc-remote-runtime-config.json`（HTTP `200`、`schema_version: 2`、`lts`／`dotnet-sb-lts`、仮 LTS `notices`）・`scratch.mc-remote.com/mc-remote-runtime-config.json`・`wirescope-lts.mc-remote.com/`（HTTP `200`）。Stack 報告で `/notebook` `302`・6 ホスト `/ws/sync` Origin 制限（許可 `101`／欠落・不許可 `403`）も確認 |
| 5. `-beta` 停止・DNS レコード削除確認（Stack 報告＋coordinator `12:03 JST`） | Caddy 設定上の `-beta` 参照ゼロ、`scratch-beta` / `wirescope-beta` の HTTPS 拒否を確認済み（既存証明書は自然失効）。human owner の DNS 削除後、`sb-beta` / `scratch-beta` / `wirescope-beta` / `bridge-beta` `.mc-remote.com` の 4 件すべてで権威 DNS サーバー応答 `NXDOMAIN` を確認した |
