# .NET箱庭とUnity Webアプリの`2400.1.0`の依頼（12月5日、アップグレードの第1弾）

> 12月5日12時（JST）に、.NET箱庭とUnity Webアプリの`2400.1.0`を、最新版だけに出す（`2026-12-01-02`、台帳の`2400.1`）。横断のgateにはしない。
> Unity担当、Bevy担当、Stack担当、Scratch担当への依頼です。参照するknowledge commitは、この依頼が入ったmainのcommitです。各担当は、
> 自分の節と「共通」を読んでください。

## 共通

- 範囲（`2026-12-01-02`①）
  - Unity Webアプリが送る姿勢のJSONの直し（`playerPose`。hub NOTESの「Unity Webで歩いても、Scratchのプレイヤーの位置と向きが
    変わらない」）
  - ブロックを10種類から86種類に（2026-12-04に39種類へ改めた。`2026-12-04-01`）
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

### Unityの返却と照合（2026-12-04）

Unityが返した（参照したknowledge commitは`a3c20e3`）。human ownerとの試しで、ブロックを39種類に組み換えた（`2026-12-04-01`）。

- PR #6（`feat/2400-1-phase1-upgrade`からmainへ）。head `91a9f8a4e71ab5e795715705aad440c1c7099eb0`、base `main@8464a1a2b9b60eca13357339c6c3bf11f2a49ac5`。
  まだmergeしていない
- 候補のimage：`ghcr.io/naohiro2g/mc-remote-unity-sandbox:candidate-91a9f8a`

  | 何 | digest |
  | --- | --- |
  | OCI index | `sha256:6d7b501fc023f497f50c97b1ecb2928f45e332455fd21012c44f9e41783d0dd4` |
  | `linux/amd64` | `sha256:55ab9737e5b3c1a0b37ba37667a62e69c3aee45bd6287350ddcb10279b6d4fb7` |
  | attestation | `sha256:59c15f5ca1b52896d0225fb033ad5cb28c78591b201ff8a21785fa91614b3505` |
  | config | `sha256:df45b064883619c53de55aa533ec8456ec18d8243bd3fbc878b23fd9a65175de` |

- ブロックの39種類（`catalog.get`の`block`の全部。返却のfileは817 bytes、
  `d9e85c1e93e01e974cc0416ccfe2eb22e99c3c4bf94acbdca5fe2ba797082987`）：
  - 今の10種類：`air`、`stone`、`dirt`、`grass_block`、`glass`、`gold_block`、`iron_block`、`diamond_block`、`sea_lantern`、`tnt`
  - ウール16色：`white_wool`、`light_gray_wool`、`gray_wool`、`black_wool`、`brown_wool`、`red_wool`、`orange_wool`、`yellow_wool`、
    `lime_wool`、`green_wool`、`cyan_wool`、`light_blue_wool`、`blue_wool`、`purple_wool`、`magenta_wool`、`pink_wool`
  - 透けるものと特別なもの：`tinted_glass`、`ice`、`packed_ice`、`blue_ice`、`slime_block`、`honey_block`
  - レンガ：`bricks`、`stone_bricks`、`deepslate_bricks`、`mud_bricks`、`quartz_bricks`、`prismarine_bricks`、`end_stone_bricks`

  IDは全て`minecraft:`が付く。statesがあるのは、今までどおり`grass_block`（`snowy`）と`tnt`（`unstable`）だけ。レンガは、
  Unityが作った模様で描く（Mojangの素材を使わない）。`catalogHash`は`f5d3af41641642e84ec8fce0f81d78c670a78b00821dbbb6d96e6b027b35ebac`
