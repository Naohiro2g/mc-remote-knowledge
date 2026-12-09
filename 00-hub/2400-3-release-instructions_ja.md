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
