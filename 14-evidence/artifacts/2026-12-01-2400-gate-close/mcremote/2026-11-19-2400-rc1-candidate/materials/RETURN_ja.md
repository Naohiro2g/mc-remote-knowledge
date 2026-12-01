# McRemote 2400.0.0rc1 候補の返却

- 実際に読んだ knowledge commit：`4187beeaa258fdba7a0aacef0f124bb30168faa0`（候補作成）、`a9bfa37978bcca56bdafa334dada07d23addf56c`（11月25日・12月1日分割公開手順の追記。途中連絡 `f0da89f`・`e80293c` を含む）
- 実読文書：`00-hub/dev-repo-protocol_ja.md`、`00-hub/2400-gate-candidate-instructions_ja.md`（「全componentで共通」「McRemote」「### `2321.2.0`は11月25日に（2026-11-21に足した）」）、`00-hub/2400-gate-stack-instructions_ja.md`（「GAMEsの引っ越し（2026-11-21に足した）」を含む）、`00-hub/release-gate-notes_ja.md`（「2026-11-19 `2400`横断release gate」「返却の照合（2026-11-20）」「`2321.2`」「`2321.1`」）、`00-hub/NOTES_ja.md`（決定 `2026-11-14-03`②・`2026-11-19-01`・`2026-11-19-02`・`2026-11-21-01`・`2026-11-21-02`・`2026-11-21-03`、および引用内の `10-protocol/versioning-design_ja.md` §8.2/§10.5・`10-protocol/wire-format-design_ja.md` §6.2/§7.3 を確認）。
- base：`release/2321.2.0@2ccf0b1aba6008c314abe6df4d19b6fffb60ff58`（`2321.2-set-1` 凍結コミット。PR #21 で `main@5fca9f21e2fd2cd1579a350dcba74c85a199e610` へ同一 tree で merge 済み）
- 候補 branch：`release/2400.0.0rc1`
- 候補 head：`d93f5212d189650cd1c7c7fb2aa14c8a73934fc1`
- PR：https://github.com/Naohiro2g/McRemote/pull/22 （base: `main`、open・未 merge。`2ccf0b1`・`main@5fca9f2` 双方との差分は同じ 9 files）
- CI：https://github.com/Naohiro2g/McRemote/actions/runs/44524127846 （`workflow_dispatch`、`head_sha=d93f5212d189650cd1c7c7fb2aa14c8a73934fc1`、全 7 job `success`：3 OS × Java 21/25 の `Credentials` 6 job + `ubuntu-24.04` の `build-only` job `135561068373` で無フィルター `./gradlew build` 実行・`BUILD SUCCESSFUL`。詳細は `ci-result.json`）
- artifact：`mc-remote-candidate` ID `14529373048`（ZIP `326,813` bytes、SHA-256 `ba190fb2f0ec9be9d0e3d2d7590ee6dd086e93081b27511bf36b83e42ef5dc1d`）。ZIP を展開し `source-commit.txt == d93f5212...`、`SHA256SUMS`、`minecraft-targets.json`（SHA-256 `8e830732decd6bcde13f91eb6c071d062ba6993342a7edb52e6ea543b9e0c361`）、JAR 内 `plugin.yml` を照合済み。
- 配布物・Release 添付対象（実測 bytes / SHA-256 全64桁）：
  - `mc-remote-2400.0.0rc1.jar`：`349,793` bytes、`9583b7e9db16e3062cfb8ea5be1c7b5330e1df92eaeea1dd7b2fdb77a75d457a`
  - `mc-remote-verification-1.21.11.json`：`63,255` bytes、`aa4d4807dff3d90295363edcd592a6dfc3ac0cd1ce86fb47a6cb1115e868fb2e`
  - `mc-remote-verification-26.3.json`：`63,234` bytes、`979c71adeda625a687fd7040cb11d1e39a359f0d99fe3cf8d6a82df9327337dd`
- 作業状態：候補作成・全自動テスト・mutation 確認・CI・Paper 両版自動検証（full + ordinary restart）・固定 Schema manifest 検証まで完了。PR #22 未 merge、`v*` tag / GitHub Release 未作成。