- Unityが本物を動かして見たこと（返却）：
  - 2段の確かめ（(a)のbuildの中身と、(b)のChromeでの通常とシークレット×日本語と英語の4つ）が通った。歓迎文は
    `ようこそ、.NET箱庭へ！ (v2400.1.0)`
  - `playerPose`：直す前（`v2400.0.0`、`sha256:a34a1b3f…`）は、歩いても区画0へワープしても`player.getPos`と`getDirection`が
    変わらなかった。直した候補では、歩くと北へ2.0進み、ワープすると位置と向きの両方が変わった
  - `out_of_bounds`の`data`の外周は、中心`(0, 0)`、大きさ`800.0`。歩く人は、x、zが±399.70で止まり、yが-100以下で初期位置
    `(100.5, 63.04, 114.5)`の北向きへ戻る
  - `build`を省いたhelloの`origin`は`[200, 0, 200]`（区画24、南東の角）。初期位置は変えていない
  - `hello`と`/healthz`の版は`2400.1.0`、protocolは`24.0.0`。`23.3.0`は拒む。上限の3つ（TCPとWSの65,537 bytes、`pairBegin`の21回目）
    で切れた
  - 5×5の重さ：GPUを使わない描画（SwiftShader）で2 fps、Chrome全体のRSSは834.6 MiB。GPUのある機械の目安にはならない
- 画面の小さな変更（返却）：HUDと切り替えボタンの札を`脚 L`と`照準 +`（英語は`Legs L`と`Target +`）にした。右下の区画のボタンを
  縦に広げ、操作の案内を折りたためるようにした。Bevy Webアプリは`[脚]`と`[照準]`のまま
- coordinatorが見たこと（2026-12-04、外から）：
  - PR #6は開いたままで、headとbaseは上のとおり（GitHubのAPI）
  - GHCRからloginなしで、`candidate-91a9f8a`のindex、`linux/amd64`、attestation、configのdigestが上の表と一致した。configの
    `User`は`1654`、labelの版は`2400.1.0`、revisionは`91a9f8a`
  - 今あるtagは変わっていない：`v2400.0.0`と`candidate-b28bb5a`は`a34a1b3f…`、`v2321.2.0`と`candidate-1594805-2`は`0737c28a…`、
    `v2400.0.0rc1`は`e39109f0…`
  - ブロックの一覧のfileは39行で、内訳は返却の内訳と合う

### human ownerの確認（2026-12-04〜05）

human ownerが、候補を手元のDockerで動かし、Unity WebとScratchで確かめた。版、HUDと25の区画、原点、`playerPose`、39種類、外周、
照準のHUDのすべてで、返却のとおりに見えた（`14-evidence/records/2026-12-04-unity-2400-1-candidate-live-human_ja.md`）。
human owner 2026-12-05「１２時でゴー」。

### Bevyの返却と照合（2026-12-05）

Bevyが返した（参照したknowledge commitは`3f0a38e`。返却はBevyのrepoの
`handoff-materials/2026-12-05-bevy-2400-1-candidate-verify/materials/return-handoff_ja.md`）。codeは変えていない。

- 使ったもの：上の候補（`sha256:6d7b501f…0dd4`、`linux/amd64`は`sha256:55ab9737…`）と、先行デプロイと同じBevy Webアプリ
  `preview-20261203`（`674a5003327bbc72aea4ebbfe22a755517db213b`、zip 8,124,853 bytes
  `c695799f764df09272e702f6058a3305d2f0622ecac09945e2f460b7610429f4`）
- 自動の確かめ：`/healthz`、`build`を省いたhelloの`origin`と`catalogHash`、`catalog.get`の39種類が、上と同じ。airを除く38種類と、
  外周の内側の5か所（`(200, 64, 200)`、`(201, 64, 200)`、`(-350, 64, -350)`、`(350, 64, 350)`、`(-399, 64, 399)`）の計43個を置き、
  `/ws/sync`の`blockDelta`をすべて受け、別につないだ`snapshot`に43個があった
- human ownerがブラウザで（2026-12-05）：
  - 落ちなかった。HUDとperfの表示は43個
  - Bevyが知っている9種類は今までの見た目で、新しい29種類は、すべて薄紫の格子で描かれた
  - 横に並べたUnity Webでは、29種類がそれぞれの見た目で出た
- 今の`preview-20261203`のまま新しい箱庭につなぐと：地面は`-200〜199`の内側だけで、歩いて`±205`を越えると初期位置へ戻る。
  区画のボタンは9個（3×3）のまま。デビューのときにUnity Webアプリへ揃える（`2026-12-04-02`③）
