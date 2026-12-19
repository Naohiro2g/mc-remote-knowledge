# protocol `24.1.0`と`2400.3.0`の依頼（12月19日）

> 12月19日12時（JST）までに、protocol `24.1.0`（helloの世界定数、`2026-12-09-03`）と、.NET箱庭LANのセットの最初の版を出す
> （台帳の`2400.3`）。12月26日に、この`2400.3`を仮のLTSにする（`2026-12-03-03`。LTSへの切り替えは別の依頼）。横断のgateにはしない。
> 依頼先は、McRemote担当、Unity担当、ミニ箱庭の担当、Scratch担当（tooling）、Python担当、Rust担当、Stack担当。
> 参照するknowledge commitは、この依頼が入ったmainのcommit。各担当は、自分の節と「共通」を読む。

## 共通

- protocol `24.1.0`（`2026-12-09-03`。wire §6.2）：
  - helloの`world_constants`のkeyを8つにし、いつも全部返す：`y_min`、`y_max`、`y_steve_min`、`y_steve_max`、`y_ground`、`y_sea`、
    `y_lava`、`y_cloud`
  - 値は`number | null`。helloの`dimension`のもの。値の意味は`00-hub/world-constants-facts_ja.md`
  - clientは、知らないkeyを無視し、無いkeyを`null`として扱う（`24.0`のserverは`y_sea`だけを返す）
  - minorの変更なので、`24.0`のclientと`24.1`のserverはつながる
- 替えないもの：LTSの組（12月26日まで）。Bevy Webアプリ。Java、TypeScript、C#
- `2400.3`にScratch（エディター）が入るかは決まっていない。決まったら節を足す
- 日程：
  - 木曜（12/17）：候補を返す
  - 金曜（12/18）：coordinatorが照合し、human ownerが候補を見る
  - 土曜（12/19）の朝：human ownerのゴー → tagとRelease → Stackのapply → coordinatorが外から照合
  - 金曜までに照合が終わらないものは、human ownerの判断でこの週から外す
- human ownerが見るもの（手順は、その場でcoordinatorが案内する）：
  - .NET箱庭LANのZIPを、Ubuntu、Windows 11、macOSで開き、起動し、ScratchからつないでUnity Webアプリでブロックを見る。
    Linuxでは、別のPCのブラウザから開く教室の形も1回見る
  - McRemoteの候補で、helloの`world_constants`を見る
- tagは`v2400.3.0`（annotated）。ReleaseはLatestにする。候補のartifactを、作り直さずにそのまま出す
- PRのmerge：照合の後に、human ownerがmerge commitで行う

## McRemote（`Naohiro2g/McRemote`）

1. helloの`protocol`を`24.1.0`にし、`world_constants`の8つを返す：
   - 高さの4つは稼働中のworldから：`y_min`＝`getMinHeight()`、`y_max`＝`getMaxHeight() - 1`、`y_steve_min`＝`y_min`、
     `y_steve_max`＝`y_max + 1`。`out_of_bounds`と同じ範囲にする
   - 地形の4つ（`y_ground`、`y_sea`、`y_lava`、`y_cloud`）は、表のそのdimensionの`modern`の行から。world_typeによらない
     （`2026-07-30-02`）。今は平地のworldで`y_sea`に`-64`を返しているので、表の62にする
2. 版は`2400.3.0`
3. 返却：
   - 読んだknowledge commit、PR、候補のcommit、jarのbytesとSHA-256、CIのrun（Runner Image）
   - 3つのdimension（overworld、nether、the_end）のhelloの`world_constants`の全文。overworldは、通常のworldと平地のworldの両方

## Unity（`Naohiro2g/mc-remote-unity-sandbox`、.NET箱庭とUnity Webアプリ）

1. helloの`protocol`を`24.1.0`にし、`world_constants`の8つに、.NET箱庭の世界の値を返す（`2026-12-09-03`③）：
   - 海面の高さの平地なので、`y_sea`は62、`y_ground`は63
   - 高さの4つは、.NET箱庭でブロックを置ける範囲から
   - 無いもの（雲、溶岩の海など）は`null`
2. 版は`2400.3.0`。serverとUnity Webアプリを同じ版にする
3. LANのセットの最初の版。土台は`00-hub/unity-sandbox-lan-instructions_ja.md`の「進め方の具体（2026-11-17）」の8つ。次の点を変える：
   - 版と中身は`2400.3.0`。ZIPとimageは同じcommitから作る。GitHub ReleaseのassetとしてZIPを配る
   - 置き場所のdirectoryの名前は、3層の呼び方（`2026-11-28-01`）で案を出す（「Unity箱庭」は今は「.NET箱庭」）
   - Unity WebアプリのHTTPのportは、案を出す（`8601`と`8080`は避ける）
   - 最初の版に入れないもの：ver2の証明書、originを絞ること（LANにはCaddyが無いので、.NET箱庭はすべてのoriginを許したまま）
   - Scratch LANは`2400.2.0`を使う（`127.0.0.1:25585`の「.NET箱庭サーバー」が最初から入っている）
4. 軸Aの文書（`2026-12-05-01`①）を、`2400.3.0`の節から置く。helloの世界定数は`00-hub/world-constants-facts_ja.md`を指し、値を
   二重に書かない
5. 確かめて返すこと：
   - 今ある試作があるか
   - macOSのarm64で、署名の無い実行fileが起動を拒まれないか（ad-hocの署名が要るか）
   - Windowsの「許可する」の経路で開けるか（`2026-10-14-01`と同じ案内）
   - `/ws/sync`の形を変えていないこと（Bevy Webアプリはそのまま）
6. 候補：
   - imageを候補のtag（`candidate-<commitの7桁>`）でpushする。pushの前に2段の確かめをする
   - LANのZIP（Windows x64、macOS arm64、Linux x64）
7. 返却：
   - 読んだknowledge commit、PR、候補のcommit
   - imageのdigest（index、`linux/amd64`、attestation、config。全桁）
   - ZIPごとのbytesとSHA-256。ZIPの中に書いたsourceのcommit
   - helloの`world_constants`の全文
   - 3の形で採らなかった案、5の結果
   - ライセンスの表示の置き場所
8. 公開（ゴーの後）：tag、Release（LANのZIPをassetに）、GHCRの`v2400.3.0`を、作り直さずに候補と同じdigestへ付ける

## ミニ箱庭の担当（`pyxel-mini-sandbox`）

1. helloの`protocol`を`24.1.0`にし、`world_constants`の8つに、100×100×100の世界の値を返す（`2026-12-09-03`③）
2. `2400.3`に入れる形の案を返す（決めるのはhuman owner。hub NOTESの「ミニ箱庭」の行）：
   - 3層の呼び方（`2026-11-28-01`）での名前
   - 版を持つか（台帳の対象か、`2026-12-03-02`）
   - 配り方（どこから、何を入れれば動くか）
   - ホームページでの見せ方
3. 返却：読んだknowledge commit、候補のcommit、helloの`world_constants`の全文、2の案

## Scratch担当（`Naohiro2g/minecraft-remote-tooling`）

1. `@mc-remote/protocol`のfixtureのhelloを、`24.1.0`の8つのkeyにする
2. WireScopeに出すkeyを増やすかの案（今は`y_sea`だけ）
3. 返却：読んだknowledge commit、変えるなら候補のcommitとartifact（bytesとSHA-256）、変えないならその理由。toolingの版を上げるかの案

## Python（`Naohiro2g/minecraft-remote-api`）

1. `24.1.0`のserverへつないで、投影の`world_info`に8つのkeyが出ることを確かめる（`null`は`None`）
2. 同梱の基本セットの`world_info`（今は`Y_SEA = 62`だけ）に、`Y_GROUND = 63`を足すかの案。McRemote、.NET箱庭、ミニ箱庭のどれでも
   同じ値になるkeyだけを足す
3. Pythonを`2400.3.0`として出すかの案（1と2で変えるところがあるか）
4. 返却：読んだknowledge commit、1で見たもの、2と3の案。出すなら候補（wheel、sdist、`manifest.json`のbytesとSHA-256）

## Rust（`Naohiro2g/minecraft-remote-rust`）

- starterの`y_ground`を、helloの`world_constants.y_ground`から読むかの案を返す。Rustを`2400.3`で出すかは決まっていない

## Stack（`Naohiro2g/mc-remote-stack`）

- 最新版の`sb`のMcRemoteと、最新版の.NET箱庭（`dotnet-sb`と`unity-app`の先）を、候補へ替える。LTSは替えない。検証機で通してから
  applyする
- 外からの確かめ：
  - `unity-app`の`/healthz`が`2400.3.0`、`/ws/sync`が101
  - `dotnet-sb`と`sb`のTCPでhelloが`auth_required`を返す
  - LTSの側が替わっていないこと
- 返却：presetの版とPR、applyの時刻と止まった時間、doctor、外からの確かめ

## 公開の後（coordinator、human owner）

- human ownerが公開の`sb`と`unity-sb`で、ペアリングの後のhelloの`world_constants`を見る
- 台帳を「公開」にし、`14-evidence/`に記録する
- ホームページ：お知らせ、リリース、ロードマップ、はじめる（3）と`/lan/`の.NET箱庭のページ、API一覧`api/24.1.0/`

## 改め（2026-12-09、`2026-12-09-04`）

8つのkeyは、`world_constants`ではなく、helloの新しいfield `dimension_constants`で、dimensionごとに返す（`2026-12-09-03`を改めた）。
上の各節の「`world_constants`の8つ」は、この節で読み替える。

- 共通：
  - `world_constants`は`24.0`と同じ`{ "y_sea": … }`のまま。keyを足さない。値は表の値（平地のworldでも62）
  - `dimension_constants`は、serverにあるdimensionの完全修飾のDimensionKeyをkeyにしたmap。各dimensionに8つのkey（いつも全部、
    `number | null`）。表に無いdimension（Minecraft 27の新しいdimension、datapackやpluginのもの）の地形の4つは`null`
  - clientは、helloの知らないfieldと知らないkeyで止まらない
  - wireは§6.2（応答の例と`dimension_constants`の箇条）