## base (`2ccf0b1`) から変えたもの・Release 本文の材料

合計 **9 files changed（`+121 / -26`）**。BAN で拒む経路の直し・keepalive・config key・権限設計は変更していない。`src/test/resources/fixtures/` 以下の共有 fixture 等 12 ファイルは無変更（`fixture-identity.json`）。

1. `gradle.properties` (`+1 / -1`)：`pluginVersion=2321.2.0` → `pluginVersion=2400.0.0rc1`（JAR 名と展開内 `plugin.yml` の `version` に反映）。
2. `src/main/java/club/code2create/mcremote/ProtocolInfo.java` (`+29 / -1`)：`PROTOCOL = "23.3.0"` → `"24.0.0"`（major 一致・`serverMinor >= clientMinor`・patch 不問の判定式は不変）。`/plugin.yml` から `SERVER_NAME`（`"McRemote"`）と `PLUGIN_VERSION`（`"2400.0.0rc1"`）を読む `loadPluginIdentity()` を追加（`2400.0.0` 移行時は `gradle.properties` のみで追従）。
3. `src/main/java/club/code2create/mcremote/RemoteSession.java` (`+4 / -0`)：`buildHelloResult()` へ `"server": {"name": ProtocolInfo.SERVER_NAME, "version": ProtocolInfo.PLUGIN_VERSION}` を追加（認証あり・開発バイパス双方で返却）。
4. `scripts/compatibility_pulse.py` (`+25 / -0`)：対象 JAR の `plugin.yml` と `hello.result.server` の一致確認、および full 側へ `hello {"protocol": "23.3.0"}` 拒否検証（`protocol_mismatch_rejects_23x`）を追加。なお `scripts/live_auto.py` 等が要求する既定 `PROTOCOL` は `scripts/protocol_version.py` が `ProtocolInfo.java` を読むため無変更で `24.0.0` に追従。
5. `src/test/java/club/code2create/mcremote/ProtocolInfoTest.java` (`+16 / -11`)：`24.0.0`、`SERVER_NAME`、`PLUGIN_VERSION`、major 24 互換（`24.0.0`/`24.0.9`）と `23.x`（`23.0.0`〜`23.3.9`）・`22.0.0`・`24.1.0`・`25.0.0` 拒否を検査。
6. `src/test/java/club/code2create/mcremote/PreAuthTransportTest.java` (`+40 / -5`)：実 TCP で `22.0.0`, `23.0.0`, `23.1.0`, `23.2.0`, `23.2.1`, `23.3.0`, `24.1.0`, `25.0.0` への `-32000` / `protocol_mismatch` 応答＋EOF、認証あり `24.0.0`/`24.0.1` と無認証バイパスの `result.protocol`・`result.server` を検査。
7. `src/test/java/club/code2create/mcremote/ChatEventCompatibilityFixtureContractTest.java` (`+3 / -2`)：fixture 側 `23.2.1` 固定と bytes/SHA・33 case 検査を維持し、`hello` 互換判定のみ `assertFalse(ProtocolInfo.isCompatible("23.2.1"))` へ変更。
8. `src/test/java/club/code2create/mcremote/DirectionLightningFixtureContractTest.java` (`+2 / -2`)：fixture 側 `23.1.0` 固定と bytes/SHA・93 case 検査を維持し、`hello` 互換判定のみ `assertFalse(ProtocolInfo.isCompatible("23.1.0"))` へ変更。
9. `src/test/java/club/code2create/mcremote/EntityParticleFixtureContractTest.java` (`+3 / -2`)：fixture 側 `23.2.1` 固定と bytes/SHA 検査を維持し、`hello` 互換判定のみ `assertFalse(ProtocolInfo.isCompatible("23.2.1"))` へ変更（他 fixture test は `isCompatible` を呼ばないため無変更）。

