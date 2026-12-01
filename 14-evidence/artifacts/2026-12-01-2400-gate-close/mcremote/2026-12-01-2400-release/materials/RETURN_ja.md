# McRemote `v2400.0.0` 正式公開返却

- **実際に読んだ knowledge commit**：`863f19c305b4f9057af11993ca6845cfaafccf31`（リモート `main` 一致確認済み）
- **実読文書**：`00-hub/release-gate-notes_ja.md`（「最後のgo（2026-11-30）」）、`00-hub/2400-gate-candidate-instructions_ja.md`（「McRemote」「最後の候補」2026-11-29 段落）
- **Release**：
  - URL：<https://github.com/Naohiro2g/McRemote/releases/tag/v2400.0.0>
  - GitHub Release ID：`462037029`
  - Title：`McRemote 2400.0.0 (Minecraft 1.21.11, 26.3)`
  - `draft`：`false` / `prerelease`：`false`
  - `published_at`：`2026-11-30T15:03:16Z`（2026-12-01T00:03:16+09:00）
  - **GitHub `Latest`**：`v2400.0.0`（ID `462037029`）へ移行確認済み
- **tag**：`v2400.0.0`（annotated object `e8229273b78aa60122c57bbf9dccf398b8bf3e2a` → `551014fc307167f598fe2c21975c318e0c4f7b76`、`release/2400.0.0`）

## 1. 公開の run

- **workflow**：`release.yml`（`event=release` / `published`）
- **run**：<https://github.com/Naohiro2g/McRemote/actions/runs/46445835140>（run ID `46445835140`, `head_branch=v2400.0.0`, `head_sha=551014fc307167f598fe2c21975c318e0c4f7b76`, `conclusion=success`）
- **job**：`promote`（`141942884921`）、Runner Image `ubuntu-24.04` / `20261122.23.1`、`conclusion=success`
- tag CI `46164505161` の artifact `15270344733` から無再ビルドで `mc-remote-2400.0.0.jar`・`minecraft-targets.json`・`manifest.json` を昇格・添付完了。

## 2. 公開済み 5 asset の実測 bytes と SHA-256（再ダウンロード照合済み）

| Asset | Bytes | SHA-256 | 凍結値との照合 |
| --- | ---: | --- | --- |
| `mc-remote-2400.0.0.jar` | 349,791 | `edd4ea797660af21873e89bc6d69a2281f839c5796c837d1eb01b3111e52b9fc` | 全 64 桁一致 |
| `minecraft-targets.json` | 126 | `8e830732decd6bcde13f91eb6c071d062ba6993342a7edb52e6ea543b9e0c361` | 全 64 桁一致 |
| `mc-remote-verification-1.21.11.json` | 63,249 | `bbbad89163c0a055a8232a27b605fe4598badc0846ef1b3327567f3c75fa56eb` | 全 64 桁一致 |
| `mc-remote-verification-26.3.json` | 63,228 | `0fbd9aac59c44a0aac55b00ba07266822e873deaef5c19f72d625b1ad5418b93` | 全 64 桁一致 |
| `manifest.json` | 1,755 | `bee40ef9bb26d724c291b79f947da115b300be1af25e5bf4b61554e1be864ac6` | `release.yml` 生成・schema v2 検証済 |

## 3. `manifest.json` の中の JAR の値と主項目

- `schema`：`"mc-remote.release-manifest"`（`schema_version: 2`）
- `release_tag`：`"v2400.0.0"`
- `source_commit`：`"551014fc307167f598fe2c21975c318e0c4f7b76"`
- `artifacts[0]`（JAR の値）：
  - `role`：`"jar"`
  - `kind`：`"https-file"`
  - `file`：`"mc-remote-2400.0.0.jar"`
  - `sha256`：`"edd4ea797660af21873e89bc6d69a2281f839c5796c837d1eb01b3111e52b9fc"`
  - `bytes`：`349791`
- `minecraft_compatibility`：`1.21.11`（Paper `#132`, Java `21.0.13`, `PASS`, `bbbad891...`）および `26.3`（Paper `#244`, Java `25.0.5`, `PASS`, `0fbd9aac...`）

## 4. `Latest` と既存 Release の状態

