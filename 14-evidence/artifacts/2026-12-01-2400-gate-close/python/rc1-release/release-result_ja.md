# Python 2400.0.0rc1 公開の返却（PyPI.org 承認待ち）

- 実際に読んだ knowledge commit: `cb1441fc864ced6bec939764628b431a15be15d9`
- knowledge contract path: `00-hub/2400-gate-rc1-release-instructions_ja.md`（「共通」「Python client」）
- 開始の許可: human owner の指示（2026-11-25）により実行。
- この票は Python 担当の実施結果と事実報告です。横断 gate の最終判定は coordinator が行います。

## 共通・Python の返却項目

- repo: `Naohiro2g/minecraft-remote-api`
- 既定 branch (`main`): `70be7410b453bc56e92e4c588e07a54af3cb1e51`（変更なし、PR #17 は `OPEN` のまま維持）
- 対象 branch / source commit: `agent/python-2400-rc1` @ `d0aae0092ee44400b44b56087ec7f9eb49ef8dac`
- tag: `v2400.0.0rc1`（annotated）
- annotated tag object SHA: `cc67fa907cf69a846a1820d78435c180e3bef2fe`
- tag が指す commit SHA: `d0aae0092ee44400b44b56087ec7f9eb49ef8dac`
- Release URL: <https://github.com/Naohiro2g/minecraft-remote-api/releases/tag/v2400.0.0rc1>
- Release ID: `458032236`
- Release title: `minecraft-remote-api 2400.0.0rc1`
- 公開時刻: `2026-11-25T11:40:55Z`（`2026-11-25 20:40:55 JST`）
- 公開フラグ: `prerelease=true`、`draft=false`、GitHub の `Latest` は `v2321.1.0` のまま維持
- PyPI.org: [run 45606692264](https://github.com/Naohiro2g/minecraft-remote-api/actions/runs/45606692264) の `publish-pypi`（job `139179460706`）が environment `pypi` の **承認待ち (`waiting`)**。agent は承認していません。coordinator による GitHub Release asset 照合の後に human owner が承認します。

### Run と Runner Image

各 job ログの `Runner Image` グループから取得（`Runner Image Provisioner` と区別）。

| run / job | run ID | job ID | 状態 | Runner Image | Version |
| --- | --- | --- | --- | --- | --- |
| 凍結候補 CI / `build-candidate` | `44486884399` | `135432649180` | `completed` (`success`) | `ubuntu-24.04` | `20261111.127.1` |
| 公開 / `promote` | `45606692264` | `139179280804` | `completed` (`success`) | `ubuntu-24.04` | `20261116.376.1` |
| 公開 / `prepare-publication` | `45606692264` | `139179385988` | `completed` (`success`) | `ubuntu-24.04` | `20261116.376.1` |
| 公開 / `publish-testpypi` | `45606692264` | `139179460586` | `completed` (`success`) | `ubuntu-24.04` | `20261116.133.1` |
| 公開 / `publish-pypi` | `45606692264` | `139179460706` | `waiting`（承認待ち） | 未割当 | 未割当 |

### 公開 asset と凍結値との照合

公開された GitHub Release から 3 asset を再ダウンロードし、ローカル計算の bytes・SHA-256、GitHub API の digest、および凍結値と全桁照合しました。

| file | bytes | SHA-256 | 凍結値との照合 |
| --- | ---: | --- | --- |
| `minecraft_remote_api-2400.0.0rc1-py3-none-any.whl` | `196,455` | `1e54fa253a397ffd4cfef6ba623260386b2414d3543dcbbc1246e1061bf71dc2` | PASS |
| `minecraft_remote_api-2400.0.0rc1.tar.gz` | `190,594` | `1ab6f8c5e43bf1eb50d172572462156141ee0f79877f1b0e921c2e838955e426` | PASS |
| `manifest.json` | `684` | `6f8b9e748fbc8704ac8d9d4fb330f388a0a4772e9f98dd1de16f19e7f68c2a63` | PASS（`release_tag` のみ差分） |

- 凍結元: CI `44486884399` / artifact `14510823109`（`sha256:5625636a3055b213446a14b8e8853cec3ef53f2701549e0b370311384388678f`）
- 候補の `manifest.json`（`674 bytes` / `4a2c86b5d798ac507044b8a14b249cdff12618f7506e13abb28c3c5f8a37804f`）と公開 `manifest.json` を JSON で比較し、差分が **`release_tag: null -> "v2400.0.0rc1"` のみ**であることを確認しました。

### TestPyPI 公開照合

`release: published` による通常 run で `publish-testpypi` が完了したため、<https://test.pypi.org/pypi/minecraft-remote-api/2400.0.0rc1/json> を取得して照合しました。

| file | bytes | SHA-256 | yanked |
| --- | ---: | --- | --- |
| `minecraft_remote_api-2400.0.0rc1-py3-none-any.whl` | `196,455` | `1e54fa253a397ffd4cfef6ba623260386b2414d3543dcbbc1246e1061bf71dc2` | `false` |
| `minecraft_remote_api-2400.0.0rc1.tar.gz` | `190,594` | `1ab6f8c5e43bf1eb50d172572462156141ee0f79877f1b0e921c2e838955e426` | `false` |

## 残っていること・作業状態

- coordinator: GitHub Release の tag・フラグ・3 asset・`manifest.json` と凍結値の照合
- human owner: coordinator の照合後、[run 45606692264](https://github.com/Naohiro2g/minecraft-remote-api/actions/runs/45606692264) の environment `pypi`（job `139179460706`）を承認
- PyPI.org 公開後の JSON API / exact-pin `uv add "minecraft-remote-api==2400.0.0rc1"` 確認は承認完了後に実施
- 元 workspace（`work/local-drafts-before-stable-2321`）の未コミット変更 27 件は preflight 時と全ファイル SHA-256 一致で無改変保全済み。一時 worktree `/tmp/mcr-2400-rc1-release` は削除済み。
