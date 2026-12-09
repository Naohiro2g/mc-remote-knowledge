# ScratchとPythonの`2400.2.0`の依頼（12月12日）

> 12月12日12時（JST）までに、Scratch `v2400.2.0`とPython `2400.2.0`を、最新版として出す（台帳の`2400.2`）。横断のgateにはしない。
> 依頼先は、Scratch担当、Python担当、Stack担当。参照するknowledge commitは、この依頼が入ったmainのcommit。各担当は、自分の節と
> 「共通」を読む。

## 共通

- 範囲：
  - Scratch：Draft PR #42（`2026-12-09-01`）。UIの言語は`ja`、`ja-Hira`、`en`のまま
  - Python：mainの`0eba25b9b66335d97fc0d1884b40c32e5892b020`まで（PR #13〜#16、#19、#20。`2026-12-09-02`）
- 替えないもの：
  - McRemote、minecraft-remote-tooling（Bridge、WireScope）、Unity箱庭
  - protocolは`24.0.0`のまま
  - LTSの組（`scratch-lts`ほか）と`-beta`
- 日程：
  - 木曜（12/10）：候補を返す
  - 金曜（12/11）：coordinatorが照合し、human ownerが候補を見る
  - 土曜（12/12）の朝：human ownerのゴー → tagとRelease → Stackのapply、PyPI.org → coordinatorが外から照合
  - 金曜までに照合が終わらないものは、human ownerの判断でこの週から外す
- tagは`v2400.2.0`（annotated）。ReleaseはLatestにする
- 候補のartifactを、作り直さずにそのまま出す。違ったら公開せずに止め、coordinatorへ返す
- PRのmerge：照合の後に、human ownerがmerge commitで行う（tagのcommitがdefault branchの祖先になるように）
- human ownerが見るもの（手順は、その場でcoordinatorが案内する）：
  - Scratch：LANのZIPを、Ubuntu、Windows 11、macOSで開く
  - Python：公開の`sb`で、つなぎ直しを見る

## Scratch（`Naohiro2g/scratch-editor`）

1. PR #42の上に、次のcommitを足す：
   - 版を`2400.2.0`にする
   - ブロック一覧（`mc-remote/block-reference/`、52ブロック、アイコン付き）を作り直す
   - 導入文書と画像（`README_mc-remote.md`、`mc-remote/local/USER_GUIDE_ja.md`、`connect-block.png`ほか）を直す

   作業treeの`mc-remote-runtime-config.json`の一時変更は入れない。PR #42はreadyにする。tagはPRのheadに打つ
2. 候補：CIで作る。LANのZIP（Windows x64、macOS arm64、Linux x64）、`scratch-gui.tar.gz`、`contracts.tar.gz`、`manifest.json`、
   Scratch OCI。同梱のBridgeとWireScopeが、tooling `v2400.0.0`と同じであることを示す
3. 確かめて返すこと：
   - 展示版（接続を無効にした形）で、miniのボタンが出ないこと
   - エラーの`[コピー]`に、token、ペアコード、private addressが入らないこと
4. 返却：
   - 読んだknowledge commit、PRのhead
   - CIのrun（Runner Imageの名前と版）
   - fileごとの名前、bytes、SHA-256。OCIはindex digest
   - toolingとの照合、52ブロックの一覧（fileで）
5. 公開（ゴーの後）：tag、Release、GHCRの`v2400.2.0`。Release本文に次を書く：
   - 何が変わったか
   - 保存した作品の「接続する」ブロックは動くこと
   - LANのZIPの置き方
   - feedbackの入口<https://github.com/Naohiro2g/mc-remote-knowledge/issues/new?template=feedback.yml>
6. 着地の確認：搬送票は`2026-12-09-01`に着地した。細部の`13-scratch-client/`への着地は、別に知らせる

## Python（`Naohiro2g/minecraft-remote-api`）

1. mainの`0eba25b`の上に、版を`2400.2.0`にするcommitを足す
2. 確かめて返すこと：
   - 投影の`.pyi`が、manifestの`artifacts`に入り、checksumを見るか（`2026-08-02-05`③）
   - 次の文が直っているか（hub NOTESの「Pythonの`2401`」の行）：
     - 版が合わないときの例外の文（今は`[protocol_mismatch] protocol_mismatch`で、双方の版は`data`にだけ入る）
     - Unity箱庭へつなぐときも出る「Minecraft pairing required. / Run this in Minecraft:」
     - 3層の呼び方（`2026-11-28-01`）とずれる文

     直っていないものは、今回入れるか次に回すかの案を返す
   - human ownerが公開の`sb`でつなぎ直しを見る手順の案：何を止めるか（または切るか）、何を見れば、PR #13〜#16の何を見たことになるか
