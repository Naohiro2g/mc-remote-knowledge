# McRemote 2400.0.0 最終候補の返却

- 実際に読んだ knowledge commit：`82dac3b0abdf514d06e72cc8bfae0ff3da8fe772`（リモート `main` 一致確認済み）
- 実読文書：`00-hub/dev-repo-protocol_ja.md`、`00-hub/2400-gate-candidate-instructions_ja.md`（「全componentで共通」「McRemote」「最後の候補（2026-11-28に足した）」）、`00-hub/release-gate-notes_ja.md`（「2026-11-19 `2400`横断release gate」）
- base：`v2400.0.0rc1`（`release/2400.0.0rc1@d93f5212d189650cd1c7c7fb2aa14c8a73934fc1`、`2400-set-1`）
- 候補 branch：`release/2400.0.0`
- 候補 head：`551014fc307167f598fe2c21975c318e0c4f7b76`（`d93f521` の上の 1 commit）
- Draft PR：<https://github.com/Naohiro2g/McRemote/pull/23>（base: `main`、draft・open・未 merge）
- 維持した既存 ref：`release/2400.0.0rc1@d93f5212d189650cd1c7c7fb2aa14c8a73934fc1`、tag `v2400.0.0rc1`（object `68d7c3c95e70de0e44e53b6fcd2802611a3fa4d7`）、PR #22、tag `v2321.2.0`（object `8dad5fb62acbfc070bb3cfd79afba1ad6c447bad`）、`main`（`origin/main@5fca9f21e2fd2cd1579a350dcba74c85a199e610`、手元 `main@082df43145b4a5bfe5854a3985a82c936ed0ce76`）はいずれも未変更。`v2400.0.0` の tag および GitHub Release（下書きを含む）は未作成。
- CI：<https://github.com/Naohiro2g/McRemote/actions/runs/46143736615>（`workflow_dispatch`、`head_sha=551014fc307167f598fe2c21975c318e0c4f7b76`、全 7 job `success`）
  - `Credentials (windows-2025-vs2026, Java 21)` (job `140975135856`)：Runner Image `windows-2025-vs2026` `20261123.321.1`
  - `Credentials (windows-2025-vs2026, Java 25)` (job `140975136018`)：Runner Image `windows-2025-vs2026` `20261123.321.1`
  - `Credentials (ubuntu-24.04, Java 21)` (job `140975136070`)：Runner Image `ubuntu-24.04` `20261122.23.1`
  - `Credentials (ubuntu-24.04, Java 25)` (job `140975135946`)：Runner Image `ubuntu-24.04` `20261122.23.1`
  - `Credentials (macos-26, Java 21)` (job `140975136061`)：Runner Image `macos-26-arm64` `20261123.0526.1`
  - `Credentials (macos-26, Java 25)` (job `140975135992`)：Runner Image `macos-26-arm64` `20261123.0526.1`
  - `build-only` (job `140975594628`)：Runner Image `ubuntu-24.04` `20261122.23.1`
- artifact：`mc-remote-candidate` ID `15261958808`（ZIP `326,798` bytes、SHA-256 `7fac0e97eebf1ab42102c74e3999cb3b92129dbf9ebca32d6f0df7b255cd6c4f`、期限 `2027-02-26T12:15:24Z`）。展開して `source-commit.txt == 551014fc307167f598fe2c21975c318e0c4f7b76`、`SHA256SUMS` PASS、JAR 内 `plugin.yml` `version: 2400.0.0` を確認済み。
- 配布物・Release 添付対象（実測 bytes / SHA-256 全 64 桁）：
  - `mc-remote-2400.0.0.jar`：`349,791` bytes、`edd4ea797660af21873e89bc6d69a2281f839c5796c837d1eb01b3111e52b9fc`
  - `minecraft-targets.json`：`126` bytes、`8e830732decd6bcde13f91eb6c071d062ba6993342a7edb52e6ea543b9e0c361`（`1.21.11`, `26.3`）
  - `mc-remote-verification-1.21.11.json`：`63,249` bytes、`bbbad89163c0a055a8232a27b605fe4598badc0846ef1b3327567f3c75fa56eb`
  - `mc-remote-verification-26.3.json`：`63,228` bytes、`0fbd9aac59c44a0aac55b00ba07266822e873deaef5c19f72d625b1ad5418b93`

## base (`d93f521`) から変えたもの

