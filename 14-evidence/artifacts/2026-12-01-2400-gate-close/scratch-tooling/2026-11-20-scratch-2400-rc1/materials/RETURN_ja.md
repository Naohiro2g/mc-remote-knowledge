# Scratch 2400.0.0rc1　候補返却

- 参照したknowledge　`a3d82a12281b587d28d7f7c785416ae14ea8f868`。 `00-hub/2400-gate-candidate-instructions_ja.md` の共通・Scratch・tooling、決定 `2026-11-20-02`、Scratch roadmap、gate notes、11月19日の人間試験記録。
- Scratch候補　`agent/scratch-2400-rc1@0ae8af418d095bac734f37bfca35804810ec1cae`。[PR #40](https://github.com/Naohiro2g/scratch-editor/pull/40)
- 起点　`develop@8895313602301cf9561ab9ad9180582db1d5dad1`。人間が確認した通知修正の `671f5b3ce56f3374978e06e7e946f66d1216df0d` を候補の履歴に含む。

## 候補の成果物

- [PR CI 44650267324](https://github.com/Naohiro2g/scratch-editor/actions/runs/44650267324) は全job成功。
- [配布物生成 44650257207](https://github.com/Naohiro2g/scratch-editor/actions/runs/44650257207) 成功。
- [artifact 14590773440](https://github.com/Naohiro2g/scratch-editor/actions/runs/44650257207/artifacts/14590773440) は 1,385,397,752 bytes、digest `sha256:76ff9210e5c2ef099ad2e7e594af087114dca5c4fe758284dcf6de579ed0edb5`。
- Scratch OCI index digest `sha256:a24be219c79d8fa5273bc0a82df0ec94fcc3da3a2114e5577cde5a3f5d7780a9`。
- [candidate-manifest.json](candidate-manifest.json) はartifactから取得した原本。全memberの展開後サイズをZIPディレクトリと照合し、3本のLAN ZIPのidentity sidecarからsourceとbytes・SHA-256を照合した。WireScope ZIPとmanifestは中身を再取得し、ロック値と照合した。大きな配布物の全bytesを再取得して再計算する作業はcoordinatorの凍結照合に含まれる。

| ファイル | bytes | SHA-256 |
| --- | ---: | --- |
| `scratch-gui.tar.gz` | 141,185,544 | `04879de729e04ce13d4ef90d139c49b67ffc14977c35dc60f096739ecd867529` |
| `scratch.oci.tar` | 330,516,480 | `cf4b693005d284616fc00a6b37d4d977662b5635e8f231f37ac13bd5c9676172` |
| `bridge.oci.tar` | 114,625,024 | `dcc7360e9362859a9f0a42a6ef2d1e66f021c1ffef04958f65e01d16d64e7161` |
| `wirescope-app.zip` | 85,269 | `09a62fc044ccd933614dc6a2cdf5c53b368202d450abd3d66680468b06268a1c` |
| `wirescope-app.manifest.json` | 2,339 | `6a2de3d3f4cf9024ffd6d1316347c07a2471eef822262da931ae2314b8709603` |
| `contracts.tar.gz` | 2,641 | `ea16b791383b510de93cce8f43c072b5a9c856df7d23217f825af5cda392eb25` |
| `mc-remote-scratch-LAN-2400.0.0rc1-windows-x64.zip` | 264,584,655 | `d49e1bac359d43caa1d2cbd8e31e47dc54cede0923ec7dee25d24821a30f12ea` |
| `mc-remote-scratch-LAN-2400.0.0rc1-macos-arm64.zip` | 268,936,322 | `8b1f272835f0e5297fa14e048e8c80f1d60c1267ba1af44d3e5ace227a592834` |
| `mc-remote-scratch-LAN-2400.0.0rc1-linux-x64.zip` | 274,192,377 | `35a576583fc0c61729ec044336d4167f8d448b56339db2031417a0e1baad130b` |
| `candidate-manifest.json` | 2,676 | `94a0e2bed7fa8c5a52632c3ba9e5dc8ca6d6ef834b8edb9d2484db1710adc7c3` |
| `mc-remote-scratch-LAN-2400.0.0rc1-linux-x64.artifact.json` | 339 | `53f8c1a4ed7afb89ca3d83507eed21fd24bcaeca174ad27bc9747f2959783d75` |
| `mc-remote-scratch-LAN-2400.0.0rc1-macos-arm64.artifact.json` | 343 | `7ac519d74088cf1b5de24b92c4b1814bc97dd4b7294259bf7ee1198b6b205e96` |
| `mc-remote-scratch-LAN-2400.0.0rc1-windows-x64.artifact.json` | 343 | `0c71083eb6e7f17e5e40079ce047cb880bca310175420afab59a4a96c1b6d833` |

## baseからの変更とRelease本文の材料

`05f7326663627dc9429f0513a2b832e797ad47f5` はPR #38のmergeに含まれるブロック一覧の再生成コミット。そこから候補へ入った利用者向けの変更は次のとおり。

- WireScope miniの「最後の操作エラー」に、建築の拒否の理由と返された座標・範囲・個数、接続先で未対応の操作、入力の誤りを表示する。miniが開いてエラーを短く強調する。
- 上部の通知を、接続の回復、送信障害と混雑、イベントの欠落・受信停止に絞る。建築の未送信と結果不明を区別する。
- miniのエラー詳細をスクロールできる。詳細とペアリングコマンドをコピーでき、ペアリングコマンドを一行で読める。
- LANの設定ページで、MinecraftとUnity箱庭の参加条件を説明する。「接続先を追加」を一覧の右上へ移し、追加先の表示名にフォーカスを移す。
- Scratchの版を `2400.0.0rc1`、helloのprotocolを `24.0.0` にした。`23.x` との接続は版不一致になる。toolingには下記の2400 rc1を固定した。
- この範囲の全コミット　`8895313602`（merge）、`7628ce60ce`、`3834e29cbc`、`580fea8e06`、`671f5b3ce5`、`a216b8519f`、`c0ad4f6219`、`0ae8af418d`。最後のコミットはfixtureテスト2行の整形。

## 追加の返却3点

1. miniだけに出る理由と上部にも出る理由の文は、[通知の対応表](NOTIFICATIONS_ja.md)に記載した。
2. 未接続期間の最初の操作に限り、接続の上部案内が出る。VMの `disconnected commands emit connection guidance only once per disconnected period` を確認した。
3. 接続済みの `zero_direction` ではminiに入力を直す説明を出す。「次にすること」の接続確認も、上部の共通通知も出ない。GUIのWireScope miniのテストと、通常の操作エラーが上部通知を出さないテストで確認した。

## テストと未検証範囲

- 版とhelloは `hello advertises protocol 24.0.0 and Scratch 2400.0.0rc1`。異なるmajorは `hello rejects a 23.3.0 server before commands can run`。試験プロセス内だけで `_assertCompatibleProtocol` を無効にし、後者が落ちることを確認した。
- GUIのmini・通知・ローカライズの45件、LAN・配布manifestのテストも通った。
- ScratchのVMで `extension_mcremote.js` 622、`mcremote_reconnect.js` 105、`mcremote_bootstrap_browser.js` 838 assertionを確認した。F1ブラウザreplayは歴史版のfixtureを読み、helloの版のみテスト内で投影した。共有fixture 25本の取得元とbytes・SHA-256は維持。
- 旧LAN設定の `host` と `port` の読み替えは `mc-remote/local/launcher.test.mjs` の `first launch opens setup, and saved settings open setup followed by the editor with McRemote` が対象。IDと既定を `local` にし、保存した旧ファイルも照合する既存テスト。LANのlauncher・setup・接続先の計21件が通った。
- 項目6の追加照合（knowledge `fd47fbe540cbd3029bbe7c0b550fafe4ebefc6f8`）。候補から取り出した隔離コピーで同じテストを1件ずつ実行した。元の実装は成功（終了コード0）。`normalizeSettings` の旧 `host`・`port` の読み替えだけを外すと、旧設定を読み込んで再起動する箇所で「settings.jsonを読み取れません: 接続先一覧と既定の接続先を指定してください。」と失敗した（終了コード1）。[比較ログ](LEGACY_SETTINGS_ITEM6.log) · [一時差分](LEGACY_SETTINGS_ITEM6.patch)
- macOSの混在とWindowsのIPv6は、該当する実機と接続経路で未再現。確認したUnity箱庭 `be17313007155227a46098e7b8c85c381a0dd3f3` はコードとWebのviewer IDで承認し、Scratchの接続先名とUnity Webのホスト文字列を照合する処理は見当たらない。Bridgeは設定されたhost/portへ接続する。違うIPやインスタンスへ到達したかは実機の照合が必要。Bridgeへは変更を入れていない。
- 先行確認版はhuman ownerがminiと通知を確認済み。今回の2400凍結セットでの実サーバー切断、イベント取りこぼし、三OSの実機試験はcoordinatorの通し試験の範囲。
- [人間の試験案](HUMAN_CHECK_ja.md)

## ブロック一覧

- [blocks.json](block-reference/blocks.json) の `release` は `2400.0.0`、`protocol` は `24.0.0`、`sourceCommit` は `0ae8af418d095bac734f37bfca35804810ec1cae`。
- `blocks.json` は88,687 bytes、SHA-256 `759573b6c8d8657c812428dccc3f4397644db4ea944c2723c9934ea07ab93dcb`。
- 53ブロック、画像55点。Unity箱庭の絞り込み27件。2321.2の一覧とopcode、対応method、絞り込みを照合した。2400のUnity箱庭候補の最終sourceが利用可能になった時点で、対応methodの照合を加える。
- [照合用ブロック一覧のcommit](https://github.com/Naohiro2g/scratch-editor/tree/7a4a6db4ed5d1af4a6a2d82c25b70403186275ff/mc-remote/block-reference/site/2400.0.0) は `7a4a6db4ed5d1af4a6a2d82c25b70403186275ff`。
- `api/24.0.0/` のAPI一覧へリンクする。最新版の入口への切り替えは公開時に合わせる。

## toolingの候補

- `agent/tooling-2400-rc1@541e7b3bd3a5653d4a5d2c48f464805782bad9fb`。[PR #14](https://github.com/Naohiro2g/minecraft-remote-tooling/pull/14)・[CI 44621700308](https://github.com/Naohiro2g/minecraft-remote-tooling/actions/runs/44621700308) 成功。
- artifact ID `14578100932`、digest `sha256:c85de11b1fde25378dce4f6dfa055348f5e1749ba4fe5c3be72e4452ca523eaf`。ダウンロードしたZIPを照合済み。
- Bridge OCI index `sha256:d8b7024475c5d1f6a855e1d8be84c2fec7136d6e992cb8464091ebc63a548aa9`。amd64・arm64のversion labelは `v2400.0.0rc1`、revisionはtoolingのsourceと一致。
- WireScope ZIP 85,269 bytes、SHA-256 `09a62fc044ccd933614dc6a2cdf5c53b368202d450abd3d66680468b06268a1c`。manifest 2,339 bytes、SHA-256 `6a2de3d3f4cf9024ffd6d1316347c07a2471eef822262da931ae2314b8709603`。
- WireScopeのprivate packageの版はnpm表記で `2400.0.0-rc.1`。アプリのZIPのbytesは前候補と一致し、manifestは新しいsourceとそのbuild入力を示す。BridgeとWireScopeのruntimeにゲームのprotocol `23.x` を固定した条件は見当たらない。observerとhandoffの版はそれぞれの契約に従う。

## 公開の手順案

- rc1は照合・凍結後に `v2400.0.0rc1` を上記sourceへ付け、GitHubのpre-releaseとして公開する。Latestは付けない。凍結した配布ファイルとOCIのdigestを照合し、配布物をそのまま移す。
- stableは最後のrcから版を `2400.0.0` に変えた候補を凍結する。公開用 `manifest.json` v2に配布物のSHA-256、bytes、OCI digestを記録して照合し、凍結済みのファイルと一緒にReleaseを下書きする。タグは `v2400.0.0`。
- 12月1日0:00 JSTは、事前に用意した下書きを安定版かつLatestとして公開する。Stackの移行と公開ページの同期は、coordinatorの照合済みセットに合わせる。