- **Release 本文の材料（`v2321.1.0` からの差分）**：公開済み `v2321.1.0` からは、`2321.2.0` (`2ccf0b1`) で入った 7 項目（`2026-11-15-23212-candidate/materials/RETURN_ja.md` の credential 0600/0700、プレイヤー言語切替、`-32000` error code統一、`out_of_bounds`、`build_range_exceeded`/`block_count_limit_exceeded` 分割 等）＋今回の 3 点（版更新、`hello` `protocol` `24.0.0` による major 23 との互換境界、`hello` 応答の `server` 追加）。

## `hello` の応答例（`server` を含む）と `23.x` 拒否応答

Paper `26.3 #244` 実測 sanitized transcript（`mc-remote-verification-26.3.json`）より（平地 world で `world_constants.y_sea` が `-64` になる点は `2401` で世界定数 key を足す際に扱い、`2400` では変更しない：`e80293c` / `a9bfa379`）。

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "result": {
    "protocol": "24.0.0",
    "mc_version": "26.3",
    "supported_mc_versions": ["1.21.11", "26.3"],
    "world_constants": {"y_sea": -64},
    "catalogHash": "3eaae42e9bcbd5e6ef6a2d1df702b25a878ca3157dcadc58ae29822fe5277663",
    "player": "[REDACTED_UUID]",
    "dimension": "minecraft:overworld",
    "origin": [0, 0, 0],
    "permissions": {"online": true, "offline": true, "buildRange": 1000},
    "server": {"name": "McRemote", "version": "2400.0.0rc1"}
  }
}
```

`23.3.0` を申告した場合（応答後に EOF 切断）：

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "error": {
    "code": -32000,
    "message": "protocol_mismatch",
    "data": {"reason": "protocol_mismatch", "server": "24.0.0", "client_requires": "23.3.0"}
  }
}
```

## テスト・`23.x` 拒否・Mutation 確認

- **実装前 Red**：Java 5 テストファイルだけ先に更新して実行 → `RED_EXIT=1`（`36 tests completed, 16 failed`、`red-before-impl.log`）。
- **Mutation 確認**：`ProtocolInfo.isCompatible` へ一時的に `clientParts[0] == 23` 許容を入れて `ProtocolInfoTest` と `PreAuthTransportTest` を実行 → `MUTATION_EXIT=1`（`17 tests completed, 2 failed`: `PreAuthTransportTest > ... > [2] 23.0.0` と `ProtocolInfoTest`）で確実に落ちることを確認し、直ちに復元（`red-rejection-disabled.log`）。
- **復元後 Green（`d93f5212...`）**：
  - Java 21：`mise exec java@21 -- ./gradlew clean build sqlitePackagingProbe sqliteMissingProviderProbe --console=plain` → `546 tests` / 失敗・スキップ 0、`sqlitePackagingProbe`（`embedded_sqlite_entries=0 status=PASS`）および `sqliteMissingProviderProbe`（`missing_provider=FAIL_CLOSED status=PASS`）PASS（`green-java21-build.log`）。
  - Java 25：`mise exec java@21 -- ./gradlew cleanTest test -PtestJavaVersion=25 --console=plain` → `546 tests` / 失敗・スキップ 0（`green-java25-test.log`）。
  - Python：`python3 -m unittest discover -s scripts -p 'test_*.py' -v` → `49 tests OK`（`python-tests.log`）。
  - Schema v2：`scripts/create_release_manifest.py`＋`release/release-manifest-lock.json` で候補 JAR と `mc-remote-verification-{1.21.11,26.3}.json` から生成・固定 Draft 2020-12 Schema 検証が PASS。

## Paper の自動確認

CI の `mc-remote-2400.0.0rc1.jar` を無変更のまま、一時環境・合成 credential / flat world で起動（`paper-auto.log`。バニラ平地生成の無害な `No key layers in MapLike[{}]` のみ既知除外し他の ERROR/FATAL は 0 件）。runner 初回出力の `minecraft-verification-*.json` は `release_manifest_v2.verification_filename()` の正式アセット名へ改名済み。

