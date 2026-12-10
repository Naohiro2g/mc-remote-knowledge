# `2400.2.0`の実施票（human owner 向け、12月11日）

- 根拠：票`00-hub/2400-2-release-instructions_ja.md`（候補の照合は、その「返却と照合」）、DECISIONS `2026-12-09-01`（miniの接続の操作）、
  `2026-12-09-02`と`2026-12-09-04`（Pythonの定数）、`2026-12-09-05`（forget）、`2026-12-09-06`（`wirescope=True`）
- 目的：ScratchとPythonの候補を、利用者と同じように使う。土曜の朝のゴーの材料にする
- test class：live-human。CI、unit、E2E、coordinatorの照合で確かめたことは繰り返さない（「範囲の外」）
- 結果に分類を設けず、判断は結果から行う
- 進め方：番号ごとに、操作の前に「撮る」「控える」を書いた。coordinatorが、番号ごとにその場で案内する。思ったとおりに動かなかったら、
  その番号で止めて、画面をcoordinatorへ渡す

## 使うもの

| | 最新版（今） | LTS（版の境の項目だけ） |
| --- | --- | --- |
| マイクラ箱庭サーバー | `sb.mc-remote.com:25575`（McRemote `2400.0.0`、protocol `24.0.0`） | `sb-lts.mc-remote.com:25575`（McRemote `2321.2.0`、protocol `23.3.0`） |
| .NET箱庭サーバー | `dotnet-sb.mc-remote.com:25586`（`2400.1.0`）。ペアリングは`https://unity-app.mc-remote.com/`のchat | `dotnet-sb-lts.mc-remote.com:25585`（`2321.2.0`） |
| Web | `scratch.mc-remote.com`（今は`2400.0.0`。土曜のapplyで`2400.2.0`） | `scratch-lts.mc-remote.com`（`2321.1.0`） |

- Scratch LANのZIP（候補を作ったrun `48484464752`のartifact。coordinatorが落としたものも渡せる）。入れる前にSHA-256を計って比べる
  （Ubuntuは`sha256sum`、Windowsは`Get-FileHash`、macOSは`shasum -a 256`）
  - Linux x64：`mc-remote-scratch-LAN-2400.2.0-linux-x64.zip` 274,293,992 bytes
    `28d25790b0d41d4dcb3cf0448840663f740ff09ee46abd241af8da46f8bdbe42`
  - Windows x64：`mc-remote-scratch-LAN-2400.2.0-windows-x64.zip` 264,686,276 bytes
    `10023ea985b31ebfe2a5b432a4b511a8b16fd74c9aa9daa6c7bf7086c04a6b39`
  - macOS arm64：`mc-remote-scratch-LAN-2400.2.0-macos-arm64.zip` 269,037,939 bytes
    `42b7b1cb6e3d956297388f808ca658b655b83e560d23f26fe69e0ba948c0d969`
- Pythonのwheel（run `48477448635`のartifact。coordinatorが落としたものも渡せる）：
  `minecraft_remote_api-2400.2.0-py3-none-any.whl` 200,200 bytes
  `2c159d4f7ddbad2612da192591262cec0e1fbe8132e8abf37123f8413dfb47b0`
- 保存した作品（6で使う）：今の`scratch.mc-remote.com`（`2400.0.0`、パレットに「接続する」がある）で、「緑の旗が押されたとき → 接続する →
  チャットに『hello-from-2400.0.0』と言う」を作り、コンピューターへ保存しておく
- 同じ端末でプレイヤーを替えるときは、前のtokenが残る（9で、それを使って試す）

## 始める前に控えること

- Ubuntu、Windows 11、macOSの版。browserとその版。`uv --version`

## Scratch LAN（まずUbuntu）

1. **ZIPの照合**
   - 控える：計ったSHA-256（全桁）が、上の値と同じか
   - 操作：Linux x64のZIPを計る
2. **置き場所と起動**
   - 撮る：起動した直後のScratchの画面
   - 控える：「はじめに.html」とScratchの画面の版が`2400.2.0`か
   - 操作：ZIPを`HOME/mc-remote/`へ、前の版の隣に展開して起動する