- **`releases/latest`**：`v2400.0.0`（ID `462037029`、`draft=false`, `prerelease=false`）
- **`v2321.2.0`（LTS）の残存確認**：ID `458646152`、`draft=false`, `prerelease=false`、`published_at=2026-11-25T21:05:45Z`、全 5 asset（`mc-remote-2321.2.0.jar` `348,720` B / `16e927a79ea9b9ae9f1aa544cd5101eb3a6c39228ef9c0da7175853d100703f8`、`manifest.json` `1,755` B / `8fde706918d8d638f6674eabe36d7e5797759a265b2ed61aeded2384e4e24977` 等）が不変のまま残存
- **`v2400.0.0rc1`**：ID `458036605`、`draft=false`, `prerelease=true`、全 5 asset 残存
- **手元 `main@082df43` の未 commit 14 ファイル**：無変更のまま維持

## 5. うまく行かなかったところ

- なし（Draft 公開、`release.yml` 実行、5 asset 再取得照合、`Latest` 移行、`v2321.2.0` 残存のすべてが想定どおり完了）。

## 6. Release gate 確認票

```markdown
## Release gate 確認票

- 対象 repo: Naohiro2g/McRemote
- 対象 branch/commit: `v2400.0.0` (tag object `e8229273b78aa60122c57bbf9dccf398b8bf3e2a` → `551014fc307167f598fe2c21975c318e0c4f7b76`, `release/2400.0.0`, Draft PR #23 未 merge)
- release / channel: `2400.0.0`（公開済み、`Latest`）
- gate coordinator: knowledge 担当 session（Claude Code）
- human release owner: プロジェクトオーナー
- current phase: `2400.0.0` 公開および公開後 5 asset 照合完了（release close 前）
- contract maturity / required test tier: release published（`release.yml` 完了・全 5 asset 再取得照合 PASS）
- knowledge contract path: `00-hub/release-gate-notes_ja.md`, `00-hub/2400-gate-candidate-instructions_ja.md`
- knowledge contract commit: `863f19c305b4f9057af11993ca6845cfaafccf31`
- gate manifest identity: `v2400.0.0` / `manifest.json` (`1,755` B, `bee40ef9bb26d724c291b79f947da115b300be1af25e5bf4b61554e1be864ac6`)
- change cone: Draft Release ID `462037029` の公開および `release.yml` による 3 asset 添付のみ
- reused PASS / rationale: `551014fc307167f598fe2c21975c318e0c4f7b76` の tag CI `46164505161` と Paper 検証記録 2 本は不変のため昇格
- exact compatibility set / freeze status: `2400-set-2` 凍結済み
- target deployment / profile / lock: 該当なし（McRemote repo 担当、shared 環境未操作）
- authorized next action: 12 月 1 日 0 時（JST）の `v2400.0.0` 公開と公開後照合完了。coordinator 照合および release close 指示待ち
- test class: `release.yml` 実行 + 公開済み 5 asset 再取得 SHA-256 照合
- 実行した command / 手順:
  - `gh api -X PATCH repos/Naohiro2g/McRemote/releases/462037029 -F draft=false -F prerelease=false -f make_latest=true`
  - `gh run watch 46445835140 --repo Naohiro2g/McRemote --exit-status`
  - `gh release download v2400.0.0 --repo Naohiro2g/McRemote` で全 5 asset 再取得・SHA-256 計測、`releases/latest` と `v2321.2.0` 確認
- 結果:
  - `release.yml` run `46445835140` (`promote` `141942884921`, `ubuntu-24.04` `20261122.23.1`) `success`
  - `mc-remote-2400.0.0.jar` (`349,791` B, `edd4ea79...`) 含む全 5 asset 照合 PASS
  - `Latest == v2400.0.0`、`v2321.2.0`（`458646152`）残存確認
- evidence record / artifact: `handoff-materials/2026-12-01-2400-release/materials/`（ローカル手元、gitignore 済み）
- 未検証の境界: `release/2400.0.0` の `main` への統合可否・PR #22 / #23 の扱い・`handoff-materials/` の release close 整理（release close フェーズ待ち）
- security / compatibility / rollback の確認: `v2321.2.0`（LTS）および `v2400.0.0rc1` 残存、手元 `main@082df43` 未 commit 14 ファイル無変更
- 判定を求める事項:
  1. 公開済み `v2400.0.0`（5 asset・`manifest.json`・`Latest`）の coordinator 照合および release close の指示（`release/2400.0.0` / PR #22 / PR #23 の扱いを含む）
```