| Paper 版 | server JAR SHA-256 | 実行 Java | full pulse | ordinary restart | 記録 |
| --- | --- | --- | --- | --- | --- |
| `1.21.11` `#132` | `5ffef465...` | OpenJDK `21.0.13` LTS | 9 assertions PASS | 4 assertions PASS | `mc-remote-verification-1.21.11.json` |
| `26.3` `#244` | `9601f9a2...` | OpenJDK `25.0.5` LTS | 9 assertions PASS | 4 assertions PASS | `mc-remote-verification-26.3.json` |

- `full`（9）：`authenticated_hello_and_bundled_targets`（`24.0.0`・`server`・対応 MC・dimension・権限）、`resource_catalog`、`structured_block_read_write`、`protocol_mismatch_rejects_23x`（`23.3.0` 拒否）、`bulk_32768_scheduler_and_notification_flush`（＋32,769 の `block_count_limit_exceeded`）、`sign_read_write_style`、`entity_handle_pose_remove`、`event_poll_surface`、`particle_and_chat`。
- `ordinary_restart`（4）：`authenticated_hello_and_bundled_targets`、`resource_catalog`、`structured_block_read_write`、`ordinary_restart_authenticated_read_write`。両起動とも `lifecycle.observations` 全 4 項目 `true`。
- 未検証境界：実クライアント描画・日本語/英語 UI、看板 waxed 実色・操作、Geyser/Bedrock、負荷/MSPT、実 world 移行、`/mcremote pair` 人間操作。

## 公開の手順の案（`11/25` の `2321.2.0` LTS・`2400.0.0rc1` 公開と、`12/1 0:00 JST` の `2400.0.0` 単独公開）

### 1. `11/25〜11/30` の GitHub `Latest` と `manifest.json` の扱い（結論）
- **`11/25〜11/30` の GitHub `Latest` は `v2321.2.0` にする（`Set as the latest release = ON`）**：
  1. **公開環境・利用者導線との整合**：11/25〜30 は `2400.0.0` が未公開（`2400.0.0rc1` は `-beta` 用 pre-release）であり、本番 `sb` / `sb-lts` とも `2321.2.0` が稼働し、公開中の Scratch / Python（`2321.1.0`）も `23.x` 系列で互換がある。`/releases`・`/releases/latest` を参照する利用者に対し、credential 権限修正（PR #16：`0600`/`0700`）等を含む安定版 `v2321.2.0` を `Latest` として示すのが適切である（OFF にすると旧版 `v2321.1.0` が `Latest` に残る）。
  2. **`release.yml` との整合・競合なし**：`.github/workflows/release.yml` は正式版に `--prerelease=false`、`rc1` に `--prerelease --latest=false` を付けるため、11/25 同日に `v2321.2.0`（Latest ON）と `v2400.0.0rc1`（Pre-release ON / Latest OFF）を公開しても `Latest` が奪われない。
  3. **`12/1 0:00 JST` の自動切替**：12/1 は `v2400.0.0` 単独を `Set as the latest release = ON` で公開するため、公開と同時に GitHub の `Latest` が自動で `v2321.2.0` → `v2400.0.0` へ移る（`v2321.0.0` → `v2321.1.0` と同型）。2版同日公開の競合リスクと手動 `--latest=false` 補正が不要になる。
  4. **Release 本文（`2026-11-21-03`）**：`v2321.2.0` 本文には時期依存の「現在の最新版」等の表現を避け、最初から **`2321` 系列の LTS（protocol `23.3.0`）** であることを明記する。これにより 12/1 の `Latest` 移行時も `v2321.2.0` 本文の書き換えが不要になる。