3. 候補：CIのartifact（wheel、sdist、`manifest.json`）。返却は、fileごとのbytesとSHA-256、run（Runner Image）
4. 公開（ゴーの後）：
   1. tagとReleaseを作る
   2. TestPyPIに出す
   3. coordinatorが照合した後、human ownerがPyPI.orgのjobを承認する
   4. PyPI.orgのProvenanceとSecurityの表示を見て返す（PR #19）
5. 着地の確認：搬送票①は`2026-12-09-02`、②は`12-python-client/README_ja.md`に着地した。細部の`12-python-client/`と`20-教材/`への
   着地は、別に知らせる

## Stack（`Naohiro2g/mc-remote-stack`）

- 最新版の`scratch`だけを、候補のScratch OCIのdigestへ替える。LTSと`-beta`は替えない。検証機で通してからapplyする
  （全部のcontainerが起動し直し、約50秒止まる）
- 外からの確かめ：`scratch`が200で、新しい版を配っていること。`scratch-lts`は替わっていないこと
- 一緒に返すこと（12月5日の後の記録が無い）：次の3つは済んだか、いつ行うか
  - Caddyで`/ws/sync`のOriginを絞るapply（`2026-12-01-05`）
  - `2321.1`の片付けと、公開VPSの旧image
  - BevyのL10Nのデプロイ

## 公開の後（coordinator）

- 台帳を「公開」にする
- `14-evidence/`に記録する
- ホームページを直す：
  - お知らせ、リリース
  - はじめると`/lan/scratch/`の「接続する」：最新版はminiのボタン、LTSはブロック
  - `/api/scratch/2400.2.0/`

## 改め（2026-12-09、`2026-12-09-04`）

12月19日の`24.1.0`のserverは、helloに新しいtop-levelのfield `dimension_constants`を足す（`world_constants`は`{y_sea}`のまま）。
`2400.2.0`は、そのserverにもつながる必要がある。

### Python

1. 必ず：helloに知らないtop-levelのfieldと、知らないkeyがあっても、接続、observer（`wirescope=True`）、投影が止まらない。`2400.0.0`で
   止まるかも返す（Antigravityの調べでは、observerの`_exact_fields`がhelloを厳しく検査している）
2. できれば今回（間に合わなければ`2400.3.0`）：
   - 同梱の基本セットの`world_info`に、`OVERWORLD`の階層を足す。互換の`world_info.Y_SEA`は残す（protocolのmajorまで）
   - 24.0のserverへつないだときも、投影の`world_info`にhelloの`dimension`の階層（`world_info.OVERWORLD`）を作り、`Y_SEA`にだけ値を入れる
   - `OVERWORLD`に入れる値の案を返す（McRemote、.NET箱庭、ミニ箱庭で値が違うkeyがある）
3. 返却に、1の結果と、2を今回入れたかを足す

### Scratch

- helloに知らないtop-levelのfieldがあっても、エディター、Bridge、WireScopeが止まらないかを、`2400.0.0`と今回の候補で確かめて返す。
  止まるなら、今回の候補で直す

## 返却と照合

### Scratchの着地確認と、PR #42への追加のcommit（2026-12-09）

- 着地確認はOK（knowledge `f056e853cb2663a866942dddfb91e9e83b17f7a6`）。差分は1語：「未接続」の英語は`Not connected`で、`Disconnected`は
  「切断」だけに使う。`13-scratch-client/scratch-roadmap_ja.md`を直した
- PR #42のheadは`9e337050cd3aaf702f3b5a5810afd0529efcd0a7`に進んだ（human ownerの指示による2つの直し）：
  - `method_not_found`のエラーの文で、server名`mc-remote-unity-sandbox`と`mc-remote-dotnet-sandbox`を「.NET箱庭」と出す。今の.NET箱庭の
    `server.name`は`mc-remote-unity-sandbox`（`2026-11-14-03`）。名前を替えるかは、hub NOTESの「参加アプリと箱庭の内部の名前」の行
  - ブロック一覧を作るscriptに`catalog`の分類を足し、分類の無いものがあれば止める
- coordinatorが見たこと：PR #42のheadが`9e33705`であること（GitHubのAPI）
