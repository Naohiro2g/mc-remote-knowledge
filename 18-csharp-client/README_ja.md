# Minecraft Remote for C#

現行Minecraft Remote ProtocolをC#へ投影する、一般用途Client Libraryの設計スポーク。Unity専用品にはしない。
Unityは、このlibraryを使う主な場の一つである（`10-protocol/polyglot-client-roadmap_ja.md` §25）。

## 現在地

`2026-10-22-07`で、担当sessionを呼べるbootstrapまでrepoを先に作ると決めた。実装は、多言語の比較とconformanceの
一般化（ロードマップのPhase E／F）をknowledgeで具体化してから始める。

- repository: `Naohiro2g/minecraft-remote-csharp`。bootstrapは`4b295a0404b2fea7b4e5d4eedc3e880d2bc8aec7`（knowledge
  `41e3680`を読んだ。CI 39832732071が成功し、test 1件が通った。2026-10-23にknowledgeが照合した）
- toolchain: miseで固定した.NET SDK 10.0.402。library projectのtargetは`netstandard2.1`だけで、test projectは.NET 10で動く
- 根のnamespace: `Code2Create.MinecraftRemote.Client`（Javaの`club.code2create.mcremote.client`と同じC2CCの系列）
- target: `netstandard2.1`を含める（Unityから使える）
- NuGetのpackage ID: `MinecraftRemote.Client`は第一候補で、NuGetへ出す準備のときに決める（NOTES 2026-08-29）
- 比べる基準: 初回stable `2321.0.0`（protocol `23.2.1`）
- 2026-11-11：TypeScriptの最初の縦sliceが通ったので、最初の縦slice（helloからsetBlock／getBlockまで、直接のTCP）の実装を
  始める票を出した（`00-hub/polyglot-csharp-start-instructions_ja.md`）
- 2026-11-12：最初の縦sliceが通った（PR #3、merge `bbca1e44dd0e6defc1092d1d47f956918904658e`）。F1の取得元をtooling `d2691cd`へ
  固定し直し、v1の52 caseをCIで通した（PR #4、merge `1f069dc321dbb3534447584946ec2cfd7912a289`）。実McRemoteとのpulseと、Unity
  6000.6.8f1でDLLが動くことを確かめた。待ち方と自動のつなぎ直し（`2026-11-11-01`③⑤）はまだ入れていない。照合は同じ票の
  「返却と照合（2026-11-12）」
- 2026-11-13：待ち方と自動のつなぎ直し（`2026-11-11-01`③⑤）と、pairingの途中の切断（`2026-11-12-05`）を入れ、F1の取得元を
  tooling `335c604`へ固定し直した（PR #5、merge `0f9f12d41376d78b92e51700b395dde50ee56de9`）。v1の54 caseと、v2の12 caseのうち
  10 caseをCIで通した（OP-06、OP-11は無い機能のためtodo）。`ConnectionRestored`などをUnityのmain threadへ戻す例をdocsに書き、
  repo外のUnity 6000.6.8f1で更新したDLLが動くことを確かめた。照合は`00-hub/polyglot-e2-reconnect-instructions_ja.md`の
  「返却と照合（2026-11-13）」。応答待ちの長さが違うときに最長へ合わせる直し（`2026-11-13-01`）は、後続のPR #6（`870c2ae`）で`main`へ反映済み
- 2026-11-24（PR #6、`870c2ae2e872cb288dff7fee0020e444601f4208` / merge `7ce6bb25838fdce78abc1c31ea2b972558ac98b7`、および3層名称更新`0476136d25232cb986581799122bf536bf0558ab`）：版を`2400.0.0`、申告するprotocolを`24.0.0`へ揃え（`2026-11-19-01`①）、同じ接続で応答待ちの長さが違うときに最長へ合わせる直し（`2026-11-13-01`、`ProtocolCore.cs`の`idleLimits.Values.Max()`と`ResponseIdleTimeoutUsesLongestPendingLimit`）もここで`main`へ反映済み
- 2026-12-10：C#担当の確定搬送票2枚（2026-12-02、knowledge `58eca71`を読んだ。作業は手元の`main`でcommitしていない）を照合した
  - Jupyterの入口（`dotnet-interactive` `1.0.712001`、`starter/notebooks/playground.ipynb`）は、公開のstarterにしない。
    .NET Interactiveは2026年4月24日にdeprecatedになり、`dotnet/interactive`のrepoはarchiveされた（Polyglot Notebooksは3月27日）。
    archive済みの道具の上に学習者の入口を作らない。作った物は、試して採らなかった道としてbranchに残す
  - C#の入口は、.NET 10のfile-based apps（`dotnet run first.cs`、`#:project`でClient Libraryを指す）で、1個 → 柱 → 消す、を
    試作してもらう
  - 標準のJupyterのkernelで`dotnet-interactive`を動かすと、最初のセルのHTMLの出力に、端末のLANのIP、TailscaleのIP、IPv6が入る
    （`20-教材/jupyter-notes_ja.md`の§3）
