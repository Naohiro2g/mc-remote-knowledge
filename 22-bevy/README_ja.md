# Minecraft Remote Bevy App

Bevy Webアプリの設計スポーク。.NET箱庭のserverへつなぐ2つ目の参加アプリとして、手元で実験する（`2026-11-27-01`。
呼び方は`2026-11-28-01`）。前の記録の「Bevy箱庭」と「Bevy Web」はBevy Webアプリを、「Unity箱庭のserver」は.NET箱庭のserverを指す。

## 現在地

- 2026-11-27：Bevy Webから始めると決めた（`2026-11-27-01`）。hub NOTESの「Bevy（＋Blender）の箱庭」（2026-11-24）を昇格した
- 2026-11-28：Bevy WebアプリとRust箱庭（検討中）と呼ぶことにし（`2026-11-28-01`）、repoを`mc-remote-bevy-app`へ改名した
  （`2026-11-28-03`①）。GitHubでの改名はhuman owner。coordinatorが`README.md`と`AGENTS.md`の名前を直し
  （`240c55664c19ad0c8bc776a70f16a4351b7f5f8e`）、手元のcloneのremoteを替え、`AGENTS.md`のbootstrap commandが通ることを確かめた
- repository: `Naohiro2g/mc-remote-bevy-app`（human ownerが2026-11-27に`mc-remote-bevy-sandbox`として作った。public、LICENSEはMIT、
  default branchは`main`。初期commit `4f08a2b077c3adb1cfc96356126eee3a973e1b3b`）
- 入口（2026-11-27、coordinator）: dev-repo protocolの雛形の`AGENTS.md`と、`.gitignore`へoperator-localのfile（`CLAUDE.md`、
  `NOTES_ja.md`、`handoff-materials/`、`.env`）を足した（`8bfc86003c13c2bb3a0e651af9e676c3ed1b95fe`）。手元のcloneに`CLAUDE.md`（`@AGENTS.md`の1行）を置き、
  `AGENTS.md`のbootstrap commandが通り、runtime blockのmarkerが1組だけあることを確かめた
- 相談の票（2026-11-27）: `00-hub/bevy-sandbox-consultation-instructions_ja.md`。codeは書かない
- 相談の返却（2026-11-28）: Bevyのrepoの`handoff-materials/2026-11-27-bevy-web-consultation/materials/consultation-response_ja.md`
  （37,842 bytes、`6441a65eb1621e3e813d05e34cc9ca9f8fdd9138b3ad7cf1af07ff679c1d6576`。knowledge `72f003c`を読んだ）。human ownerが、版、
  repoの形、`/ws/sync`を読むcommit、最初のsliceの着手を認めた（human owner 2026-11-28「６，７オッケー」）
- 最初のsliceの票（2026-11-28）: `00-hub/bevy-app-first-slice-instructions_ja.md`。Slice 0（骨格とCI）とSlice 1（`snapshot`と
  `blockDelta`を受けて描く）
