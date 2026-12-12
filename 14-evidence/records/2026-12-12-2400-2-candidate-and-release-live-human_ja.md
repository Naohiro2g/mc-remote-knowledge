# ScratchとPythonの`2400.2.0`の候補・公開後の実機確認（2026-12-12）

> test class: `live-human`。12月12日に出した`2400.2.0`（`00-hub/2400-2-release-instructions_ja.md`、実施票は
> `00-hub/2400-2-live-test-instructions_ja.md`）の候補と公開物を、human ownerがUbuntu・Windows 11・macOSと公開`sb`で
> 確かめた。画面の写しは会話に貼ったもので、Git外。機器の名前、ユーザー名、手元のpath、IPアドレス、ペアコード、attach code、
> 観察対象の名前は収録しない。

## identity

- Scratch候補・公開物：`Naohiro2g/scratch-editor` `559bd4d984071ef7af1e53909074e3f0bfab2df8`（`v2400.2.0`、OCI
  `sha256:f52ef2a0fbf00c6fe9fa8334426018efa8c401bbc18e15d8630d93da19608286`）
  - Linux x64 ZIP：`274,293,992` bytes、`28d25790b0d41d4dcb3cf0448840663f740ff09ee46abd241af8da46f8bdbe42`
  - Windows x64 ZIP：`264,686,276` bytes、`10023ea985b31ebfe2a5b432a4b511a8b16fd74c9aa9daa6c7bf7086c04a6b39`
  - macOS arm64 ZIP：`269,037,939` bytes、`42b7b1cb6e3d956297388f808ca658b655b83e560d23f26fe69e0ba948c0d969`
- Python候補・公開物：`Naohiro2g/minecraft-remote-api` `5d3017c92121def9548ec3f2c5f12efb8e0e0688`（`v2400.2.0`）
  - wheel：`200,200` bytes、`2c159d4f7ddbad2612da192591262cec0e1fbe8132e8abf37123f8413dfb47b0`
  - sdist：`192,407` bytes、`5bc2a9bbe97bd30d1e0696241a4cd22cded20935c6a6a633b11c7948da5c6f5e`
- 環境：
  - Ubuntu：Ubuntu 24.04（Linux `7.0.0-44-generic` `x86_64`）、Google Chrome `158.0.8127.88`（`x86_64`）、`uv 0.13.14`、Python `3.13.13`
  - Windows 11：`10.0.26300.10251`、Google Chrome `159.0.8154.59`（64ビット）
  - macOS：macOS Tahoe `26.7.1`（`25G241`、`arm64`）、Google Chrome `159.0.8154.59`（`arm64`）

## 公開前の結果（2026-12-12 未明〜午前、実施票 1〜8、10〜20）