- **`manifest.json` は各 Release 固有・不変とし、`12/1` に `v2321.2.0` 側を変更しない**：
  - 各 Release の正式 5 asset は `manifest.json`（`mc-remote.release-manifest` schema v2）、`mc-remote-<ver>.jar`、`mc-remote-verification-1.21.11.json`、`mc-remote-verification-26.3.json`、`minecraft-targets.json`（title は `McRemote <ver> (Minecraft 1.21.11, 26.3)`）。
  - `create_release_manifest.py` が記録するのは `release_tag`・`source_commit`・JAR bytes/SHA-256・MC 対応宣言と検証 JSON の SHA-256 のみで、**`latest` やチャネル種別の項目は持たない**。したがって `v2321.2.0`（11/25）・`v2400.0.0rc1`（11/25）・`v2400.0.0`（12/1）はそれぞれ自身の不変な `manifest.json` を保持し、12/1 に `v2321.2.0` の `manifest.json` を作り直したり差し替えたりしない（`/releases/latest/download/manifest.json` も GitHub の `Latest` 移動に自動追従する）。
  - なお `release.yml` の `gh release upload` には `--clobber` が無いため、`release.yml` で昇格する場合は Draft に **`mc-remote-verification-{1.21.11,26.3}.json` の 2 本だけ** を事前添付し、JAR / `manifest.json` / `minecraft-targets.json` は `release.yml` に upload させる。

### 2. `11/25` 公開前の前提
- McRemote `2321.2` の人間試験の残り（項目 `4`、`8〜11`：`00-hub/release-gate-notes_ja.md` の `2321.2` 節「人間の試験（McRemote、2026-11-17〜）」）を、`v2321.2.0` 公開前に完了する。

### 3. `11/25` 当日（または事前準備を含む）：`v2321.2.0`（LTS）と `v2400.0.0rc1`（最新版候補）の公開
1. **`v2321.2.0`（LTS、凍結 `2ccf0b1` / artifact `14147053531` / `mc-remote-2321.2.0.jar` `348,720` B `16e927a79ea9b9ae9f1aa544cd5101eb3a6c39228ef9c0da7175853d100703f8`）**：
   - 凍結素材（`2026-11-15-23212-candidate/materials/`）の `minecraft-verification-*.json`（`0bdb5486...` / `2cde971c...`）は中身を変えずに **`mc-remote-verification-1.21.11.json` / `mc-remote-verification-26.3.json`** の名前で用意し、Release 本文に **LTS（`2321` の系列、protocol `23.3.0`）** であることを明記する（`2026-11-21-03`）。
   - **基本経路（合意済み tag CI 昇格・11/28〜29 から前倒し）**：`2ccf0b1aba6008c314abe6df4d19b6fffb60ff58` へ annotated tag `v2321.2.0` を push し、tag `ci.yml` の JAR SHA-256 が凍結 `16e927a79ea9b9ae9f1aa544cd5101eb3a6c39228ef9c0da7175853d100703f8` と全64桁一致することを確認する（同一 bytes のため作り直さないことと同義）。一致すれば Draft `v2321.2.0` へ改名済み検証 JSON 2 本を添付し、`workflow_dispatch (tag=v2321.2.0, dry_run=true)` PASS を確認したうえで、**Pre-release OFF / Set as latest ON** で公開し `release.yml` 完了を待つ。
   - **フォールバック経路（万一 tag CI の JAR SHA が凍結 `16e927a7...` と全桁一致しない場合）**：凍結 `mc-remote-2321.2.0.jar`・`minecraft-targets.json`・改名済み検証 JSON 2 本からローカル `create_release_manifest.py --release-tag v2321.2.0 --source-commit 2ccf0b1aba6008c314abe6df4d19b6fffb60ff58 --schema-version 2 ...` で `manifest.json` を生成し、Draft `v2321.2.0`（Title `McRemote 2321.2.0 (Minecraft 1.21.11, 26.3)`・対応 MC 行あり）へ **5 asset 全て** を添付する。公開時のみ `gh workflow disable release.yml` → **Pre-release OFF / Set as latest ON** で公開 → `gh workflow enable release.yml` とし、凍結物そのままを公開する。
2. **`v2400.0.0rc1`（最新版候補、凍結 `d93f5212d189650cd1c7c7fb2aa14c8a73934fc1`）**：
   - `d93f5212d189650cd1c7c7fb2aa14c8a73934fc1` へ annotated tag `v2400.0.0rc1` を push し、tag `ci.yml` の JAR SHA-256 が `9583b7e9db16e3062cfb8ea5be1c7b5330e1df92eaeea1dd7b2fdb77a75d457a` と全64桁一致することを確認する。
   - Draft `v2400.0.0rc1` へ `mc-remote-verification-1.21.11.json`（`aa4d4807...`）と `mc-remote-verification-26.3.json`（`979c71ad...`）を添付し、`workflow_dispatch (tag=v2400.0.0rc1, dry_run=true)` PASS を確認後、**Pre-release ON / Set as latest OFF** で公開し `release.yml` 完了を待つ。
