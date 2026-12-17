# Minecraft Remote for TypeScript

現行Minecraft Remote ProtocolをTypeScriptへ投影する、一般用途Client Libraryの設計スポーク。Scratch Clientとは
別の成果物である（`00-hub/terms-glossary_ja.md`）。

## 現在地

`2026-10-22-07`で、担当sessionを呼べるbootstrapまでrepoを先に作ると決めた。実装は、多言語の比較とconformanceの
一般化（`10-protocol/polyglot-client-roadmap_ja.md`のPhase E／F）をknowledgeで具体化してから始める。

- repository: `Naohiro2g/minecraft-remote-typescript`。bootstrapは`6758b9ee93c9dcaf4b5dd7fa7fc8f3ca83fb6092`（knowledge
  `41e3680`を読んだ。CI 39826231537が成功し、test 1件が通った。2026-10-23にknowledgeが照合した）
- toolchain: miseで固定したNode.js 24.22.1、TypeScript 6.0.3、ESLint 10.13.0。package managerはNode付属のnpm 11.19.1
  （lockfileで依存を再現する）、test runnerはNode標準の`node:test`（依存を足さずにESMのroot moduleを確かめる）
- package名: `@mc-remote/client`は第一候補で、npmへ出す準備のときに決める（NOTES 2026-08-29）
- 比べる基準: 初回stable `2321.0.0`（protocol `23.2.1`）
- `@mc-remote/protocol`（minecraft-remote-tooling）のコードには依存しない。protocolの型と定数はこのrepoで持ち、共有
  fixtureはデータとして、固定したcommitで読む（`2026-10-22-07`）
- 2026-11-11：最初の縦slice（helloからsetBlock／getBlockまで、Node.jsのTCP）の実装を始める票を出した
  （`00-hub/polyglot-typescript-start-instructions_ja.md`）
- 2026-11-11：最初の縦sliceが`main`に入った（PR 2、merge commit `9984d1a71b554aa62fa176661c15b2671f306353`）。Node.jsのTCPで、
  `connect()`からhello、protocolの互換判定（申告は`23.2.1`）、pairing、`setBlock`、`getBlock`、closeまで。CIでF1の45 caseを
  すべて通し、実McRemote（`2321.1.0`）とのpulseを1本通した。credential storeは`none`とin-memoryだけで、timeoutと自動の
  つなぎ直し（`2026-11-11-01`③⑤）はまだ。照合は票の「返却と照合（2026-11-11）」、投影は
  `10-protocol/protocol-inventory_ja.md`のTypeScriptの列
