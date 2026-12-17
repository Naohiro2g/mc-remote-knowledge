# Minecraft Remote for Rust

現行Minecraft Remote ProtocolをRustへ投影する、一般用途Client Libraryの設計スポーク。

## 現在地

`2026-11-26-01`で、repoを作り、担当sessionを呼べるところまで入口を置いた。`2026-11-26-02`で、crate名、edition、toolchainの
固定のしかた、最初の縦sliceを決めた。2026-11-30に、担当sessionが、bootstrapから最初の縦slice、`setBlocks`と`getBlocks`と
`postToChat`、`catalog.get`とcache、starterとJupyterまでを返した（票を出さずに、human ownerの指示で進めた）。
同期かasyncかは`2026-11-30-02`、定数の投影は`2026-11-30-03`で決めた。

- 返却（2026-11-30、Rust担当の確定搬送票2枚）：mainは`d19ea33b4647841bc3e730b1c55d37fbfdfac74d`。主なcommitは、bootstrap
  `6f8d5f2`、Slice 1〜4 `34bf2fd`、`setBlocks`／`getBlocks`／`postToChat` `9576f92`、`catalog.get`とcacheとstarterとJupyter `cfdeb60`、
  入口の整理と日英のREADME `a43d0d1`、crates.ioに出す前の依存の書き方 `d19ea33`。coordinatorがGitHubのAPIで、5つが`d19ea33`の祖先で、
  CI（`ubuntu-24.04`、job `check`）のrun `46431588290`（`d19ea33`）と`46431008671`（`a43d0d1`）が成功したことを見た。返却によると、
  CIはRust `1.100.1`で、`cargo fmt --check`、`cargo clippy --all-targets -- -D warnings`、27のtest（F1の共有fixtureの66のcaseを含む）
- 実機（返却）：.NET箱庭（手元、protocol `24.0.0`）とPaper＋McRemote `2400.0.0`（手元、26.3）で、ペアリング、`setBlock`、`getBlock`、
  `setBlocks`、`getBlocks`、`postToChat`が通った。human ownerが、.NET箱庭とstarterで、`hello`と、VS Codeのevcxr_jupyterの
  `starter/notebooks/playground.ipynb`を動かし、cacheから`mc_constants.rs`を作って補完と実行を確かめた（human owner 2026-11-30
  「Rustクライアントも順調です。Jupyterからのはじめる、でかなり出来上がっている。」）
- starter（Rustのrepoに閉じる決め事。human owner 2026-11-30に了承）：独立したcrate `starter/`。接続先（`src/param.rs`）、サーバーから
  得た語彙（`src/mc_constants.rs`）、建築コード（`&Client`だけを受け取る関数）を分ける。evcxr_jupyterのnotebookと、CLI（`hello`、
  `hello2`、`with_constants`。Pythonからの最短の移植と、Rustらしい書き方を並べる）。`param.template.rs`には、接続先を4つ入れ、
  コメントで切り替える（手元のPaper `25575`、手元の.NET箱庭 `25585`、公式のマイクラ箱庭`sb.mc-remote.com:25575`、公式の.NET箱庭
  `dotnet-sb.mc-remote.com:25586`。なお公開.NET箱庭最新版の外向きportは`2026-12-17-01`で12/19から`25585`へ入れ替わり、`Python箱庭`の既定portは`2026-12-17-03`で`127.0.0.1:25525`となったため、repo側の追従・追記は1月実施）
- READMEは、日本語の`README.md`と英語の`README_en.md`を行き来できる（starterも同じ）。言語方針の見直しの先行の例（hub NOTESの
  「言語方針の見直し」。なお`2026-12-17-04`で全リポ共通配置がルート`README.md`＋`README_L10N/README.<locale>.md`に決まったため、2027年1月末までの多言語整備で移行予定）

- repository: `Naohiro2g/minecraft-remote-rust`（human ownerが2026-11-26に作った。public、LICENSEはMIT、default branchは`main`）
- 入口（2026-11-26、coordinator）: dev-repo protocolの雛形の`AGENTS.md`と、`.gitignore`へoperator-localのfile（`CLAUDE.md`、
  `NOTES_ja.md`、`handoff-materials/`、`.env`）を足した（`7e88f15854814d2613a1eab9ec9f1b8caf01895c`）。手元のcloneに`CLAUDE.md`（`@AGENTS.md`の1行）を置き、`AGENTS.md`の
  bootstrap commandが通り、runtime blockのmarkerが1組だけあることを確かめた（knowledge `454449e`）

## 位置づけ

hub NOTESの「Scratch、Python、Rustの線」（2026-11-25）から。

- human owner 2026-11-25：Java、TypeScript、C#よりも優先度は高い。Scratch、Python、Rustの線を強める
- 2つの使い方を並べる：Pythonから速くしたい部分をRustで書く使い方（pyxelの中のRustと同じ）と、ピュアRust
- Rustに慣れたらBevyへ進み、Bevyで作ったゲームから箱庭へつなぐ。そのためにRustのclient libraryが要る
- `2026-11-26-03`：新しい言語の作業は、Scratch、Python、Rustの線を先にする。RustはJava、TypeScript、C#より先に進める
- 12月の中に、カリキュラムの②モンテカルロ法と、最初の縦sliceで③マイクラ課題をRustで書く（human owner 2026-11-26、
  `20-教材/curriculum-design_ja.md`）
- Bevyとpyxelは、まずマイクラリモコンの外で試す（human owner 2026-11-26）。repoは`Naohiro2g/bevy-sandbox`と
  `Naohiro2g/pyxel-samples`