- 別件：`/ws/sync`の無い静的なserverへつないだとき、Pointer Lockの後にマウスが効かなくなった。Bevyが調べる（今回のreleaseには関わらない）
- coordinatorが見たこと：返却のfile（12,647 bytes）を読んだ。候補のdigest、Bevyのzipとcommitは、上の値と全桁で一致した

### Stackへの依頼（2026-12-05）

human ownerがStackへ渡した。上の「Stack」の節の外からの確かめのうち、`dotnet-sb`のTCPのhelloは、ペアリングの前は`auth_required`
しか返さず`origin`が出ない（human ownerの確認の2）。Stackはhelloが`auth_required`を返すところまでを見て、`origin`の
`[200, 0, 200]`は、applyの後にhuman ownerがペアリングして見る。

### 12月5日の公開（2026-12-05）

- applyの前（coordinator、外から、11:10）：`unity-app`と`bevy-app`は`2400.0.0`、`seq` 2910。LTSの組は`2321.2.0`、`seq` 2
- PR #6のmerge（human owner、10:58）：merge commit `44a074ed1e75600b360dd771639cfd8bd003247b`（親は`8464a1a`と`91a9f8a`）
- Stack（knowledge `3f0a38e`を読んだ）：presetとPRの変更は無く、最新版の.NET箱庭のimageだけを候補のdigestへ替えた
  - 検証機：Caddyfileの差分は0行、composeの差分はimageとlockのlabelだけ。最新版とLTSの`/healthz`、`/ws/sync`、TCPのhelloを
    確かめてから片付けた
  - 公開VPS：lockは`sha256:6f671f2b3f9230cff757e33f2372a922a7e45db5a4db6bbd5cd10b08e6c7b432`から
    `sha256:4c6470e48b55ab2fc3e13dc9a74c6150693eab4a5e7623b245979717acf44c22`へ。applyは11:53:50〜11:54:46（JST）で、止まったのは
    42.670秒（起動し直しの完了まで49.551秒）。全部のcontainerが起動し直したので、LTSの.NET箱庭の世界も空に戻った
  - doctorは11行ともOK。運用の記録はbackstage
- coordinatorが外から（12:00）：
  - `unity-app`と`bevy-app`：`/healthz`は`2400.1.0`、`24.0.0`、`seq` 0。`/ws/sync`は101。`/`は200で、`unity-app`は6,895 bytes
    （`e678263c…`）、`bevy-app`は21,017 bytes（`8ad2c0de…`）。どちらもStackの返却と同じ
  - `dotnet-sb`：`/`は`unity-app`への302。TCPの`25586`で、`build`を省いたhelloに`auth_required`
  - LTSの組：`unity-app-lts`と`bevy-app-lts`の`/healthz`は`2321.2.0`、`23.3.0`。`/ws/sync`は101。`dotnet-sb-lts`は302で、TCPの
    `25585`のhelloに`auth_required`
- human ownerが公開で（12:06〜）：ペアリングの後のhelloの`origin`は`[200, 0, 200]`。ブロックは、Unity Webアプリと`bevy-app`の
  両方に現れた（`14-evidence/records/2026-12-04-unity-2400-1-candidate-live-human_ja.md`の「公開の後」）
- Unity：annotated tag `v2400.1.0`（tag object `1e35c8cc1de97b3f4352fd7a0b280b0744262dbe`）は`91a9f8a`を指す。Release
  「mc-remote-unity-sandbox 2400.1.0」は12:29に出た（Latest、assetは無い）。GHCRの`v2400.1.0`は、作り直さずに
  `sha256:6d7b501fc023f497f50c97b1ecb2928f45e332455fd21012c44f9e41783d0dd4`
- coordinatorが照合（12:30ごろ）：GitHubのAPIで、tagのobjectとcommit、Release（Latest、draftとprereleaseではない、assetは0）を
  見た。GHCRで、`v2400.1.0`と`candidate-91a9f8a`が同じdigestで、ほかのtag（`v2400.0.0`、`candidate-b28bb5a`、`v2321.2.0`、
  `candidate-1594805-2`、`v2400.0.0rc1`）は変わっていない

台帳（`00-hub/release-train-notes_ja.md`の`2400.1`）とホームページ（トップ、リリース、ロードマップ）を直した。この依頼の残りは無い。
