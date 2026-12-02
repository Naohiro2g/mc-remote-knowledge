# .NET箱庭とUnity Webアプリの`2400.1.0`の依頼（12月5日、アップグレードの第1弾）

> 12月5日12時（JST）に、.NET箱庭とUnity Webアプリの`2400.1.0`を、最新版だけに出す（`2026-12-01-02`、台帳の`2400.1`）。横断のgateにはしない。
> Unity担当、Bevy担当、Stack担当、Scratch担当への依頼です。参照するknowledge commitは、この依頼が入ったmainのcommitです。各担当は、
> 自分の節と「共通」を読んでください。

## 共通

- 範囲（`2026-12-01-02`①）
  - Unity Webアプリが送る姿勢のJSONの直し（`playerPose`。hub NOTESの「Unity Webで歩いても、Scratchのプレイヤーの位置と向きが
    変わらない」）
  - ブロックを10種類から86種類に
  - 区画を3×3から5×5に、外周を`400`から`800`に
  - target HUD（試作で実装済み）
  - buildを省いたときの原点を`(0, 0, 0)`から`(200, 0, 200)`に（`2026-12-01-03`）
- 入れないもの：タッチの操作、LANのセット、世界の保存、太陽と月、titleとactionbar（hub NOTESの各行）
- LTS（`2321.2.0`、`dotnet-sb-lts`、`unity-app-lts`）は替えない。protocolは`24.0.0`のまま
- 順
  1. Unityが候補を返す
  2. coordinatorが照合し、86種類の一覧をBevyへ渡す
  3. Bevyが、同じ候補のimageで確かめて返す
  4. human ownerが候補を開いて確かめる（場所は、Unityの返却を見てcoordinatorが案内する）
  5. Stackが、最新版の.NET箱庭だけを候補のdigestへ替える
  6. Unityが、作り直さずに、tag、Release、GHCRのtagを出す
  7. coordinatorが照合し、台帳とホームページを直す
- 出す時刻は12月5日12時（JST。human owner 2026-12-01「12月5日12:00正午リリース。」）。順の5と6を、この時刻から行う。1〜4は、
  その前に済ませる

## Unity（`Naohiro2g/mc-remote-unity-sandbox`）

1. `2400`のgate全体のcloseを待たず、mainから始める（`2026-12-01-02`⑤）。PR #5と#4は、2026-12-01にmainへ入った（`8464a1a`）。
   試作の`feat/phase1-blocks-and-target-hud`（`ee1c479`）を元に整理してよい
2. `playerPose`：正しいJSONで送り、serverで読めて数値が往復することをtestで確かめる。直す前に、そのtestが落ちるのを見る
3. ブロック：86種類。catalogは、今の10種類と同じ決まり（1.21.11と同じstatesと既定。一覧に無いものは`unknown_block`）
4. 区画：5×5。外周は、中心`(0, 0)`、大きさ`800`（x、zが-400〜399。区画の500の両側に150。`2026-12-01-02`③）。`out_of_bounds`の
   `data`の形は変えず、値だけを変える（`2026-11-14-04`②）。5×5でのブラウザの重さ（メモリ、描画）を確かめる
   - 原点：helloで`build`を省き、`build.setOrigin`もしていないときの`origin`を`(200, 0, 200)`にする（`2026-12-01-03`）。
     `(200, 0, 200)`が区画のどこに当たるかを返す
5. 版：`2400.1.0`。serverとUnity Webアプリを同じ版にする（`2026-11-15-04`）
6. 候補：imageを`ghcr.io/naohiro2g/mc-remote-unity-sandbox`へ、候補のtag（`candidate-<commitの7桁>`）でpushする。pushの前に
   2段の確かめ（(a)と(b)。手順は`handoff-materials/2026-11-26-unity-lts-rebuild`の`prepush_verify_webgl.md`）をする
