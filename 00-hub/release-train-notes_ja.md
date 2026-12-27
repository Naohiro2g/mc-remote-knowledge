# 横断の版の台帳

配布物の版`X.Y.Z`のX.Yごとに、何を出したかを書く（`2026-11-05-02`）。ホームページの版の表は、この台帳から写す。

## 決まり

- Xは、protocolのmajorに`00`を付けたもの（`2400`から、`2026-11-05-01`）。`2321`は、それより前の付け方（protocol `23.2.1`を
  つなげたもの）のまま、major 23の終わりまで使う。protocolが`23.3.0`になっても`2321`のまま（`2026-11-15-03`）
- Yは全component（McRemote、Python、Scratch、minecraft-remote-tooling、Java、TypeScript、C#、Unity箱庭、Rust、
  Bevy Webアプリ、Python箱庭）で共通（Unity箱庭は`2026-11-15-04`から、RustとBevy Webアプリは`2026-12-03-02`から、Python箱庭は`2026-12-15-01`から。Bevy Webアプリの最初の番号はデビューのときに取る）。対象は、X.Y.Zの版で利用者に配るものを出すcomponentで、毎週のreleaseに参加するかは
  基準にしない。機能を足すreleaseは、同じXの中でいちばん大きいYの次を使う。同じ時期に出すものは、中身が関係しなくても
  1つのX.Yにまとめてよい
- Zはバグの修正だけで、componentごとに上げる。この台帳には書かない
- 出さなかったcomponentは、直前の版のまま、そのX.Yのセットに入る
- protocolの外にあるcomponent同士の約束（ScratchとBridge、Stackのpresetとimage、credentialの運用など）を変えたX.Yでは、
  相手のcomponentに要る版を「要る版」の欄に書く

## 番号の取り方

12月から当面、公開のreleaseは毎週土曜の12時（JST）までに出し、出すものがある週だけ番号を取る（`2026-12-03-01`）。週の
番号（ISOの週、#49など）は通称で、版の番号ではない。
出す前に、coordinatorがこの表に行を足して番号を取る（状態は「予約」）。一緒に出すcomponentは、番号を取る時点で決める。
出したら状態を「公開」にし、日付を入れる。出すのをやめたら「取り消し」にし、行は消さない（そのYは使わない）。

## 台帳