- Slice 0〜5の返却（2026-11-30）: Bevyのrepoの`handoff-materials/2026-11-30-bevy-app-slices-0-5-return/`。票はSlice 0と1で、
  Slice 2〜5はhuman ownerの指示で進めた（human owner 2026-11-30「BevyWebアプリ、2〜5は私の指示で進めました。かなりスムーズに
  進行した。」）。Slice 2と5は歩く、飛ぶ、ぶつかる、16mの照準の枠、9つの区画へのワープ、日本語のHUD。Slice 3と4は日本語のIMEで
  打てるchat、`/mcremote pair`、`playerPose`の行き来（最大20Hz、`poseSeq`で巻き戻りを防ぐ）
  - PR #1（Slice 0と1、head `ae53128`）、#2（Slice 2と5、`57adce3`）、#4（Slice 3と4、`c50d01a`）がmainへ入り、mainは
    `d008d539011550cd8960171014ee64e8aeba0b11`。#3は同じ`c50d01a`をSlice 2と5のbranchへ入れたもの。coordinatorがGitHubのAPIで、
    3つのheadがmainの祖先で、PRとmainのCIの7つのrunがすべて成功したことを見た（返却の時点で実行中だった`d008d53`の
    run `46305780791`も、3つのjobが成功した）。repoのworkflowは`ci.yml`だけで、公開の配信もcontainerも無く、`AGENTS.md`は`240c556`のまま
  - `/ws/sync`は`6ce475e`の契約のまま、足りないものは無かった（返却）。描画、ペアリング、chat、`playerPose`まで、契約の中で通った
  - wasm（`wasm-release`）：`wasm-opt -Oz`の後で25,749,571 bytes、`gzip -9`で8,071,176 bytes（`c50d01a`。返却の実測）
  - 日本語のHUDとchatは、Bevyのcanvasの上に薄いHTMLの層を重ねて作る。wasmに日本語のfontを入れず、ブラウザのfontとIMEを使う。
    nativeの開発用の窓は、ASCIIのBevy UI（返却の決定1。Bevyに閉じる判断）
  - 別のorigin（手元の別のport）から`?ws=`で.NET箱庭の`/ws/sync`へつながり、viewerの保存のkey（`mc_remote_bevy_viewer_id_v1`）が
    Unity Webアプリ（`mc_remote_unity_viewer_id_v1`）とぶつからずに、同じブラウザで並べて動いた（返却）
  - 画角はBevyの既定（縦45°）、軸のガイドは控えめな実線のまま（human owner 2026-11-29、返却）。Unity Webアプリと分けたところの
    理由は、Bevyのrepoの`docs/local-dev_ja.md` §4
  - human ownerが手元で、Unity Webアプリ、Bevy Webアプリ、Scratchを並べ、同じ世界の描画、自動の建築、歩くこと、ペアリング、
    日本語のchatを確かめた（返却）
  - CIの時間（`ubuntu-24.04`）：cacheが無いときはnativeのbuildが約17〜23分、wasmが約6〜8分。cacheが効くと、それぞれ約1.5分と約3分
  - 着地確認OK（2026-12-01、Bevy担当。knowledge `75a2f7e`）。Bevyのrepoの`handoff-materials/`は片付けた
- BevyとRustの版：Bevy `0.20.1`、Rust `1.100.0`。`rust-toolchain.toml`と、commitした`Cargo.lock`で固定する（相談の返却の1）
- repoの形：Cargo workspace。`crates/sync-core`（Bevyに依存しない。`/ws/sync`のmessage、座標の換算、地形と箱の差分）と
  `crates/bevy-app`（相談の返却の2）
- `/ws/sync`を読むcommit：`mc-remote-unity-sandbox`の`6ce475e`（`2400.0.0rc1`）。`2400.0.0`との差は版と画面の文字だけで、
  契約は同じ。`preview-20261220`でも`mc-remote-unity-sandbox` `854af78`（`v2400.3.0`）を読み`/ws/sync`契約不変を確認した。12月から1月の版で契約が変わったら、読み直す
- 名前：ブラウザのviewerの保存のkeyは`mc_remote_bevy_viewer_id_v1`（参加アプリごとに分ける）、nativeの接続先の環境変数は
  `MC_REMOTE_APP_WS_URL`（hub NOTESの「参加アプリと箱庭の内部の名前」。最初のsliceの票で決めた）
- 12月：手元で最初のsliceを進め、12月末に何らかのトライアル公開をする（human owner 2026-11-27「平行して、Bevy箱庭の
  ファーストスライスを手元で進める。12末で何らかのトライアル公開。」）。12月末までの教材の整理の優先は変わらない
- 12月5日：デビューするかもしれない。少なくとも先行デプロイはする（human owner 2026-11-30「12月5日、デビューかも。少なくとも
  先行デプロイはやる。」）
- 2026-12-01：先行デプロイの形を決めた（`2026-12-01-01`。依頼は`00-hub/bevy-advance-deploy-instructions_ja.md`）。公開の名前は
  `bevy-app.mc-remote.com`（最新版）と`bevy-app-lts.mc-remote.com`（LTS。LTSの.NET箱庭で動くことを確かめてから）。公開VPSで、
  Caddyが静的に配り、同じhostの`/ws/sync`と`/healthz`を.NET箱庭のcontainerへ中継する。配るものは、GitHubのReleaseのpre-releaseに
  付けたzipとmanifest。12月5日の.NET箱庭とUnity Webアプリのリリースより前に、別のapplyで出す。デビュー（ホームページに載せる）は、
  その次の週に、Rustのclientのリリースと合わせるかもしれない（human owner 2026-12-01）