- McRemote：serverにある全部のdimensionを`dimension_constants`に返す。`world_constants.y_sea`も表の値にする。返却は、通常のworldと平地の
  worldのhelloの全文
- Unity：`dimension_constants`は`minecraft:overworld`の1つだけ。`world_constants.y_sea`は62
- ミニ箱庭：`dimension_constants`は`minecraft:overworld`の1つだけ。Antigravityの搬送票の値（`y_min` 56、`y_max` 155、`y_steve_min` 56、
  `y_steve_max` 156、`y_ground` 63、`y_sea` 62、`y_lava`と`y_cloud`は`null`）を確かめて返す
- tooling：
  - `@mc-remote/protocol`のfixtureのhelloに`dimension_constants`を足す
  - Scratch、Bridge、WireScopeが新しいfieldで止まらないこと（`2400.2`の票の「改め」で確かめたもの）
  - WireScopeに出すかの案
- Python：
  - `dimension_constants`から、dimensionの一覧（`dimension.OVERWORLD`など）と、dimensionごとの`world_info`（`world_info.OVERWORLD.Y_SEA`など）を
    生成する。名前の作り方はblockと同じ
  - 直下の`world_info.Y_SEA`は、`world_constants.y_sea`から作り、protocolのmajorまで残す
  - 同じ`catalogHash`でも、`dimension_constants`が違えば投影を作り直す
  - 同梱の基本セットの`OVERWORLD`（`2400.2.0`で入れていなければ、ここで）
  - 作例と教材の文は、`ow = world_info.OVERWORLD`の後に`ow.Y_SEA`、`ow.Y_GROUND`で参照する形にする
  - 上の「Python」の節の2（`Y_GROUND = 63`を足すか）は、この形で読み替える
- Rust：`mc_constants.rs`に同じ形（dimensionの一覧と、dimensionごとの階層）で生成するかの案。starterの`y_ground`は
  `dimension_constants`から読むか
- 公開の後（coordinator）：API一覧`api/24.1.0/`。`2400.Y.0`の中で`24.0.0`と`24.1.0`が並ぶので、`api/24.0.0/`の版の表示を直す

## 追加（2026-12-09、human ownerの進行メモ）

`2400.3`に、次のものを足す。今日から始め、12月19日に`24.1.0`と一緒に出す。

- Unity：
  - 送り元ごとの上限（同時の接続32本、`auth.pairBegin`は60秒で20回）が、Bridgeを通るScratchの利用者全員と、学校のNATの内側の全員の
    合計にかかる。教室で21人目から、理由の出ないまま切れる（hub NOTESの「Unity箱庭の送り元ごとの上限と、Bridgeを通る利用者」の行）。
    直し方の案と実装を返す
  - ペアリングしていない画面のchatが、全員の画面に流れる（hub NOTESの「Unity箱庭の公開の場の荒らし対策」の行の②）。全員の画面へ
    流さないようにする。どこに出すか（自分の画面だけ、など）の案を返す
  - どちらも、LANのセットの`2400.3.0`にも入る
- McRemote：`00-hub/mcremote-liveness-instructions_ja.md`の「追加の依頼」（BANで拒む経路の直しと、認証の後のsocketのTCP keepalive、
  `2026-11-13-02`①）を、`24.1.0`と一緒に`2400.3.0`に入れる。古い方のLTS（`2321.2`）へのBANの直しは、hub NOTESの行のまま
- Scratch（エディター）：`2400.3`に入れる（上の「共通」の「決まっていない」を改める）
  - `2026-10-13-04`（File System Access APIで、規定の置き場所へ作品とスプライトを書き出す。設計は
    `13-scratch-client/scratch-project-storage-transfer-design_ja.md`）を、PR #42とは別のbranchで実装する
  - 返却：PR、候補のcommit、LANのZIPと公開の`scratch`の候補（bytesとSHA-256、OCIのdigest）、3つのOSで見たこと
- Stack：`scratch`も候補へ替える
- human ownerが見るもの：Scratchの保存を、3つのOSで（その場でcoordinatorが案内する）

## 整理と追加（2026-12-13、human ownerの判断と進行状況）

> 2026-12-13のhuman ownerとの棚卸しと進行確認に基づく確定です。上の節と「追加（2026-12-09）」のうち、下の内容で改めるものだけを上書きし、それ以外はそのまま維持します。

### 1. 12月19日（`2400.3.0`）の対象の確定と後続送り

- **今回出すもの**：
  - **McRemote（`Naohiro2g/McRemote`）** `2400.3.0`（`protocol: "24.1.0"`＋BAN拒否時の接続枠返却＋socketごとのTCP keepalive）
  - **Unity（`Naohiro2g/mc-remote-unity-sandbox`、.NET箱庭とUnity Webアプリ、およびLANのセット初版）** `2400.3.0`（`protocol: "24.1.0"`）
  - **Pythonミニ箱庭（`Naohiro2g/pyxel-mini-sandbox`、箱庭＝`Pythonミニ箱庭`、参加アプリ＝`Pyxelアプリ`）** `2400.3.0`（`protocol: "24.1.0"`、100×100×100）
  - **Stack（`Naohiro2g/mc-remote-stack`）**：公開VPSの最新版`sb`と`dotnet-sb`／`unity-app`の差し替え（LTSと`scratch`は据え置き）。週中（12/14〜17）に単独のapplyで入れる`/ws/sync`のOrigin制限（`vps-server@24`）とは分ける
  - **Python（`Naohiro2g/minecraft-remote-api`）**：`2400.2.0`の時点で`2026-12-09-04`の`dimension_constants`投影（schema `3`）まで実装済みのため、本物の`24.1.0`サーバーとの接続・投影確認を返却し、codeの変更やREADME更新で新しい版を出す必要が無ければ`2400.2.0`のままセットに入る
- **後続へ送るもの（上の各節と「追加（2026-12-09）」を改める）**：
  - **Scratch（エディター）**：`2026-10-13-04`（File System Access APIで規定の場所へ作品・スプライトを保存する機能）は、12月の教材整理を優先し使い勝手の試作も必要なため、「余裕があれば（原則後続）」とする。世界定数を読むレポーターブロックも後続とする。Scratchを出さない場合、Stackは`scratch`を`v2400.2.0`のまま変えず、human ownerの3 OS確認も.NET箱庭LANのセットと`Pythonミニ箱庭`を中心に行う
  - **tooling（`Naohiro2g/minecraft-remote-tooling`）**：WireScopeのハンドシェイク表示への`dimension_constants`追加（および各clientのobserverのallowlist拡張）と`@mc-remote/protocol`のfixture更新は後続へ送り、`v2400.0.0`のまま変えない（`2400.2`で非破壊を確認済み）
  - **Rust（`Naohiro2g/minecraft-remote-rust`）**：12月の教材整理とスターターの手触り確認を優先し、`2400.3`では出さない（12月26日以降）
  - **Bevy Webアプリ**：12月26日デビュー目標。**TypeScript、Java、C#**：12月の教材整理を受けた2027年1月送り
- **触るrepoで併せて行う小整理**：
  - `AGENTS.md`のruntime取得commandが一時fileを作る旧形なら、`00-hub/dev-repo-protocol_ja.md`のひな形（shell変数で受ける形、`2026-12-01-06`①）へ差し替える
  - `README.md`を現行の3層の呼び方と導入手順に合わせて分かりやすく整える

### 2. McRemote（候補PR #24の一次照合と残りの返却）

- PR `Naohiro2g/McRemote#24`（head `89032e1a53cdd6719add92419c7af2e1a73ec9ea`、CI run `48758566892`）に、`protocol = "24.1.0"`、`world_constants`（平地でも`y_sea: 62`）、`dimension_constants`（`2026-12-09-04`）、BAN拒否時の接続枠返却、`SocketKeepAlive`（`60s` / `30s` / `8回`＝目安5分、`2026-11-13-02`①）、およびログ集約が入っていることをGitHub APIで確かめた。
- 木曜（12/17）までに返却票で揃えるもの：①候補JARのbytesとSHA-256（Runner Image含む）、②通常のworldと平地のworldでの`hello`（`world_constants`と全dimensionの`dimension_constants`）の全文、③`00-hub/mcremote-liveness-instructions_ja.md`「追加の依頼」3〜7の回答。

### 3. Unity（LAN試作の了承と`2400.3.0`への統合・追加確認）

- 試作（手元の`handoff-materials/2026-12-13-dotnet-sandbox-lan-prototype`）の構成を採る：
  - ZIP名：`mc-remote-dotnet-sandbox-LAN-2400.3.0-<windows-x64|macos-arm64|linux-x64>.zip`、置き場所案内：`HOME/mc-remote/mc-remote-dotnet-sandbox-LAN/<version>/`
  - ポート：TCP `25585` / HTTP `8701`
  - 既定は`127.0.0.1`、`/launcher`からの操作で`0.0.0.0`の教室共有へホットスイッチ（オフラインSVG QRコード、ワールドリセットあり）、WireScopeは非同梱、5者ライセンス表記を同梱