| X.Y | 状態 | 日付（JST） | protocol | 出したcomponentと版 | そのときのセット（出さなかったcomponent） | 要る版 | 記録 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2321.0 | 公開 | 2026-11-01 | `23.2.1` | McRemote `2321.0.0`、Python（`minecraft-remote-api`）`2321.0.0`、Scratch `v2321.0.0`、minecraft-remote-tooling `v2321.0.0` | Java、TypeScript、C#は公開releaseなし | なし | 1年ぶりの安定版。`00-hub/release-gate-notes_ja.md`の2026-10-22の節 |
| 2321.1 | 公開 | 2026-11-09 | `23.2.1` | McRemote `2321.1.0`、Python（`minecraft-remote-api`）`2321.1.0`、Scratch `v2321.1.0` | minecraft-remote-tooling `v2321.0.0`。Java、TypeScript、C#は公開releaseなし | なし | 座標・時刻HUD、パレットの頭出しの修正とpickerの検索、starterの接続先を`sb`へ。2026-11-06に予約。`00-hub/release-gate-notes_ja.md`の2026-11-06の節 |
| 2321.2 | 公開 | 2026-11-26 | `23.3.0` | McRemote `2321.2.0`（2026-11-26）、Unity箱庭`2321.2.0`（最初の公開。2026-12-01）。最初のLTS（`2026-11-19-02`、`2026-11-21-01`、`2026-11-21-03`） | Python（`minecraft-remote-api`）`2321.1.0`、Scratch `v2321.1.0`、minecraft-remote-tooling `v2321.0.0`。Java、TypeScript、C#は公開releaseなし | なし | 2026-11-15に予約。protocolを`23.3.0`へ（`2026-11-15-03`）。2026-11-17にtoolingとUnity箱庭を加えた（`2026-11-17-01`）。2026-11-19に、ScratchとtoolingのUnity箱庭に向けた変更を`2400.0`へ移した（`2026-11-19-01`）。2026-11-26にMcRemoteを出した（`00-hub/release-gate-notes_ja.md`の「McRemote `2321.2.0`と、LTSのUnity箱庭の作り直しの照合（2026-11-26）」）。2026-12-01にUnity箱庭を出した（同じfileの「12月1日の公開（2026-12-01）」）。API一覧は`api/23.3.0/`。`00-hub/release-gate-notes_ja.md`の2026-11-15の節 |
| 2400.0 | 公開 | 2026-12-01 | `24.0.0` | McRemote `2400.0.0`、Python（`minecraft-remote-api`）`2400.0.0`、Scratch `v2400.0.0`、minecraft-remote-tooling `v2400.0.0`、Unity箱庭（.NET箱庭とUnity Webアプリ）`2400.0.0` | Java、TypeScript、C#は、sourceを`2400.0.0`に揃えてGitHubのtagまで。公開releaseなし | Scratch `v2400.0.0`は、Bridge（minecraft-remote-tooling `v2400.0.0`）と、runtime configの`schema_version: 2`と組で入れる（`2026-11-16-01`③）。`2321`のclientとは、majorが違うのでつながらない | 2026-11-19に予約。12月1日の予定で、延期するときは12月5日（`2026-11-19-01`）。中身は`2321.2`のために作ったものに、Pythonを加えたもの。2026-12-01の0時に出した（`00-hub/release-gate-notes_ja.md`の2026-11-19の節の「12月1日の公開（2026-12-01）」）。Java、TypeScript、C#は`v2400.0.0`のtagを打った。API一覧は`api/24.0.0/` |
| 2400.1 | 公開 | 2026-12-05 | `24.0.0` | Unity箱庭（.NET箱庭とUnity Webアプリ）`2400.1.0`（最新版だけ） | McRemote、Python（`minecraft-remote-api`）、Scratch、minecraft-remote-toolingは`2400.0.0`。Java、TypeScript、C#は`v2400.0.0`のtagまで。LTSのUnity箱庭は`2321.2.0` | なし | 2026-12-01に予約（`2026-12-01-02`）。`playerPose`の直し、ブロックを39種類に（`2026-12-04-01`）、区画を5×5に（外周を800に）、target HUD、buildを省いたときの原点を`(200, 0, 200)`に（`2026-12-01-03`）。LTSの`2321.2.0`は替えない。依頼は`00-hub/unity-2400-1-release-instructions_ja.md`。2026-12-05の11:54に公開VPSの最新版へ入れ、12:29にtagとReleaseを出した（同じfileの「12月5日の公開（2026-12-05）」、`14-evidence/records/2026-12-04-unity-2400-1-candidate-live-human_ja.md`） |
| 2400.2 | 公開 | 2026-12-12 | `24.0.0` | Scratch `v2400.2.0`（WireScope miniの接続・切り替え・キャンセル・保存したペアリングの消去と信号機、パレットから「接続する」を隠す（保存した作品はそのまま動く）、落ち着いたTNTのブロックアイコン、エラーのコピーでprivate addressを伏せる、52ブロックの一覧。PR `scratch-editor#42`）、Python（`minecraft-remote-api`）`2400.2.0`（39種類の共通基本セットの`mc_remote.mc_constants`同梱と投影先の改善、PR #20。自動のつなぎ直しと原点の復元・pairing中の切断耐性・版の不一致の文とTracebackの折りたたみ、PR #13〜#16・#21。PyPIのPublish Attestations、PR #19。`world_info.OVERWORLD`（`2026-12-09-04`）、`forget`（`2026-12-09-05`）、`wirescope=True`のattach前バッファと終了待ち（`2026-12-09-06`）） | McRemote、minecraft-remote-toolingは`2400.0.0`。Unity箱庭は最新版`2400.1.0`、LTS`2321.2.0`。Java、TypeScript、C#は`v2400.0.0`のtagまで | なし（wire、Bridge、serverは変えない。Stackは`public-web-paper@21`で最新版の`scratch`だけを差し替え） | 2026-12-09に予約（human owner 2026-12-09「Scratchの変更を実装／検証したので、12日リリースに入れる。」「Pythonのmc_constants周りの改修を12日リリースに入れる。」）。決定は`2026-12-09-01`（Scratch）、`2026-12-09-02`（Python）、`2026-12-09-04`〜`06`。依頼は`00-hub/2400-2-release-instructions_ja.md`。2026-12-12にPyPI.org、GitHub Release、GHCRへ出し、12:28に公開VPSの`scratch`を差し替えた（同じfileの「12月12日の公開（2026-12-12）」、`14-evidence/records/2026-12-12-2400-2-candidate-and-release-live-human_ja.md`） |
| 2400.3 | 公開 | 2026-12-19 | `24.1.0` | McRemote `2400.3.0`（protocol `24.1.0` `dimension_constants`＋BAN拒否時の枠返却＋TCP keepalive＋運用ログ静音化・`/mcr log`、PR `McRemote#24`）、Unity箱庭（.NET箱庭とUnity Webアプリ、および`.NET箱庭 LAN`初版3 OS ZIP）`2400.3.0`（protocol `24.1.0`＋公開接続上限引き上げ＋未ペアリング画面通常chat隔離＋LAN `/launcher` `setBlocks`上限動的切替＋2万ブロック疎チャンク結合高速化、PR `mc-remote-unity-sandbox#7`）、Python箱庭（`mc-remote-python-sandbox`：Python箱庭＋Pyxelアプリ、既定100×100×100・`127.0.0.1:25525`）`2400.3.0`（最初の公開、protocol `24.1.0`、PR `mc-remote-python-sandbox#1`） | Python（`minecraft-remote-api`）`2400.2.0`（PR #23で英語README追加、配布物は据え置き）、Scratch `v2400.2.0`、minecraft-remote-tooling `v2400.0.0`。Bevy Webアプリは先行pre-release（12/19時点`preview-20261215` → 12/20に`preview-20261220`）。公開`-lts`の組は12/19時点`2321` → **2026-12-27（`#52`）より本`2400.3`セットの仮LTS**（旧仮LTS `2321`系配布物はGitHub Releases／PyPIに保持）。Java、TypeScript（PR #7マージ）、C#（PR #8マージ）、Rustは公開releaseなし | なし（`24.1.0`はminor追加のため`24.0.0`のScratch・Python `2400.2.0`からそのままつながる。公開`.NET箱庭`の外向きTCPポートを最新版`dotnet-sb:25585`／LTS `dotnet-sb-lts:25586`へ入れ替え、`2026-12-17-01`。Stackは`public-web-paper@22`） | 2026-12-09に予約、2026-12-13に範囲確定、`Python箱庭`正式名称・`mc-remote-python-sandbox`改名確定（`2026-12-15-01`）、箱庭別`255x5`既定ポート確定（`2026-12-17-03`）。依頼は`00-hub/2400-3-release-instructions_ja.md`。2026-12-19にGitHub Release・GHCRへ公開し、12:23に公開VPSへapply＋主要5ページ英語先行（`2026-12-17-02`・`2026-12-17-04`）を含むホームページを同期した（`14-evidence/records/2026-12-19-2400-3-candidate-and-release-live-human_ja.md`）。API一覧は`api/24.1.0/`。2026-12-27（`#52`、新規`X.Y`不採番）にこの`2400.3`セットを仮のLTSへ切り替え、公開`-lts`（`sb-lts`・`dotnet-sb-lts:25586`・`unity-app-lts`・`bevy-app-lts`・`scratch-lts`・`wirescope-lts`）を更新して試験用`-beta`（`sb-beta`・`scratch-beta`・`wirescope-beta`・`bridge-beta`）を停止・DNS削除し、`sb`/`sb-lts`周辺プラグイン3本更新とホームページ日英同期（`01-portal` favicon含む）を完了した（`00-hub/provisional-lts-switch-instructions_ja.md`、`14-evidence/records/2026-12-27-provisional-lts-2400-3-switch-live_ja.md`） |
