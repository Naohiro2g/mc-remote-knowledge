# Scratch クライアント現行ロードマップ

> Scratch の現在地、直近 release scope、後続の作業束を置く現行 SSOT。
> 原点と経緯は [scratch-plan_ja.md](scratch-plan_ja.md) に完全保存するが、現行 scope は本書と
> [DECISIONS](../00-hub/DECISIONS_ja.md) から決める。
>
> `2026-08-31-01`以後、product Notice／homepageとdeployment runtime configの所有境界、Stackへの
> handoff、container配信契約は
> [Scratch–Stack deployment interface設計](../00-hub/deployment-interface-design_ja.md)を正とする。
> 本書§2に残るb3当時の単一runtime config、`release_identity`、showcase Notice注入は実装履歴として読む。

## 1. 現在地

現在は **R1／R2を基線として維持し、R3進行中**（`2026-08-26-09`）。b3 は `2026-08-07-01` により
横断スコープ完了・release済みとして凍結した。R3は旧A／B／C suffixを現行計画単位にせず、API learning
surface、保存・再利用、観察・debug、release／運用package、curriculum／teacher handoffで管理する。
b3の正式release記録は `00-hub/release-gate-notes_ja.md` と
`14-evidence/records/2026-08-07-scratch-b3-release-gate_ja.md` が持つ。

b3 の確定範囲は次の二つだけだった。

1. GitHub Pages の接続無効 showcase profile
2. UI スライス（Settings 接続先、パレット状態表示、Color Mode、お知らせ overlay）

独立 WireScope は `2026-08-06-03` により b3 の完了条件へ追加しない方針だった。b3 releaseには
同梱せず、b3後の後続として扱う。将来のreleaseへ同梱するコードは通常の
build・lint・security・regression gate を免れない。

2026-08-07 時点で、`Naohiro2g/scratch-editor` の
`develop@f7cea1177670f1ab3988b1b96a08f9f74736aab9` と未 commit worktree に、Scratch read-only
参照実装の最初の縦切りがある。これは b3 release には含まれず、公開配信済みとも扱わない。
実装到達点と残 gate は §3「WireScope 実装ロードマップ」および `2026-08-06-03` の
2026-08-07 追記を正本とする。

旧 `.sb3` の load / save 互換は、shadow block を top-level にしない修正
`5fb564d45b` と VM state snapshot integration test で解決済みのため b3 に含めない。
ただし、接続先と token は作品へ保存せずブラウザ実行環境へ属するという
`2026-07-08-01` の層分離と serialization regression は維持する。
`2026-07-10-01` は b2 から b3 へ送った当時の release gate 履歴として読む。

## 2. b3 scope（release済み・凍結）

### 2.1 Showcase profile

`2026-07-12-06`、`2026-07-12-01`、`2026-07-14-04` を正本とし、次を満たす。

- UI と blocks は通常版と同じものを見せる。
- build 時と runtime capability の二重 guard で Minecraft 接続を無効化する。
- token 読出しと WebSocket 生成より前の共通 guard で拒否する。
- 拒否時は単なる未接続ではなく、展示版のため無効であることを説明する。
- Pages deploy / cleanup は operator の明示的な `workflow_dispatch` に限る。
- 公開される全 HTML entry が fail-close であることを確認するまで配布しない。

#### 現行実装との差分

`Naohiro2g/scratch-editor` commit `6212a34807` の source 読解では、build は
`index.html`、`player.html`、`standalone.html`、`blocks-only.html`、
`compatibility-testing.html` の 5 entry を出力し、Pages は build directory 全体を公開する。
runtime config を VM へ適用するのは `index.html` の経路だけで、残る 4 entry は適用しない。
GUI・VM・McRemote 拡張の既定は `connectionEnabled: true` で、拡張は builtin のため、
現行 build は残る 4 entry から production Bridge へ接続し得る。showcase profile は未成立である。

現行 runtime config schema は `bridge_url`、`default_sandbox`、`connection_targets`、
`connection_enabled`、`release_identity`、`notices` の 6 項目である。`notices` の wire schema
（`{heading, body, link?: {href, label}}` の配列）と showcase/container の挙動分岐は
`2026-07-31-01` で確定・実装済み（§2.2）。設計済みの `deploymentProfile`、capabilities の
`minecraftConnection` は未実装。
拡張内部の `_open()` guard は WebSocket 生成と token 読出しより前にあり、迂回経路は確認されていない。

`connection_targets` の schema と Bridge 共有の単位は `2026-07-30-03` で確定した。
`connection_targets` は `{id, label, sandbox}` の配列で、`label` は mc-remote-stack 側の
operator input（`role="connection-targets"`）が用意する表示用完成品であり、Scratch 側は
`label`/`sandbox` をそのまま表示・接続するだけで翻訳・解釈ロジックを持たない。同一配列内の
全 entry は単一の `bridge_url` を共有し、per-entry `bridge_url` は持たせない（Bridge を跨ぐ
比較・切替が要る場合だけ複数 entry を使う。それ以外は各環境が独立した Bridge・単一接続先を持つ）。

公開 entry が runtime guard を迂回する fail-open は `2026-07-27-03` の Pages 配布境界で塞ぐ。
全 entry document と bundle 名の分類表、公開可能 entry の allowlist を分け、公開可能なのは
runtime config を適用する `index.html` だけとする。分類にない entry document が build に現れた場合は
workflow を失敗させ、黙って除外も公開もしない。既知の非公開 entry は document と対応 bundle を
Pages artifact から除く。通常の開発用 build は変えず、VM 既定の `connectionEnabled: true` も変更しない。

scratch-editor の b3 candidate branch HEAD `6cf51e38624795cacfc532aacd055b34c8b9d869` には
`pages-artifact.mjs`、CLI wrapper、unit test、Pages workflow step の4 pathだけが実装されている。
unit 5件と新規3ファイルの lint warning-zero、scratch-gui 全体 lint の error-zero が PASSし、
実 build 複製への手動 CLI smoke も PASSした。
knowledge 側でも remote branch の commit と4 pathの同一差分を確認済みである。
ただし `origin/develop` へ未 merge・未 deploy なので、現行公開面が修正済みとは扱わない。
merge 後の build artifact inventory と全公開 URL の `live-auto` evidence を Pages 配布前に取得する。

この変更で runtime capability guard は全公開 entry に届く。

`2026-07-28-01` で `2026-07-12-06` が要求するもう一方の build 時の接続コード無効化も実装済みとなった。
`MCREMOTE_SHOWCASE` を scratch-gui の DefinePlugin で定数に畳み、`render-gui.jsx` が
`vm.disableMcRemoteConnection()` を呼ぶ一方向ラッチを追加し、後から読み込む runtime config では
解除できない。あわせて接続無効時の拒否理由を全経路で `connection_disabled` に統一した。
実装は `Naohiro2g/scratch-editor` commit `b4647e1b77978273e4f5204d126e53c76d51116b`
（branch `agent/b3-pages-showcase-failclose`）で、unit・lint は PASS、showcase build +
`2026-07-27-03` prune 適用成果物への live-auto（公開想定外 URL は全て 404）と live-human
（runtime config を敵対的に `connection_enabled: true` にしても接続拒否）を確認した。
`2026-07-27-02` matrix の showcase 項（公開される全 URL で接続不能）はこの二重 guard で満たす。

`2026-07-29-01` で production 成果物そのものでの再確認も完了した。showcase の runtime config を
追跡ファイルではなく Pages workflow が導出して配信する構成に変え、`connection_enabled: false` と
`release_identity`（公開対象 source の SHA）をビルド成果物側で確定させた。追跡ファイル
`packages/scratch-gui/static/mc-remote-runtime-config.json` はローカル開発既定のまま変更していない。
実装は `Naohiro2g/scratch-editor` PR #10 merge `18e061f344`・PR #11 merge
`c7087d7badd906f6bd5eb93776ec8fab0934d5ee` で `origin/develop` へ反映済み、Pages 公開済み。
`NODE_ENV=production` ローカルビルドと、pages.yml run `30387472889` による実際の公開面
（`https://naohiro2g.github.io/scratch-editor/`）の両方で、config が `connection_enabled: false`・
SHA stamp 済み、公開想定外の全 URL が 404 であることを確認した。
`2026-07-27-02` matrix の showcase 項は限定なしの PASS とする。
詳細と根拠は `14-evidence/records/2026-07-28-scratch-showcase-failclose_ja.md` を参照する。

