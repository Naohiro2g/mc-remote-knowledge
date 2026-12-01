# `2400.0.0rc1` pre-release 公開返却（minecraft-remote-tooling / scratch-editor）

- 実際に読んだ knowledge commit: `cb1441fc864ced6bec939764628b431a15be15d9`
- 依頼票: `00-hub/2400-gate-rc1-release-instructions_ja.md`
- 公開順序: 1. `Naohiro2g/minecraft-remote-tooling` `v2400.0.0rc1` → 2. `Naohiro2g/scratch-editor` `v2400.0.0rc1`
- 既定 branch・PR の状態:
  - `Naohiro2g/minecraft-remote-tooling` `main`: `62f95f4a72db90cdfb2e759150f8488b6a264a49`（不変）、PR #14 `open`
  - `Naohiro2g/scratch-editor` `develop`: `8895313602301cf9561ab9ad9180582db1d5dad1`（不変）、PR #40 `open`

---

## 1. `Naohiro2g/minecraft-remote-tooling` `v2400.0.0rc1`

- annotated tag `v2400.0.0rc1`:
  - tag object SHA: `dacd860be79884db9de5d93eb19175555858001a`
  - target commit SHA: `541e7b3bd3a5653d4a5d2c48f464805782bad9fb`
- Release URL: <https://github.com/Naohiro2g/minecraft-remote-tooling/releases/tag/v2400.0.0rc1>
  - `draft`: `false` / `prerelease`: `true` / `releases/latest`: `v2321.0.0`（変更なし）
- 候補 run / artifact:
  - run ID: `44621700308`（job `135904786419` `Build and test`）
  - Runner Image: `ubuntu-24.04` / Version `20261111.370.1`
  - artifact ID: `14578100932`（ZIP 114,138,899 bytes / `sha256:c85de11b1fde25378dce4f6dfa055348f5e1749ba4fe5c3be72e4452ca523eaf` 一致）
- GHCR（digest 維持転送・未認証 Registry API で照合一致）:
  - `ghcr.io/naohiro2g/mc-remote-bridge:v2400.0.0rc1`
  - OCI index digest: `sha256:d8b7024475c5d1f6a855e1d8be84c2fec7136d6e992cb8464091ebc63a548aa9`（`Docker-Content-Digest` と body SHA-256 ともに完全一致）
- Release asset（凍結値と全桁一致）:

| ファイル名 | bytes | SHA-256 | 凍結値照合 |
| --- | ---: | --- | --- |
| `wirescope-app.zip` | 85,269 | `09a62fc044ccd933614dc6a2cdf5c53b368202d450abd3d66680468b06268a1c` | 一致 |
| `wirescope-app.manifest.json` | 2,339 | `6a2de3d3f4cf9024ffd6d1316347c07a2471eef822262da931ae2314b8709603` | 一致 |
| `bridge.oci.tar` | 114,625,024 | `dcc7360e9362859a9f0a42a6ef2d1e66f021c1ffef04958f65e01d16d64e7161` | 一致 |

---

## 2. `Naohiro2g/scratch-editor` `v2400.0.0rc1`

- annotated tag `v2400.0.0rc1`:
  - tag object SHA: `f859adf147386e58969317e9ea2aa7c86f8702db`
  - target commit SHA: `0ae8af418d095bac734f37bfca35804810ec1cae`
- Release URL: <https://github.com/Naohiro2g/scratch-editor/releases/tag/v2400.0.0rc1>
  - `draft`: `false` / `prerelease`: `true` / `releases/latest`: `v2321.1.0`（変更なし）
- 候補 run / artifact:
  - run ID: `44650257207`（job `136003094607` `candidate`）
  - Runner Image: `ubuntu-24.04` / Version `20261116.376.1`
  - artifact ID: `14590773440`（ZIP 1,385,397,752 bytes / `sha256:76ff9210e5c2ef099ad2e7e594af087114dca5c4fe758284dcf6de579ed0edb5` 一致）
- `mc-remote-images.yml`（workflow ID `312664341`）管理:
  - Release 公開前に `disable`（`disabled_manually` を確認）→ 公開後に `enable`（`active` 復帰を確認）
  - 公開前後の直近 10 run ID 列は完全に同一で、新規再ビルド run 0 件
- GHCR（digest 維持転送・未認証 Registry API で照合一致）:
  - `ghcr.io/naohiro2g/mc-remote-scratch:v2400.0.0rc1`
  - OCI index digest: `sha256:a24be219c79d8fa5273bc0a82df0ec94fcc3da3a2114e5577cde5a3f5d7780a9`（`Docker-Content-Digest` と body SHA-256 ともに完全一致）
- Release asset（8 点すべて凍結値・生成 `manifest.json` と一致）:

| ファイル名 | bytes | SHA-256 | 凍結値照合 |
| --- | ---: | --- | --- |
| `mc-remote-scratch-LAN-2400.0.0rc1-windows-x64.zip` | 264,584,655 | `d49e1bac359d43caa1d2cbd8e31e47dc54cede0923ec7dee25d24821a30f12ea` | 一致 |
| `mc-remote-scratch-LAN-2400.0.0rc1-macos-arm64.zip` | 268,936,322 | `8b1f272835f0e5297fa14e048e8c80f1d60c1267ba1af44d3e5ace227a592834` | 一致 |
| `mc-remote-scratch-LAN-2400.0.0rc1-linux-x64.zip` | 274,192,377 | `35a576583fc0c61729ec044336d4167f8d448b56339db2031417a0e1baad130b` | 一致 |
| `scratch-gui.tar.gz` | 141,185,544 | `04879de729e04ce13d4ef90d139c49b67ffc14977c35dc60f096739ecd867529` | 一致 |
| `contracts.tar.gz` | 2,641 | `ea16b791383b510de93cce8f43c072b5a9c856df7d23217f825af5cda392eb25` | 一致 |
| `wirescope-app.zip` | 85,269 | `09a62fc044ccd933614dc6a2cdf5c53b368202d450abd3d66680468b06268a1c` | 一致 |
| `wirescope-app.manifest.json` | 2,339 | `6a2de3d3f4cf9024ffd6d1316347c07a2471eef822262da931ae2314b8709603` | 一致 |
| `manifest.json` | 2,105 | `6a5cb5956768a00162e786c8a0670547cbf57cb77a1e906a8d4841d912fa497a` | 生成・公開 URL 再取得とも一致 |

- `manifest.json`（v2）と `candidate-manifest.json`（2,676 bytes / `94a0e2bed7fa8c5a52632c3ba9e5dc8ca6d6ef834b8edb9d2484db1710adc7c3`）との差分（[MANIFEST_DIFF.json](MANIFEST_DIFF.json)）:
  - `schema`: `mc-remote.candidate-manifest` (`schema_version: 1`) → `mc-remote.release-manifest` (`schema_version: 2`)
  - メタデータ: `version` / `source` / `tooling` → `release_tag` (`v2400.0.0rc1`)・`source_commit` (`0ae8af418d095bac734f37bfca35804810ec1cae`)
  - `scratch` / `bridge`: `kind: "oci-archive"`（`file`/`bytes`/`sha256`/`digest`）→ `kind: "oci"`（`locator` + `digest`）
  - `wirescope` / `wirescope-manifest` / `contracts` / `scratch-local`: `kind: "file"` → `kind: "https-file"`（`file`/`bytes`/`sha256` 同一）
  - `scratch-gui.tar.gz`: `candidate-manifest.json` には `role: "scratch-gui"` で収録。Release asset には添付済みだが、`scripts/build-mcremote-release-manifest.mjs` の公開 v2 manifest `artifacts` には含まれない。