- **`2400.3.0`候補（木曜12/17返却）へ統合・確認するもの**：
  1. **`2026-12-09-04`の`hello`形式（重要）**：試作搬送票にあった旧`2026-12-09-03`（`world_constants`への8キー追加）ではなく、`world_constants`は`{ "y_sea": 62 }`のまま変えず、トップレベルの`dimension_constants`に`minecraft:overworld`の8キー（`y_min: -64`、`y_max: 319`、`y_steve_min: -64`、`y_steve_max: 320`、`y_ground: 63`、`y_sea: 62`、`y_lava: null`、`y_cloud: null`。高さ4つは実際の設置範囲と一致）を返す
  2. **公開サーバー側の送り元ごと上限対策**：LAN側は試作の`CreateLanDefault()`で緩和済みだが、公開VPS（`dotnet-sb`）ではBridgeを通るScratch利用者全員や学校NAT内側全員が1つの送り元IPに合算されるため、同時32本・`pairBegin` 60秒20回で教室21人目から切れる問題の対策案と実装を入れる
  3. **未ペアリング画面の匿名chat抑止**：全員の画面へ流さない（自分の画面だけに出す等）
  4. **軸Aの文書**（`2026-12-05-01`①、`docs/dotnet-sandbox-vs-minecraft_ja.md`等）の配置と、repo `README.md`の旧名（「Unity箱庭」「Unity Webクライアント」）更新
  5. **LAN向けの建築範囲・一括ブロック設置数の制限緩和オプション**：wire層には`world.setBlocks`の個数上限は無く（`world.getBlocks`の1000個のみ）、.NET箱庭の上限（外周800×800、区画の`build_range`、1回32,768個の`block_count_limit_exceeded`）はserver-localである（McRemoteも`default_build_blocks` / `mcr.build.blocks`と`work.per_request`の2つのserver-local 32,768既定を持つ）。LAN実行時に`build_range`や1回の`setBlocks`上限を緩められる設定（起動引数・環境変数・`/launcher`等）の案と、無理なく入れられるなら実装を返す
  6. **約2万ブロック設置時の視界内FPS低下（再同期で解消）の調査**：human ownerが計2万個ほど置いた際、その領域が視界に入るとFPSが落ち、**再同期すると同じ2万個のまま解消する**現象を確認した。初期snapshot構築と`/ws/sync`の逐次差分適用（`setBlock` / `setBlocks`）の間でメッシュ結合・隠れ面カリング・旧オブジェクト破棄の差がないか調べ、軽微で安全なら`2400.3.0`で直し、重ければ原因と切り分けを返す

### 4. `Pythonミニ箱庭`（`Naohiro2g/pyxel-mini-sandbox`）とPython（`Naohiro2g/minecraft-remote-api`）

- **名前・版・配り方（human owner決定、2026-12-13）**：
  - 3層の呼び方では箱庭を**`Pythonミニ箱庭`**、参加アプリを**`Pyxelアプリ`**と呼ぶ（総称の枠組み「ミニ箱庭」は将来の`Rustミニ箱庭`等と並ぶ）
  - 台帳の対象に加え、12月19日に**`2400.3.0`**（annotated tag `v2400.3.0`、GitHub Release Latest）として公開GitHubリポ＋`uv`形態で初公開する
- **中身（木曜12/17候補返却、human ownerとPython担当で教材整理と連動して整備）**：
  - 100×100×100、待ち受け既定`127.0.0.1:25585`、39種類の共通カタログ（`f5d3af41641642e84ec8fce0f81d78c670a78b00821dbbb6d96e6b027b35ebac`）
  - `protocol: "24.1.0"`、`world_constants: { "y_sea": 62 }`、`dimension_constants: { "minecraft:overworld": { "y_min": 56, "y_max": 155, "y_steve_min": 56, "y_steve_max": 156, "y_ground": 63, "y_sea": 62, "y_lava": null, "y_cloud": null } }`
  - `pyproject.toml`の一時ローカル参照を外し、PyPI公開済みの`minecraft-remote-api>=2400.2.0`を参照する。リポ直下に投影物の`mc_constants.*`をcommitしない
  - Windows 11の初期状態からも迷わず動かせるよう、`uv`のワンライン導入案内、起動方法、Python作例／Scratch LAN（`127.0.0.1:25585`）からのつなぎ方を`README.md`に分かりやすく書く
- **Python（`minecraft-remote-api`）**：`2400.2.0`で`Pythonミニ箱庭`（`24.1.0`）および`24.1.0`候補のMcRemote / .NET箱庭へつなぎ、投影の`dimension.OVERWORLD`・`world_info.OVERWORLD`（8キー）・`world_info.Y_SEA`を確認して返す。コード変更が不要なら`minecraft-remote-api`は`2400.2.0`のまま据え置く

### 5. 追補（2026-12-14、利用者のPCの標準階層 `2026-12-14-01`）

- `HOME/mc-remote/` 直下の標準構成を **`assets/`・`projects/`・`samples/`・`tools/`・`worlds/`** の5枠へ改めた（`2026-12-14-01`）。
- **Unity（`.NET箱庭 LAN` `2400.3.0`）**：上の節の3で書いた置き場所案内 `HOME/mc-remote/mc-remote-dotnet-sandbox-LAN/<version>/` を、**`HOME/mc-remote/tools/mc-remote-dotnet-sandbox-LAN/<version>/`** へ改める（ZIP同梱の案内およびRelease本文とも）。
- **`Pythonミニ箱庭`（`pyxel-mini-sandbox` `2400.3.0`）**：`README.md` の置き場所の案内では、無改造で箱庭ツールとして動かす場合は `HOME/mc-remote/tools/pyxel-mini-sandbox/`、エディタやLLMエージェント・`.venv` で自分用に改造する場合は最初から `HOME/mc-remote/projects/python/` 側（後からフォルダー移動・改名しない）を案内する。
- **Scratch**：File System Access 保存のUX仕様（`projects/scratch/` 一本化、入口3経路、同名自動連番＋実名通知、フォルダー変更メニュー、非対応ブラウザフォールバック）を `13-scratch-client/scratch-project-storage-transfer-design_ja.md` §14へ着地させた（初回のフォルダー選択規則は保留のため `2400.3` には入れない）。Scratch LAN パッケージの説明文（`mc-remote/local/USER_GUIDE_ja.md`、`README_mc-remote.md` 等）の `HOME/mc-remote/tools/mc-remote-scratch-LAN/<version>/` への更新は、保存機能とは別のPRとして切り出して進めてよい（既公開の `v2400.2.0` は再ビルドしない）。

### 6. 追補（2026-12-15、正式名称`Python箱庭`とリポ名`mc-remote-python-sandbox`の確定 `2026-12-15-01`）

> 12/19 初公開を前に、human owner の判断により規模を表す「ミニ / mini」を外す決定（`2026-12-15-01`）が確定したため、上の節・4・5 の「ミニ箱庭」「`Pythonミニ箱庭`」「`pyxel-mini-sandbox`」を以下へ改める。

- **3層の正式名称**：箱庭＝**`Python箱庭`**（英語 `Python Sandbox`）、参加アプリ＝**`Pyxelアプリ`**（英語 `Pyxel App`）。正式名称やリポ名には規模を入れない（一般向けの案内や副題で既定 100×100×100 の特徴を表すのに「盆栽サイズ / Bonsai-sized」等と呼ぶのは可）。
- **GitHub リポ名**：旧 `pyxel-mini-sandbox` → **`Naohiro2g/mc-remote-python-sandbox`**（初公開前に改名）。
- **リポ内の機械識別子**：`pyproject.toml` の `[project] name` は `"mc-remote-python-sandbox"`、`hello` 応答の `server`（`2026-11-14-03`）は `{ "name": "mc-remote-python-sandbox", "version": "2400.3.0" }` に揃える。
- **配置先案内（`2026-12-14-01` の更新）**：無改造で箱庭ツールとして動かす場合は `HOME/mc-remote/tools/mc-remote-python-sandbox/`、エディタや LLM エージェント・`.venv` で自分用に改造する場合は最初から `HOME/mc-remote/projects/python/` 側（後からフォルダー移動・改名しない）を `README.md` で案内する。

### 7. 追補（2026-12-17、公開`.NET箱庭`ポート入れ替えとホームページ主要ページ英語先行 `2026-12-17-01`・`2026-12-17-02`）

> 12/19（土）#51 に前倒しで同時実施する変更です（`2026-12-17-01`・`2026-12-17-02`）。

- **公開 `.NET箱庭サーバー` の外向き TCP ポート入れ替え（`2026-12-17-01`）**：
  - 最新版 `dotnet-sb.mc-remote.com`（旧名 `unity-sb` 含む）：`25586` → **`25585`（既定値）**
  - LTS `dotnet-sb-lts.mc-remote.com`（旧名 `unity-sb-lts` 含む）：`25585` → **`25586`**
  - コンテナ内部ネットワーク `app` 上の `25575`（Web版 Scratch や Unity/Bevy Webアプリが通る経路）は変えない。
  - **Stack**：`Naohiro2g/mc-remote-stack#102`（`public-web-paper@22`）自体の変更は不要。12/19 の公開 VPS apply 時に `operator/unity-sandboxes/sandboxes.toml` の外向きポート入れ替え（`latest` `25585`／`lts` `25586`）・firewall・見張り・private ops 一覧・`mc-remote-stack` ガイド文書を合わせて反映し、外からの確認も `dotnet-sb:25585`（`24.1.0` `auth_required`）と `dotnet-sb-lts:25586`（`23.3.0` `auth_required`）で行う。
  - **`Python箱庭`（`Naohiro2g/mc-remote-python-sandbox` PR #1）**：候補凍結前に、案内コメントの `dotnet-sb.mc-remote.com:25586`（2か所）を **`dotnet-sb.mc-remote.com:25585`** へ更新する。
- **ホームページ主要ページの英語先行投入（`2026-12-17-02`）**：
  - 現行 `main` の `30-広告宣伝/homepage/` の主要ページ（トップ、`sandbox/`、`lts/` 等）へ英語（`en`）を先行投入し、`00-hub/terms-glossary_ja.md` の固定対訳表に沿って人間品質チェックを通したうえで、12/19 の公開同期（`.NET箱庭` 新ポート `25585`／`25586` と `2400.3.0` 反映と同時）で公開する（12/26 の13ロケール展開の基準にする）。

### 8. 追補（2026-12-17、箱庭別`255x5`既定ポート体系の確定と`Python箱庭`既定`25525`化 `2026-12-17-03`）

> 同一PCで複数の箱庭を同時起動して比較できるよう、`255x5`（10刻み）の既定TCPポート体系を決定しました（`2026-12-17-03`）。これにより上の節4の仮置き `127.0.0.1:25585` を **`127.0.0.1:25525`** へ改めます。

