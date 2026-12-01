# Python 2400.0.0rc1 PyPI.org 公開完了・照合追補

- 参照した最新 knowledge commit: `e70a3ae3d384c77d3bd9513827f10133f1663ee1`（coordinator による 5 component pre-release・PyPI 照合記録は `776c796`）
- 元の返却票 `materials/release-result_ja.md`（`4,868` bytes）は coordinator 照合記録との同一性保持のため無改変で保全し、PyPI.org 承認後の事実を本追補に記録します。

## `publish-pypi` 実行結果

- workflow run: [`45606692264`](https://github.com/Naohiro2g/minecraft-remote-api/actions/runs/45606692264)（`status=completed`, `conclusion=success`, `updated_at=2026-11-25T12:38:09Z`）
- job `publish-pypi` (`139179460706`): `completed` (`success`), `2026-11-25T12:38:01Z` 〜 `2026-11-25T12:38:08Z`
- Runner Image: `ubuntu-24.04` / Version `20261116.376.1`

## PyPI.org 公開メタデータ・導入確認

- <https://pypi.org/pypi/minecraft-remote-api/2400.0.0rc1/json> にて 2 asset とも凍結値と bytes / SHA-256 全桁一致、`yanked: false` を確認。
  - `minecraft_remote_api-2400.0.0rc1-py3-none-any.whl`: `196,455 bytes`, SHA-256 `1e54fa253a397ffd4cfef6ba623260386b2414d3543dcbbc1246e1061bf71dc2` (`2026-11-25T12:38:06.392786Z`)
  - `minecraft_remote_api-2400.0.0rc1.tar.gz`: `190,594 bytes`, SHA-256 `1ab6f8c5e43bf1eb50d172572462156141ee0f79877f1b0e921c2e838955e426` (`2026-11-25T12:38:05.465360Z`)
- 無指定取得の既定版（<https://pypi.org/pypi/minecraft-remote-api/json>）は `2321.1.0` のまま不変。
- fresh な一時ディレクトリで `uv init --python 3.13 mc-rc1-pypi-check` → `uv add "minecraft-remote-api==2400.0.0rc1"` を実行し、`2400.0.0rc1 Minecraft` の出力（Python `3.13.13`）を確認。