VM 既定を disabled にする案は scratch-vm の public consumer 契約を変えるため b3 から park し、
consumer inventory を伴う専用の契約変更として起案された場合だけ再検討する。
「runtime config があるから成立済み」「4 entry は使われないから無害」は採らない。

### 2.2 UI スライス

`2026-07-12-06` を正本として次を実装する。

- 接続先設定を暫定 top-bar menu から Settings → Minecraft Remote へ収容する。
- パレットの信号機下へ設定先、実接続先、再接続要否を常時表示する。
- 状態を色だけで示さない。信号機は、Color Modeによらず1つの高コントラストの配色にする（`2026-12-09-01`で改めた）。
- Scratch ロゴ左上の黒枠付き `▶` から開く、workspace を reflow しないお知らせ overlay を置く。
- overlay は reload 時に必ず開き、閉状態を `localStorage` や cookie へ保存しない。

お知らせ overlay は実装済みである（`2026-07-31-01`）。notices の wire schema は
`{heading, body, link?: {href, label}}` の配列（`link` 任意）で確定し、`src/lib/mcremote-runtime-config.js`
が正規化する。showcase（GitHub Pages）と container で挙動を分け、Pages 専用の変換 hook
`showcaseRuntimeConfig()`（`scripts/pages-artifact.mjs`）が設定済み `notices` の先頭に固定の
展示版免責 notice（`{heading: "Showcase build", body: "This page is a showcase with the
Minecraft connection turned off."}`）を追加する。container 配布はこの関数を経由しないため、
設定された notices がそのまま出る。実装は `Naohiro2g/scratch-editor` branch
`agent/b3-mcremote-player-pos-and-ui-slice` commit `f639a7283e`（新規
`packages/scratch-gui/src/components/notice-overlay/*`、`menu-bar.jsx`/`menu-bar.css`、
`mcremote-runtime-config.js`、`mcremote-l10n.js`、`scripts/pages-artifact.mjs`）。
unit 31件 PASS・lint error ゼロ・live-auto でお知らせ2件のスタック表示を確認したが、
実機（container）検証は未実施。container 側の notices 注入機構（operator input 経由の設計）は
`connection_targets`（`2026-07-30-03`）と異なり、b3時点では範囲外だった。後続の公開運用は §3「お知らせのL10N」を参照。

状態の VM→GUI 経路は `2026-07-06-01` / `2026-07-06-02` の runtime EventEmitter を使い、
consumer と同時に配線する。`PERIPHERAL_*` 流用や独自 `postMessage` / `CustomEvent` 経路は増やさない。

Settings → Minecraft Remote の接続先選択は `connection_targets` の `label` をそのまま一覧表示し、
選択すると対応する `sandbox` へ接続する（§2.1、`2026-07-30-03`）。scratch-editor 側はこの schema を
実装済みである（`2026-07-31-02`）：`mcremote-runtime-config.js` の `normalizeConnectionTargets` が
`label` を必須フィールドとして fail-close 検証し、旧固定5種（stable/beta/alpha/dev/sandbox）の
react-intl 翻訳テーブルを削除して JSON 側の `label` をそのまま pass-through する。実装は
`Naohiro2g/scratch-editor` branch `agent/b3-mcremote-player-pos-and-ui-slice` commit
`4866448e25`。unit 55 suites/369件 PASS、lint error ゼロ、実機ブラウザで表示・選択・接続動作を
確認済み。mc-remote-stack 側（`render.py` の `_runtime_config()` への `connection_targets` 出力）は
引き続き未着手で独立。起動時 URL から接続先を制御する
実装を入れる場合は `connection_targets` 内の `id` 選択に限定し（例：`?connect=<id>`）、
`bridge_url` / `sandbox` を URL から自由に上書きする経路は公開 Scratch に作らない
（pairing/token 奪取の phishing リスク）。開発者個人用途の切替は既存の container 起動時
`mc-remote-runtime-config.json` 差し替えで足り、この用途に URL 上書きを追加しない。

### 2.3 b3 検収

検収基準の正本は knowledge 側の `2026-07-08-03` とする。dev repo の `AGENTS.md` は実行入口であり、
scope 別の品質基準を別正本として持たない。

- 全体 lint: exit code 0、error なし。upstream 既存 warning と今回変更起因 warning を分けて報告する。
- McRemote scope lint: warning なし。`2026-07-27-04` の `arrow-parens` 例外は
  `2026-07-27-05` で撤回済みであり、確認票で除外規則を設けない。
- deterministic: 生成 HTML inventory、全公開 entry の fail-close、runtime config の正常・欠落・HTTP・schema
  failure、token 非読出し、WebSocket 非生成、展示版説明、`.sb3` serialization regression を確認する。
- live-human: 通常版で pair / token reconnect、接続先別 token、`permission_denied` 時の token 温存、
  設定先と実接続先の表示、WireScope / パレット状態を確認する。
- showcase: 公開される全 URL で接続不能を確認する。
- hosted surface を更新する場合: exact source / artifact identity、deploy smoke、rollback、再 deploy を確認する。

過去 public epoch の archive evidence は carry しない。b3 の release gate に使う `live-auto` /
`live-human` はこの matrix で取り直し、`14-evidence/` に新しい sanitized record と必要な artifact を残す。
archive の b2 record、artifact、test plan は正式根拠として参照しない。

## 3. b3後のR3能力track

### b4 scope（確定・main stream 1件）

`2026-08-16-08`により、b4は次の三本へ固定した。

1. Scratch／Python両sourceと共通app／artifactによるWireScope初期版
2. Scratch Catalog Picker
3. `player.getPose`／`player.setPose`

WireScopeは各sourceのmain stream 1件を順に観察し、common appとのreal-browser E2Eとhome alphaを
completion gateに含める。substream、multi-stream、console、LAN／public station、schema v1.1、長期履歴は
b4へ含めない。observer schemaの`streams[]`等の前方互換は維持するが、main／substreamとScratch objectの
写像をb4の設計・実装gateにしない。

#### b4 home-alpha pre-auth transport correction（確定 `2026-08-17-01`）

認証強制時の`auth_required`直後に`auth.pairBegin`を送る経路は、plugin TCPのEOF観測だけに依存しない。
Scratch adapterは`auth.pairBegin`／`auth.pairPoll`に限り、Bridge向けone-shot transport hintとraw JSON-RPC
payloadを一つのWebSocket messageで原子的に送る。Bridgeはhintだけを処理し、JSON-RPC payloadを解析・変更せず、
pluginへhintを送らない。one-shotでは旧backend generationを破棄して新TCPへpayloadを一度だけ送り、最初の完全な
NDJSON responseを得た後に当該generationを無効化・closeしてからbrowserへ転送する。固定delay、EOF待ち、自動再送は
使わない。`hello`、credential管理method、通常commandは従来のpersistent transportを維持する。

この変更はScratch adapterとBridgeのexact compatibility setで検収し、旧新混在を許容しない。exact envelope、未知hintの
actionable error、one-shot中の有限queue、timeout時close・再送なし、response完成→generation無効化→browser転送の順序を
fixture／testで固定する。home-alphaでは`auth_required`直後0msの`pairBegin`、複数回の`pairPoll`、token付き再`hello`、
通常persistent commandまでを一巡する。hintはWireScope observer schema v1へJSON-RPC frameとして投影しない。

### API learning surface — catalog pickerと構造化block value