| 既定TCPポート | 対象 | 状態・備考 |
| --- | --- | --- |
| `25505` / `25515` | 予約 | 将来用リザーブ |
| **`25525`** | **`Python箱庭`**（`mc-remote-python-sandbox`） | **12/19 `2400.3.0` から既定 `127.0.0.1:25525`** |
| **`25535`** | **`Rust箱庭`** | 将来のRust実装箱庭用 |
| `25545` / `25555` | 予約 | 将来用リザーブ |
| （`25565`） | （Minecraft Java Edition ゲームポート） | 参考 |
| `25575` | `マイクラ箱庭`（`McRemote`） | 既定／公開最新版 `sb.mc-remote.com:25575` |
| `25585` | `.NET箱庭`（`mc-remote-unity-sandbox`） | 既定／公開最新版 `dotnet-sb.mc-remote.com:25585`（LTS `25586`、`2026-12-17-01`） |

- **`Python箱庭`（`Naohiro2g/mc-remote-python-sandbox` PR #1）で最終候補凍結前に対応すること**：
  1. **待ち受け既定ポート変更（`25585` → `25525`）**：サーバー起動既定・CLIオプション既定・作例／接続テンプレート・テスト・`README.md` の待ち受け／接続先例を **`127.0.0.1:25525`** へ変更する。
  2. **`README.md` への Scratch LAN（`v2400.2.0`）接続手順の明記**：出荷済み Scratch LAN `v2400.2.0` の初期接続先一覧は `Minecraft (127.0.0.1:25575)` と `.NET箱庭 (127.0.0.1:25585)` の2件であり `25525` は未収録のため、`README.md` 内に「Scratch LAN の接続先設定画面で **`[＋ 接続先を追加]`** を押し、表示名 `Python箱庭`・ホスト `127.0.0.1`・ポート **`25525`** を1行追加して保存する」手順を書く（`.NET箱庭 LAN` `25585` や Paper `25575` と同時起動して並べられる利点も添える）。※Scratch LAN の初期プリセット追加は次回以降の更新で対応する。
  3. **公開 `.NET箱庭` コメント例の更新（追補7 / `2026-12-17-01`）**：案内コメントの `dotnet-sb.mc-remote.com:25586`（2か所）を **`dotnet-sb.mc-remote.com:25585`** へ更新する。

## 返却と照合

### McRemoteの候補と確定搬送票の照合（2026-12-14）

- 読んだknowledge commit：`9b5d6810183e0c89bfab7a9591adfb6ef8864e27`（返却時点最新`8fbdb4e761d86a9b02218f1d9e93423542f594ec`でも対象契約に非互換差分が無いことを確認済み）
- 候補：PR `Naohiro2g/McRemote#24`（OPEN、`release/2400.3.0` → `main`、未merge）、head `89032e1a53cdd6719add92419c7af2e1a73ec9ea`（base `main@13be3d2cf943efaf57884e54d345137df4250b75`）
- CI run：`48758566892`（全7 job `success`。Runner Image：`ubuntu-24.04` `20261111.635`、`macos-26-arm64` `20261111.635`、`windows-2025-vs2026` `20261207.648`）、artifact `mc-remote-candidate`（ID `16509519483`、342,966 bytes、`sha256:e191b8339c003690140dae30a0422ccfc2a44c75886fb24c826a284ddd847c2d`）

| 提出物 | bytes | SHA-256 | 備考 |
| --- | ---: | --- | --- |
| `mc-remote-2400.3.0.jar` | 366,926 | `ee4d0d2dea013edced998a090735f5ab94d353023a4bac373a130c29570de2c6` | CI artifact・ローカルGradle build一致、`source-commit.txt` `89032e1a…` |
| `mc-remote-verification-1.21.11.json` | 65,477 | `6e123451018088c83457a1cc02ebdcf97d5d27ec581b930f73b575ff7129e5bc` | Paper `1.21.11` #132 / Temurin `21.0.13+9`、通常9＋再起動4 groups PASS |
| `mc-remote-verification-26.3.json` | 65,460 | `4f7e062e603cae6f64aa0d28d3773a2d23261ba05ae2ef24fef81b0e52f7e68f` | Paper `26.3` #244 / Temurin `25.0.5+8`、通常9＋再起動4 groups PASS |

- **`hello`全文の確認（`protocol: "24.1.0"`、`server.version: "2400.3.0"`、`2026-12-09-04`）**：
  - 通常のworld（`level-type=minecraft:normal`）と平地のworld（`level-type=minecraft:flat`、`world.getHeight(0, 0) == -61`）の双方で、`world_constants`は`{"y_sea": 62}`を返し、`dimension_constants`に`minecraft:overworld`（`y_min: -64`、`y_max: 319`、`y_steve_min: -64`、`y_steve_max: 320`、`y_ground: 63`、`y_sea: 62`、`y_lava: null`、`y_cloud: 192`）、`minecraft:the_nether`（`0` / `255` / `0` / `256` / `32` / `null` / `31` / `null`）、`minecraft:the_end`（`0` / `255` / `0` / `256` / `null` / `null` / `null` / `null`）を返すことを確かめた。`protocol: "24.0.0"`クライアントとの後方互換接続も確認済み
- **liveness・ログ整理と確定搬送票の着地**：BAN拒否時の枠返却と全ソケットのTCP keepalive（`60s` / `30s` / `8回`）は`00-hub/mcremote-liveness-instructions_ja.md`へ着地し、同梱されたログ静音化・抗洪水対策・`/mcr log`の確定搬送票は`2026-12-14-02`（`11-plugin/platform-design_ja.md` §8.3・§13）として着地した
- **coordinatorが見たこと**：GitHub APIでPR #24（OPEN・head `89032e1`）とCI run `48758566892`（`completed` / `success`）を確認し、artifact `16509519483`のZIPから`mc-remote-2400.3.0.jar`の366,926 bytes・SHA-256 `ee4d0d2d…`および`source-commit.txt`の一致を照合した。**これを`2400.3`のMcRemoteの候補とする**（Stackは公開`sb`差し替えの準備にこのJARのbytes・SHA-256を使える）

### Stackの週中単独apply完了とMcRemote候補受領（2026-12-15）