- 先行デプロイの前の仕上げの返却（2026-12-01）：Bevyのrepoの`handoff-materials/2026-12-01-bevy-app-pre-deploy-polish-return/`
  （knowledge `5e2d0ff`を読んだ。`2026-12-01-01`より前）。PR #5（head `bbc2dfc`）がmainへ入り、mainは
  `d9643fd326418a6b3ad3843edb80bbdf0bd2f357`。coordinatorがGitHubのAPIで、PRのCI（`46505446714`）とmainのCI（`46514542927`）の
  成功を見た
  - 入れたもの：WebGL2の事前の確かめとエラーの案内、読み込みの進み具合の表示、草の上面のmeshの共有、`?perf=1`の計測、
    つなぎ直しの待ちの直し（`transport.rs`）と、最初に切れた理由のchatへの通知
  - つなぐ先を決める順：`?ws=`、任意の`app-config.json`（`defaultWsUrl`）、開いたhostの`/ws/sync`。公開では`app-config.json`を
    置かない（`00-hub/bevy-advance-deploy-instructions_ja.md`）
  - human ownerのブラウザで：約60 FPS、Unity Webアプリと並べても40 FPS超。3G相当の回線で、読み込みの進み具合が出る。手元
    （`http://127.0.0.1:8081`）から`wss://unity-app.mc-remote.com/ws/sync`へ、hostをまたいでつながる。`dotnet-sb`は302なので
    つながらない
  - wasm：`wasm-opt -Oz`の後で25,757,935 bytes、`gzip -9`で8,073,537 bytes
  - 返却の「LTSの系統は設けない」は、human ownerが取り消した（human owner 2026-12-01「bevy LTS有り。単純化しようと思ったが
    逆に摩擦になりそう。」）。返却で決まっていないとした配る形と`/ws/sync`の道筋は、`2026-12-01-01`で決めた
- 先行デプロイの返却（2026-12-03）：pre-release `preview-20261203`（`674a5003327bbc72aea4ebbfe22a755517db213b`、PR #6のmerge commit）。
  zip（8,124,853 bytes）とmanifestの全桁と照合は、`00-hub/bevy-advance-deploy-instructions_ja.md`の「Bevyの返却と照合（2026-12-03）」。
  human ownerが最新版とLTSの両方の.NET箱庭のimageで動くのを見たので、`bevy-app`と`bevy-app-lts`の両方を出す。Stackへ渡す
- Stackのapply（2026-12-03）：PR #98（`fb4dbe4`）で、公開VPSへ2026-12-03 17:37（JST）にapplyした。coordinatorが外から、2つの
  hostのfile、gzip、`/healthz`、`/ws/sync`を照合した（`00-hub/bevy-advance-deploy-instructions_ja.md`の「Stackの返却と照合
  （2026-12-03）」）。2026-12-04に、human ownerがブラウザで4つのhostを並べて確かめた
  （`14-evidence/records/2026-12-04-bevy-advance-deploy-live-human_ja.md`）
- 出し方（2026-12-04）：デビューまで、用意ができ次第、公開のreleaseとぶつからない時（金曜と土曜を避ける）に出し続ける。
  デビューのときに、Unity Webアプリとの違いを揃え、その後は.NET箱庭が変わるときに同じ週のreleaseで合わせる（`2026-12-04-02`）。
  2つのアプリは、どちらが先に作ってもよく、もう一方が後から合わせる。違いは`00-hub/participant-apps-alignment-notes_ja.md`の表に
  置く（`2026-12-05-01`）
- .NET箱庭`2400.1.0`の候補での確かめ（2026-12-05）：`preview-20261203`のまま、落ちずに43個を描いた。新しい29種類のブロックは
  薄紫の格子で描く。地面は`-200〜199`の内側だけ、区画のボタンは9個のまま。照合は`00-hub/unity-2400-1-release-instructions_ja.md`の
  「Bevyの返却と照合（2026-12-05）」