クリーンな worktree（`/tmp/mcremote-2400-final`）で `d93f5212d189650cd1c7c7fb2aa14c8a73934fc1` の上に版表記のみを変える 1 commit を積みました（**3 files changed, +4 / -4**）。`ProtocolInfo.java`（`PROTOCOL = "24.0.0"`、`/plugin.yml` から `SERVER_NAME` / `PLUGIN_VERSION` を動的読込）・`RemoteSession.java`・共有 fixture・`scripts/` は無変更です。

1. `gradle.properties` (L6)：`pluginVersion=2400.0.0rc1` → `pluginVersion=2400.0.0`
2. `src/test/java/club/code2create/mcremote/ProtocolInfoTest.java` (L14)：`assertEquals("2400.0.0rc1", ProtocolInfo.PLUGIN_VERSION);` → `assertEquals("2400.0.0", ProtocolInfo.PLUGIN_VERSION);`
3. `src/test/java/club/code2create/mcremote/PreAuthTransportTest.java` (L177, L223)：`"{\"name\":\"McRemote\",\"version\":\"2400.0.0rc1\"}"` → `"{\"name\":\"McRemote\",\"version\":\"2400.0.0\"}"`（2 箇所）

## 手元 `main` の未 commit 変更の扱い

手元 `main`（`082df43145b4a5bfe5854a3985a82c936ed0ce76`）にあった以下の未 commit 変更 14 ファイルは、一切候補に入れず、変更も削除もせずそのまま保持しています（作業前後で `git status --porcelain -uall` 完全一致を確認）。

- Modified（2）: `README.md`, `docs/recommended-plugins_ja.md`
- Untracked（12）: `.gitattributes`, `docs/paper-server-guide_ja.md`, `mise.toml`, `scripts/test_server_starter.py`, `server-starter/README_ja.md`, `server-starter/plugins/.gitkeep`, `server-starter/run-screen.sh`, `server-starter/run.bat`, `server-starter/run.command`, `server-starter/run.sh`, `server-starter/server.properties`, `server-starter/はじめに.html`

## 旧名（`unity-sb`、「Unity箱庭」、「Unity Sandbox」）の棚卸し

- **候補リポジトリツリー全体（`release/2400.0.0`、`README.md` 含む）**：`git grep -inE 'unity-sb|Unity箱庭|Unity Sandbox'` で **0 件**。（参考：`README.md` L35/L43 の「箱庭サーバーセット」「箱庭サーバー」は Minecraft - Scratch 向け表現であり旧 Unity 名ではありません。）
- **CI `mc-remote-2400.0.0.jar` 内全エントリ**：`unity-sb`、`Unity箱庭`、`Unity Sandbox`、`UnitySandbox` を検索し **0 件**。
- **下の Release 本文案**：**0 件**。

## テスト・`23.x` 拒否・Mutation 確認・Schema v2 確認

- **Mutation 確認（`23.x` 拒否無効化）**：`ProtocolInfo.isCompatible` へ一時的に `if (client[0] == 23) return true;` を入れて `ProtocolInfoTest` と `PreAuthTransportTest` を実行 → `MUTATION_EXIT=1`（`17 tests completed, 6 failed`）で落ちることを確認し、直ちに復元（`red-rejection-disabled.log`）。
- **Java 21**：`mise exec java@21 -- ./gradlew clean build sqlitePackagingProbe sqliteMissingProviderProbe --console=plain` → `546 tests` / 失敗 0 / エラー 0 / スキップ 0、`sqlitePackagingProbe`（`embedded_sqlite_entries=0 status=PASS`）PASS、`sqliteMissingProviderProbe`（`missing_provider=FAIL_CLOSED status=PASS`）PASS（`green-java21-build.log`）。
- **Java 25**：`mise exec java@21 -- ./gradlew cleanTest test -PtestJavaVersion=25 --console=plain` → `546 tests` / 失敗 0 / エラー 0 / スキップ 0（`green-java25-test.log`）。
- **Python**：`python3 -m unittest discover -s scripts -p 'test_*.py' -v` → `49 tests OK`（`python-tests.log`）。
- **Schema v2 manifest 検証**：`scripts/create_release_manifest.py --release-tag v2400.0.0 --source-commit 551014fc307167f598fe2c21975c318e0c4f7b76 --schema-version 2 ...` をドライ実行し PASS（出力先一時ファイルは検証後削除、tag/Release は未作成）。

## Paper 自動確認（`1.21.11 #132`・`26.3 #244`）

CI の `mc-remote-2400.0.0.jar` を無変更のまま、合成 credential / flat world / 一時環境（完了後削除）で実行（`paper-auto.log`）。