- 12/19 の `2400.3.0` と分離して進めた `/ws/sync` Origin 制限（`2026-12-01-05`、`vps-server@24` / `compose@26`、[Stack PR #101](https://github.com/Naohiro2g/mc-remote-stack/pull/101) `main` `e6e506de66fa39ae2a5078c03cbc0a3b424f6a1a`）の公開VPS単独applyが完了し（新しい `lock_identity` `sha256:81b500dd567401f252f5b9e90f7eca4eea72b2582670ebec71175cb2ed55cf6d`）、coordinator が外から `101` / `403` / `302` / `200` を照合した（詳細は `00-hub/2400-2-release-instructions_ja.md`）。あわせて `mc-remote-stack` の `AGENTS.md` 差し替え（`2026-12-01-06`①）と公開VPS上の McRemote credential DB 実体配置確認（`/data/plugins/McRemote/session-only/`）も完了している。
- Stackは上記の McRemote `2400.3.0` 候補（`mc-remote-2400.3.0.jar` 366,926 bytes / SHA-256 `ee4d0d2dea013edced998a090735f5ab94d353023a4bac373a130c29570de2c6`）を受領済み。

### Unityの候補と確定事項の照合（2026-12-16）

- 読んだknowledge commit：`c7d10270dc7e435efc33718dd6111e3dfbb06717`（本ファイル「整理と追加（2026-12-13）」§3、追補5 `2026-12-14-01`、`00-hub/dev-repo-protocol_ja.md`、`00-hub/world-constants-facts_ja.md`、`10-protocol/wire-format-design_ja.md` §6.2・§7.3、`13-scratch-client/scratch-lan-package-design_ja.md`）
- 返却票：`handoff-materials/2026-12-15-unity-2400-3-candidate/materials/RETURN_ja.md`（13,613 bytes、SHA-256 `5d398e03a8832782bb7512ab7486215e11326addc21a38c73259283fcf513249`）、確認Unity Editor：`6000.6.8f1`
- 候補PR：[Unity PR #7](https://github.com/Naohiro2g/mc-remote-unity-sandbox/pull/7)（OPEN・未merge、`feat/2400-3-release` → `main@44a074ed1e75600b360dd771639cfd8bd003247b`、変更33ファイル）、head `5e3a91372158d0ec010c1d7a49e8dcde1ebac2c3`（`5e3a913`）
- GHCR候補イメージ：`ghcr.io/naohiro2g/mc-remote-unity-sandbox:candidate-5e3a913`（非root `User: "1654"`、ラベル `org.opencontainers.image.version: "2400.3.0"`、`revision: "5e3a91372158d0ec010c1d7a49e8dcde1ebac2c3"`）
  - OCI Index Digest：`sha256:495effd6c847b7dfa025d9a2568532d624c611e09348161d4d8fda9f38ad26f7`
  - `linux/amd64` Manifest Digest：`sha256:6f1fa296ad8f3c25322003a2a27fe3094526c5de17a8d3c16fbdc39e702cb8c3`
  - Attestation Manifest Digest：`sha256:b79ebc01fc2f3c051123b4608597c5068149ac0310975d234b9cb027072bed88`
  - Config Digest：`sha256:69b022fd50690e9e366362c4086ad889d5e834ce50e865ad0ec212d6cf1bcbeb`
- **`.NET箱庭 LAN` `2400.3.0` 3 OS ZIP（同一候補commit `5e3a913` 生成、HTTP `8701` / TCP `25585`、標準配置案内 `HOME/mc-remote/tools/mc-remote-dotnet-sandbox-LAN/2400.3.0/`）**：

  | OS | ファイル名 | bytes | SHA-256 |
  | --- | --- | ---: | --- |
  | Windows x64 | `mc-remote-dotnet-sandbox-LAN-2400.3.0-windows-x64.zip` | 64,059,278 | `902ab80e6fa424232efddd3fae779cf351c19485ab46e1486d8c5615d3f6afb1` |
  | macOS arm64 | `mc-remote-dotnet-sandbox-LAN-2400.3.0-macos-arm64.zip` | 60,727,893 | `5f7a6a11ebd169406f0c7f8144c92207887f44e4a2f533fc45e9049955a08204` |
  | Linux x64 | `mc-remote-dotnet-sandbox-LAN-2400.3.0-linux-x64.zip` | 63,657,778 | `be91897c35978939e3c1afff1ab89f10aa3ed39c94604cd623bfc03e264c8be5` |

  - 全3 ZIP 内の `data/identity.json` `sourceCommit` が `5e3a91372158d0ec010c1d7a49e8dcde1ebac2c3`、`WebGL.data` SHA-256 が `3a36c7ac6a48b6cbfa697e656698a8ed2375a0100b254e46f9ec41160ca8527d` であることを確認済み（ライセンス表記：コンテナ `/app/LICENSE`・`/app/THIRD-PARTY-NOTICES.txt`・HTTP `/THIRD-PARTY-NOTICES.txt`、LAN ZIP `NOTICE_ja.md`・`data/wwwroot/THIRD-PARTY-NOTICES.txt` の5者表記）。

- **6項目の反映と検証結果（返却）**：
  1. **protocol `24.1.0` `hello`（`2026-12-09-04`）**：`world_constants` は `{"y_sea": 62}` のまま維持し、`dimension_constants["minecraft:overworld"]` の8キー（`y_min: -64`, `y_max: 319`, `y_steve_min: -64`, `y_steve_max: 320`, `y_ground: 63`, `y_sea: 62`, `y_lava: null`, `y_cloud: null`）、`server` `{"name": "mc-remote-unity-sandbox", "version": "2400.3.0"}`、`catalogHash` `f5d3af41641642e84ec8fce0f81d78c670a78b00821dbbb6d96e6b027b35ebac` を返すことを実測。`24.0.0` クライアントとの互換受理、`23.3.0`/`24.2.0` 拒否を確認。
  2. **公開側（`dotnet-sb`）の送り元ごと上限対策（教室21人目問題）**：`SandboxConnectionLimits` 既定上限を引き上げ（`MaxTotalTcpConnections = 128` / `MaxPreHelloTcpConnections = 64` / `MaxPerIpTcpConnections = 64`、`PairBeginRateLimiter` `IP別 60/分`・`全体 20/秒・180/分`）、あわせて信頼プロキシ免除 `--trusted-proxy-ips`（環境変数 `UNITY_SANDBOX_TRUSTED_PROXY_IPS`）を実装。
  3. **未ペアリング画面の匿名chat抑止**：`DisplaySyncHub` にて、未ペアリング画面からの `/` 以外の通常チャットは `world.PostChat` や `events.poll` へ流さず送信元画面だけに `"streamId": "local"` でエコーする形へ分離（`/ws/sync` の既存スキーマを維持し、Bevy Webアプリへの影響なし）。
  4. **LAN向け建築範囲・`setBlocks`上限緩和**：起動引数 `--max-setblocks`（`UNITY_SANDBOX_MAX_SETBLOCKS`）・`--build-range`（`UNITY_SANDBOX_BUILD_RANGE`）と `SandboxWorld` の動的切替・`build_range_exceeded` 検査を実装し、LAN ランチャー（`/launcher`・`POST /api/launcher/limits`）から世界とペアリングを保ったまま再起動なしで 1 回の `setBlocks` 上限（`32,768` / `262,144` / `1,048,576`）を切替・`settings.json` 保存できるようにした。
  5. **約2万ブロック視界内FPS低下（再同期で解消）の原因と修正**：初回/再同期（`GetSnapshot()`）が `16×16×16` チャンクで3次元貪欲結合していた一方、クライアント側 `DemoBlocks.ApplyBox` が逐次デルタごとに個別 `Cube`＋`BoxCollider` 生成＋毎回 `Physics.SyncTransforms()` を呼んでいたのが原因。`DemoBlocks` 側でも `16×16×16` 疎チャンク保持＋フレーム単位 `FlushDirtyChunks()` による3次元貪欲結合・`Physics.SyncTransforms()` 1回実行へ改修し、`DemoEditor.Validate` で `40×5×100 = 20,000` 個が `<= 64` 個の結合済みメッシュ箱へ圧縮されることを検証済み。
  6. **軸A文書・`AGENTS.md`・2段のWebGL検査・macOS署名**：`docs/dotnet-sandbox-vs-minecraft_ja.md` を新設、`README.md` と `docs/unity-sandbox-display-sync_ja.md` の用語を3層呼称＋`HOME/mc-remote/tools/mc-remote-dotnet-sandbox-LAN/<version>/` へ更新、`AGENTS.md` を `2026-12-01-06`① のシェル変数形へ更新。`dotnet test` `46/46 PASS`、`DemoEditor.Validate` PASS、(a) `scripts/lan/check_webgl_data.py` 静的UnityFS検査 PASS、(b) ヘッドレス Chrome SwiftShader WebGL CDP 検査 PASS。macOS `arm64` は `scripts/lan/adhoc_codesign_macho.py` でパッチ済み `apphost` へ ad-hoc 署名＋CoreCLR JIT entitlements を復元し `16/16` Mach-O 署名を確認済み（ただし Apple Silicon 実機でのダブルクリック起動〜疎通確認は金曜の人間実機確認項目として残る）。

- **coordinatorが見たこと**：
  - GitHub API で PR #7（OPEN、head `5e3a91372158d0ec010c1d7a49e8dcde1ebac2c3`、base `44a074ed1e75`、33ファイル変更）、無認証 GHCR Registry API で `candidate-5e3a913` の OCI Index (`sha256:495effd6…`)・`linux/amd64` (`sha256:6f1fa296…`)・Attestation (`sha256:b79ebc01…`)・Config (`sha256:69b022fd…`) の全桁一致を照合した。
  - ローカル生成済み 3 OS ZIP の bytes・SHA-256、および ZIP 内部の `data/identity.json`（`sourceCommit = 5e3a9137…`）・`WebGL.data`（`3a36c7ac…`）・`README_ja.md` / `はじめに.html`（`HOME/mc-remote/tools/mc-remote-dotnet-sandbox-LAN/` 構成と5者ライセンス表記）を検証し、返却票と完全一致した。（なお PR #7 内の `scripts/build-lan-packages.sh` 既定 `UNITY_EDITOR` フォールバック行1か所にビルド元パス表記が残っているが、コンテナおよび配布 ZIP には含まれないため、**`5e3a913` を作り直さずこのまま Unity `2400.3.0` 候補とし**、`v2400.3.0` 公開後に `main` の小整理で `$HOME` 相対等へ直す。）

### Python・Python箱庭（進行中）・Scratch・ホームページ先行同期の確認（2026-12-16）

- **Python（`Naohiro2g/minecraft-remote-api`）**：PyPI 公開版 `2400.2.0` のまま `protocol: "24.1.0"` サーバー（下記 `mc-remote-python-sandbox` 候補）へ接続し、`dimension.OVERWORLD`・`world_info.OVERWORLD`（8キー）・`world_info.Y_SEA` の投影生成および設定範囲内設置／範囲外 `out_of_bounds` を確認したため、`2400.2.0` 据え置きで進める。あわせて [Python PR #22](https://github.com/Naohiro2g/minecraft-remote-api/pull/22)（head `5d569a301f9e0901a889c077862d814699c087f8` → `main` `ee7717a7a41af75ceb769cf41c23364c24bd2b36`）で `AGENTS.md` の `2026-12-01-06`① 差し替えが完了したことを GitHub API で確認した。
- **`Python箱庭`（`Naohiro2g/mc-remote-python-sandbox`、進行中・未凍結）**：GitHub リポ改名および [Python箱庭 PR #1](https://github.com/Naohiro2g/mc-remote-python-sandbox/pull/1)（OPEN、SHA-256 リポのため head commit SHA は64桁 `9fa8b3d6d9e762ead47fcbe1c19a5c009e3f7f555aba5f8cb0b35cc0dc700b52`、`29` ファイル変更）で、`2026-12-15-01` 名称統一・`protocol: "24.1.0"` `dimension_constants`・一次共有時点の仮置き既定 `127.0.0.1:25585`（`2026-12-17-03` で `127.0.0.1:25525` へ改定）・PyPI `minecraft-remote-api>=2400.2.0` 参照・`AGENTS.md`（`2026-12-01-06`①）・日本語 `README.md` 刷新（Windows 11 `uv` 導入と `tools/` vs `projects/python/` 案内）の一次共有を受けた。**まだ最終同梱物等を詰めている途中のため最終候補としては凍結せず**、詰めの完了と Windows 11・Scratch LAN 実機確認の後に最終照合する。
- **Scratch（`Naohiro2g/scratch-editor`）**：`2400.3` では `v2400.2.0` および `minecraft-remote-tooling` `v2400.0.0` を据え置きとする方針のまま、後続準備として [Scratch PR #43](https://github.com/Naohiro2g/scratch-editor/pull/43)（`develop` merge `b1a8cb81476ff8c7095994de7091c1b285266506`、`scratchfoundation/scratch-editor@develop` `87953eedf95acc4726fda9acc49b20f7b9e734a1` `16.0.1`／`@scratch/scratch-blocks` monorepo 同期）および [Scratch PR #44](https://github.com/Naohiro2g/scratch-editor/pull/44)（`develop` merge `88229a79820f3fbbc132814782c3c397b53a15d0`、LAN 案内文の `HOME/mc-remote/tools/` 化・`v2400.2.0` 非再ビルド）がマージされたことを GitHub API で確認した（`2400.2` ローカル資料削除可の回答済み）。
- **ホームページ小改訂先行同期（Stack、`2026-12-16`）**：`mc-remote-knowledge` `52dc44a25fe3da1930f326b1defd6d4755223d2d` の `30-広告宣伝/homepage/`（トップページ「箱庭で、なに作ろう？」フィーチャー・手順／WireScope スクショ追加、`sandbox/` 図解、`lts/` 方針反映）を公開 VPS へ無停止 `mcrctl homepage sync`（533ファイル、`caddy-1` のみ再作成、`lock_identity` `sha256:2b0a75b3994ade1b41d692aaf2537738276f8704bf781bc417888dc9a8a9492a` 不変、`doctor` 11行 PASS）し、coordinator が外から `mc-remote.com/`・`/sandbox/`・`/sandbox/sandbox.css`・`/lts/`・新規画像群の HTTP 200 と一致を照合した。

### Stackへの`2400.3.0`候補（McRemote＋Unity）プリセット準備と検証機確認の依頼（2026-12-16）

- McRemote `2400.3.0`（PR #24、`mc-remote-2400.3.0.jar` 366,926 bytes、`sha256:ee4d0d2dea013edced998a090735f5ab94d353023a4bac373a130c29570de2c6`）と Unity `.NET箱庭` `2400.3.0`（PR #7、`ghcr.io/naohiro2g/mc-remote-unity-sandbox:candidate-5e3a913`、OCI index digest `sha256:495effd6c847b7dfa025d9a2568532d624c611e09348161d4d8fda9f38ad26f7`）が出揃ったため、**公開適用前のプリセット準備 PR と検証機事前確認** を先行する。
- **入れ替えるもの（最新版のみ）**：
  - 最新版 `mcremote` → `2400.3.0`（上記 candidate JAR digest 基準）
  - 最新版 `unity-sandbox`（`.NET箱庭`＋`Unity Webアプリ`）→ `v2400.3.0`（`ghcr.io/naohiro2g/mc-remote-unity-sandbox`、OCI index digest `sha256:495effd6c847b7dfa025d9a2568532d624c611e09348161d4d8fda9f38ad26f7`。`UNITY_SANDBOX_TRUSTED_PROXY_IPS` に Bridge から到達する送信元IP を注入するかは現行 `compose` ネットワーク構成をStack側で確認し、必要なら preset/render で設定）
- **変えないもの**：`vps-server@24`（`/ws/sync` Origin制限）、`scratch`（`v2400.2.0`）、`wirescope`（`v2400.0.0`）、`bevy-web@1`（`preview-20261215`）、および全 LTS コンポーネント（`sb-lts` / `scratch-lts` / `unity-sandbox-lts` / `bevy-app-lts` / `wirescope-lts`）。
- **検証機で確認すること**：PR ブランチの決定チェック（`rebuild-preset-catalog.py --check` / `pytest -q` / `ruff check .`）を通したうえで、検証機で候補 JAR＋`candidate-5e3a913` を用いて起動し、全8コンテナ `restarts=0`、`/healthz`（`2400.3.0` / `24.1.0`）、`/ws/sync`（許可 `101`・非許可 `403`）、TCP `25575`/`25586`/`25585` の `expected_hello`、および `mcrctl doctor` 全11行 PASS を確認後、検証機を片付ける（**公開 VPS への apply は 12/19 土曜朝の human owner ゴー＋PR merge＋`v2400.3.0` Release / GHCR 公開を待って実施**）。

### StackのプリセットPR（`public-web-paper@22`）と検証機確認の照合（2026-12-16）

- 読んだknowledge commit：`b5336fda75dc78ed3fd10f967faadaaab33885de`
- プリセットPR：[Stack PR #102](https://github.com/Naohiro2g/mc-remote-stack/pull/102)（OPEN・`MERGEABLE`、`agent/public-web-paper-22-mcremote-2400-3` @ `6c35843c720b4c8fcc817e015e298b287b065033` → `main@e6e506de66fa39ae2a5078c03cbc0a3b424f6a1a`、3ファイル `+168/-1`）
  - `public-web-paper@22`：`content_sha256 = "184583795e4801c0516f952c57d5a2d7fe01886518f76af1d4c50840de1408e5"`（`preset_catalog.toml` `source_sha256 = "fea9dade877d8f0db7888b5cbcfa2f1af17e44d595ee4d3580fdcf6a988087a6"`）
  - coordinatorがGitHub APIで`public-web-paper@21`との差分を照合し、変更が`revision = "22"`・`description`・`mcremote-paper.protocol = "24.1.0"`・`mcremote-jar`（`version = "2400.3.0"`, `filename = "mc-remote-2400.3.0.jar"`, `sha256 = "ee4d0d2dea013edced998a090735f5ab94d353023a4bac373a130c29570de2c6"`）のみであり、`vps-server@24`（`compose@26`）・Scratch `v2400.2.0`・WireScope `2400.0.0`・Bevy `preview-20261215`・Paper `26.3 #262`・全LTSが不変であることを確認した。
  - 最新版`unity-sandbox`（`ghcr.io/naohiro2g/mc-remote-unity-sandbox@sha256:495effd6c847b7dfa025d9a2568532d624c611e09348161d4d8fda9f38ad26f7`）は運用入力`operator/unity-sandboxes/sandboxes.toml`管理のため、12/19公開適用時に`--replace-input unity-sandboxes=...`で`id = "latest"`のみ差し替える（`id = "lts"`は据え置き）。
- 決定チェック・検証機（本番同等8コンテナ `compose@26`）実機確認・片付け：
  - `rebuild-preset-catalog.py --check`（`unchanged`）、`pytest -q`（100% PASS）、`ruff check .` PASS。
  - McRemote候補JAR（`ee4d0d2d…`）＋Unity `candidate-5e3a913`（`sha256:495effd6…`）を組み込んだ8コンテナすべて`running` / `restarts=0`、4ホスト`/healthz`（`unity-app`・`bevy-app`は`2400.3.0` / `24.1.0`、`-lts`は`2321.2.0` / `23.3.0`）、`/ws/sync` Origin制限（許可`101`・欠落/不許可`403`）と`dotnet-sb*` `302`、TCP直接プローブ（`25575`・`25586`の`expected_hello`と`hello(24.1.0)` → `auth_required`、`25585`の`expected_hello`）、`mcrctl doctor`全11行PASS（検証lock `sha256:fa61a2f3bdf3da651e2675bb5e500f6912a0fedf60ed7d478a499f9774500f72`）を確認し、検証後にコンテナ・ボリューム・ネットワーク・一時ディレクトリを残存ゼロで片付け済み。
- **`UNITY_SANDBOX_TRUSTED_PROXY_IPS`の扱い（human owner了承、2026-12-16）**：
  - 事実：公開VPSのWeb版Scratch（`scratch.mc-remote.com`）→ `bridge-1` → `.NET箱庭`はDocker内部ネットワーク`app`（動的IPAM、起動ごとに`bridge-1`のIPが変化）を通るため公開Web版Scratch経由の全接続が`bridge-1`の単一内部IPに合算される一方、Unity `5e3a913`の`ParseTrustedProxyIps`は単一IP指定のみでCIDR・DNS名に非対応であり、`vps-server@24`（`compose@26`）のままでは静的IPを決定論的にrenderできない。
  - 方針：**12/19 `2400.3.0`は案A（`vps-server@24`据え置き・`UNITY_SANDBOX_TRUSTED_PROXY_IPS`未設定）** で進める（IP別既定上限が同時64本・`pairBegin` 60回/分へ引き上げ済みで30〜40人規模の教室利用では飽和せず、候補の再ビルドも不要なため）。将来、公開Web版Scratch経由の同時65接続超を見込む段階では、Compose側で固定サブネット管理を抱える案B2ではなく、`.NET箱庭`側の`--trusted-proxy-ips`にDNS名（`bridge`）解決またはCIDR対応を追加する**案B1**を第一候補とする（`00-hub/NOTES_ja.md` `2026-11-24`の行へ記録）。
  - 公開VPSへのapplyは、12/19（土）朝のhuman ownerゴー → McRemote PR #24・Unity PR #7・Stack PR #102マージおよび`v2400.3.0` Release / GHCR公開後に実施する。

### 公開`.NET箱庭`ポート入れ替え・`Python箱庭`既定`25525`化・英語先行の12/19追加手配（2026-12-17）

- **Stack**：`2026-12-17-01` により、12/19 の `2400.3.0` 公開 VPS apply に合わせて公開 `.NET箱庭サーバー` の外向き TCP ポートを入れ替えます（`dotnet-sb:25585`／`dotnet-sb-lts:25586`、PR #102 本体の変更は不要、`sandboxes.toml`・firewall・見張り・`mc-remote-stack` ガイド文書・外向き疎通確認で対応）。あわせて 12/19 公開同期の現行ホームページ主要ページへ英語先行（`2026-12-17-02`）と新ポート表記を含めます。
- **`Python箱庭`（`mc-remote-python-sandbox` PR #1）**：追補7・追補8のとおり、待ち受け既定と接続例を `127.0.0.1:25525` へ変更（`2026-12-17-03`）、`README.md` に Scratch LAN `v2400.2.0` 設定画面での `[＋ 接続先を追加]`（`127.0.0.1` / `25525`）手順を追記、および公開 `.NET箱庭` 案内コメント 2 か所を `dotnet-sb.mc-remote.com:25585` へ更新（`2026-12-17-01`）したうえで最終候補へ進んでください。

### Python・Python箱庭の最終候補（マージ済み）照合と`.NET箱庭 LAN` Linux実機確認（2026-12-19）

- **参照knowledge commit**：`7686b7ec742d112435cebf70c1db58ce6ef45edf`
- **`Python箱庭`（`Naohiro2g/mc-remote-python-sandbox` `2400.3.0`、最終候補確定）**：
  - [Python箱庭 PR #1](https://github.com/Naohiro2g/mc-remote-python-sandbox/pull/1)（MERGED、65ファイル変更、SHA-256 Gitリポジトリのため64桁SHA：マージ時点PR head `a930aef9f977f42e3847dba91e64672c2f11fc512a1d84fe0c3f433c95c5d4f4` → `main` merge commit `a44c2502535e3d9ad89f01e7341f213d198ff4893b2570b573165a711b033f9c`）をGitHub APIで照合した。
  - 既定待ち受け`127.0.0.1:25525`（`2026-12-17-03`）、`examples/`配下`param_mc_remote.template.py`の既定`localhost:25525`と公開`.NET箱庭`コメント`dotnet-sb.mc-remote.com:25585`（`2026-12-17-01`）、`hello`応答（`protocol: "24.1.0"`、`mc_version: "1.21.11"`、`server: {"name": "mc-remote-python-sandbox", "version": "2400.3.0"}`、`world_constants: {"y_sea": 62}`、`dimension_constants["minecraft:overworld"]` 8キー `y_min: 56, y_max: 155, y_steve_min: 56, y_steve_max: 156, y_ground: 63, y_sea: 62, y_lava: null, y_cloud: null`、39種`catalogHash: f5d3af41641642e84ec8fce0f81d78c670a78b00821dbbb6d96e6b027b35ebac`）、PyPI `minecraft-remote-api>=2400.2.0`依存、同梱フォント`PixelMplus`（`LICENSE_PixelMplus.txt`付）と3D OBJ作例、`examples/hello.ipynb`出力セル空、`mc_constants.*`・`uv.lock`・`videos/`・`FRAMES/`混入なし、`README.md`言語切替リンクと`README_L10N/README.en.md`（`2026-12-17-04`、`Public Sandbox`表記・`../`相対リンク補正）を確認済み。公開ゴー後に`main`（`a44c2502…`）へannotated tag `v2400.3.0`とGitHub Release（`Latest`）を作成する。
- **`Python`（`Naohiro2g/minecraft-remote-api`、`2400.2.0` 据え置き）**：
  - [Python PR #23](https://github.com/Naohiro2g/minecraft-remote-api/pull/23)（MERGED、head `b7b1ef56ffb9691f60fb32bd3ae4d7b4a8de2c21` → `main` `d7a6051cc1cd1c393c1a14332854d765e9b98a5a`、CI [run 50421971357](https://github.com/Naohiro2g/minecraft-remote-api/actions/runs/50421971357) `success`）で、コード・PyPI配布物（`2400.2.0`）を変えずに`README.md`言語案内と`README_L10N/README.en.md`（`2026-12-17-04`）のみが反映されたことをGitHub APIで照合した。
- **`.NET箱庭 LAN 2400.3.0` Linux実機確認（human owner、2026-12-19）**：
  - 環境：Ubuntu 24.04.5 LTS（kernel `7.0.0-44-generic`）、Google Chrome `158.0.8127.88`
  - `mc-remote-dotnet-sandbox-LAN-2400.3.0-linux-x64.zip` のSHA-256 `be91897c35978939e3c1afff1ab89f10aa3ed39c94604cd623bfc03e264c8be5` 一致を確認したうえで展開・起動し、次を全件PASSで確認した：
    1. `http://127.0.0.1:8701/launcher`、`http://127.0.0.1:8701/`（Unity Webアプリ）、および同梱`はじめに.html`の表示
    2. Scratch LAN `2400.2.0` → `.NET箱庭`（`127.0.0.1:25585`）でのWireScope miniペアリング・ブロック設置反映、および未ペアリング別タブからの通常チャットが他画面へ流れない隔離動作
    3. 2万ブロック設置時の描画・FPS維持、および4万ブロック設置が既定上限（`32,768`）で`McRpcError: [block_count_limit_exceeded]`となった後、`/launcher`からの上限拡大ホット切り替え（再起動・再ペアリングなし）で通ること
    4. LAN／教室共有モード（`0.0.0.0:8701`）への切り替えと別端末（iPhoneおよびWindows 11）からの閲覧、ワールドリセット時のペアリング維持、`/launcher`「安全に終了」による切断・停止
  - 軽微な気づき（非ブロッカー）：端末の起動案内バナー直後にサーバーログが流れてバナーが読まれなくなるため、次回以降の改善項目として`00-hub/NOTES_ja.md`へ記録した。残る人間実機確認はWindows 11（および`Python箱庭`の`uv`起動・Scratch LAN `127.0.0.1:25525`接続）とmacOS `arm64`。

### `Python箱庭` `v2400.3.0` 公開照合と`.NET箱庭 LAN` Windows 11実機確認（2026-12-19）

- **`Python箱庭`（`Naohiro2g/mc-remote-python-sandbox`）`v2400.3.0` 公開完了の照合**：
  - 参照knowledge commit：`b266033a9b21d6ac3c19ac8155602a124176a49e`
  - annotated tag `v2400.3.0`（tag object `4b1a4c05ec503f20fd28848e33d347a65cd3d3081a1f3eb49c2808b11b9e3405` → `main` `a44c2502535e3d9ad89f01e7341f213d198ff4893b2570b573165a711b033f9c`）および GitHub Release [mc-remote-python-sandbox 2400.3.0](https://github.com/Naohiro2g/mc-remote-python-sandbox/releases/tag/v2400.3.0)（`draft: false`、`prerelease: false`、`Latest`、公開日時 `2026-12-19T02:30:18Z`）を GitHub API で照合した（`Naohiro2g/minecraft-remote-api` は `2400.2.0` 据え置き・無変更）。
- **`.NET箱庭 LAN 2400.3.0` Windows 11実機確認（human owner、2026-12-19）**：
  - 環境：Microsoft Windows 11（`Version 10.0.26300.10251`）
  - `mc-remote-dotnet-sandbox-LAN-2400.3.0-windows-x64.zip` のSHA-256 `902ab80e6fa424232efddd3fae779cf351c19485ab46e1486d8c5615d3f6afb1` 一致を確認したうえで、`start-dotnet-sandbox.cmd` ダブルクリック起動、`http://127.0.0.1:8701/`（Unity Webアプリ）・`http://127.0.0.1:8701/launcher` 表示、Scratch LAN `2400.2.0` → `.NET箱庭`（`127.0.0.1:25585`）でのペアリング・ブロック設置反映、およびターミナルウィンドウ「×」閉鎖時の即時切断を全件PASSで確認した。
  - **LAN ZIP 内部階層と置き方案内の確認**：Scratch LAN `v2400.2.0` Release 本文・`13-scratch-client/scratch-lan-package-design_ja.md` §4 と `.NET箱庭 LAN 2400.3.0` 同梱 `README_ja.md` §2 を照合し、どちらも ZIP 内 `mc-remote-*-LAN/<version>/` の2階層構造＋「展開後、初回は `mc-remote-*-LAN` フォルダーを `HOME/mc-remote/tools/` へ置き、更新時は中の `<version>` フォルダーだけを既存の `mc-remote-*-LAN/` 内（旧版の隣）へ置く」案内で揃っていることを確認した（Unity `v2400.3.0` GitHub Release 本文にも同じ初回／更新時の置き方を明記する）。残る人間実機確認は macOS `arm64`。

### `.NET箱庭 LAN` macOS `arm64` 実機確認完了と`2400.3.0`公開ゴー（2026-12-19）

- **`.NET箱庭 LAN 2400.3.0` macOS `arm64` 実機確認（human owner、2026-12-19）**：
  - 環境：macOS `26.7.1`（Build `25G241`）、Google Chrome `159.0.8154.110`
  - `mc-remote-dotnet-sandbox-LAN-2400.3.0-macos-arm64.zip` のSHA-256 `5f7a6a11ebd169406f0c7f8144c92207887f44e4a2f533fc45e9049955a08204` 一致を確認したうえで展開・`start-dotnet-sandbox.command` をダブルクリック起動し、初回「システム設定 → プライバシーとセキュリティ → このまま開く」許可後に ad-hoc 署名＋CoreCLR JIT が `SIGKILL` されずサーバーが立ち上がること、`http://127.0.0.1:8701/` と Scratch LAN `2400.2.0`（`.NET箱庭` `127.0.0.1:25585`）でのペアリング・ブロック設置反映、およびターミナルウィンドウ閉鎖時の即時切断を全件PASSで確認した。
  - これで **Linux（Ubuntu 24.04.5 LTS）・Windows 11（`10.0.26300.10251`）・macOS `arm64`（`26.7.1`）の全3 OS実機確認が完了**し、2026-12-19 11:53（JST）に human owner が `2400.3.0` 全体の公開ゴーを出した（`Python箱庭` `v2400.3.0` は先行公開・照合済み）。
- **`2400.3.0` 公開実施手順（12月19日）**：
  1. **McRemote（`Naohiro2g/McRemote`）**：[McRemote PR #24](https://github.com/Naohiro2g/McRemote/pull/24)（head `89032e1a53cdd6719add92419c7af2e1a73ec9ea`）を `main` へマージし、候補を再ビルドせず同一 `mc-remote-2400.3.0.jar`（`366,926` bytes、SHA-256 `ee4d0d2dea013edced998a090735f5ab94d353023a4bac373a130c29570de2c6`）および検証記録（`mc-remote-verification-1.21.11.json` `65,477` B `6e123451018088c83457a1cc02ebdcf97d5d27ec581b930f73b575ff7129e5bc`、`mc-remote-verification-26.3.json` `65,460` B `4f7e062e603cae6f64aa0d28d3773a2d23261ba05ae2ef24fef81b0e52f7e68f`）で annotated tag `v2400.3.0` と GitHub Release（`Latest`、`draft: false`、`prerelease: false`）を公開する。
  2. **Unity（`Naohiro2g/mc-remote-unity-sandbox`）**：[Unity PR #7](https://github.com/Naohiro2g/mc-remote-unity-sandbox/pull/7)（head `5e3a91372158d0ec010c1d7a49e8dcde1ebac2c3`）を `main` へマージし、再ビルドせず `ghcr.io/naohiro2g/mc-remote-unity-sandbox:v2400.3.0` を候補 `candidate-5e3a913` と同一の OCI Index Digest `sha256:495effd6c847b7dfa025d9a2568532d624c611e09348161d4d8fda9f38ad26f7` へ昇格（匿名pull可視性確認）し、annotated tag `v2400.3.0` と GitHub Release（`Latest`、`draft: false`、`prerelease: false`）へ検証済み 3 OS LAN ZIP（Windows `64,059,278` B `902ab80e6fa424232efddd3fae779cf351c19485ab46e1486d8c5615d3f6afb1`、macOS `60,727,893` B `5f7a6a11ebd169406f0c7f8144c92207887f44e4a2f533fc45e9049955a08204`、Linux `63,657,778` B `be91897c35978939e3c1afff1ab89f10aa3ed39c94604cd623bfc03e264c8be5`）を再生成せずそのまま添付して公開する。Release 本文には ①何が変わったか、②OS別ZIP表とWindows展開前「許可する」・macOS初回「このまま開く」手順、③ZIPの置き方（初回は展開後の `mc-remote-dotnet-sandbox-LAN` を `HOME/mc-remote/tools/` へ置き、更新時は中の `<version>` フォルダーだけを既存の `mc-remote-dotnet-sandbox-LAN/` 内へ置く）、④feedback入口 を収録する（`scripts/build-lan-packages.sh` 既定フォールバック1行の小整理は `v2400.3.0` 公開後に別対応）。
  3. **Stack（`Naohiro2g/mc-remote-stack`、上記1・2の公開照合後に実施）**：[Stack PR #102](https://github.com/Naohiro2g/mc-remote-stack/pull/102)（`public-web-paper@22`、head `6c35843c720b4c8fcc817e015e298b287b065033`）を `main` へマージし、`operator/unity-sandboxes/sandboxes.toml`（最新版 `id = "latest"` を `v2400.3.0` `sha256:495effd6c847b7dfa025d9a2568532d624c611e09348161d4d8fda9f38ad26f7`・外向きTCP `25585`、LTS `id = "lts"` を外向きTCP `25586`、`UNITY_SANDBOX_TRUSTED_PROXY_IPS` 未設定の案A、`2026-12-17-01`）および firewall・見張り・ガイド文書を更新して公開 VPS（`public-beta-2400-20261125`）へ apply し、最新 `mc-remote-knowledge` `main` の `30-広告宣伝/homepage/`（日英ページ）を同期する。

### Unity・McRemote `v2400.3.0` 公開完了の照合とStack公開VPS apply依頼（2026-12-19）

- **参照knowledge commit**：`e3e1467f1bd0616adc573bc63d9f5adde6e33a47`
- **Unity（`Naohiro2g/mc-remote-unity-sandbox`）`v2400.3.0` 公開照合**：
  - [Unity PR #7](https://github.com/Naohiro2g/mc-remote-unity-sandbox/pull/7) マージ済み（head `5e3a91372158d0ec010c1d7a49e8dcde1ebac2c3` → `main` merge commit `854af789698578d3be1934d8c8c85ddbf5efc728`）、annotated tag `v2400.3.0`（tag object `052b187494db550963c7e0086e75d1b2b340c42d` → `5e3a91372158d0ec010c1d7a49e8dcde1ebac2c3`）。
  - GHCR `ghcr.io/naohiro2g/mc-remote-unity-sandbox:v2400.3.0`：無認証 Registry API にて HTTP `200`・OCI Index Digest `sha256:495effd6c847b7dfa025d9a2568532d624c611e09348161d4d8fda9f38ad26f7`（候補 `candidate-5e3a913` と全桁一致）を確認。
  - GitHub Release [v2400.3.0](https://github.com/Naohiro2g/mc-remote-unity-sandbox/releases/tag/v2400.3.0)（`Latest`、`draft: false`、`prerelease: false`、公開日時 `2026-12-19T03:04:44Z`）：3 OS LAN ZIP（Windows `64,059,278` B `902ab80e6fa424232efddd3fae779cf351c19485ab46e1486d8c5615d3f6afb1`、macOS `60,727,893` B `5f7a6a11ebd169406f0c7f8144c92207887f44e4a2f533fc45e9049955a08204`、Linux `63,657,778` B `be91897c35978939e3c1afff1ab89f10aa3ed39c94604cd623bfc03e264c8be5`）の size / digest 全桁一致を GitHub API で照合した。
- **McRemote（`Naohiro2g/McRemote`）`v2400.3.0` 公開照合**：
  - [McRemote PR #24](https://github.com/Naohiro2g/McRemote/pull/24) マージ済み（head `89032e1a53cdd6719add92419c7af2e1a73ec9ea` → `main` merge commit `79510da5cc36fd7f2f09deab37319405f5d4bd05`）、annotated tag `v2400.3.0`（tag object `3804149678eb1a775760296a1804f6a890b52df3` → `89032e1a53cdd6719add92419c7af2e1a73ec9ea`）。
  - GitHub Release [v2400.3.0](https://github.com/Naohiro2g/McRemote/releases/tag/v2400.3.0)（`Latest`、`draft: false`、`prerelease: false`、公開日時 `2026-12-19T03:07:43Z`、promote [run 50435709936](https://github.com/Naohiro2g/McRemote/actions/runs/50435709936) `success`）：全5 asset（`mc-remote-2400.3.0.jar` `366,926` B `ee4d0d2dea013edced998a090735f5ab94d353023a4bac373a130c29570de2c6`、`mc-remote-verification-1.21.11.json` `65,477` B `6e123451018088c83457a1cc02ebdcf97d5d27ec581b930f73b575ff7129e5bc`、`mc-remote-verification-26.3.json` `65,460` B `4f7e062e603cae6f64aa0d28d3773a2d23261ba05ae2ef24fef81b0e52f7e68f`、`minecraft-targets.json` `126` B `8e830732decd6bcde13f91eb6c071d062ba6993342a7edb52e6ea543b9e0c361`、`manifest.json` `1,705` B `2e08b3c38abb900b0a69cc19515b8611a780998e2727dbd1dfaa12e87958670b`）の size / digest 全桁一致を GitHub API で照合した。
- **Stack（`Naohiro2g/mc-remote-stack`）への公開VPS apply・ポート入れ替え・ホームページ同期依頼**：
  - 上記すべての公開配布物（`Python箱庭`・`Unity`・`McRemote` の `v2400.3.0`）が公開確認できたため、[Stack PR #102](https://github.com/Naohiro2g/mc-remote-stack/pull/102)（`public-web-paper@22`、`content_sha256` `184583795e4801c0516f952c57d5a2d7fe01886518f76af1d4c50840de1408e5`）を `main` へマージし、公開 VPS（`public-beta-2400-20261125`）へ `public-web-paper@22`＋最新版 `unity-sandbox`（`v2400.3.0` `sha256:495effd6…`、`UNITY_SANDBOX_TRUSTED_PROXY_IPS` 未設定）＋外向きTCPポート入れ替え（`dotnet-sb:25585`／`dotnet-sb-lts:25586`、`2026-12-17-01`）＋本コミットの `30-広告宣伝/homepage/`（英語先行 `en/`・`lang-switcher.js`・`roadmap/` 12/19公開反映を含む、`2026-12-17-02`）を適用・同期する。

## 12月19日の公開完了と外向き照合（2026-12-19）

- **Stack（`Naohiro2g/mc-remote-stack`）公開VPS apply・ポート入れ替え・ホームページ日英同期**：
  - 参照knowledge commit：`51e5c7ab11f481ba2e80f3a78a40c90dca5c904e`
  - [Stack PR #102](https://github.com/Naohiro2g/mc-remote-stack/pull/102) マージ済み（head `6c35843c720b4c8fcc817e015e298b287b065033` → `main` `572f54d12799997e1217c5d66e63d52f911d1fef`、`public-web-paper@22` `content_sha256` `184583795e4801c0516f952c57d5a2d7fe01886518f76af1d4c50840de1408e5`）。外向きポート表記追従のガイド文書PRとして [Stack PR #103](https://github.com/Naohiro2g/mc-remote-stack/pull/103)（head `e5ed05a2e2baed5619b28f3d666d95af519f9c1b`）を作成済み。
  - 公開VPS（`public-beta-2400-20261125`、`vps-server@24`維持・`public-web-paper@21` → `public-web-paper@22`）apply：2026-12-19 12:22:22〜12:23:21 JST（全体約59秒）、`plan_id` `sha256:48e81513bfd588f05b4dc733ee593a09e5216cd1c4e4d05a0f094a8324b54f80`、`lock_identity` `sha256:2b0a75b3994ade1b41d692aaf2537738276f8704bf781bc417888dc9a8a9492a` → `sha256:6fe734611eebe3d07d3556bef7b3e3d223a5c261cb58e4ea402e36e46dee5912`（最新版 `unity-sandbox` を `v2400.3.0` `sha256:495effd6…`・外向きTCP `25585`、`UNITY_SANDBOX_TRUSTED_PROXY_IPS` 未設定の案A、LTSを外向きTCP `25586` へ入れ替え。戻し先として `mc-remote-2400.0.0.jar`・Unity `v2400.1.0`・Scratch `v2400.2.0`/`v2400.0.0` を保持）。
  - 続けて `mcrctl homepage sync`（12:23:22〜12:23:30 JST、539ファイル、`caddy-1` のみ再作成で他7コンテナ無停止・全8台 `restarts=0`）を実行し、`mcrctl doctor` 全11行 PASS（backstage 記録：`Naohiro2g/mc-remote-backstage` `ab53dbb335859d66c35ac74fe3be730d24c433b4`）。
- **coordinatorの外向き実プローブ照合と証跡着地**：
  - GitHub API で Stack PR #102 マージ（`572f54d1…`）と PR #103 を確認し、外から実 TCP／HTTPS プローブを実行して、`sb.mc-remote.com:25575`（`24.1.0`・`24.0.0` → `auth_required`）、`sb-lts.mc-remote.com:25575`（`23.3.0` → `auth_required`）、`dotnet-sb.mc-remote.com:25585`（`24.1.0`・`24.0.0` → `auth_required`）、`dotnet-sb-lts.mc-remote.com:25586`（`23.3.0` → `auth_required`）、`unity-app`・`bevy-app` `/healthz`（`2400.3.0` / `24.1.0`）、`unity-app-lts`・`bevy-app-lts` `/healthz`（`2321.2.0` / `23.3.0`）、`scratch*` `mc-remote-runtime-config.json`・`wirescope*`（HTTP `200`）、および `mc-remote.com/`・`/en/`（主要5ページ）・`/lang-switcher.js`・`/roadmap/` の HTTP `200` と正本一致を照合した。
  - 3 OS 実機確認と公開後確認の sanitized record を `14-evidence/records/2026-12-19-2400-3-candidate-and-release-live-human_ja.md` に記録し、台帳 `00-hub/release-train-notes_ja.md` の `2400.3` を「公開」へ更新して本件を閉じた。