3. **`11/25` 公開直後の確認と環境反映**：
   - `gh api repos/Naohiro2g/McRemote/releases/latest -q .tag_name` == `v2321.2.0`、および `v2400.0.0rc1` が `isPrerelease=true, isLatest=false` であることを確認する。
   - 両 Release から全 5 asset を再取得して SHA-256 一致（LTS JAR `16e927a7...`、`rc1` JAR `9583b7e9...`）を照合し、あわせて Chrome で両 Release ページから `.jar` / `manifest.json` がブロックされずダウンロードできることを実地確認する。
   - 同日、human owner が有料 GAMEs へ移した `sb` / `sb-lts` に `2321.2.0` を入れ（以後 credential file mode `0600`/`0700` を確認）、Stack が公開 VPS `sb-beta` に `2400.0.0rc1` を入れる。

### 4. `11/28〜29` 下書き準備（`v2400.0.0` のみ）
1. 最後の `rc` と同じソースから `gradle.properties` の `pluginVersion=2400.0.0` のみ変更して CI を通し、Paper `1.21.11 #132`・`26.3 #244` 自動検証を実施して `mc-remote-verification-{1.21.11,26.3}.json` を用意する。
2. 対象 commit へ annotated tag `v2400.0.0` を push し、tag `ci.yml` の JAR SHA-256 が検証済み JAR と全64桁一致することを確認する。
3. Draft Release `v2400.0.0`（Pre-release OFF / Set as latest ON）を作成して `mc-remote-verification-{1.21.11,26.3}.json` の 2 本を添付し、`workflow_dispatch (tag=v2400.0.0, dry_run=true)` PASS と添付 JSON の Chrome ダウンロードを確認して 12/1 まで待機する。

### 5. `12/1 0:00 JST` 当日の公開操作（`v2400.0.0` 単独公開）
1. **Draft `v2400.0.0` を公開**（Pre-release OFF / Set as latest ON。`v2321.2.0` は 11/25 に公開済みのため当日の公開操作はこの 1 本のみ）し、`release.yml` 完了を待つ。
2. **確定チェック**：
   - `gh api repos/Naohiro2g/McRemote/releases/latest -q .tag_name` == `v2400.0.0`（GitHub の `Latest` が `v2321.2.0` から `v2400.0.0` へ自動移行したことの確認）
   - `gh release view v2321.2.0 --repo Naohiro2g/McRemote --json isLatest,isPrerelease` == `false, false`（`v2321.2.0` の全 5 asset・`manifest.json`・本文は無変更のまま保持）
   - `v2400.0.0` から全 5 asset を再取得して JAR / `manifest.json` / 検証 JSON の SHA-256 一致と Chrome ダウンロードを確認し、公開 VPS `sb` の `2400.0.0` 稼働と credential file mode（`0600`/`0700`）確認へつなぐ。

## 未検証の境界と保持

- merge・tag・Release 作成/公開は未実施（coordinator / human owner 判断待ち）。
- 正式 evidence 昇格先案：`14-evidence/artifacts/2026-11-19-mcremote-2400-rc1-candidate/`。
- `materials/UI_TEXT_API_PROPOSAL_ja.md`（`15,005` bytes / SHA-256 `3fda4d252051a3922cb5c0452682f5eb1b05eea076e68943a67e0a79d06d9b99`）は、`2400` 候補の中身とは独立した `2400` 後案として knowledge `f0da89f` の `NOTES` に記録されたため、サウンド拡張と同等の時期に範囲を決めるまで**削除・改変せず保持**する（release close 時も後続へ引継ぎ保持）。
- 捕捉 cleanup：他素材は照合・移管完了まで保持し、release close 時に分類整理する。確認戻り先は McRemote 担当 session。