7. 返却：PR（mainへ）、commit、`dotnet test`の結果、2段の確かめの結果、digest（全桁）、86種類のIDの一覧（fileで）、`out_of_bounds`の`data`の
   外周、`build`を省いたhelloの応答の`origin`、`catalogHash`、`playerPose`のtestが直す前に落ちたこと、5×5の重さ、helloの`server.version`
8. 公開（coordinatorが照合し、Stackが替えた後に知らせる）：候補のcommitにannotated tag `v2400.1.0`、assetの無いRelease（Latest）、
   GHCRの`v2400.1.0`のtagを、作り直さずに候補と同じdigestへ付ける。PRのmergeは、照合の後にhuman ownerが行う（merge commit）

## Bevy Webアプリ（`Naohiro2g/mc-remote-bevy-app`）

- coordinatorが渡す候補のimageで、86種類のブロックと5×5（外周`800`）の世界を確かめて返す：落ちないこと、知らないIDの描き方、描けたブロック
  の数
- 先行デプロイ（`00-hub/bevy-advance-deploy-instructions_ja.md`）は、これを待たない

## Stack（`Naohiro2g/mc-remote-stack`）

- coordinatorが照合した後に、最新版の.NET箱庭のcontainer（`dotnet-sb`と`unity-app`の先）だけを、候補のdigestへ替える。LTSは
  替えない。Bevyの先行デプロイと同じapplyにはしない（Originの制限を一緒に入れるかは、先行デプロイの依頼の5の案で決める）
- 検証機で通してからapplyする
- 外からの確かめ：`unity-app`の200、`/ws/sync`の101、`/healthz`の版が`2400.1.0`、`dotnet-sb`のTCP（`25586`）でのhello（`build`を省いた応答の
  `origin`が`[200, 0, 200]`）、
  LTSの側（`unity-app-lts`、`dotnet-sb-lts`）が`2321.2.0`のまま、`bevy-app`があればその`/healthz`も`2400.1.0`
- 返却：presetの版とPR、applyの時刻と止まった時間、doctor、外からの確かめ

## Scratch（`Naohiro2g/scratch-editor`、minecraft-remote-tooling）

- 確認だけ（実装は変えない）：.NET箱庭のcatalogが10種類から86種類になり、外周が`400`から`800`になり、`build`を省いたときの
  原点が`(0, 0, 0)`から`(200, 0, 200)`になったとき、Scratch（エディター、
  Bridge、LANパッケージ）に直すところがあるか。あるならどこか、無いならその理由を返す

## 改め（2026-12-01、`2026-12-01-07`）

testに頼らないことにした（`2026-12-01-07`）。Unityの節の2と7を、次のように改める。

- 2：`playerPose`のためにtestを足さなくてよい。直す前の候補と直した候補で、Unity Webで歩いた後に、clientの`player.getPos`と`getDirection`が歩いた先の値を返すかを見て、何を、どのimageで、どう見たかを返す。もう書いたtestは、そのままでよい（邪魔になったら消す）
- 7：返却から「`dotnet test`の結果」と「`playerPose`のtestが直す前に落ちたこと」を除き、代わりに2で見たことを返す

## 返却と照合

### Scratchの確認（2026-12-01）

knowledge `7fe1184`を読んだ。Scratch（エディター、Bridge、LANパッケージ）に直すところは無い。

- 86種類：エディターは、helloの`catalogHash`をkeyに`catalog.get`で一覧を取り、SHA-256を確かめてcacheし、動的に出す。種類の数の
  前提や上限は無い（1,000種類を超えるMinecraftの一覧も扱っている）。1.21.11のIDなら、同梱の辞書で日本語の名前と検索が効き、
  辞書に無いIDはIDのまま出す。Bridgeは中身を見ずに通し、LANパッケージは一覧を持たない
- 外周`800`：エディターは、`out_of_bounds`の`data`の外周を、serverの応答のまま出す。外周や座標の上限を持たない
- 原点：新しくつなぐときのhelloは`build`を送らず、応答の`origin`を使う。同じsessionのつなぎ直しでだけ、最後に確かめた`build`を
  送る（`2026-12-01-03`と合う）