| Paper 版 | server JAR SHA-256 | 実行 Java | full pulse | ordinary restart | 記録 |
| --- | --- | --- | --- | --- | --- |
| `1.21.11` `#132` | `5ffef465eeeb5f2a3c23a24419d97c51afd7dbb4923ff42df9a3f58bba1ccfba` | OpenJDK `21.0.13` LTS | 9 assertions PASS | 4 assertions PASS | `mc-remote-verification-1.21.11.json` |
| `26.3` `#244` | `9601f9a26a2a52a0f2c807cf1abf691f96ee4fb287878313b601cebc2c51eabf` | OpenJDK `25.0.5` LTS | 9 assertions PASS | 4 assertions PASS | `mc-remote-verification-26.3.json` |

### `hello` 応答例と `23.x` 拒否応答例（`mc-remote-verification-26.3.json` 実測 sanitized）

```json
{
  "protocol": "24.0.0",
  "mc_version": "26.3",
  "supported_mc_versions": ["1.21.11", "26.3"],
  "world_constants": {"y_sea": -64},
  "catalogHash": "3eaae42e9bcbd5e6ef6a2d1df702b25a878ca3157dcadc58ae29822fe5277663",
  "player": "[REDACTED_UUID]",
  "dimension": "minecraft:overworld",
  "origin": [0, 0, 0],
  "permissions": {"online": true, "offline": true, "buildRange": 1000},
  "server": {"name": "McRemote", "version": "2400.0.0"}
}
```

`23.3.0` 拒否応答（code `-32000`, message `protocol_mismatch`）：

```json
{
  "reason": "protocol_mismatch",
  "server": "24.0.0",
  "client_requires": "23.3.0"
}
```

## 公開の手順の案（凍結後および 12 月 1 日 0:00 JST）

1. **凍結後（準備フェーズ）**：
   - coordinator の照合と最終 exact set 凍結の許可を受けた後、`551014fc307167f598fe2c21975c318e0c4f7b76` に annotated tag `v2400.0.0` を作成・push する。
   - tag push で起動した `ci.yml` の `mc-remote-candidate` artifact 内 `mc-remote-2400.0.0.jar` の bytes / SHA-256 が凍結値（`349,791` bytes / `edd4ea797660af21873e89bc6d69a2281f839c5796c837d1eb01b3111e52b9fc`）と全 64 桁一致することを確認する。
     - ※万一不一致の場合のフォールバック：凍結済み `mc-remote-2400.0.0.jar`・`minecraft-targets.json`・検証 JSON 2 本からローカル `create_release_manifest.py --schema-version 2` で `manifest.json` を作り、全 5 asset を下書きに添付して `release.yml` を一時停止して公開する。
   - 基本経路（全桁一致時）：Draft GitHub Release `v2400.0.0`（Title `McRemote 2400.0.0 (Minecraft 1.21.11, 26.3)`、Pre-release OFF、Set as latest ON 予定）を作成し、検証記録 2 本（`mc-remote-verification-1.21.11.json`, `mc-remote-verification-26.3.json`）だけを添付する。
   - `release.yml` を `workflow_dispatch (tag=v2400.0.0, dry_run=true)` で実行し PASS を確認。下書き添付ファイルの Chrome ダウンロード確認を行う。
2. **12 月 1 日 0:00 JST（公開操作）**：
   - Draft Release `v2400.0.0` を **Pre-release OFF / Set as latest ON** で公開し、`release.yml`（`release: [published]`）の完了を待つ（`release.yml` が candidate JAR・`minecraft-targets.json`・`manifest.json`（schema v2、`release_tag: "v2400.0.0"`、`source_commit: "551014fc307167f598fe2c21975c318e0c4f7b76"`）を自動生成・添付し、Release 本文へ対応 MC 行を差し込む）。
   - 公開直後の確認：
     - `gh api repos/Naohiro2g/McRemote/releases/latest -q .tag_name` == `v2400.0.0`
     - `v2321.2.0` が `isLatest=false, isPrerelease=false` であり、5 asset・`manifest.json`・本文が不変であること
     - `v2400.0.0` の全 5 asset を再取得し JAR / `minecraft-targets.json` / 検証 JSON 2 本 / `manifest.json` の bytes・SHA-256 一致と Chrome ダウンロードを確認する。

### Release 本文案（Draft 用）

```markdown
McRemote `2400.0.0`（Minecraft 1.21.11, 26.3）です。

- protocol `24.0.0`（中身は protocol `23.3.0` / `v2321.2.0` 相当で、major 一致のため `23.x` 系列のクライアントとは接続しません）
- `hello` 応答に `server`（`{"name": "McRemote", "version": "2400.0.0"}`）を含みます
- feedback: https://github.com/Naohiro2g/mc-remote-knowledge/issues/new?template=feedback.yml
```

