# McRemote `v2400.0.0` annotated tag・Draft Release・`release.yml` dry run 返却

- **実際に読んだ knowledge commit**：`37beb616a96ec8233b077481d7943835bb173e99`（リモート `main` 一致確認済み）
- **実読文書**：`00-hub/2400-gate-candidate-instructions_ja.md`（「McRemote」「最後の候補（2026-11-28に足した）」）、`00-hub/release-gate-notes_ja.md`（「最後の候補の照合（2026-11-28〜）」）
- **tag**：`v2400.0.0`（annotated）
  - tag object SHA：`e8229273b78aa60122c57bbf9dccf398b8bf3e2a`
  - peeled commit SHA：`551014fc307167f598fe2c21975c318e0c4f7b76`（`release/2400.0.0`、Draft PR #23）
- **採用経路**：tag CI 凍結値全桁一致（Path A：`release.yml` 昇格経路）
- **維持した既存状態**：
  - Draft Release `v2400.0.0` は未公開（`isDraft=true`, `isPrerelease=false`）
  - GitHub `Latest`：`v2321.2.0` のまま
  - `v2400.0.0rc1`（`isPrerelease=true, isDraft=false`、tag object `68d7c3c95e70de0e44e53b6fcd2802611a3fa4d7` → `d93f5212d189650cd1c7c7fb2aa14c8a73934fc1`）・`v2321.2.0`（`isPrerelease=false, isDraft=false`、tag object `8dad5fb62acbfc070bb3cfd79afba1ad6c447bad` → `2ccf0b1aba6008c314abe6df4d19b6fffb60ff58`）は無変更
  - `origin/main`（`5fca9f21e2fd2cd1579a350dcba74c85a199e610`）、PR #22 / #23（ともに open・未 merge）、手元 `main@082df43145b4a5bfe5854a3985a82c936ed0ce76` の未 commit 14 ファイルは無変更

## 1. Tag push `ci.yml` と凍結値照合

- **run**：<https://github.com/Naohiro2g/McRemote/actions/runs/46164505161>（`event=push`, `head_branch=v2400.0.0`, `head_sha=551014fc307167f598fe2c21975c318e0c4f7b76`, `conclusion=success`, 全 7 job `success`）
  - `Credentials (windows-2025-vs2026, Java 25)` (`141038942812`)：`windows-2025-vs2026` / `20261123.321.1`
  - `Credentials (windows-2025-vs2026, Java 21)` (`141038942999`)：`windows-2025-vs2026` / `20261123.321.1`
  - `Credentials (macos-26, Java 21)` (`141038943023`)：`macos-26-arm64` / `20261123.0526.1`
  - `Credentials (macos-26, Java 25)` (`141038943054`)：`macos-26-arm64` / `20261123.0526.1`
  - `Credentials (ubuntu-24.04, Java 21)` (`141038943047`)：`ubuntu-24.04` / `20261122.23.1`
  - `Credentials (ubuntu-24.04, Java 25)` (`141038943052`)：`ubuntu-24.04` / `20261122.23.1`
  - `build-only` (`141039471679`)：`ubuntu-24.04` / `20261122.23.1`
- **artifact**：`mc-remote-candidate` ID `15270344733`（ZIP `326,798` bytes、digest `sha256:9e22345cac7aa76bd3ef222f84cf8315422869f8d467a4f29ba65306df81ef31`、expires `2027-02-26T16:19:08Z`）
- **展開実測と凍結値照合**：
  - `source-commit.txt`：`551014fc307167f598fe2c21975c318e0c4f7b76`（一致）
  - `SHA256SUMS`：`mc-remote-2400.0.0.jar: OK`
  - `mc-remote-2400.0.0.jar`：`349,791` bytes、SHA-256 `edd4ea797660af21873e89bc6d69a2281f839c5796c837d1eb01b3111e52b9fc`（**凍結値と全 64 桁一致**）
  - `minecraft-targets.json`：`126` bytes、SHA-256 `8e830732decd6bcde13f91eb6c071d062ba6993342a7edb52e6ea543b9e0c361`（**凍結値と全 64 桁一致**）

## 2. Draft Release と添付ファイル（再取得実測済み）

- **下書き URL**：<https://github.com/Naohiro2g/McRemote/releases/tag/untagged-f98369decf991fad448f>（GitHub ID `RE_kwDOOJBOqs4biiAl`）
- **Title**：`McRemote 2400.0.0 (Minecraft 1.21.11, 26.3)`
- **状態**：`isDraft=true`、`isPrerelease=false`
- **添付ファイル（2 本・再ダウンロード実測値）**：
  - `mc-remote-verification-1.21.11.json`：`63,249` bytes、SHA-256 `bbbad89163c0a055a8232a27b605fe4598badc0846ef1b3327567f3c75fa56eb`（凍結値と全 64 桁一致）
  - `mc-remote-verification-26.3.json`：`63,228` bytes、SHA-256 `0fbd9aac59c44a0aac55b00ba07266822e873deaef5c19f72d625b1ad5418b93`（凍結値と全 64 桁一致）

## 3. `release.yml` dry run 結果

