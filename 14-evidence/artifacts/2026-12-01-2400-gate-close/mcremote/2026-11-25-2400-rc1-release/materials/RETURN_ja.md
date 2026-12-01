# McRemote `v2400.0.0rc1` Pre-release 公開返却

- **実際に読んだ knowledge commit**：`cb1441fc864ced6bec939764628b431a15be15d9`（`00-hub/2400-gate-rc1-release-instructions_ja.md`「共通」「McRemote > `v2400.0.0rc1`」および `00-hub/release-gate-notes_ja.md`「凍結する exact set（2026-11-25、`2400-set-1`）」）
- **tag**：`v2400.0.0rc1`（annotated）
  - annotated tag object SHA：`68d7c3c95e70de0e44e53b6fcd2802611a3fa4d7`
  - peeled commit SHA：`d93f5212d189650cd1c7c7fb2aa14c8a73934fc1`（`release/2400.0.0rc1`、PR #22）
- **既定 branch・PR の状態**：
  - `main`：`5fca9f21e2fd2cd1579a350dcba74c85a199e610`（未変更）
  - PR #22：`OPEN`（`headRefOid=d93f5212d189650cd1c7c7fb2aa14c8a73934fc1`、未 merge・未編集）
- **Release**：
  - URL：https://github.com/Naohiro2g/McRemote/releases/tag/v2400.0.0rc1
  - title：`McRemote 2400.0.0rc1 (Minecraft 1.21.11, 26.3)`
  - `isPrerelease`：`true`、`isDraft`：`false`
  - `publishedAt`：`2026-11-25T11:48:34Z`
  - GitHub `Latest`：`v2321.1.0`（変更なし）
- **`v2321.2.0`（LTS）**：未着手（人間試験 8〜11 完了および human owner の開始連絡待ち）

## Workflow 実行と Runner Image

1. **Tag push `ci.yml`**：run ID `45600673395`（https://github.com/Naohiro2g/McRemote/actions/runs/45600673395、`head_sha=d93f5212d189650cd1c7c7fb2aa14c8a73934fc1`、全 7 job `success`）
   - `Credentials (windows-2025-vs2026, Java 25)` (`139158446178`): `Image: windows-2025-vs2026` / `Version: 20261116.315.1`
   - `Credentials (windows-2025-vs2026, Java 21)` (`139158446663`): `Image: windows-2025-vs2026` / `Version: 20261116.315.1`
   - `Credentials (macos-26, Java 21)` (`139158446535`): `Image: macos-26-arm64` / `Version: 20261117.0516.1`
   - `Credentials (macos-26, Java 25)` (`139158446650`): `Image: macos-26-arm64` / `Version: 20261117.0516.1`
   - `Credentials (ubuntu-24.04, Java 25)` (`139158446606`): `Image: ubuntu-24.04` / `Version: 20261116.133.1`
   - `Credentials (ubuntu-24.04, Java 21)` (`139158446686`): `Image: ubuntu-24.04` / `Version: 20261116.133.1`
   - `build-only` (`139164576251`): `Image: ubuntu-24.04` / `Version: 20261116.133.1`
2. **`release.yml` (`workflow_dispatch`, `dry_run=true`)**：run ID `45607332882`（https://github.com/Naohiro2g/McRemote/actions/runs/45607332882、`success`）
   - `promote` (`139181501564`): `Image: ubuntu-24.04` / `Version: 20261116.376.1`
3. **`release.yml` (`release: published`)**：run ID `45607855766`（https://github.com/Naohiro2g/McRemote/actions/runs/45607855766、`headBranch=v2400.0.0rc1`、`headSha=d93f5212d189650cd1c7c7fb2aa14c8a73934fc1`、`success`）
   - `promote` (`139183299469`): `Image: ubuntu-24.04` / `Version: 20261116.133.1`

## 公開済み Asset 一覧と凍結値照合結果（再取得実測）

| Asset | Bytes | SHA-256 | 凍結値との照合 |
| --- | ---: | --- | --- |
| `mc-remote-2400.0.0rc1.jar` | 349,793 | `9583b7e9db16e3062cfb8ea5be1c7b5330e1df92eaeea1dd7b2fdb77a75d457a` | 全桁一致（tag CI artifact・公開 Release 双方） |
| `minecraft-targets.json` | 126 | `8e830732decd6bcde13f91eb6c071d062ba6993342a7edb52e6ea543b9e0c361` | 全桁一致（tag CI artifact・公開 Release 双方） |
| `mc-remote-verification-1.21.11.json` | 63,255 | `aa4d4807dff3d90295363edcd592a6dfc3ac0cd1ce86fb47a6cb1115e868fb2e` | 全桁一致 |
| `mc-remote-verification-26.3.json` | 63,234 | `979c71adeda625a687fd7040cb11d1e39a359f0d99fe3cf8d6a82df9327337dd` | 全桁一致 |
| `manifest.json` | 1,761 | `fa168391b4d38814b9f21240ee6a22f763497f32e85449c2f132ca319f7819b4` | `release.yml` により生成・schema v2 検証済 |

- **`manifest.json` 主項目**：
  - `schema`: `"mc-remote.release-manifest"` (`schema_version: 2`)
  - `release_tag`: `"v2400.0.0rc1"`
  - `source_commit`: `"d93f5212d189650cd1c7c7fb2aa14c8a73934fc1"`
  - `artifacts[0]`: `file="mc-remote-2400.0.0rc1.jar"`, `bytes=349793`, `sha256="9583b7e9db16e3062cfb8ea5be1c7b5330e1df92eaeea1dd7b2fdb77a75d457a"`
  - `minecraft_compatibility.verifications`: `1.21.11` (`#132`, PASS) / `26.3` (`#244`, PASS)