- 2026-12-16（[PR #8](https://github.com/Naohiro2g/minecraft-remote-csharp/pull/8)、head `20812317d947261a932ce62a90702e61d7b4fffe`、CI `49684003443` PASS、sln 99/99 PASS、2026-12-17 `main` merge `cb4dfdcfdd56fe45c7db7129a41874aadc48a9e0`、`2026-12-16-03`）：
  - `.NET 10` file-based appsによる学習者入口`starter/first.cs`（`#:project`＋`#:property PublishAot=false`、1ブロック設置・`GetBlockAsync`読み戻し → 5段の`gold_block`柱 → `air`片付け、`--auto-clean`／`--keep`）と`starter/README_ja.md`、`README.md`導線、`.vscode/extensions.json`を整備（模擬McRemote `24.0.0`サーバーで警告0の通し実行を確認）
  - 採らなかった`.NET Interactive` Jupyter試作は`experiment/csharp-jupyter-starter@1de5b158f195304fc28f36ef6c1c744dfda48c0b`（[Draft PR #7](https://github.com/Naohiro2g/minecraft-remote-csharp/pull/7)）に未マージの比較記録として保持
  - `AGENTS.md`を一時ファイル不使用のシェル変数形式（`2026-12-01-06`①）へ更新し、接続先案内を3層名称へ統一（`.NET箱庭`、`Unity Webアプリ`、PR #8時点ではローカル`127.0.0.1:25585`に`.NET箱庭（LAN）`／`Python箱庭`を併記）
  - **実機未確認（1月の教材整理で確認）**：実McRemote／実`.NET箱庭`／実`Python箱庭`相手の`live-human`通し実行、およびWindows／macOS上での`starter/first.cs`実機確認（あわせて`starter/`内の`dotnet-sb.mc-remote.com`ポート表記`25586`→`25585`、`2026-12-17-01`および`Python箱庭`の`127.0.0.1:25525`分離、`2026-12-17-03`も1月の教材・多言語整備で追従）

## Unityとの関係

Unityの世界と箱庭は、2026-11-11に新しいrepo `Naohiro2g/mc-remote-unity-sandbox`へ分けた（`2026-11-11-02`、スポークは
`19-unity/README_ja.md`）。このrepoは一般用途のClient Libraryだけを持つ。Unityは、ほかの利用者と同じく公開された形で
このlibraryを使う。Unityへ渡す形（packageやDLL）は、libraryの配布としてこのrepoで扱う。

旧for Unity、二つの世界、Unity内部の準備の説明は`19-unity/README_ja.md`へ移した。2026-11-11まで、ここに置き、
「Unity用のrepoやpackageの置き場所は未決」としていた。

## 2つの始め方

同じClient Libraryを、2つの入口から使う。どちらも同じClient APIを使う（human owner 2026-11-13「mc-remoteのC#クライアントは、
純粋c＃ / VS Codeと、C# / Unity / VS Codeになる」。名前と置き場所はC#担当の案）。

| 入口 | 編集と実行 | 向いていること | 作例の置き場所 |
| --- | --- | --- | --- |
| .NETコンソールで始める | VS Codeで編集し、`dotnet run`で実行 | コードを書いて世界の変化を観察する。通信や建築の処理を小さく試す | このrepoの`starter/first.cs`（.NET 10 file-based apps）と`examples/FirstBlock` |
| Unityで始める | VS CodeでC#を編集し、Unity Editorで実行 | 画面、ボタン、3D空間の操作と世界を結び付ける | `mc-remote-unity-sandbox` |

- つなぐ先は、MinecraftでもUnity箱庭でもよい。Unity箱庭のserverも、McRemoteと同じprotocolを受ける（`2026-11-13-04`）
- 導入の説明は2本に分ける。どちらも、最初の成功体験は「1ブロックを置いて読み戻す」にする
- Unityで始める側は、UI、main threadへの通知、シーンを終えるときの接続の処理を扱う。Unity Web（browser）のbuildではTCPが
  使えないので、今のlibraryではつながらない
- 時期：「.NETコンソールで始める」の作例と導入の説明は、PR #8（`2026-12-16-03`、`starter/first.cs`）で整備済み。実McRemote／実箱庭およびWindows／macOSでの実機確認は1月の教材整理で行う。「Unityで始める」には、Unityが使える公開の形のlibraryが要る（`2026-11-11-02`②）。公開Unity箱庭の後にする（`2026-11-13-04`①、ロードマップのMilestone I）

## 正本境界

- wire、versioning、authentication等のProtocol contract: `10-protocol`
- 多言語展開の進行: `10-protocol/polyglot-client-roadmap_ja.md`（§25）
- 名前: `2026-08-29-03`
- bootstrapと実装の順番、namespace、target: `2026-10-22-07`
- 旧for Unityの扱い: `2026-10-22-08`。Unityのrepo: `2026-11-11-02`
- Phase E／Fの進め方、C#の実装の時期、Unityの準備: `2026-10-23-01`
- 実装、build、C#に閉じるClient APIの判断: `Naohiro2g/minecraft-remote-csharp`
- 「.NETコンソールで始める」file-based apps入口: `2026-12-16-03`

C#も、JavaやPythonのコードを翻訳して作らない。Protocol contractと共有fixtureを主な入力にする。

## bootstrapの手順

1. human ownerがGitHubでrepoを作る。Javaと同じく、LICENSE（MIT）とREADMEの初期commit
2. knowledgeが`AGENTS.md`と`.gitignore`（operator-localの`CLAUDE.md`、`NOTES_ja.md`、`handoff-materials/`と、`.env`を外す。Javaと同じ）をcommitしてpushする
   （`00-hub/dev-repo-protocol_ja.md`の雛形。関連スポークは`18-csharp-client/`と`10-protocol/`）
3. knowledgeが手元のcloneを作り、`CLAUDE.md`（`@AGENTS.md`の1行）を置いて、`AGENTS.md`のbootstrap commandが
   通ることを確かめる（human owner 2026-10-22の依頼。dev-repo protocolでは運用者の作業）
4. 担当sessionが、下の「bootstrapで作るもの」を作って返す

## bootstrapで作るもの

- .NET SDK（miseで選ぶ）、solution、library project、test project
- library projectのtargetに`netstandard2.1`を含める。ほかのtargetを足すかは担当の案。test projectは今の.NETのLTSで動かす
- 根のnamespace`Code2Create.MinecraftRemote.Client`で、root namespaceのunit test 1件、GitHub ActionsのCI
- README（何のrepoか、まだ実装の前であること、knowledgeへの入口）

入れないもの:

- transport、`hello`、authentication等のprotocolの実装（Phase E／Fの具体化の後）
- NuGetへのpackとpublishの設定、release workflow
- Unityのproject

返却: 実際に読んだknowledge commit、bootstrapのcommit、CIのrun、.NET SDKの版、library projectのtarget

## AGENTS.mdの「このrepository固有の指示」（案）

- .NET SDKの選択と切り替えはmiseを正準とする。library projectのtargetに`netstandard2.1`を保つ
- 根のnamespaceは`Code2Create.MinecraftRemote.Client`とし、repository名やNuGetのpackage IDから置き換えない
- NuGetのpackage ID、publish、release workflowは、knowledge SSOTで決まるまで足さない
- wire formatに触れる前に`10-protocol`、このrepoの作業では`18-csharp-client`を読む
- token、private endpoint、credential、operator-localの設定をcommitしない
- 横断する発見はlocalの`NOTES_ja.md`へ一時捕捉し、session／sliceの終わりにknowledge hubへ上げる
- 自分が編集したpathだけを明示stageする