Catalog Picker初版は`2026-08-02-07`によりb4で一体文字列を既存入力欄へ挿入する形として実装した。
protocol 22では`2026-08-19-02`により、公開値を`block_id`と`state`へ分離する。b4 artifactと
evidenceは当時のprotocol 21実装として維持し、b5のScratch／Python／plugin／WireScope compatibility
setで構造化形へ切り替える。

- pickerは入力支援であり、block IDとstateを別入力として扱う。自由入力・変数・reporterを維持し、reporterを黙って取り外さない。
- vanilla block IDは短縮形（`oak_log`）、それ以外は完全修飾（`examplemod:ruby_block`）を入力する。Python定数と同じ綴りにして、Scratch→Python移行で二表記にしない。
- state propertyを持たないblockと、Minecraft既定stateを使うblockは空state objectとして送る。既存block stateとのmergeはしない。
- 日本語／英語は表示・検索metadataとし、machine ID／property／valueを翻訳しない。日本語表示名、英語表示名、canonical ID、aliasに対する空白区切りAND検索を行う。
- catalog は **hello の `catalogHash` と一致した後だけ** picker で使う。同梱既定版フォールバックは持たない。IndexedDB cache は再取得を省く保存であって、オフライン catalog ではない。
- 状態表示は `NOT ACQUIRED` / `CURRENT` / `UNAVAILABLE` の3つ。適合未確認の catalog を使わないので中間状態が生じない。
- 未接続時の通知は「最初の command 実行時だけ」。`connection_disabled` では接続を促さず展示版の説明を出す（`2026-07-28-01`）。
- `.sb3`にはblock IDとstate入力を分けて保存する。まだstable版で使われていないb4の一体文字列入力について、恒久migrationを作らない。
- getは`([x] [y] [z] のブロック情報)`で一回だけ通信し、`([ブロック情報] のブロックID)`と`([ブロック情報] の状態 [property])`で同じimmutable snapshotを投影する。ID用とstate用に別通信を行わない。
- 取得結果は「このスプライトのみ」の変数へ保存できる。extension共有のlast-valueを作らず、Stage変数へ入れた場合だけ明示共有する。cloneは通常のsprite-local variable規則に従う。
- b4のmain stream 1件でもspriteごとの値処理は独立させ、将来substreamへ写像してもblock value shapeを変えない。
- observation grant と display alias は別票。
- **カタログのID一覧をリストへ入れるブロック（b8）**: 「カタログの［ブロックID／エンティティID／パーティクルID］を［リスト］に入れる」。CURRENTのcatalogから完全修飾IDを辞書順で選んだリストへ一括コピーし、追加の通信はしない。接続直後は既存のcatalog取得の完了を待つ。未取得・取得失敗・接続世代の切替では元のリストを保持して案内し、取得できた空の一覧はリストを空にする。コピーしたリストはcatalogから独立し、自動では更新しない。wireは変えない。human ownerが表示を確認して了承し、b8に入れる（2026-09-30、scratch-editor確定搬送票1 `agent/b8-compatibility@5aaa9c5`）。learner blockとしてb8の非blocker
- **pickerの既定値の省略とBlockInfoTextの手入力（b8）**: pickerは既定値を「（デフォルト）」として1回だけ見せ、選ぶとStateTextから省く。BlockInfoTextの手入力はnamespace省略を受けて完全修飾へ補う（2026-10-02の局所決定、[Scratch block value投影設計](scratch-block-value-projection-design_ja.md) §3・§6）
- **サウンド（b8）**: `world.playSound`／`world.playBlockSound`のcommand 2つと、optionsを組み立てるブロック（`acc9138`）。高さの入力は、数字なら`pitch`、`N0`〜`N24`なら`note`として送る。音名から`note`への換算はユーザーコードで行う（wireは`pitch`と`note`だけを扱う。`2026-09-30-02`、[サウンド拡張の検討メモ](../10-protocol/sound-extension-notes_ja.md) §3.3）
- **ブロックタグ（初回stable後）**: catalogの各block entryへ`tags`を足し、「カタログの［ブロックタグ］を［リスト］に入れる」「ブロックID［ID］のタグを［リスト］に入れる」「タグ［TAG］のブロックIDを［リスト］に入れる」を足す。採用は`2026-09-30-08`、仕様案と作業案は[catalog block tag設計](../10-protocol/catalog-block-tags-design_ja.md)。実装は初回stable後
- **pickerの日本語名と検索（調査中）**: `金ブロック / Gold Block / gold_block`の表示と、日本語名・英語名・ID・aliasのAND検索は、[ブロック値・状態・多言語投影設計](../10-protocol/block-value-design_ja.md) §8と[Scratch block value投影設計](scratch-block-value-projection-design_ja.md) §7で設計済み。名前の出どころ（catalogの多言語metadataのexact schema）が未決のまま止まっていた（hub NOTES 2026-08-19の行の④⑤）。Scratchが現状を調査中で、できればb8に入れる（human owner 2026-09-30）。名前はMinecraft公式の言語データから、IDと各言語の表示名の最小限だけを保存して使い、言語ファイル全体は持たない（`2026-09-30-10`）

共通値モデルは[ブロック値・状態・多言語投影設計](../10-protocol/block-value-design_ja.md)、
Scratch-visibleなStateText／BlockInfoText、Picker、ErrorTextとfixtureは
[Scratch block value投影設計](scratch-block-value-projection-design_ja.md)を正とする。

### 保存・移送作業束（ブラウザ保存はb6 release scope、OS clipboardは保留）

現行の保存・移送モデルは
[Scratch作品の保存・移送設計](scratch-project-storage-transfer-design_ja.md) と
`2026-08-16-01`〜`2026-08-16-03`を正とする。匿名cloud、`/project/<id>`、一般UGC hosting、
`mc-remote-storage`、Backpackは現行計画から撤回した。

- 作品全体はブラウザ保存作品と`.sb3`、スプライトはブラウザ保存スプライトと`.sprite3`で扱う。
- ブラウザ保存は同一storage partition・Editor originに閉じ、Minecraft接続先へbindingしない。
- ブロック移送は、先にブラウザ保存スプライトを同一originのスニペット棚として評価する。OS clipboardは
  別originまたはstack単位の未充足需要が残った時だけ再開する`deferred` trackとし、bundle contractを先取りしない
  （`2026-08-26-01`）。
- ブラウザ保存はb5 completion gateから外す。entry gateのfixtureと作品保存基盤をスプライト保存より先に
  成立させるが、別trackのb6 API本実装完了は待たず、同一sliceで続けて実装できる（`2026-08-25-04`）。
- scratch-editor `agent/wirescope-session-artifact@7d112a544e48391c70c627fd0c7f7572cf6810d6`では、
  `.sb3`／`.sprite3` fixture、作品用IndexedDB基盤、同じdatabaseの別object storeを使うスプライト保存、
  一覧／復元／削除を実装し、deterministic testとlocalhost実browser確認まで完了した。正式evidence、
  default branch統合、公開artifact、release完了は別gateである。
- ブラウザ保存作品とブラウザ保存スプライトをb6 Scratch artifactのrelease scopeへ含める。fixture、秘密非収容、
  作品／スプライトの保存・一覧・復元・削除、同一originの別tab／window共有、file退避説明をb6 gateで閉じる
  （`2026-08-26-02`）。
- OS clipboardによるブロック移送と審査済み教材は独立trackとし、b5／b6へ自動追加しない。前者は
  `deferred`で確定し、ブラウザ保存スプライトの運用評価後、別originまたはstack単位の実需が残った時だけ再開する。
- b10：開いているEditorへの`.sb3`のドロップ読み込み。今の作品をブラウザ保存に保存してから切り替え、失敗したら
  今の作品を残す（storage design §8）。上流Scratchへの貢献の候補（human owner 2026-10-13）。上流へはこのフォークの
  ブラウザ保存を前提にした「確認なし」を持ち込まず、上流の置き換え確認の規則に合わせる。issue／PRは未作成