- 2回目・3回目の先行デプロイ（2026-12-15〜20、`00-hub/bevy-advance-deploy-instructions_ja.md`）：
  - `preview-20261215`（`4121317`、PR #7・#8）：Wasm WebSocket `onerror` 修正＋13 言語 L10N ＋構造化 HUD ブリッジを先行実装し、Stack が `bevy-app`・`bevy-app-lts` 双方へ適用・外向き照合した。
  - `preview-20261220`（`bd3200b`、PR #9・#10・#11）：英語 README 追加（`README_L10N/README.en.md`、`2026-12-17-04`）、`.NET箱庭 2400.3.0` 追従（39種ブロック・`16×16×16` 疎チャンク貪欲結合・5×5 区画・`800×800` 外周・HUD 札 `脚 L` / `照準 +`）と L10N 統一（`2026-12-19-01`・`2026-12-19-02`）、切替式タッチ操作・Pointer Lock 堅牢化・個人版昼夜ライティング＆夜間 `sea_lantern` / 不安定 TNT 発光を実装し、デスクトップ・iPad 第 6 世代・iPhone で実機確認したうえで、2026-12-20 に Stack が公開 VPS の `bevy-app`・`bevy-app-lts` 双方へ適用（lock `sha256:50e0bb96…`）し、coordinator が外向き照合を完了した。
  - 2026-12-27 軸B比較点（`2026-12-27-03`、[Unity PR #9](https://github.com/Naohiro2g/mc-remote-unity-sandbox/pull/9)）：`Unity Webアプリ` が `hi` を除く 12 ロケールで確定したため、`hi` を含む 13 ロケール全対応は HTML/CSS オーバーレイの `Bevy Webアプリ` が担う。`ja-Hira` 8 方位の訓読み（`みなみ・にし` 等）と Unity の音読み（`なんせい` 等）を比較分岐とし、`Legs` 下半身訳統一（`Gambe`/`Piernas`/`Jambes`/`Beine`/`Benen`/`Ben`/`Pernas`/`腿`）と中文（`zh-TW`/`zh-CN`）ネイティブ確認待ちを `00-hub/participant-apps-alignment-notes_ja.md` で揃える。先行開発は Bevy がタッチ・個人時刻昼夜・シャドウ／フォグを先行する。あわせて `Bevy Webアプリ` の favicon 正本は [`00-hub/favicons/04-bevy-sandbox.svg`](../00-hub/favicons/04-bevy-sandbox.svg)（草天面＋緑の垂れ赤キューブ＋上寄せ**白**正方形 `#FFFFFF`、`2026-12-27-04`）。また `2026-12-27-05`（`00-hub/world-persistence-design_ja.md`）で `.NET箱庭` Slice A にて `/ws/sync` の `playerPose` へ後方互換の任意 `flying?: boolean` を追加予定であり（ワールド復元自体は既存 `worldEpoch++`＋`snapshot` のまま変更不要）、`.NET箱庭` Slice A の commit 確定後に `sync-core` / `bevy-app` で追従する。
- 実験場: `Naohiro2g/bevy-sandbox`。human ownerが2026-11-26に作り、coordinatorがhello world（回る立方体、Bevy 0.20.1）を置いた
  （`a9a3c259eb12ace79f97853d11084d4b1ae512ea`）。マイクラリモコンの外の実験場として残す

## 形

- .NET箱庭のserverは1つのまま。Bevy Webアプリは`/ws/sync`で同じserverにつなぎ、同じ世界を表示する。Unity Webアプリと並ぶ
  2つ目の参加アプリになる
- `mc-remote-unity-sandbox`は、世界のモデル（UnityEngineに依存しないC#）、server（.NET）、Unity Webアプリの3つに分かれていて、
  Unityなのは表示だけ（`d3539c3`の`docs/unity-sandbox-display-sync_ja.md` §1）。server、世界のモデル、守りの部分（pairing、token、
  上限`2026-11-24-01`）、配る仕組みは、.NET箱庭のものを使う
- Bevy Webアプリは、.NET箱庭とUnity Webアプリの作業と公開を止めない。2つのアプリは、どちらが先に作ってもよく、もう一方が
  後から合わせる（`2026-12-05-01`）
- 最初は公開せず、手元で実験する。12月末のトライアル公開の形は、最初のsliceを見て決める。Slice 0〜5が通り、12月5日に先行デプロイをする（「現在地」）
- .NET箱庭とUnity Webアプリは、12月から1月にかけて、blockの種類、太陽と月の運行、世界の拡張、世界の保存を順に出す（human owner
  2026-11-27、hub NOTESの「お楽しみ要素を計画して出す」）。Bevy Webアプリは、その間に変わる`/ws/sync`とUnity Webアプリを追う
- Unity Webアプリとの関係：外から見える体験は揃え、中の作りは、寄せるか分けるかを協議する（human owner 2026-11-28「これは
  私が言ったことだが、Unityとの関係性の一般論だね。ルールにしなくてオッケー。」）。分けたところは、理由を記録する
  （`00-hub/participant-apps-alignment-notes_ja.md`の意図的差分）
- Bevy Webアプリは、`/ws/sync`でserverにつなぎ、JSON-RPCのclientではない。Bevyで作ったゲームからblockを送る使い方
  （`21-rust-client/`の「位置づけ」）はクライアントの側で、Rustのclient libraryを使う

## `/ws/sync`の契約

- 正本は`mc-remote-unity-sandbox`の`docs/unity-sandbox-display-sync_ja.md`。knowledgeへ上げず、しばらくそのrepoで育てる
  （human owner 2026-11-27。今toolingをScratchが持っているのと同じ）
- Bevy Webアプリは、それを固定したcommitで読んで追う。読んだcommitを返却に書く

## repoの境目

- `mc-remote-bevy-app`（前の名前は`mc-remote-bevy-sandbox`）：マイクラリモコンに組み込むコード。最初からここで書き、
  `bevy-sandbox`から移さない
- `bevy-sandbox`：マイクラリモコンの外の実験場。改名しない
- 境目は、マイクラリモコンの言葉（wire、`/ws/sync`、blockのID、地形）を使うかどうか（言い方はclaude.aiの案）

## 決まっていないこと

- Rust箱庭（serverと世界のモデルもRustにするか。`2026-11-28-01`③、名前は`2026-12-15-01`で規模語無し）。Bevy Webアプリが成り立ってから決める。Bevy担当の案
  （相談の返却の2）は、作るなら別のrepoにし、`/ws/sync`でつなぐ。workspaceの形は、どちらに決まっても困らない（2026-12-16に、`Python箱庭`の一部Rust化実験と`.NET箱庭`互換`/ws/sync`最小サブセット`snapshot`・`blockDelta`・`chat`を経て単一バイナリの`Rust箱庭`／`Rustアプリ`へ進む段階案を`21-rust-client/README_ja.md`と`00-hub/NOTES_ja.md`へ保留記録した）
- 版の番号の決め方と、デビューの形（公開の名前、置き場所、gateは`2026-12-01-01`で決めた。hub NOTESの「Bevy Webアプリの後に
  決めること」）
- Blenderの扱い（human owner 2026-11-24「Unity箱庭に続いてBevy（＋Blender)箱庭。」）
- 確かめていないこと（claude.aiの票、2026-11-27）：wasmの大きさ、性能、日本語の入力、CIでbuildできるか。2026-11-30の返却で、
  wasmの大きさ（gzipで約8MB）、日本語の入力（HTMLの層）、CIでのbuildは確かめた（「現在地」）。性能は、2026-12-01の返却で、human ownerのブラウザで約60 FPS（Unity Webアプリと並べて40 FPS超）。Bevyの現状
  （0.20は2026-10-08、右手系Y-up、公式のeditorはまだ）はwebの記述。右手系Y-upなら、Minecraftの座標
  （`00-hub/world-coordinates-facts_ja.md` §2）を符号を変えずに写せる