## Release gate 確認票

```markdown
## Release gate 確認票

- 対象 repo: Naohiro2g/McRemote
- 対象 branch/commit: `release/2400.0.0@551014fc307167f598fe2c21975c318e0c4f7b76`（Draft PR #23、未 merge）
- release / channel: `2400.0.0`（最新版候補、12/1 公開予定）
- gate coordinator: knowledge 担当 session（Claude Code）
- human release owner: プロジェクトオーナー
- current phase: `2400.0.0` 最終候補の作成・検証・返却（照合・凍結前）
- contract maturity / required test tier: release candidate → final candidate（CI 全 7 job、unit/deterministic、Paper 1.21.11 #132 & 26.3 #244 自動確認）
- knowledge contract path: `00-hub/2400-gate-candidate-instructions_ja.md`, `00-hub/release-gate-notes_ja.md`
- knowledge contract commit: `82dac3b0abdf514d06e72cc8bfae0ff3da8fe772`
- gate manifest identity: `2400-set-1`（rc1 凍結）上の最終候補。最終 exact set は未凍結
- change cone: `d93f5212d189650cd1c7c7fb2aa14c8a73934fc1` から 3 files（`+4 / -4`、`gradle.properties`, `ProtocolInfoTest.java`, `PreAuthTransportTest.java`）の版表記 `2400.0.0rc1` → `2400.0.0` のみ
- reused PASS / rationale: なし（全 unit/probe/CI/Paper 自動検証を再実行）
- exact compatibility set / freeze status: `2400.0.0` 最終 set は coordinator 照合・凍結待ち
- target deployment / profile / lock: 該当なし（McRemote repo 担当、shared 環境未操作）
- authorized next action: 候補作成・検証・返却（tag `v2400.0.0` と Draft Release 作成は照合・凍結後）
- test class: `unit/deterministic` ＋ Paper 自動確認（`live-auto` 相当のローカル隔離検証）
- 実行した command / 手順:
  - mutation 確認：`ProtocolInfo.isCompatible` へ一時的に `client[0] == 23` 許容を入れ `ProtocolInfoTest` / `PreAuthTransportTest` を実行
  - Java 21：`mise exec java@21 -- ./gradlew clean build sqlitePackagingProbe sqliteMissingProviderProbe --console=plain`
  - Java 25：`mise exec java@21 -- ./gradlew cleanTest test -PtestJavaVersion=25 --console=plain`
  - Python：`python3 -m unittest discover -s scripts -p 'test_*.py' -v`
  - CI：`gh workflow run ci.yml --repo Naohiro2g/McRemote --ref release/2400.0.0`（run `46143736615`）
  - Paper 自動確認：`paper-auto-runner.py`（CI の `mc-remote-2400.0.0.jar` を Paper `1.21.11 #132` / `26.3 #244` で起動・pulse・通常再起動）
  - Schema v2 検証：`scripts/create_release_manifest.py --release-tag v2400.0.0 --schema-version 2 ...`
- 結果:
  - mutation 確認：EXIT=1（17 tests completed, 6 failed）、直後に復元
  - Java 21：546 tests / 失敗・スキップ 0、SQLite probes PASS
  - Java 25：546 tests / 失敗・スキップ 0
  - Python：49 tests OK
  - CI run `46143736615`：全 7 job `success`、artifact `15261958808` (`326,798` B / `sha256:7fac0e97...`) 照合 PASS
  - Paper `1.21.11 #132`・`26.3 #244`：各 full 9 assertions / ordinary restart 4 assertions PASS、想定外 ERROR/FATAL 0 件
  - Schema v2 検証：PASS
- evidence record / artifact: `handoff-materials/2026-11-28-2400-final-candidate/materials/`（ローカル手元、gitignore 済み）
- 未検証の境界: `2400.0.0` 最終候補としての実サーバー人間操作試験、Geyser/Bedrock、負荷/MSPT、tag `v2400.0.0` CI / Draft Release / Chrome DL 確認（凍結後）
- security / compatibility / rollback の確認: protocol `24.0.0`（`23.3.0` 拒否 `-32000` / `protocol_mismatch` 確認）、旧名 0 件、手元 `main` 未 commit 14 ファイル無変更、`v2400.0.0rc1` / `v2321.2.0` / `main` 無変更
- 判定を求める事項:
  1. `release/2400.0.0@551014fc307167f598fe2c21975c318e0c4f7b76`、CI artifact `15261958808`、および公開手順案の照合・凍結可否、`v2400.0.0` tag / Draft Release 作成の着手許可
```