- McRemote Tutorial / Debug 導線と、最初の1 blockまでの教材を揃える。
- iPad Safari／ChromeでのIndexedDB保存・eviction、Home Screen差分、`persist()`の実効性を実測する。
  `persist()`だけを耐久性保証にせず、重要な作品／スプライトのfile退避を維持する。これらの長期実測はb6 blockerに
  せず、support説明と後続release gateへ反映する。

### Release／運用packageと観測面

- backup 紹介、外部 transfer、restore 手順を同じ運用 package へ追加し、world と credential を分離する。
- 認証前後の availability guard、運用 metric、正規 bulk build / TNT の load test を beta gate へ追加する。
- **Scratch 内 WireScope は接続・pairing の薄い面（mini）に絞る**（`2026-08-02-09` で
  `2026-07-12-07` を部分改訂）。workspaceをreflowせず、script編集面、sprite表示、各tabのpalette／listを
  覆わない原則を維持する。2026-08-27の局所配置改訂では、同決定の具体配置「McRemote block paletteの
  状態領域」を、Code／Costumes／Soundsのtab行右側にある3 tab共通領域へ置き換えた。折りたたみ時はtab行の
  高さへ収まる通常のflex要素、展開時の詳細だけを下向きdropdownとする。残すのは接続状態・pairing進行
  （pair code・実行コマンド・待機・期限切れ・再試行案内）・設定先と実接続先・actionable error・display alias・
  独立WireScopeの起動導線であり、miniの責務は変えない。scratch-editor
  `agent/b6-wirescope-display-filter@5217f4c296a5f69592980b20a4495d86cc1ddcb8`はこの配置を実装した
  push済みcandidateで、対象14 tests、lint、development build、localhostでの配置／全tab共通表示／折りたたみ／
  dropdown目視確認をPASSした。実plugin接続、default branch統合、releaseは本UI確認から主張しない。palette上の
  絶対配置overlayを維持する案は実際に操作を妨げたため採らない。
- **操作のエラーの知らせ方**（`2026-11-20-02`）：入力の誤り、操作への拒否、接続先が応えない操作は、ブロックの種類によらず、
  miniを自動で開いて「最後の操作エラー」に原因を出し、その欄を強調する。上部の通知は、接続の回復（接続、ペアリングのし直し、
  展示版の案内）、建築の送信の途切れ（送れていないのか、送った後の結果が分からないのかを分ける。混雑で拒まれたら待ってやり直す）、
  イベントの取りこぼしと受信の停止に限る。建築モード、TRACEの待ち時間、地面が見つからないとき、カタログを取得できないときの
  説明もminiに置く。FASTの設置は個別の応答を待たないので、serverが個々の設置を拒んだことはScratchから分からない
  （`connection.flush`の応答は、それを送った時点までの区切り）
- **接続の操作をminiに置く**（`2026-12-09-01`、`2400.2`）：miniの責務に接続の操作を加えた（`2026-08-02-09`①の部分改訂）。
  「接続する」ブロックはパレットから外し（パレットは52ブロック）、miniの見出しに状態に合ったボタンを置く。保存した作品の中の
  「接続する」ブロック（VMの`mcremote_connect`）は動き続ける
  - 信号機：Color Modeによらず1つの高コントラストの配色と、4つの小さなアイコン（未接続は灰の`−`、接続中とペア待ちは黄の`⋯`、
    接続は緑の`✓`、切断とエラーは赤の`!`）。緑は、tokenを付けたhelloが成功し、protocolが合うと確かめた後にだけ出す
  - 状態の札（`ja`／`ja-Hira`／`en`）：`未接続`／`まだ、せつぞくまえ`／`Not connected`、`接続中`／`せつぞくちゅう`／`Connecting`、
    `ペア待ち`／`ペアリングまち`／`Pairing`、`接続`／`せつぞく`／`Connected`、`切断`／`せつだん`／`Disconnected`、`エラー`／`エラー`／`Error`
  - ボタン：つながっていないとき（未接続、切断、エラー）は`[接続する]`／`[せつぞくする]`／`[Connect]`。つながっていて別の接続先を
    選んだときは`[切り替える]`／`[きりかえる]`／`[Switch]`。接続中とペア待ちのときは`[キャンセル]`／`[キャンセル]`／`[Cancel]`で、
    押すと接続の試みと`auth.pairPoll`を止める。つながっていて設定先と実接続先が同じ間と、接続を無効にした展示版では出さない
  - 札は角の丸い長方形、ボタンは丸いピルにして、形で見分ける。案内の文の中のボタンの名前は、ボタンと同じ青いピルで示す。
    切断とエラーのときの「次にすること」は「もう一度、[接続する]を押してください。」（`もういちど、[せつぞくする]をおしてください。`／
    `Click [Connect] again.`）。直前のエラーの見出しは「最後に起きたエラー」（`さいごにおきたエラー`／`Last error`）
  - アイコン：拡張機能のカードとminiのTNTのアイコンを、彩度と黒い線を抑えた絵に替えた。パレットの見出し（`menuIconURI`）と
    各ブロックの先頭（`blockIconURI`）にも出し、ほかのブロックと見分けられるようにする
  - エラーの`[コピー]`：画面の詳細はJSONのまま。コピーする文の先頭に、原因の文、座標などの補う事実、`method`、`origin`／`delivery`、
    `server`（実装名と版、protocolとMinecraftの版）、接続先の`target`を付け、空行の後に詳細のJSONを続ける。tokenとペアコードは
    入れない。`target`のprivate address（`localhost`、loopback、privateとlink-localのIPv4とIPv6、`*.local`）は`[REDACTED]`にする
    （`2400.2.0`）
  - UIの言語は`ja`、`ja-Hira`、`en`だけ（ほかの10言語は、hub NOTESの「Scratchの言語を足す」の行）
  - 保存したtokenを捨てる操作（`2026-12-09-05`）：miniの展開した詳細に`[保存したペアリングを消す]`／`[ほぞんしたペアリングをけす]`／
    `[Forget saved pairing]`を置く。接続を有効にした版で、選んだ接続先にtokenが保存されていて、接続中とペア待ちでないときだけ出す。
    押すと、選んだ接続先の`localStorage`のtokenだけを消し、その接続先につながっていれば、つなぎ直さずに切って「未接続」へ戻す。
    serverのrevokeとは言わない。`permission_denied`では自動で消さず、miniを開いて、`[保存したペアリングを消す]`の後に`[接続する]`で
    ペアリングし直す案内を出す（`2400.2.0`、PR #42）
  - 残り：自動の復帰と、hub NOTESの「Minecraftサーバーの再起動の後」の行の⑫⑬⑭

#### WireScope 実装ロードマップ

正本は `2026-08-06-03` とし、独立 WireScope は共通の `@mc-remote/live` web app と
Scratch／Python それぞれの source adapter・launcher で構成する。別々の UI app は作らない。
observer schema は初版から `streams[]` を持ち、`1 stream = 1 connection = 1 build state` を維持する。
target と stream を同一 ID にせず、将来は target 配下へ main／substream を追加する。

##### Scratch read-only 参照実装の到達点（2026-08-07）

最初の縦切りは実装済みである。共通 `@mc-remote/live` app、
`schema=mcremote.observer`／`schema_version=1`／`streams[]` の observer contract、Scratch main
stream lifecycle fixture、Scratch の generation-side allowlist adapter、WireScope mini から別 origin
app を開く導線までを含む。handoff は送信元 window・exact origin・exact `targetOrigin` を検証し、
`MessageChannel` と15秒有効・一回限りの grant を使う。直接アクセスした WireScope は観測権限を持たず、
fail-closed の待機画面を表示する。

observer へ生成するのは sanitized hello、permissions、world constants と、allowlist 済みの
hello／建築／world／player frame・payload だけである。`auth.*`、token、pair code、player UUID、
credential／device 情報、無制限な frame 履歴や VM 内部状態は生成しない。grant、history、observer
session は `.sb3`／Web Storage へ永続化しない。