3. **見た目**
   - 撮る：拡張機能を選ぶカード、マイクラリモコンのパレット
   - 見ること：カードとパレットの見出しが新しいTNTのアイコンか。各ブロックの先頭にアイコンがあるか。パレットに「接続する」ブロックが
     無いか
4. **接続の流れ（`sb`）**
   - 撮る：miniの4つの状態（未接続と`[接続する]`、接続中と`[キャンセル]`、ペア待ち、接続の緑の`✓`）。緑のときにボタンが無いこと
   - 控える：緑になったのが、ゲームのchatでペアリングのcommandを打った後か
   - 操作：設定ページで接続先を`sb`にする（無ければ足す）。miniの`[接続する]`を押し、出たcommandをゲームのchatで打つ。別に1回、
     接続中かペア待ちのときに`[キャンセル]`を押し、止まって未接続へ戻るかを見る
5. **切り替え（`dotnet-sb`）**
   - 撮る：`[切り替える]`が出たmini
   - 操作：つながったまま、接続先を`dotnet-sb`に替える。`[切り替える]`を押し、Unity Webアプリのchatでペアリングして、緑になるか
6. **保存した作品の「接続する」**
   - 控える：chatに「hello-from-2400.0.0」が出たか
   - 操作：用意した作品を「コンピューターから読み込む」で開き、緑の旗を押す。パレットに「接続する」が無くても、作品の中のブロックは動くか
7. **保存したペアリングを消す**
   - 撮る：miniを開いたときの`[保存したペアリングを消す]`
   - 控える：押した後に「未接続」に戻り、ボタンが消えたか。`[接続する]`で、ペアリングをもう一度求められたか
   - 操作：つながった後（4か5の後）にminiを開き、`[保存したペアリングを消す]`を押す。続けて`[接続する]`
8. **エラーのコピー**
   - 撮る：エラーのときのmini
   - 控える：コピーした文を、テキストエディターに貼って読む。tokenやペアコード、`127.0.0.1`のようなprivate addressが出ず、
     `[REDACTED]`になっているか
   - 操作：何も動いていない接続先（たとえば`127.0.0.1:25585`）を選んで`[接続する]`を押し、エラーにする。miniが開くか。`[コピー]`を押す
9. **共用のPCで前のプレイヤーのtokenが残ったとき**（できれば）
   - 撮る：Scratchのminiの表示
   - 控える：`permission_denied`になったか、それとも前のプレイヤーとしてつながったか（前のプレイヤーのgroupに`mcr.offline`があれば、
     拒否されずにつながる）
   - 操作：アカウントAでペアリングしてつないだ後、アカウントAでゲームを抜ける。Scratchの画面を読み込み直して、`[接続する]`を押す。
     拒否されたら、miniの案内（`[保存したペアリングを消す]`の後に`[接続する]`）のとおりに、今のアカウントでペアリングし直せるか
10. **版が合わないとき**
    - 撮る：miniの表示
    - 操作：接続先を`sb-lts`にして`[接続する]`。版が合わないと分かり、操作が始まらないか（`2400.0.0`と同じであればよい）

## Windows 11とmacOS

11. **Windows 11**
    - 撮る：SmartScreenなどの警告が出たら、その画面
    - 控える：ZIPのSHA-256（全桁）
    - 操作：Windows x64のZIPを展開して起動する（警告が出たら、`2026-10-14-01`の案内の「許可する」の経路）。`sb`へつないで緑に
      なるか。7（消す）を1回。窓を閉じて終わるか
12. **macOS**
    - 撮る：Gatekeeperの警告が出たら、その画面
    - 控える：ZIPのSHA-256（全桁）
    - 操作：11と同じこと

## Python（公開の`sb`）

13. **入れる**
    - 控える：wheelのSHA-256（全桁）、`uv pip show minecraft-remote-api`の版
    - 操作：新しいfolderで`uv venv`、`uv pip install <wheelのpath>`
14. **つなぐ前の定数**
    - 控える：出力
    - 操作：`uv run python -c "from mc_remote.mc_constants import world_info; ow = world_info.OVERWORLD; print(ow.Y_SEA, ow.Y_GROUND, ow.Y_MIN, world_info.Y_SEA)"`。
      `62 63 None 62`になるか