- **run**：<https://github.com/Naohiro2g/McRemote/actions/runs/46219291791>（`workflow_dispatch`, `head_branch=main`, `head_sha=5fca9f21e2fd2cd1579a350dcba74c85a199e610`, `tag=v2400.0.0`, `dry_run=true`, `conclusion=success`）
- **job**：`promote` (`141210228665`)、Runner Image `ubuntu-24.04` / `20261122.23.1`
- **検証ログ要点（`dry-run.log`）**：
  - `tag v2400.0.0 -> 551014fc307167f598fe2c21975c318e0c4f7b76`
  - `candidate run 46164505161` を自動選択・展開・`SHA256SUMS` 検証 PASS
  - Schema v2 `manifest.json` 生成・検証 PASS（`release_tag="v2400.0.0"`, `source_commit="551014fc307167f598fe2c21975c318e0c4f7b76"`, JAR `edd4ea79...`, targets `8e830732...`, verification `bbbad891...` / `0fbd9aac...`）
  - `dry run: would run gh release edit v2400.0.0 --title "McRemote 2400.0.0 (Minecraft 1.21.11, 26.3)" --prerelease=false --notes-file candidate/release-body.md`
  - `dry run: would upload candidate/mc-remote-2400.0.0.jar candidate/manifest.json candidate/minecraft-targets.json (verification records already present on this Release)`
- **dry run 後確認**：Draft Release `isDraft=true` / `isPrerelease=false` / 添付 2 ファイル維持、GitHub `Latest` == `v2321.2.0` 維持。

## 4. Release gate 確認票

```markdown
## Release gate 確認票

- 対象 repo: Naohiro2g/McRemote
- 対象 branch/commit: `v2400.0.0` (tag object `e8229273b78aa60122c57bbf9dccf398b8bf3e2a` → `551014fc307167f598fe2c21975c318e0c4f7b76`, `release/2400.0.0`, Draft PR #23)
- release / channel: `2400.0.0`（12 月 1 日 0 時公開予定、現在 Draft Release 待機）
- gate coordinator: knowledge 担当 session（Claude Code）
- human release owner: プロジェクトオーナー
- current phase: `2400.0.0` 最終候補凍結後の tag 作成・tag CI 照合・Draft Release 作成・`release.yml` dry run 完了（公開前待機）
- contract maturity / required test tier: release candidate → final release prep（tag CI 全 7 job、凍結 JAR 全桁一致、`release.yml` dry run PASS）
- knowledge contract path: `00-hub/2400-gate-candidate-instructions_ja.md`, `00-hub/release-gate-notes_ja.md`
- knowledge contract commit: `37beb616a96ec8233b077481d7943835bb173e99`
- gate manifest identity: 凍結済み `551014fc307167f598fe2c21975c318e0c4f7b76` / `mc-remote-2400.0.0.jar` (`349,791` B, `edd4ea797660af21873e89bc6d69a2281f839c5796c837d1eb01b3111e52b9fc`)
- change cone: tag・Draft Release 作成のみ（コード変更なし）
- reused PASS / rationale: `551014fc307167f598fe2c21975c318e0c4f7b76` の unit/probe/Paper 検証は変更なしのため再利用（`mc-remote-verification-{1.21.11,26.3}.json`）
- exact compatibility set / freeze status: McRemote `551014fc307167f598fe2c21975c318e0c4f7b76` 凍結済み
- target deployment / profile / lock: 該当なし（McRemote repo 担当、shared 環境未操作）
- authorized next action: annotated tag `v2400.0.0`・tag CI 照合・Draft Release 作成・`release.yml` dry run 完了。12/1 公開操作の許可待ち
- test class: tag CI build + `release.yml` `dry_run=true`
- 実行した command / 手順:
  - `git tag -a v2400.0.0 551014fc307167f598fe2c21975c318e0c4f7b76 -m "McRemote 2400.0.0"` & `git push origin v2400.0.0`
  - tag push `ci.yml` (`46164505161`) の完了待機・artifact `15270344733` 展開照合
  - `gh release create v2400.0.0 --draft` で検証記録 2 本を添付し、`gh release download` で再取得照合
  - `gh workflow run release.yml --ref main -f tag=v2400.0.0 -f dry_run=true` (`46219291791`)
- 結果:
  - tag CI `46164505161`：全 7 job `success`、JAR・`minecraft-targets.json` とも凍結値と全 64 桁一致
  - Draft Release：`isDraft=true`, `isPrerelease=false`、検証記録 2 本再取得一致
  - `release.yml` dry run `46219291791`：`success`（schema v2 `manifest.json` 検証 PASS、Draft・`Latest=v2321.2.0` 不変）
- evidence record / artifact: `handoff-materials/2026-11-28-2400-draft-release/materials/`（ローカル手元、gitignore 済み）
- 未検証の境界: Draft 添付ファイルのブラウザ（Chrome）ダウンロード実地確認、12 月 1 日 0 時の Draft 公開および `release: [published]` 昇格・公開後 5 asset 照合
- security / compatibility / rollback の確認: `v2400.0.0rc1` / `v2321.2.0` / `Latest` / `main` / 手元未 commit 14 ファイル無変更
- 判定を求める事項:
  1. `v2400.0.0` の tag CI 照合・Draft Release・`release.yml` dry run の確認、および 12 月 1 日公開に向けた次の指示
```