WireScope、Scratch／McRemote UI、McRemote extension blocks は `en`、`ja`（「日本語」）、
`ja-Hira`（「にほんご」）を持つ。`ja-Hira` は独立した正式 locale ID であり、大文字・小文字を
正規化した判定後も canonical ID `ja-Hira` を保持する。McRemote の学習者向け `ja-Hira` 文言には
漢字を含めず、固有名詞、接続先、入力値は原表記を維持する。

検証済みは、`@mc-remote/live` 3 test files／15 tests、lint／format、web app／library build、
scratch-gui 関連 5 suites／41 tests と変更範囲 lint、scratch-vm McRemote 関連 59 subtests／
172 assertions と webpack build、scratch-gui production build、静的な CSP meta・handoff message・
永続化 API 非使用・秘密情報非生成、実ブラウザーでの直接アクセス fail-closed と `ja-Hira` 表示である。

残る gate は、実 Scratch→Minecraft 接続から独立 WireScope までの完全 E2E、別 origin 配信で
CSP／COOP／cache／artifact identity を応答 header と deploy smoke で保証すること、Pythonの実artifact配布／
browser launcher／real-browser attach、multi-stream／multi-source、長期観察、将来console sourceである。
正式 evidence record は
実接続 E2E または deploy gate の実施時に作成する。

##### 共通session coreの実装具体化（2026-08-11）

`2026-08-11-02`に従い、Scratch adapterのselection windowを`2,000ms`として、15秒のgrant寿命とは
別定数へ分離した。openerは候補条件に留め、window内に有効なMessagePortを受理した時点でScratch adapterを
確定し、port受理後はstation adapterへfallbackしない。

session protocol v1の初期serialized shapeは
`mc-remote/live/test/fixtures/observer-session-lifecycle.ndjson`へ固定した。既存Scratch wireは履歴省略を
持たないためadapter内で`dropped_frames: 0`へ正規化し、`mcremote.observer` schema v1へhistory fieldを
追加しない。Python station adapterは同fixtureをconformance入力として利用できる。

当初搬送時点はScratch `develop@1cf1f02c6a6519b2edf3514a47481ad36d44a363`上の未commit worktreeだった。
その後、selection window、session fixture、artifact、station attachを
実装・artifact source `192d1e3ccd213fb5012b92655e51b779270e15be`へ固定し、PR #16のmerge commit
`27f8906170bec5146714358d7017dbd601504775`としてremote `develop`へ着地した。

##### Immutable artifact contractの実装具体化（2026-08-11）

`2026-08-11-02`に従い、共通appをdeterministicな`wirescope-app.zip`とdetached
`wirescope-app.manifest.json`として生成する。manifestはarchive hashと既決のsource／build／protocol／asset／
license identityを持つが、ZIPへ内包せず、自分自身のhashを内部へ持たない。Python wheelとStack lockはarchiveと
manifest双方を外側でpinし、manifest内archive hashとも照合する。runtime port／attach codeをimmutable assetへ
埋め込まない。

正式artifact生成はclean-checkout gateを必須とし、dirty worktreeから作った出力を正式identityとして配布しない。
当初搬送時点はScratch `develop@1cf1f02c6a6519b2edf3514a47481ad36d44a363`上の未commit worktreeだった。
generator、CLI、NOTICE、package scripts、protocol version constants、testsを含む固定参照は
`192d1e3ccd213fb5012b92655e51b779270e15be`である。同commitのclean checkoutから生成した
`wirescope-app.zip`のSHA-256は`947a6d478439ce60199be1b18b3c8d3cebdb46d2c022f8d9933138b23b2a5897`、
detached `wirescope-app.manifest.json`は
`4310ae34ec04997dbf136afa463a39de08ef97acc651f6fb70357b272ea1a143`である。同一入力からの2回生成、
全assetのbyte数／SHA-256照合がPASSした。これは正式配布済みという意味ではない。

##### Artifact delivery unitの固定（2026-08-12）

`2026-08-12-02`に従い、consumerへ渡す単位をcanonical filenameとbytesを変更しない
`wirescope-app.zip`／`wirescope-app.manifest.json`のexact 2-file pairへ固定した。wrapper archiveや第三の
generated lock fileは追加せず、受領distributionが両hashの外側pinとpackage inventory検証を所有する。
Python wheelは両fileを個別package dataとして`RECORD`で検証する。

Scratch実装は`agent/wirescope-artifact-delivery@09ccd563c93048f8a1d0a3dc1cee2d1f0ffb4681`で、clean source
`192d1e3ccd213fb5012b92655e51b779270e15be`からの再生成hash、ZIP integrity、AGPL `LICENSE`、NOTICE、
対応source導線、protocol compatibility setを確認した。`@mc-remote/live` 48 testsとbuildがPASSした。
Actions artifactや一時handoff directoryを公開配布正本とせず、公開channelはE2E／license gate後に判断する。

##### Station attach v1 fixtureの固定（2026-08-12）

`2026-08-12-01`に従い、station attach v1のbootstrap、attach request、error mapping、byte上限、
security header、NDJSON framingを、固定参照
`agent/wirescope-session-artifact@192d1e3ccd213fb5012b92655e51b779270e15be`の
`mc-remote/live/test/fixtures/station-attach-v1.json`へ固定した。fixture内容のSHA-256は
`b50ce8e0cb8a6bb06f75d9bdad59b83006c92683bd73ced84a18223dde21fa81`である。

Scratch browser adapterとPython loopback stationはこのfixtureを共通wire contractとして使い、client別shapeを
作らない。attach codeをURLへ置かず、responseを一括で無制限bufferへ保持せず、strict UTF-8／LFのNDJSONとして
逐次処理する。CR／CRLF、BOM、空line、未終端line、上限超過lineは拒否する。

Scratch側は47 tests、build、Scratch regression 3 testsがPASS。Pythonの機械的conformanceは
`Naohiro2g/minecraft-remote-api@14a662e173e3805870987691a938292a5de6e456`、実loopback HTTP stationは
`main@973c7f44211ad0fc2f87e1d119dcdbf04983a52f`へ固定した。Python wheel同梱とautomatic browser launcherは
`codex/wirescope-wheel-browser-e2e@8c2360abffe64d3d0b84e2a8b3e1c5da7d25d018`へ到達した。attach code
再発行trigger、実browser UIによる共通app／MessageChannel regression照合は未実装／未検証のまま維持する。

Scratch PR branchの既存CIではscratch-gui lint 2件が失敗したが、対象の
`packages/scratch-gui/test/unit/util/mcremote-wirescope-source.test.js`はPR差分に含まれない。今回の
session／artifact／station attach sliceの合格根拠には、この無関係な失敗を含めない。

##### 共通display alias contract v1（2026-08-12）

`2026-08-12-03`に従い、Scratchのalias生成語彙をsource横断の16語と
`WORD-WORD-NNNNNN`形式へ固定した。機械可読正本は
`develop@3b3d1f1c8a0dd66d265c5c6ea515cc5ac291209b`の
`mc-remote/live/test/fixtures/display-alias-v1.json`（SHA-256
`85c8159a8b74788c0cf978078094d23a3cdae83c0be5e9aa9552bb820c8389ca`）である。source実装commitは
`8678cfb44cd58275a76d7254297d32d147a67e71`である。

Scratchは60 tests／174 assertions、`@mc-remote/live` 9 files／48 tests、scratch-vm lint error-zero、buildが
PASSした。aliasは表示専用の非秘密情報で、`source_kind`、target／stream ID、attach／認可と分離する。
observer schema v1と既存lifecycle fixtureは変更していない。Pythonの現行8桁uppercase hex生成器は、共通fixture、
active衝突再生成、connection epoch lifecycleへの後続移行対象である。

##### 初期版の live-human 検収（2026-08-08）

