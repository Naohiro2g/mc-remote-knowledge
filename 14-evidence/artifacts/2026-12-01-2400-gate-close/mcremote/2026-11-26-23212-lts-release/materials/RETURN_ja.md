# McRemote `v2321.2.0`（LTS）公開返却

- **実際に読んだ knowledge commit**：
  - 公開指示票：`cb1441fc864ced6bec939764628b431a15be15d9`（`00-hub/2400-gate-rc1-release-instructions_ja.md`「共通」「McRemote > `v2321.2.0`（LTS）」）
  - 最新 main（人間試験 8〜11 完了確認）：`31c5ed99964c7539cc84462d113289f42c2baf71`
- **tag**：`v2321.2.0`（annotated）
  - annotated tag object SHA：`8dad5fb62acbfc070bb3cfd79afba1ad6c447bad`
  - peeled commit SHA：`2ccf0b1aba6008c314abe6df4d19b6fffb60ff58`（`release/2321.2.0`、`main@5fca9f21e2fd2cd1579a350dcba74c85a199e610` の祖先）
- **既定 branch・PR・他 Release の状態**：
  - `main`：`5fca9f21e2fd2cd1579a350dcba74c85a199e610`（未変更）
  - PR #22：`OPEN`（`headRefOid=d93f5212d189650cd1c7c7fb2aa14c8a73934fc1`、未 merge・未編集）
  - `v2400.0.0rc1`：`isPrerelease=true`, `isDraft=false`（変更なし）
- **Release**：
  - URL：https://github.com/Naohiro2g/McRemote/releases/tag/v2321.2.0
  - title：`McRemote 2321.2.0 (Minecraft 1.21.11, 26.3)`
  - `isPrerelease`：`false`、`isDraft`：`false`
  - `publishedAt`：`2026-11-25T21:05:45Z`
  - GitHub `Latest`：`v2321.2.0`
- **採用経路**：tag CI 再現一致（Path A：`release.yml` による昇格）

## Workflow 実行と Runner Image

1. **Tag push `ci.yml`**：run ID `45699684849`（https://github.com/Naohiro2g/McRemote/actions/runs/45699684849、`head_sha=2ccf0b1aba6008c314abe6df4d19b6fffb60ff58`、全 7 job `success`）
   - `Credentials (ubuntu-24.04, Java 25)` (`139506190603`): `Image: ubuntu-24.04` / `Version: 20261122.23.1`
   - `Credentials (ubuntu-24.04, Java 21)` (`139506191129`): `Image: ubuntu-24.04` / `Version: 20261116.133.1`
   - `Credentials (macos-26, Java 21)` (`139506190777`): `Image: macos-26-arm64` / `Version: 20261117.0516.1`
   - `Credentials (macos-26, Java 25)` (`139506190950`): `Image: macos-26-arm64` / `Version: 20261117.0516.1`
   - `Credentials (windows-2025-vs2026, Java 25)` (`139506190899`): `Image: windows-2025-vs2026` / `Version: 20261123.321.1`
   - `Credentials (windows-2025-vs2026, Java 21)` (`139506190926`): `Image: windows-2025-vs2026` / `Version: 20261116.315.1`
   - `build-only` (`139507437007`): `Image: ubuntu-24.04` / `Version: 20261116.133.1`
2. **`release.yml` (`workflow_dispatch`, `dry_run=true`)**：run ID `45700536115`（https://github.com/Naohiro2g/McRemote/actions/runs/45700536115、`success`）
   - `promote` (`139509151531`): `Image: ubuntu-24.04` / `Version: 20261122.23.1`
3. **`release.yml` (`release: published`)**：run ID `45701142549`（https://github.com/Naohiro2g/McRemote/actions/runs/45701142549、`headBranch=v2321.2.0`、`headSha=2ccf0b1aba6008c314abe6df4d19b6fffb60ff58`、`success`）
   - `promote` (`139511225266`): `Image: ubuntu-24.04` / `Version: 20261116.376.1`

## 公開済み Asset 一覧と凍結値照合結果（再取得実測）

| Asset | Bytes | SHA-256 | 凍結値との照合 |
| --- | ---: | --- | --- |
| `mc-remote-2321.2.0.jar` | 348,720 | `16e927a79ea9b9ae9f1aa544cd5101eb3a6c39228ef9c0da7175853d100703f8` | 全桁一致（tag CI artifact・公開 Release 双方） |
| `minecraft-targets.json` | 126 | `8e830732decd6bcde13f91eb6c071d062ba6993342a7edb52e6ea543b9e0c361` | 全桁一致（tag CI artifact・公開 Release 双方） |
| `mc-remote-verification-1.21.11.json` | 62,489 | `0bdb54863290c01245d1e26e79917d73e637c0f327cf2efa8748484446bb2923` | 全桁一致（改名のみ・中身不変） |
| `mc-remote-verification-26.3.json` | 62,468 | `2cde971c76fb6a850082a4715499d2be06ec0207d3ba397d2a20cbeac7c321da` | 全桁一致（改名のみ・中身不変） |
| `manifest.json` | 1,755 | `8fde706918d8d638f6674eabe36d7e5797759a265b2ed61aeded2384e4e24977` | `release.yml` により生成・schema v2 検証済 |

- **`manifest.json` 主項目**：
  - `schema`: `"mc-remote.release-manifest"` (`schema_version: 2`)
  - `release_tag`: `"v2321.2.0"`
  - `source_commit`: `"2ccf0b1aba6008c314abe6df4d19b6fffb60ff58"`
  - `artifacts[0]`: `file="mc-remote-2321.2.0.jar"`, `bytes=348720`, `sha256="16e927a79ea9b9ae9f1aa544cd5101eb3a6c39228ef9c0da7175853d100703f8"`
  - `minecraft_compatibility.verifications`: `1.21.11` (`#132`, PASS) / `26.3` (`#244`, PASS)