- `/ws/sync`は、つなぐ側のOriginもHostも見ていない（Unity担当が、公開VPSで動いている`1594805`と`6ce475e`のsourceで確かめた。
  2026-11-28）。別のoriginから開いたBevy Webアプリが実際につながるかは、相談の票で確かめる。2026-11-30の返却で、手元の別のportから
  つながった。先行デプロイでは、開いたhostの`/ws/sync`へつなぐ（同じorigin、`2026-12-01-01`②）。Originは、.NET箱庭ではなく
  Caddyで絞る（hub NOTESの「Caddyで`/ws/sync`のOriginを絞る」）
- 日本語のfont：Bevy担当の案は、Noto Sans CJK JPをJIS第1水準ほどに絞る。ほかの人のchatで、入っていない漢字が豆腐になる
  ことがある。Slice 3の前に確かめる。2026-11-30の返却で、Webでは日本語をHTMLの層に出し、ブラウザのfontを使うことにしたので、
  wasmにfontを入れない。nativeの開発用の窓はASCIIだけ

## 正本境界

- 始め方、境目: `2026-11-27-01`。呼び方: `2026-11-28-01`。repo名: `2026-11-28-03`①
- `/ws/sync`の契約、server、世界のモデル: `Naohiro2g/mc-remote-unity-sandbox`（`19-unity/`）
- wire、versioning、authentication等のProtocol contract: `10-protocol`
- Rust Client Library: `21-rust-client/`
- 実装、build、Bevyに閉じる判断: `Naohiro2g/mc-remote-bevy-app`