Scratch 初期版は `Naohiro2g/scratch-editor`
`develop@1cf1f02c6a6519b2edf3514a47481ad36d44a363` で commit・push 済みとなり、schema v1 と
狭幅 read-only UI を初期版の合格点として受理した。protocol `21.0.0`／Minecraft `1.21.11` の
local environment を使う live-human E2E で、Scratch→Bridge→Minecraft→独立 WireScope の
`hello` と `chat.post` の request／response、同一 main stream の継続更新を確認した。Minecraft、
Scratch、WireScope を横並びにできる狭幅2 column UI と `ja-Hira` 表示も人間確認済みである。

schema v1の`streams[].hello`は初期handshakeの記録であり、protocol 22ではそこにある`dimension`／`origin`を
接続時の値として保持する。後続の`build.setDimension`／`build.setOrigin`を受けても`hello`を現在値で
上書きしない。現在の可変 build state は schema v1 の未宣言 field として追加せず、次の schema slice で
`current_build_state` と lifecycle／fixtureを共に定義する。現在値を得るためだけに Minecraft を25msごとに
pollingする方式も採らない。この分離により、Scratch／Python adapter は同じ handshake record と可変状態の
境界へ追従できる。

これにより、上記2026-08-07到達点の「完全 E2E」gapは、初期 main stream の `hello`／`chat.post` と
継続 snapshot の範囲で閉じた。残るのは公開配信の CSP／COOP／cache／artifact identity deploy gate、
Pythonの実artifact配布／launcher／real-browser attachとdeployment profile別の後続transport、実際の複数 connection を使う
multi-stream E2E、現在 build state の次 schema
slice である。正式根拠は
[2026-08-08 WireScope initial live-human record](../14-evidence/records/2026-08-08-wirescope-initial-live-human_ja.md)
を参照する。

1. **b3 前に計画した Scratch read-only 版（最初の縦切り実装済み・未配信）**
   - Scratch を先行参照実装とする。b3 blocker にはせず、b3 release には同梱しなかった。
   - observer schema、security allowlist、lifecycle fixture、Scratch adapter 契約を schema v1 として固定した。
   - 初版は Scratch の main stream 1件を観察し、別タブ／window で sanitized hello、permissions、world constants、frame／payloadを read-only 表示する。
   - runtime config の信頼済み URL、origin/source 検証、exact `targetOrigin`、`MessageChannel`、一回限り grant を使う。
   - 公式public betaのcanonical WireScope URLは`https://wirescope-beta.mc-remote.com`とする。DNS／TLS、
     runtime config切替、両originのCSP／COOP／Referrer-Policy／cache、deploy smokeは別gateであり、
     hostname決定だけで配信済みとは扱わない（`2026-08-20-01`）。
   - `auth.*`、token、pair code、player UUID、credential 情報を独立 WireScope へ渡さない。
2. **b3 後：Python 追従**
   - Python API 担当は b3 release 後に着手し、Scratch が先行固定した schema、fixture、adapter 契約へ追従する。
   - Python adapter conformanceは合格済み。最初のstation実装はbrowser-loopback profileへ限定し、source process内のin-process stationとする（`2026-08-11-03`）。
   - 共通app、same-origin station attach、observer session envelope、artifact contractの正本は[station attach設計](../15-wirescope/wirescope-station-attach-design_ja.md)とする。
   - `wirescope=True`は`WireScopeStation.local()`のlow-floor省略形とし、cross-process、LAN、VPSへ意味を拡張しない。引数なし`mcremote wirescope`は予約のまま維持する。
   - Scratch app側はMessageChannel adapterとstation attach adapterを共通session coreから分離し、選択を状態機械とtestで固定する。
   - Scratchはcross-origin browser source handoffの初期profileである。第二のbrowser sourceが具体化した時点で
     共通handoff familyをfixture付きで一般化し、Scratch偽装、source別UI／hostnameを作らない。この一般化を
     b4へ遡及せず、b5へ自動追加しない（`2026-08-20-02`）。
   - 初版は `Minecraft.create()` で成立した main stream 1件を観察する。
   - Scratch 後続前段と短期間だけ並走して両 adapter の conformance を確認し、長期間の共同設計状態にしない。
   - `2026-08-16-08`により、共通app／artifactとPython main streamのreal-browser E2Eはb4初期版の一部とする。
3. **後続前段：Scratch main／substream と長時間観察**
   - Scratch object model から main／substream への別途確定する写像に従い、各 stream を独立 connection・独立 build state として観察する。
   - observer session が開いている間の長時間観察を実装する。
   - observation history、grant、observer session は `.sb3`／`localStorage` へ永続化しない。
4. **後続中段：Python substream と複数 source**
   - Python の明示 substream API へ追従し、複数 source／複数 stream の read-only 観察、検索、比較を実装する。
   - source／target ごとの grant を分離する。
5. **後続後段：独立console sourceの予約**
   - browser observerへcontrol capabilityを付与せず、consoleを実装する場合は自前でpairingする独立sourceとして別streamを持たせる（`2026-08-10-03`）。
   - commandの認可、transport、target、教材gateは着手前に別途設計・批准する。openerの既存connectionを借りた代理送信を採らない。

`2026-08-02-09` のScratch read-only実装、grant、display alias、generation-side allowlistは維持する。
共通配置とPython transportの正本は
[WireScope deployment設計](../15-wirescope/wirescope-deployment-design_ja.md)、共通app attach／artifactとPython
初期profileは[station attach設計](../15-wirescope/wirescope-station-attach-design_ja.md)、長期ビジョンは
`2026-08-10-03`とする。別origin配信ではCSP／COOP、cache、artifact identity、deploy smokeを配信側のgateに
加える。handoff成立にはScratch側のreferrer送出とWireScope側のopener維持が必要なため、両originを一組で
browser smokeする。Python loopback stationの`COOP: same-origin`をpublic handoffへ流用しない。

per-sprite 第 4 tab は stream が実在するまで park する。main stream／substreamとScratch objectの写像は
`2026-08-16-08`によりb4 scope freeze前gateから外し、post-b4の独立sliceで再開する。

### Scratch LANパッケージ

取得から再開・更新までの設計は`13-scratch-client/scratch-lan-package-design_ja.md`（`2026-10-13-02`、`2026-10-13-03`）。
ファイルの書き出しは`13-scratch-client/scratch-project-storage-transfer-design_ja.md` §14（`2026-10-13-04`）。Scratchの設定 →
Minecraft Remoteには、保存した接続先が`connection_targets`として出る。