| 段 | 見えたこと |
| --- | --- |
| 1〜3. Ubuntu Scratch LAN | SHA-256全桁一致。`はじめに.html`と画面モーダルで`mc-remote Scratch 2400.2.0`、WireScope miniがタブに重ならない。拡張カード・カテゴリ・各ブロックが落ち着いたTNTアイコンになり、パレットに「接続する」と先頭の区切りが無い |
| 4〜5. 接続・キャンセル・切り替え | 手元の.NET箱庭（`2400.1.0`）で`⋯ ペア待ち`と`キャンセル`→`− 未接続`復帰→ペアリングで緑`✓ 接続`、そこから公開`sb.mc-remote.com:25575`（`McRemote / 2400.0.0`）へ`[切り替える]`→ペアリングで緑`✓ 接続`。WireScopeで`scratch-mcremote` `2400.2.0`の`auth_required`→`hello`成立を確認 |
| 6. 保存作品の`connect` | `2400.0.0`で作った作品（緑の旗 → 接続する → チャットに「こんにちは！」と言う）を読み込み、緑の旗を押すと接続して`sb`のチャットに出た |
| 7. `[保存したペアリングを消す]` | 接続中から押すと`− 未接続`に戻ってボタンが消え、再度の`[接続する]`で新しいペアリングが求められ、再接続できた |
| 8. エラーと`[コピー]` | 停止した手元サーバーへの接続失敗では赤`! エラー`（通信エラーのためRPC詳細と`[コピー]`は出ない）。公開`sb`への`player.setDirection`の`zero_direction`（`-32602`）で、`[コピー]`の出力に日本語の原因、`method`、`origin`、`server`、`target`、JSONが入り、token・ペアコード・IPアドレスが入らないことを確認 |
| 10. Scratch 版不一致 | `sb-lts.mc-remote.com:25575`へつなぐと赤`! エラー`と「Scratch と mc-remote サーバーのバージョンを揃えてください。」が出て操作が止まる |
| 11. Windows 11 | SHA-256全桁一致。`sb`へ接続して緑`✓ 接続`、`[保存したペアリングを消す]`後の再ペアリング成功、端末窓を閉じると即`! 切断`になり再起動も正常 |
| 12. macOS arm64 | SHA-256全桁一致。`sb`へ接続して緑`✓ 接続`、`[保存したペアリングを消す]`後の再ペアリング成功、端末窓を閉じて`! 切断`終了を確認 |
| 13〜14. Python導入・接続前定数 | wheelのSHA-256一致、`uv pip show`は`2400.2.0`。`ow = world_info.OVERWORLD`で`62 63 None 62` |
| 15〜16. 初回接続・切断からの自動再接続 | `Pairing required (server: sb.mc-remote.com:25575, origin: (200, 0, 200) [default]).` → `Connected to sb.mc-remote.com:25575 (dimension=minecraft:overworld, origin=(200, 0, 200) [default])`。原点を`(205, 0, 205)`に変えて`(0, 70, 0)`に`gold_block`を置き、ネットワークを約10秒切って戻した後の`setBlock(1, 70, 0, "diamond_block")`が例外なしに金の東隣（絶対座標`(206, 70, 205)`）へ置かれ、原点が復元された |
| 17. `mcremote forget`とペアリング中切断 | `Removed saved token for sb.mc-remote.com:25575`。ペアコード表示後にネットワークを約10秒切って戻してから、同じコードをチャットで打って接続成立 |
| 18. Python 版不一致 | `sb-lts.mc-remote.com:25575`へのscript実行で内部のTracebackが畳まれ、`McRpcError: [protocol_mismatch] Protocol version mismatch (server: 23.3.0, client requires: 24.0.0). Please use a compatible server and minecraft-remote-api version.`だけが出た |
| 19. 投影定数 | `mc_constants.py`（`427,209` bytes）、`mc_constants.pyi`（`469,180` bytes）、`mc_constants.manifest.json`（`424` bytes）ができ、`minecraft:overworld 62 None` |
| 20. `wirescope=True`短命script | `with`あり・なしとも終了時に接続を閉じて全frameを保持したまま待機し、browserがattachして`hello`、`chat.post`、`world.setBlock`と終了通知を受け取り終えるとprocessが自動終了した。browser上では閲覧を継続できた（無限loop・REPL・Jupyterでは接続と観測が継続） |

## 公開後の結果（2026-12-12 昼、実施票 21〜22）

| 段 | 見えたこと |
| --- | --- |
| 21. 公開の`scratch`と`scratch-lts` | `scratch.mc-remote.com`の版が`mc-remote Scratch 2400.2.0`、パレットに「接続する」が無く、`sb`へつないで緑`✓ 接続`。`scratch-lts.mc-remote.com`は`2321.1.0`のままパレットに「接続する」等が残っている（左上メニューにruntime config由来の「2400.0.0 公開のお知らせ」が並んで出る点は、わかりやすい案内に直すためhub NOTESへ記録） |
| 22. PyPI.org | PyPI.orgのSecurity画面で`Full provenance`（GitHub Actions `5d3017c…`、run `48919853750`、PyPI検証済み）を確認。新規folderでPyPIから`2400.2.0`を取得、`mcremote init`、`sb`接続とカタログ投影、`wirescope=True`短命script動作を確認 |

## 確かめていないこと

- 実施票 9（同じ端末で別アカウントに入り直したときの`permission_denied`からの消去。確認時に統合版が`26.70`へ上がり、公開サーバーのGeyser更新前だったため見送り。担当のE2Eで確認済み）
- `24.1.0`サーバーへの実際の接続と`dimension_constants`全キー投影（`2400.3`の試験で行う）