- Bevyでは、.NET箱庭のserverへ`/ws/sync`でつなぐ参加アプリのBevy Webアプリから始める（`2026-11-27-01`、`2026-11-28-01`、
  `22-bevy/`）。Bevy Webアプリはこのclient libraryを使わない
- 2026-12-16（park・hub NOTESの行）：12月の教材整理を一巡した後の箱庭側Rust展開は、いきなり全部書き換えではなく3段階で進める。①クライアント並走：`Python箱庭`（`mc-remote-python-sandbox`、`127.0.0.1:25525`、`2026-12-17-03`）を`starter`/`evcxr_jupyter`の1台完結・ペアリング不要な出力先にも使う ②一部Rust化（`PyO3 + maturin`）：`8×8×8`メッシュ生成等のホットスポット切り出し（カリキュラム②発展）と、GIL非依存スレッドでのTCP+`World`高速化実験（入門用の純Python本線はRustビルド必須にせず保つ） ③ネットワーク化と`Rust箱庭`：`.NET箱庭`互換`/ws/sync`最小サブセット（`snapshot`・`blockDelta`・`chat`）で`Unity Webアプリ`/`Bevy Webアプリ`ともつなげ、その先に単一バイナリのピュアRust`Rust箱庭`（`2026-12-15-01`、既定TCP `25535`、`2026-12-17-03`）と`Rustアプリ`へつなげる

## 決めたこと（`2026-11-26-02`）

- crate名: `minecraft-remote-client`（コードでは`minecraft_remote_client`）。Javaのartifact IDと同じ。repo名は
  `minecraft-remote-rust`のまま
- crates.io: 最初の縦sliceが通ってから、出すかを決める。それまで`Cargo.toml`は`publish = false`
- edition: 2024
- toolchain: `rust-toolchain.toml`に版の番号で固定し、rustfmtとclippyを入れる。rustupがこのfileを読むので、Windows、
  VS Code、CIが同じ版になる
- Pythonから使うRust: client libraryとは別に、PyO3とmaturinで作る。最初の題材は、モンテカルロ法で円周率を求める
  学習ネタ（hub NOTESの行）。Pythonのclient（`minecraft-remote-api`）は純Pythonのまま
- 最初の縦slice: TypeScriptとC#と同じく、直接のTCPでhelloからsetBlock／getBlockとcloseまで。F1をCIで通し、
  実McRemoteとのpulseを1本通す。比べる基準はprotocol `24.0.0`（`2400.0.0`）

まだ決めないこと:

- 同期にするかasyncにするか（担当sessionが、Bevyから使うことも考えて、理由と合わせて案を返す）。2026-11-30に決めた（`2026-11-30-02`）
- crates.ioへ出す時期。最初の縦sliceは通ったので、版の番号の決め方と一緒に決める（hub NOTESの「Rustをcrates.ioに出すか」）

## 開発環境

- Windows: rustupが標準で入れるMSVC版（`x86_64-pc-windows-msvc`）を使う。Visual Studio Build Toolsの「C++による
  デスクトップ開発」（MSVCとWindows SDK）が要る。入っていないと、rustup-initが入れ方を案内する。ライセンスは
  「個人、学術、オープンソースは無料」と案内されるので、会社の端末では条件を確かめる。MinGWのGNU版でもbuildできるが、
  WindowsのPythonとBevyに合わせて、MSVC版にそろえる
- Linux: Cのcompiler（Ubuntuなら`build-essential`）
- macOS: Xcode Command Line Tools
- IDE: VS Codeとrust-analyzer。デバッガーは、Windowsでは「C/C++」拡張かCodeLLDB

## 正本境界

- wire、versioning、authentication等のProtocol contract: `10-protocol`
- 多言語展開の進行: `10-protocol/polyglot-client-roadmap_ja.md`（順番は`2026-11-26-03`）
- repoと入口: `2026-11-26-01`
- crate名、edition、toolchain、最初の縦slice: `2026-11-26-02`
- 同期のclient: `2026-11-30-02`。定数の投影: `2026-11-30-03`（cacheの置き場所は`2026-08-06-04`）
- 実装、build、Rustに閉じるClient APIの判断: `Naohiro2g/minecraft-remote-rust`

Rustも、ほかの言語のコードを翻訳して作らない。Protocol contractと共有fixtureを主な入力にする。

## bootstrapの手順

1. human ownerがGitHubでrepoを作る（LICENSE（MIT）、README、Rustの`.gitignore`の初期commit）。2026-11-26に済んだ
2. knowledgeが`AGENTS.md`と`.gitignore`の追記をcommitしてpushする（`00-hub/dev-repo-protocol_ja.md`の雛形。関連スポークは
   `21-rust-client/`と`10-protocol/`）
3. knowledgeが手元のcloneに`CLAUDE.md`（`@AGENTS.md`の1行）を置き、`AGENTS.md`のbootstrap commandが通ることを確かめる
   （human owner 2026-11-26の依頼「ローカルのbootstrapをお願い」）
4. 担当sessionが、下の「bootstrapで作るもの」を作って返す。票は出さず、human ownerの指示で進め、2026-11-30に返した（上の「現在地」）

## bootstrapで作るもの（案）

- `rust-toolchain.toml`（その時の最新stableの版の番号と、rustfmt、clippy）、edition 2024のlibrary crate
  `minecraft-remote-client`（`publish = false`）、unit test 1件、GitHub ActionsのCI（runnerは`ubuntu-24.04`）
- README（何のrepoか、まだ実装の前であること、knowledgeへの入口）

入れないもの:

- transport、`hello`、authentication等のprotocolの実装
- crates.ioへのpublishの設定、release workflow
- Pythonの拡張module、Bevy

返却: 実際に読んだknowledge commit、bootstrapのcommit、CIのrun、Rustの版