- **本家 `scratch-editor` 同期完了（2026-12-14）**：[PR #43](https://github.com/Naohiro2g/scratch-editor/pull/43)（`develop` `b1a8cb81476ff8c7095994de7091c1b285266506`）で本家 `scratchfoundation/scratch-editor@develop` `87953eedf95acc4726fda9acc49b20f7b9e734a1`（`16.0.1`、`@scratch/scratch-blocks` の monorepo 統合・`.nvmrc` `24.24.0`・`update-legal` 検査）へ追従完了（`behind 0`）し、`scripts/build-mcremote-local.py` と `.github/workflows/mc-remote-images.yml` を追従させた。
- **LAN案内パスの `HOME/mc-remote/tools/` 更新（2026-12-15）**：[PR #44](https://github.com/Naohiro2g/scratch-editor/pull/44)（`develop` `88229a79820f3fbbc132814782c3c397b53a15d0`）で `mc-remote/local/USER_GUIDE_ja.md`・`README.md` の配置先を `HOME/mc-remote/tools/mc-remote-scratch-LAN/`（`2026-12-14-01`）へ更新した（既公開 `v2400.2.0` は再ビルドしない）。

### protocol 22／b5とprotocol 23／b6 plugin APIのScratch投影

b5／b6の横断scopeはDECISIONS `2026-08-16-04`〜`07`／`2026-08-26-06`と
[wire contract](../10-protocol/wire-format-design_ja.md) §5.4〜§5.8を正とする。Scratchはserverの
`events.poll`を利用者へ直接露出せず、connectionごとに一つのpollerからtype別hat blockへ投影する。

- mixed batchをFIFOでtype別hatへ振り分ける。
- event DTOは起動したScratch threadへ個別に束縛し、共有の「最後のevent」を作らない。
- overflow、capacity loss、明示破棄を確認可能にし、空batchや通常切断へ畳まない。
- disconnect時にpoller、cursor、thread context、event cache、entity handle cacheを回収する。
- event座標をworld blockへ渡す前に、eventがcaptureしたdimension／originと現在値の一致を確認し、
  不一致をactionable errorにする。
- b5で公開するevent surfaceは`block_right_click`／`chat_posted`／`projectile_hit`のhatに限定する。
  raw poll block、filter、`events.clear`は公開せず、filter／clearはb6へ置く。
- b6／protocol 23ではwire type `block_right_click`を除去して`pickaxe_poke`へ置換する。exactなScratch
  block label／menuは共有fixtureとsurface設計で固定し、本節から推測しない。scratch-editor
  `agent/b6-pickaxe-poke@e6b0d35cd2`は`whenPickaxePoke` hat、threadへ束縛するevent validation、
  `item` property menu、ja／ja-Hira翻訳、WireScope source adapter allowlistを実装済みである。
- b6 sign三操作は`2026-08-26-05`のexact wireへ投影する。`getSign` reporterは両面4行、色、5装飾、waxedを
  full snapshotとして返し、network accessなしのtext／color／decoration／waxed accessorで読む。`setSign`は
  指定面4行のfull replace、`updateSignLine`は面＋0始まり行index一件のPATCHとしてcommand blockへ出す。
  初期Scratch write surfaceは正式`LineSpec`のplain string shorthandだけを公開し、色／装飾object書込みは
  まだ出さない。これはwire contractの変更や欠落でなく、ブラウザでblock面を確認して人間承認したsurfaceの
  絞り込みである。readはfull `LineValue`を失わない。
- b7／protocol 23.1はplayer／entity directionのget／setとdamage-capableな`world.strikeLightning`、b8／23.2は
  nearby／entity pose／removeとparticle receiver／typed dataを扱う。get／setをbeta間で分割しない。
  particleのb7 Stage 1はplugin内部の`ParticleBuilder`移行だけなのでScratch surfaceを変えない。b8では
  protocol mirrorと互換認識を先に揃えられるが、学習者向けparticle blockは別trackで追従し、plugin／Pythonの
  b8 releaseを自動的にHOLDしない。Scratch blockのexact label、menu、reporter／command形は各wire contract
  lock後に固定し、raw UUIDやcomma-separated valueを旧実装から持ち込まない。

b7では学習者向けblockを追加せず、protocol ownerとして`develop@773e2984132d82bb6e740d6458107fe42ef68a0a`へ
23.1 mirrorとsuccessor fixtureをstrict fast-forwardした。fixtureは20,367 bytes、93件、SHA-256
`586d24bf40136eec31f1827f23ef5b317f15100a17a635d7fe9f165e0af40dce`で、McRemote／Pythonのdefault branch配置物と
exact一致する。Scratch GUI、Bridge、WireScope、Pages、OCI、tag／releaseはこのsource統合から主張しない。

`world.spawnEntity`のhandleは副作用と同じresponseから原子的に受け取る。共有の`last entity` reporterは
作らない。副作用reporterをmonitor不能にできるruntimeではreporterを優先し、保証できない場合は
出力変数付きcommand blockへ確定する。この選択はScratch runtimeのprototype結果を待つ。

wire paramsは`[x,y,z,entity]`の座標先行順、`world.spawnParticle`は9／10 paramsの座標先行順と
force省略時`true`とする（DECISIONS `2026-08-21-01`）。VM unit、observer fixture、WireScope params
validatorを同じ順序へ更新し、旧順序とのunionを受理しない。

protocol 22のScratch公開面は`建築するディメンションを[overworld]にする`相当のcommandを
`build.setDimension`へ投影する。menuは`overworld`／`the_nether`／`the_end`を提示できるが、自由入力では
`myworld:world`等の一般namespaceも受理する。runtimeへ保存する現在値、hello、player／event DTOは完全修飾
DimensionKeyとし、`world`／`normal`／`nether`／`end`をaliasにしない。旧`setWorld` opcodeやfieldの
migrationは作らない（`2026-08-22-02`）。

Scratch候補`5c93a70494`は搬送時点でclean・未pushで、構造化block値、StateText／BlockInfoText／ErrorText、
Picker、`getBlocks`／`getHeight`／spawn、DEBUG／TRACE／FAST、`connection.flush`、既存b5 methodの
WireScope v1.1投影を実装済みと報告した。source固定・横断合格は未主張であり、b5残範囲は3種eventの
poller／hat／thread context／loss／lifecycle、plugin fixture conformance、clean artifact、full regression、
実plugin smoke、real-browser WireScope E2Eである（`2026-08-21-02`）。

protocol 23のevent置換candidate `e6b0d35cd2`はpush済みで、`@mc-remote/protocol` 12件、
`@mc-remote/live` 66件、scratch-vm対象351件、scratch-gui対象test、変更範囲lint、i18n抽出、VM buildを
PASSしたと報告された。VM integration全1389件中2件は並列実行時だけ失敗し、個別再実行ではPASSしたため、
本sliceと無関係な環境flakinessという搬送元判定を記録するが、full regression PASSへは数えない。実pluginとの
live-human、正式evidence、default branch統合、公開artifact／releaseは未実施・未主張である。機能実現の
位置と昇格モデルは本event置換の追加実装を要求せず、既存のplugin API一操作をScratchへ投影する位置づけを維持する。
sign三操作candidate
`agent/b6-pickaxe-poke@9dbdc1aeb00e9873cf0eb4de226c11acb4ea0cb4`は、新規`SignInfoText`、
`getSign`／`setSign`／`updateSignLine` block、read accessor、面／行／装飾menu、sign固有wire error reason、
ja／ja-Hira表示を実装した。write commandは既存DEBUG／TRACE／FAST pathを再利用する。搬送元はscratch-vm
対象375件、scratch-gui l10n 4件、lintを再実行してPASSし、i18n抽出とwebpack buildの先行PASSも報告した。
plain textだけを入力するwrite blockの絞り込みは実browserで人間承認済みである。この個別candidate時点では、
実plugin接続によるsign三操作のlive-auto／live-human、共有fixture、formal evidence、default branch統合、
releaseは未実施・未主張であった。

後続のb6統合sourceは`agent/b6-source-refresh@104f194deddc9c244e6e07c4223965c792551f9d`である。
`@mc-remote/protocol`へsign三method／型／reasonをmirrorし、owner fixture
`sign-v23.json`／`events-v23.json`を発行、VMの診断用versionを`2300.0.0b6`へ揃えた。protocol 22の
`spawn-v22.json`は履歴のまま保持し、current handle assertionは`mcr_eh_`へ分離した。protocol 22/22、
対象VM 416/416、build／lintをPASSし、McRemote／Pythonも同じfixture bytesへ接続したため共有fixture gateは
PASSした。これは実plugin接続、formal evidence、artifact、default branch統合、release完了を意味しない。

後続のscratch-editor
`agent/b6-wirescope-display-filter@3c199b08645306fc77441f59e89d5ebacbb9d836`はprotocol 23 cleanupとして、
scratch-vmのcommand／event検証、Scratch WireScope source adapter、`@mc-remote/live` observerを`mcr_eh_`へ
揃え、旧`mceh_`をalias受理しない。protocol 22のtype-check用歴史fixture `spawn-v22.json`は改名せず残した。
また、test harness `FakeWebSocket`のmock hello補完を`/^23\./`の直書きから静的公開された
`Scratch3McRemoteBlocks.PROTOCOL_VERSION`のmajor導出へ変更し、次回major更新時の同箇所追従を不要にした。
対象test／lint／buildはPASS報告済みだが、default branch統合、実pluginとのlive-human、横断fixture、
正式evidence、artifact統合／releaseは未完である。

同branchの後続`c720341a2cee4b01f2b2a227cf6379ac0ac92db2`は、現在保持するframe windowだけに作用する
WireScope表示filterと、`FRAME_LOG_LIMIT=100`超過trim件数の`dropped_frames`累積を実装した。filterはframe log、
wire、server event ring、poll頻度、payloadを変更しない。`@mc-remote/live` 119件、scratch-vm対象404件、
scratch-gui source対象13件、変更範囲lint／buildをPASSし、deterministic sourceを使った実browser確認では、
空振りpollの既定非表示、request／response pair連動、件数、105→5／125→25の欠落表示、reload後の選好復元を
確認したと報告された。実McRemote plugin E2E、and／or検索の全組合せ、iPad／Safariは未確認である。
`2026-08-27-01`でmethodグループ8種＋`other`、event 5分類、pair、検索、件数、保存stateと現行UI表示集合を
b6 client-only UX v1として人間批准した。これはwire／server filter／observer allowlistを変更せず、実plugin E2Eや
b6 release gate通過も意味しない。exact表示挙動は`15-wirescope/wirescope-deployment-design_ja.md` §14を正とする。

Tier 2 real-browserで、tab行miniのdropdownが親panelにclipされる不具合を発見した。GUI source
`agent/b6-source-refresh@1d1b21d5acdbabdb596476c087c14033d5c33d32`はclipを子要素へ限定し、三tab、折りたたみ、
palette非干渉、dropdownをPASSした。さらに空振りOFFでもpending `events.poll` requestが一瞬表示され、約1秒周期の
全table再構築がpayloadの選択／copyを壊す不具合を実plugin接続中に発見した。これはfilterの最終結果だけでなく、
観察中の操作安定性の問題なので、見た目だけの差として残さなかった。

scratch-editor `agent/b6-wirescope-poll-pair-stability@7b4f71d71e8ecd665d402682e677dc4e425d160f`は、pending
pollをresponseまで表示保留し、pair完成後に原子的判定する。また、表示frameの`sequence` signatureが変わらない
snapshotではtable bodyを再構築しない。130/130件、lint／buildをPASSし、実plugin＋local Bridgeのreal-browserで
空振りpoll中の選択／copy、poke pairの同時表示、player method pairの表示／非表示をPASSした。

後続`24077ef005e4969bf3a7434b45532ae53cefbc28`は各streamへclient-onlyの「表示を一時停止」を追加した。停止中も
frame収集、poll、`dropped_frames`を継続し、停止snapshotへのfilter／検索、新着badge、最新windowへの一括再開を
行う。停止stateは保存せず、観測target変更時に破棄する。deterministic sourceのreal-browserと130/130件、lint／buildに
加え、実plugin接続browserでもtable固定、新着件数、選択／copy、一括再開をPASSした。観測target変更後の自動再開と
live `dropped_frames`は未確認である（`2026-08-28-01`）。current WireScope artifactと
正式な検証境界は[WireScope設計](../15-wirescope/wirescope-deployment-design_ja.md) §14.5／§14.6および
[formal record](../14-evidence/records/2026-08-28-b6-scratch-wirescope-live-human_ja.md)を参照する。

同じcurrent checkoutの実browserで、Scratch sign text-only v1はfront四行replace、full readの文字／black／装飾なし／
unwaxed、back index `2`だけのPATCHと他行／他面不変をPASSした。作品は自動保存→別tab復元→削除、スプライトは
右クリック保存→別tab作品へ追加→削除、同一origin／browserの一覧共有をPASSし、試験用storage recordだけを清掃した。
signが現行WireScope allowlistへ出ないことも既決境界どおりである。これによりb6 Scratch coreのTier 2実browser項目を閉じる。

後続のdefault branch統合は`develop@df9264ec355dd722a848df46e96d4b0fc9340ca2`で完了した。
`24077ef005e4969bf3a7434b45532ae53cefbc28`をconflict／手動編集なしでno-ff mergeし、candidateとの機能差分はない。
protocol 22/22、WireScope 130/130、Bridge 30/30、GUI 471件PASS＋既知1 skip、lint／buildをPASSした。
scratch-vm aggregateは4003件中3998件PASS、担当が残る2件を既知の並列resource競合としてisolated 283/283件を
PASSしたと報告した。総数との差にある残り3件のstatus内訳は返却にないため、最終artifact freeze前にexact集計を
補う。これは現時点で新規regressionを示すものとは扱わず、統合後artifactとrelease完了もまだ主張しない。

monitor-driven reporterには、monitor評価のthrottle、同一引数のin-flight request coalescing、
disconnect時のcache破棄を設ける。明示的なscript callは毎回実行する。対象は
`world.getHeight`、b8のentity pose／nearby、queue metric等である。`world.getHeight`はoptional引数を
一つのblockへ押し込まず、maxYなし／ありの二reporterへ投影する。`height_not_found`を`-1`へ変換せず、
空文字＋actionable errorまたは別found状態のどちらにするかを実装前に固定する。

連続位置は小数第3位、yaw／pitchは小数第2位にpluginが正準化したwire numberを受け取る
（DECISIONS `2026-08-19-01`）。Scratch adapter／blockは値を再round、yawを再wrap、pitchをclampしない。
monitor等のUIが末尾ゼロを補っても、thread context、変数、WireScope frameの値を変更しない。set系blockは
入力を表示桁へ丸めず送信し、適用後状態が必要ならget系を明示する。integer fieldの小数入力を黙って整数化しない。

build modeはmode別setterや接続panel設定に分けず、保存される
`建築モードを [MODE] にする（TRACEの待ち時間 (秒)）`command blockへ投影する。b5のmain streamでは
全Stage／sprite／cloneが共有し、block実行時だけ`connection.flush`後にmode／delayを原子的に変更する。
新streamはDEBUG／0.25秒、TRACE delayは有限な0〜2.0秒でclampせず、呼出元threadだけを待たせる。
FASTはnotificationでmachine token `sent-unconfirmed`、日本語「送信済み・結果未確認」、英語
`Sent · unconfirmed`とする。
明示barrier用の「送ったブロック設置が終わるまで待つ」を追加し、tab closeでflush完了を保証しない
（contract=`2026-08-20-03`、b5配置=`2026-08-20-04`）。Scratchのmode／flush実装とfixtureを
post-b5へ送った状態でb5全体GREENとしない。

b5のWireScope schema v1／compatibility revision v1.1対応はplugin fixture、Python observer projection、Scratch source adapter、
common app artifactと同じcompatibility setで行う。plugin wire conformanceと共通UI／real-browser E2Eは
別gateとし、Scratch側だけでallowlistやlegacy methodを拡張しない。

### お知らせのL10N

`2026-12-12-01` により、Scratchの対象全12ロケールで告知を扱える仕組みを次段階に置く。
初期の文面は日本語を原文とする日英で、表示言語に対応する文面がない場合は英語を表示する。
ホームページ・READMEの言語方針の見直しと歩調を合わせる。既存の単一言語の告知を読み続けられるようにする。
先行段階として、Stackが配信先ごとに選んだ日本語の運用者告知を従来の形式で配信している。
配信先と表示言語の責務は [配置インターフェース](../00-hub/deployment-interface-design_ja.md#3-設定は所有者ごとに二つへ分ける) §3 に沿う。

後続の設計で、Scratchの実際のロケール識別子と対応範囲を照合し、翻訳の入力形式と配信形式を決める。
見出し・本文・リンク文言を一組で選ぶ形を候補とし、運用者告知と製品告知の両方に同じ言語選択を適用できるかを
Scratch側で確かめる。配信契約が決まったら、Stackの入力と配信結果をScratchの表示と照合する。

## 4. 搬送と確認

b3 の確定搬送票は本書の §2 と該当 DECISIONS ID を参照し、凍結した原点文書を根拠にしない。
scratch-editor 側は実装・検証結果を source commit、test class、実行 command、evidence path 付きで戻す。
knowledge 側が検収して公開正本へ着地し、commit / push 後に着地確認票を発行する。