15. **初めてつなぐ**
    - 撮る：terminal（ペアリングの文と、つないだときの1行）
    - 控える：ペアリングの文が`Pairing required (server: ...)`と`Run in chat: /mcremote pair NNN-NNN`で、Minecraftに決め打ちして
      いないか。つないだときに`Connected to sb.mc-remote.com:25575 (dimension=..., origin=...)`の1行が出るか
    - 操作：`uv run python`で、次を1行ずつ打つ。ペアリングのcommandはゲームのchatで打つ

      ```python
      from mc_remote.minecraft import Minecraft
      mc = Minecraft.create(address="sb.mc-remote.com", port=25575)
      mc.setBuildOrigin(205, 0, 205)
      mc.setBlock(0, 70, 0, "gold_block")
      ```

16. **つなぎ直し（PR #13〜#16）**
    - 控える：2つ目の`setBlock`が例外なしに通ったか。ダイヤが金の東隣に出たか（原点`(205, 0, 205)`が戻ったか）。terminalに出た文
    - 操作：15の続き。PCのWi-Fiか有線を10秒ほど切ってからつなぎ直し、`mc.setBlock(1, 70, 0, "diamond_block")`
17. **ペアリングの途中の切断と、forget**
    - 撮る：terminal
    - 控える：`mcremote forget`で消えたと出たか。同じペアコードのままペアリングが済んだか
    - 操作：REPLを閉じる。`uv run mcremote forget sb.mc-remote.com:25575`。15の`Minecraft.create`をもう一度行い、ペアリングのcommandが
      出たら、chatで打つ前にWi-Fiを5秒切ってつなぎ直す。それから同じcommandをchatで打つ
18. **版が合わないとき**
    - 撮る：terminal
    - 控える：文が`[protocol_mismatch] Protocol version mismatch (server: ..., client requires: ...). ...`で、双方の版が読めるか。
      ライブラリの中のTracebackが畳まれているか
    - 操作：`sb-lts.mc-remote.com:25575`へつなぐ短いscriptをfileにして、`uv run python <file>`で実行する
19. **つないだ後の定数**
    - 控える：出力
    - 操作：15のfolderに`mc_constants.py`と`.pyi`ができているか。
      `uv run python -c "from mc_constants import world_info, dimension; print(dimension.OVERWORLD, world_info.OVERWORLD.Y_SEA, world_info.OVERWORLD.Y_MIN)"`。
      `minecraft:overworld 62 None`になるか（`sb`は`24.0.0`なので`Y_SEA`だけに値が入る）
20. **`wirescope=True`の短いscript**
    - 撮る：browserのWireScope
    - 控える：scriptが終わった後でも、browserでhello、`chat.post`、`world.setBlock`が見えたか。terminalでEnterを押して終わったか
    - 操作：次をfileにして、terminalで`uv run python <file>`。出たURLとattach codeをbrowserで使う

      ```python
      from mc_remote.minecraft import Minecraft
      with Minecraft.create(address="sb.mc-remote.com", port=25575, wirescope=True) as mc:
          mc.postToChat("hello wirescope")
          mc.setBlock(0, 71, 0, "stone")
      ```

## 公開の後（土曜、Stackのapplyと公開の後）

21. **公開の`scratch`**
    - 撮る：画面の版
    - 操作：`scratch.mc-remote.com`の版が`2400.2.0`で、`sb`へつないで緑になるか。`scratch-lts.mc-remote.com`は`2321.1.0`のままで、
      パレットに「接続する」があるか
22. **PyPI.org**
    - 撮る：PyPI.orgの`minecraft-remote-api`の`2400.2.0`の「Files」のProvenanceと、Securityの表示
    - 操作：新しいfolderで`uv add "minecraft-remote-api==2400.2.0"`をし、15の最初の2行でつながるか

## 範囲の外

- 配布物：bytes、SHA-256、OCIのdigestは、coordinatorが照合した
- Scratch：知らないtop-levelのfield（`24.1.0`の`dimension_constants`）で止まらないこと、展示版でボタンが出ないこと、コピーで伏せること
  は、担当のE2Eで見た。`24.1.0`のserverは、まだ公開に無い（`2400.3`の試験で見る）
- Python：24.0と24.1のserverでの投影、`wirescope=True`のPTYでの動きは、担当が模擬のserverとPTYで見た
- McRemote、.NET箱庭、Bridge、WireScopeは、今回変えない