- 2026-11-12〜11-13（PR #3〜#5、merge `0344731cc793fa87f68e4e5c1b5c7b655f233f82`）：F1の取得元をtooling `335c604`へ固定し直し、タイムアウトと自動のつなぎ直し（`2026-11-11-01`③⑤、`2026-11-13-01`、`2026-11-13-02`）を入れた
- 2026-11-24（PR #6、merge `a886515784e504184e3e7c562249dcb038fd9b7e`）：版を`2400.0.0`、helloで申告するprotocolを`24.0.0`へ揃えた（`2026-11-19-01`①）
- 2026-12-16（[PR #7](https://github.com/Naohiro2g/minecraft-remote-typescript/pull/7)、head `1f97833a1388d0eb132c03f8b7cc8b302b5f022d`、CI `49683608249`／`49683614686` PASS、108件中107 PASS・1 TODO `F1-OP-11`、2026-12-17 `main` merge `8f5da51e769905786952f0728031d1f1d9d9ce11`・CI `49748079381` PASS、`2026-12-16-02`）：
  - Core RPC API拡張：`world.setBlocks`、`world.getBlocks`、`setBuildMode`（`DEBUG`／`TRACE`／`FAST`）、`chat.post`（`postToChat`）、`build.setDimension`、`build.setOrigin`、`connection.flush`（`FlushResult`で切断前epochを`excludedEpochs`報告、`F1-OP-06`解消。timeout時はソケット破棄・`CompletionUnknownError`・非再送）、`catalog.get`（`getCatalog`、再帰キー昇順JSON＋Web Crypto SHA-256照合、`catalogHash`と`catalog_hash`両対応）、`HelloResult.dimension_constants`（未知fieldで停止しない）
  - モジュール境界と定数投影：コア`@mc-remote/client`をブラウザ非依存に保ち、FS依存（`CatalogCache`、`writeTypeScriptConstants`、`syncConstants`）を`@mc-remote/client/node`（`src/node.ts`）へ分離。PC共有キャッシュ（`2026-08-06-04`）、`connect()`副作用なしの明示生成、単一`mc_constants.ts`（`BlockStateMap`＋`blockSpec()`、直下`Y_SEA`無しの`dimension`＋`world_info.<DIM>.*` 8定数、`24.0`接続時の`[hello.dimension]`合成、`projectionKey`に正規化`dimensionConstants`包含）＋`mc_constants.manifest.json`のatomic rename、アンカー無し`.gitignore`、当面パッケージ非同梱（将来の`@mc-remote/client/mc_constants` 2段importは1月検討）
  - 学習者入口とリポ衛生：`rewriteRelativeImportExtensions`で`npm install`・ビルド不要の直接`.ts`実行を成立させ、開発・CIは`mise`（Node.js 24.22.1＋npm＋`node:test`）を維持しつつ、学習者入口とJupyter Notebook（`starter/notebooks/playground.ipynb`、出力クリア確認済み）にDeno 2（`deno run -A`／`deno jupyter`）を採用。`AGENTS.md`を一時ファイル不使用のシェル変数形式（`2026-12-01-06`①）へ更新
  - **実機未確認（1月の教材整理で確認）**：①Windows 11／UbuntuのVS Code UI上での`deno jupyter`対話実行 ②実サーバー（McRemote／`.NET箱庭`／`Python箱庭`）での`catalog.get`（39種`f5d3af41...`・`24.1.0` `dimension_constants`）`catalogHash`実機一致 ③実サーバーに対する本PR拡張APIと`starter/`のlive pulse（あわせて`starter/`内の`dotnet-sb.mc-remote.com`ポート表記`25586`→`25585`、`2026-12-17-01`および`Python箱庭`既定`127.0.0.1:25525`、`2026-12-17-03`も1月の教材・多言語整備で追従）

## 正本境界

- wire、versioning、authentication等のProtocol contract: `10-protocol`
- 多言語展開の進行: `10-protocol/polyglot-client-roadmap_ja.md`（§21、§22、§23）
- 名前: `2026-08-29-03`
- bootstrapと実装の順番、`@mc-remote/protocol`との関係: `2026-10-22-07`
- Phase E／Fの進め方、共有fixtureのlicense（MIT）: `2026-10-23-01`
- 実装、build、TypeScriptに閉じるClient APIの判断: `Naohiro2g/minecraft-remote-typescript`
- 学習者入口（Deno／`deno jupyter`）、ブラウザ境界（`@mc-remote/client/node`）、定数投影: `2026-12-16-02`

TypeScriptは、JavaやPythonのコードを翻訳して作らない。Protocol contractと共有fixtureを主な入力にし、Pythonと
Javaは調べる材料として使う（ロードマップ§21）。最初はNode.jsのTCPで作り、browserとBridgeの経路は後にする（§23）。

## bootstrapの手順

1. human ownerがGitHubでrepoを作る。Javaと同じく、LICENSE（MIT）とREADMEの初期commit
2. knowledgeが`AGENTS.md`と`.gitignore`（operator-localの`CLAUDE.md`、`NOTES_ja.md`、`handoff-materials/`と、`.env`を外す。Javaと同じ）をcommitしてpushする
   （`00-hub/dev-repo-protocol_ja.md`の雛形。関連スポークは`17-typescript-client/`と`10-protocol/`）
3. knowledgeが手元のcloneを作り、`CLAUDE.md`（`@AGENTS.md`の1行）を置いて、`AGENTS.md`のbootstrap commandが
   通ることを確かめる（human owner 2026-10-22の依頼。dev-repo protocolでは運用者の作業）
4. 担当sessionが、下の「bootstrapで作るもの」を作って返す

## bootstrapで作るもの

- Node.js（miseで選ぶ）、TypeScript、ESM。package managerとtest runnerは担当の案で、理由と合わせて返す
- `package.json`は`private: true`で、npmへ出さない。`name`は第一候補の`@mc-remote/client`を仮に置く
- build、lint、root moduleのunit test 1件、GitHub ActionsのCI
- README（何のrepoか、まだ実装の前であること、knowledgeへの入口）

入れないもの:

- transport、`hello`、authentication等のprotocolの実装（Phase E／Fの具体化の後）
- `@mc-remote/protocol`への依存
- publishの設定、release workflow

返却: 実際に読んだknowledge commit、bootstrapのcommit、CIのrun、toolchainの版、選んだpackage managerとtest runner

## AGENTS.mdの「このrepository固有の指示」（案）

- Node.jsの選択と切り替えはmiseを正準とする
- `@mc-remote/protocol`に依存しない。共有fixtureは固定したcommitで読む
- publish、registryの名前、release workflowは、knowledge SSOTで決まるまで足さない
- wire formatに触れる前に`10-protocol`、このrepoの作業では`17-typescript-client`を読む
- token、private endpoint、credential、operator-localの設定をcommitしない
- 横断する発見はlocalの`NOTES_ja.md`へ一時捕捉し、session／sliceの終わりにknowledge hubへ上げる
- 自分が編集したpathだけを明示stageする