## bootstrapの手順

1. human ownerがGitHubでrepo `Naohiro2g/mc-remote-bevy-sandbox`を作る（LICENSE（MIT）、README、Rustの`.gitignore`の初期commit）。
   2026-11-27に済んだ
2. knowledgeが`AGENTS.md`と`.gitignore`の追記をcommitしてpushする（`00-hub/dev-repo-protocol_ja.md`の雛形。関連スポークは
   `22-bevy/`、`19-unity/`、`10-protocol/`）。2026-11-27に済んだ
3. knowledgeが手元のcloneに`CLAUDE.md`（`@AGENTS.md`の1行）を置き、`AGENTS.md`のbootstrap commandが通ることを確かめる。
   2026-11-27に済んだ
4. 担当sessionに相談の票を出す（codeは書かない）。2026-11-27に出した（`00-hub/bevy-sandbox-consultation-instructions_ja.md`）
5. human ownerがGitHubでrepoを`mc-remote-bevy-app`へ改名する。knowledgeが`README.md`と`AGENTS.md`の名前を直し、手元のcloneの
   remoteを替える（`2026-11-28-03`①）。2026-11-28に済んだ
6. 返ってきた案を見て、最初のsliceの票を出す。最初のsliceもUnity Webアプリを追うので、agentに多く任せる。2026-11-28に出した
   （`00-hub/bevy-app-first-slice-instructions_ja.md`）

## AGENTS.mdの「このrepository固有の指示」

案はclaude.ai（2026-11-27の確定搬送票の付録）。

- BevyとRustの版は、`22-bevy`の「現在地」に従う。使った版を記録する
- `/ws/sync`の正本は`Naohiro2g/mc-remote-unity-sandbox`の`docs/unity-sandbox-display-sync_ja.md`。読んだcommitを記録する。
  Bevyの側で契約を広げない。足りないものは、unity-sandboxへの提案としてknowledgeへ返す
- .NET箱庭のserverとUnity Webアプリのsourceを、このrepoへ複製しない。手元では、公開のimageか、unity-sandboxのserverを起動して使う
- Minecraft（Mojang）のtexture、model、音などの素材をcommitしない。自作か、licenseが明確で再配布できるものだけを使い、
  出どころを記録する
- `target/`、webのbuildの成果物など、生成されるものをcommitしない
- 公開の配信、release workflow、container imageは、knowledge SSOTで決まるまで足さない
- token、private endpoint、credential、operator-localの設定をcommitしない
- 横断する発見はlocalの`NOTES_ja.md`へ一時捕捉し、session／sliceの終わりにknowledge hubへ上げる
- 自分が編集したpathだけを明示stageする
