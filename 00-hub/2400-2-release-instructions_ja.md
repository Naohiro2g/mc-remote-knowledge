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
  - 実施票は`00-hub/2400-2-live-test-instructions_ja.md`（2026-12-10に書いた）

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

## 追加（2026-12-09、`2026-12-09-05`、`2026-12-09-06`）

上の「改め」の1へのPythonの答え（2026-12-09）：`dimension_constants`は兄弟のfieldなので、`2400.0.0`でも今の候補でも、接続、
observer、投影は止まらない（observerの`_exact_fields`は、生成側のallowlistで絞った後のdictだけを見る）。

### Python（PR #21に新しいcommitを足し、候補を作り直す）

1. 「改め」の2を今回入れる（Python担当の案のとおり）：
   - 同梱の基本セットに、`dimension.OVERWORLD = "minecraft:overworld"`と、`world_info.OVERWORLD`の8つを入れる。`Y_SEA`（62）と
     `Y_GROUND`（63）は値を入れ、ほかの6つは`None`（McRemote、.NET箱庭、ミニ箱庭で値が違うか、無い）。互換の`world_info.Y_SEA`（62）は残す
   - 投影：24.0のserverでは、helloの`dimension`の階層を作り、`Y_SEA`にだけ値を入れる。24.1のserverでは、`dimension_constants`の全部の
     dimensionから作る。どちらも、互換の`world_info.Y_SEA`を`world_constants.y_sea`から作る
   - 再生成の判定に`dimension_constants`（と`world_constants.y_sea`）を入れ、generatorとprojection schemaの版を上げる
   - starterと作例を、`ow = world_info.OVERWORLD`の後に`ow.Y_SEA + 5`の形にする
2. forget（`2026-12-09-05`）：選んだ接続先のtokenを捨てる公開の手段を持つ。`permission_denied`の文と案内に、捨て方とペアリングの
   し直し方を出す。形（`Minecraft.create`の引数、関数、`mcremote`のsubcommandなど）は、案として返す
3. `wirescope=True`（`2026-12-09-06`）：
   - attach前の、認証の後のframeを保持して、attachしたbrowserへ渡す
   - 対話の端末では、終わるときにすぐに閉じず待つ
   - `with Minecraft.create(...) as mc:`の短いscriptでも白いページにならないかを確かめる
   - 待つ上限の時間と、`mc.close()`の後の扱いを返す
4. 返却：新しいhead、CIのrun、artifactのbytesとSHA-256、1〜3で見たこと。間に合わなかった項目は、それを返す（human ownerが今回から
   外すかを決める）

### Scratch（PR #42）

- forget（`2026-12-09-05`）：miniから、今の接続先のtokenを捨ててペアリングからやり直せる操作を足す。`permission_denied`の案内にも出す
- 返却：文言（`ja`、`ja-Hira`、`en`）と、どの状態で出すか。間に合わなければ、それを返す


## 返却と照合

### Scratchの着地確認と、PR #42への追加のcommit（2026-12-09）

- 着地確認はOK（knowledge `f056e853cb2663a866942dddfb91e9e83b17f7a6`）。差分は1語：「未接続」の英語は`Not connected`で、`Disconnected`は
  「切断」だけに使う。`13-scratch-client/scratch-roadmap_ja.md`を直した
- PR #42のheadは`9e337050cd3aaf702f3b5a5810afd0529efcd0a7`に進んだ（human ownerの指示による2つの直し）：
  - `method_not_found`のエラーの文で、server名`mc-remote-unity-sandbox`と`mc-remote-dotnet-sandbox`を「.NET箱庭」と出す。今の.NET箱庭の
    `server.name`は`mc-remote-unity-sandbox`（`2026-11-14-03`）。名前を替えるかは、hub NOTESの「参加アプリと箱庭の内部の名前」の行
  - ブロック一覧を作るscriptに`catalog`の分類を足し、分類の無いものがあれば止める
- coordinatorが見たこと：PR #42のheadが`9e33705`であること（GitHubのAPI）

### Pythonの着地確認と候補（2026-12-09）

- 着地確認はOK（`2026-12-09-02`と`12-python-client/README_ja.md`。読んだknowledgeは`1b2496a`まで）。表現の指摘が1つあり、
  `12-python-client/mc-constants-design_ja.md`の§3を直した（`world_constants`のkeyは識別子へ正規化し、値は有限のスカラーとして検証する）。
  手元の`handoff-materials/2026-12-07-mc-constants-catalog-completion-design/`は消した
- 候補：PR #21（`agent/python-2400-2-candidate`からmainへ、まだmergeしない）、head `1f322ab0e8a99d81e267f95b87d173cdf0c9986e`。
  CIのrun `48220660699`（全5 jobが成功、Runner Imageは`ubuntu-24.04` `20261129.29.1`）。artifact `minecraft-remote-api-dist`：

  | file | bytes | SHA-256 |
  | --- | --- | --- |
  | `minecraft_remote_api-2400.2.0-py3-none-any.whl` | 196,569 | `3156327901dd8ae1f211a653830f5862e7a1574341efc4ec971fd89d1a6ffa9c` |
  | `minecraft_remote_api-2400.2.0.tar.gz` | 188,504 | `91e1b868f4ca8f816bfa81e7c9999a396b379ffe525696a23c30433112f37d43` |
  | `manifest.json` | 668 | `e941f39b02c7211770a34888170d4745f9f7029b739b8d1509fe048fd8644d42` |

  `manifest.json`の`source_commit`は`1f322ab`、`bundled_wirescope_source_commit`は`1a6bc1a12baff31dd4ac944dad93c8018da763a8`
- 確かめたこと（返却）：
  - 投影の`.py`と`.pyi`は、どちらもmanifestの`artifacts`に入り、SHA-256で照合される（`2026-08-02-05`③）
  - 版が合わないときの文は`[protocol_mismatch] Protocol version mismatch (server: ..., client requires: ...). ...`。scriptを直に
    実行したときは、ライブラリの中のTracebackを畳む
  - pairingの文はMinecraftに決め打ちしない形（`Pairing required (server: host:port, ...)`、`Run in chat: /mcremote pair NNN-NNN`）。
    文書とtemplateも3層の呼び方へ直した
  - つないだときに`Connected to host:port (dimension=..., origin=(x, y, z) [default])`の1行を出す
  - 同梱のWireScopeを、tooling `v2321.0.0`から`v2400.0.0`へ替えた
  - pytestは884 passed。ミニ箱庭で、接続の1行、`.pyi`を壊したときの作り直し、既定でない原点のつなぎ直しと原点の復元、版が合わない
    ときの短い表示を見た
- coordinatorが見たこと：
  - PR #21は開いたままで、headは上のとおり。runは同じcommitで成功（GitHubのAPI）
  - artifactを落とし、3つのfileのbytesとSHA-256が上の表と一致した
  - `1a6bc1a`は、tooling `v2400.0.0`のtagが指すcommit。同梱の`wirescope-app.zip`（85,269 bytes、
    `09a62fc044ccd933614dc6a2cdf5c53b368202d450abd3d66680468b06268a1c`）と`wirescope-app.manifest.json`（2,339 bytes、
    `105f61b4d2c8bcac382228541c7067bcd901969574e133212ad65cd4ef537091`）は、tooling `v2400.0.0`のRelease assetと同じ
- 残り：
  - この候補は、上の「改め」（`a3a6471`）より前に作られた。「改め」の「Python」の1（helloの知らないtop-levelのfieldで止まらない
    こと）を返してもらう。直すなら、新しいcommitで候補を作り直す
  - human ownerのつなぎ直しの試験（公開の`sb`）。手順の案は返却にあり、試験のときにcoordinatorが案内する

### Pythonの作り直した候補（2026-12-10）

- 読んだknowledgeは`3fecf2c`。「改め」の1（知らないtop-levelのfieldで止まらない）は、2026-12-09の答えのとおり
- 候補：PR #21（OPEN、MERGEABLE）、head `54b5f3f71253e970d51326aa38c94a4594cc2e12`。CIのrun `48246825619`（全5 jobが成功、
  Runner Imageは`ubuntu-24.04` `20261129.29.1`）。artifact `minecraft-remote-api-dist`：

  | file | bytes | SHA-256 |
  | --- | --- | --- |
  | `minecraft_remote_api-2400.2.0-py3-none-any.whl` | 200,230 | `64b1f4dda517951a6eedcb06335295f590adfe51b9d0a02f9141b2045803c9e9` |
  | `minecraft_remote_api-2400.2.0.tar.gz` | 192,445 | `bb69f465a444c869a4321e3422c3bbedf64f2a8c0fdc492ac3597aa732ed24ac` |
  | `manifest.json` | 668 | `158e29af1056da0d36d0ef1ca3afd382bfd74dd18c7118b5863058565ec87841` |

  `manifest.json`の`source_commit`は`54b5f3f`、`bundled_wirescope_source_commit`は`1a6bc1a`（tooling `v2400.0.0`）
- 入ったもの（返却）：
  - `2026-12-09-04`：同梱の基本セットに`dimension.OVERWORLD`と`world_info.OVERWORLD`（`Y_GROUND` 63、`Y_SEA` 62、ほかの6つは`None`）。
    互換の`world_info.Y_SEA`（62）は残した。generatorは`"4"`、projection schemaは`3`で、`world_constants.y_sea`と`dimension_constants`を
    projection keyに入れた。24.0のserverでは、helloの`dimension`の階層に`Y_SEA`だけ。24.1のserverでは全部のdimension。模擬の
    24.0と24.1のserverで確かめた。starter、作例、READMEは`ow = world_info.OVERWORLD`の形
  - `2026-12-09-05`：CLIの`uv run mcremote forget [target] [--port PORT] [--token-key KEY]`と、
    `Minecraft.forget(address=None, port=None, *, sandbox=None, token_key=None) -> bool`。serverへつながず、手元のtokenだけを消す。
    `permission_denied`の文に、権限の確認と、`uv run mcremote forget <host:port>`でtokenを消してペアリングし直す案内を出す。
    自動で捨てるreasonは変えていない
  - `2026-12-09-06`：attachの前でも、target成立の後のframeを保持する（`auth.*`、`catalog.get`、未認証のhelloは除く）。対話の端末では、
    `mc.close()`（`with`を抜けたときを含む）でMinecraftの接続だけを閉じ、stationを生かしたまま、終わるときに待つ。上限は120秒
    （attach codeの有効時間と同じ）。Enter、Ctrl+C、attachしたbrowserの切断、120秒のどれかで閉じる。PTYの下で、`with`の短いscriptでも
    ページが白くならず、attachするとhello、`chat.post`、`world.setBlock`のsnapshotと`target-ended`が届くことを確かめた
  - pytestは884 passed
- coordinatorが見たこと：PR #21のheadとrunは上のとおり（GitHubのAPI）。artifactを落とし、3つのfileのbytesとSHA-256、`manifest.json`の
  2つのcommitが一致した
- 気になる点：`Minecraft.forget`の`sandbox`引数。`sandbox`は`token_key`の古い別名で、3層の呼び方の「箱庭」と紛らわしい（hub NOTESの
  「Pythonの古い名前と、互換のために残している名前」の行）。新しいAPIには互換の必要が無い

### Stackの返却（2026-12-10）

- 読んだknowledgeは`9b5d681`。`mc-remote-stack`は`main` `fb4dbe4`（`vps-server@23`、`compose@25`、`public-web-paper@20`）。公開VPSは
  `public-beta-2400-20261125`（lock `sha256:4c6470e48b55ab2fc3e13dc9a74c6150693eab4a5e7623b245979717acf44c22`、8つのcontainerが動いている）
- `2400.2`の入れ替え：`public-web-paper@20`は変えず、`public-web-paper@21`を作って`scratch-image`だけをScratch `v2400.2.0`のOCIのindex
  digestへ替える。McRemote、Bridge、WireScope、Paper、LTSの組、.NET箱庭、`bevy-web`は変えない。`scratch-beta`は`scratch`のcontainerを
  共用しているので、`scratch`と一緒に`v2400.2.0`になる（`2026-11-19-02`、`2026-12-03-03`の「`-beta`は最新版を指す保険」のとおり）。
  `scratch-lts`は`2321.1.0`のまま。Scratchの候補のdigestが決まったらPRを作って検証機で通し、土曜のゴーの後にapplyする（約50秒止まる）
- 12月5日の後の3つ：
  - Caddyで`/ws/sync`のOriginを絞る（`2026-12-01-05`）：まだ。`vps-server@24`（`compose@26`）で実装し、公開VPSへは12月14日（月）〜17日
    （木）にapplyする案
  - `2321.1`の片付けと旧image：`candidates/2321.1.0/set-2/`は11月24日に消した。残り（旧検証のdirectory 約6.7G、旧退避
    約1.56G、止まった旧container 7つ、旧image、検証機の残り）はまだ。止めずに消せる
  - BevyのL10N：まだ。Bevyの新しいpre-release（PR #7、#8）を待つ。来られたら、Originのapplyと同じ1回にまとめる案

### Pythonへの続きの依頼（2026-12-10）

- `Minecraft.forget`から`sandbox`引数を外す（human owner 2026-12-10「sandbox引数は外す。」）。新しいAPIなので、互換の名前を持ち込まない。
  `token_key`はそのまま。docs（`client-api-metadata_ja.json`、`python-api-reference_ja.md`）も合わせる
- PR #21に新しいcommitを足して候補を作り直し、head、CIのrun、artifactのbytesとSHA-256を返す。金曜（12/11）の照合に間に合わせる

### Stackへの続きの依頼（2026-12-10）

1. Origin（`2026-12-01-05`）：返却の案のとおり、`vps-server@24`（`compose@26`）で入れ、検証機で通す。公開VPSへのapplyは12月14日（月）
   〜17日（木）。Bevyの新しいpre-releaseがcoordinatorの照合とhuman ownerの確認を済ませていれば、同じ1回にまとめる。12月19日の`2400.3`の
   applyとは分ける。返却：PR、applyの時刻と止まった時間、doctor、外からの確かめ（許すoriginと拒むorigin、Originの無いrequestの`403`）
2. 片付け（hub NOTESの「`2321.1`の片付けと、公開VPSの旧image」の行。human owner 2026-11-09「案のとおり」、2026-12-10「２はオッケー。」）：残りの②③と、稼働中の
   lockと保持の対象が参照しない、止まったcontainer、旧image、旧directoryを、参照を確かめてから消す。最新版とLTSの組の戻し先は残す
   （`2400.2.0`を入れた後は、Scratch `2400.0.0`も戻し先）。止めずに行う。返却：消したものの一覧、ディスクの空きの前と後

### Pythonの3回目の候補（2026-12-10、`sandbox`を外した）

- `Minecraft.forget(address=None, port=None, *, token_key=None) -> bool`。`resolve_token_key`と`forget_token`からも`sandbox`を外した。
  `Minecraft.create()`の互換の`sandbox`は残す（hub NOTESの「Pythonの古い名前」の行のまま）。API一覧のdocsは作り直した
- 候補：PR #21（OPEN、MERGEABLE）、head `5d3017c92121def9548ec3f2c5f12efb8e0e0688`。CIのrun `48477448635`（全5 jobが成功、
  Runner Imageは`ubuntu-24.04` `20261129.29.1`）。artifact `minecraft-remote-api-dist`：

  | file | bytes | SHA-256 |
  | --- | --- | --- |
  | `minecraft_remote_api-2400.2.0-py3-none-any.whl` | 200,200 | `2c159d4f7ddbad2612da192591262cec0e1fbe8132e8abf37123f8413dfb47b0` |
  | `minecraft_remote_api-2400.2.0.tar.gz` | 192,407 | `5bc2a9bbe97bd30d1e0696241a4cd22cded20935c6a6a633b11c7948da5c6f5e` |
  | `manifest.json` | 668 | `f23ae7b4434743f408792a7100ce8cc4a6a339a27d44191ff00520479e5bfde5` |

  `manifest.json`の`source_commit`は`5d3017c`、`bundled_wirescope_source_commit`は`1a6bc1a`
- coordinatorが見たこと：PR #21のheadとrunは上のとおり（GitHubのAPI）。artifactを落とし、3つのfileのbytesとSHA-256、`manifest.json`の
  2つのcommitを確かめた。返却の`manifest.json`のSHA-256は63桁で最後の`5`が欠けていたので、上の表はartifactから計算した全桁
- これを`2400.2`のPythonの候補にする。残りは、human ownerのつなぎ直しの試験（公開の`sb`）と、土曜のゴー

### Stackの片付けの返却（2026-12-10）

- 読んだknowledgeは`edf12db`（「Stackへの続きの依頼」の2）。ホスト名、pathと一覧の全部は、backstageのStackの記録にある
- 残したもの：
  - 動いているimageの8個：Caddy、Paperの実行部分、Scratch `v2400.0.0`（`2400.2.0`の後の戻し先も兼ねる）と`2321.1.0`、Bridge `v2400.0.0`と
    `2321.0.0`、.NET箱庭`2400.1.0`と`2321.2.0`
  - 動いていない戻し先の1個：.NET箱庭`2400.0.0`
  - 動いているセット（`public-beta-2400-20261125`）と、止めて保持している旧セット（`public-stable-2321-20261101`）、その2つが参照する
    CAS 26件
- 消したもの（公開VPS）：止まった旧container 7、使っていないnetwork 6とvolume 7、旧image 41（.NET箱庭の旧候補6、Scratchの旧版13、
  Bridgeの旧版8、Paperの実行部分の旧版3、`itzg/minecraft-server`の旧版9、ほか2）、旧作業と退避と検証のdirectory 13（約8.78 GB）、
  参照されていないCAS 56件（約0.63 GB）。検証機でも、旧検証のdirectoryと孤立したvolume、旧imageを消した
- ディスクの空き：公開VPSは使用率57%から38%へ（空きが約26.45 GiB増えた）。検証機は18%から17%へ（約3.90 GiB）
- 止めずに行えた：公開VPSの8つのcontainerは再起動していない。消した後のdoctorは11行ともPASS。lockは
  `sha256:4c6470e48b55ab2fc3e13dc9a74c6150693eab4a5e7623b245979717acf44c22`のまま
- 残したもの（範囲の外）：7月の`mcrctl`より前の旧archive（約4.5 GB）、`backup-drain`の設定が参照している空のdirectory、検証機の
  `home-*`。11月9日の案の③のうち、止めて保持している旧セット`public-stable-2321-20261101`とそのCASも残った

### Scratchの候補（2026-12-10）

- 読んだknowledgeは`3fecf2c`。返却票はScratchの手元の`handoff-materials/2026-12-09-2400-2-candidate/materials/CANDIDATE_RETURN_2400.2.0_ja.md`
  （16,978 bytes、SHA-256 `2586ef199bb2e0049e1040d6fb8e2c85b7485b78ee462086bcaa3ea7b1208d1e`）
- 候補：PR #42（ready、`develop`へ、まだmergeしない）、head `559bd4d984071ef7af1e53909074e3f0bfab2df8`。`a12ba7c`の後に、
  `9e33705`（server名と`#catalog`）、`52b02cb`（版を`2400.2.0`に、miniのforget、エラーのコピーでprivate addressを伏せる、ガイドの画像）、
  `9b1140b`（ブロック一覧を作り直した。52ブロック）、`559bd4d`（幅1024pxでminiがタブに重なるのを直した）。PRのCIは23/23が通った
- 候補を作ったrun `48484464752`（成功、Runner Imageは`ubuntu-24.04` `20261129.29.1`）。artifact `scratch-candidate-559bd4d…`
  （ID `16372551661`、1,385,971,477 bytes、`sha256:df99c5c27626bf4c937c1401d43ff4c1f9faa77b684ba576e08884440f2c92d2`）
- Scratch OCIのindex digest：`sha256:f52ef2a0fbf00c6fe9fa8334426018efa8c401bbc18e15d8630d93da19608286`（`linux/amd64`と`linux/arm64`）。
  Stackが`public-web-paper@21`に使う
- 13のfile（返却）：

  | file | bytes | SHA-256 |
  | --- | --- | --- |
  | `candidate-manifest.json` | 2,664 | `937df58622be1f6cd82c2a8fd68b20f388adbcdc22ca593b7ad79232ce85cd0d` |
  | `scratch-gui.tar.gz` | 141,248,653 | `360313f0121f603845251d7a422915884763955e0671ca8b23967e248bd5d5bb` |
  | `scratch.oci.tar` | 330,609,152 | `14a13ac2db74a564ea8c734d06e2eeeaedf5a0742b9536df3762ac16cf1eebad` |
  | `contracts.tar.gz` | 2,641 | `ea16b791383b510de93cce8f43c072b5a9c856df7d23217f825af5cda392eb25` |
  | `bridge.oci.tar` | 114,626,048 | `1264bee4ca4c000ba27498e0d6bb804898e495169246d1756790d283967faafa` |
  | `wirescope-app.zip` | 85,269 | `09a62fc044ccd933614dc6a2cdf5c53b368202d450abd3d66680468b06268a1c` |
  | `wirescope-app.manifest.json` | 2,339 | `105f61b4d2c8bcac382228541c7067bcd901969574e133212ad65cd4ef537091` |
  | `mc-remote-scratch-LAN-2400.2.0-windows-x64.zip` | 264,686,276 | `10023ea985b31ebfe2a5b432a4b511a8b16fd74c9aa9daa6c7bf7086c04a6b39` |
  | `mc-remote-scratch-LAN-2400.2.0-windows-x64.artifact.json` | 340 | `b1c089f5a3992d70f98822f2812dc70c0bcbe0e7c8cba230f10f964b0ccf3304` |
  | `mc-remote-scratch-LAN-2400.2.0-macos-arm64.zip` | 269,037,939 | `42b7b1cb6e3d956297388f808ca658b655b83e560d23f26fe69e0ba948c0d969` |
  | `mc-remote-scratch-LAN-2400.2.0-macos-arm64.artifact.json` | 340 | `6f489d4a036806d5cf7342028cd9ff9f0733f231a5afcf36890df9820d56ae4d` |
  | `mc-remote-scratch-LAN-2400.2.0-linux-x64.zip` | 274,293,992 | `28d25790b0d41d4dcb3cf0448840663f740ff09ee46abd241af8da46f8bdbe42` |
  | `mc-remote-scratch-LAN-2400.2.0-linux-x64.artifact.json` | 336 | `833ecf8e3320ff518503c57ec5ef6d6a2e15aa15bb1b99b2d0cae1df4e41a6c2` |

  同梱のBridge（OCIのindex digest `sha256:b3aa637036fdb7b95a313d653b77fddd32248e17a5422bc9dba316c8fccdb9c0`）とWireScopeは、tooling
  `v2400.0.0`（`1a6bc1a`）のlockと同じ。`contracts.tar.gz`は`2400.0.0`のrc1と同じbytes
- 確かめたこと（返却）：
  - 「改め」：`v2400.0.0`と今回の候補の両方で、helloの知らないtop-levelのfield（`dimension_constants`）で、エディター、Bridge、独立の
    WireScopeは止まらない。Bridgeは行を素通しし、エディターは知っているfieldだけを読み、WireScopeへ渡す前にallowlistで組み直す。
    24.1.0の模擬のserverとのE2Eで、緑、`chat.post`、WireScopeの表示まで、errorは0件
  - 「追加」：miniのforget（文言と出す条件は`13-scratch-client/scratch-roadmap_ja.md`）。古いtokenが残った`permission_denied`から、
    消して、`[接続する]`で新しくペアリングするまでをE2Eで見た
  - 展示版（接続を無効にした形）では、接続のボタンもforgetのボタンも出ない
  - エラーのコピーに、token、ペアコード、private addressが入らない（E2Eでclipboardを読んだ）
- ブロック一覧：52ブロック（`connect`を除いた）、SVG 54枚、`blocks.json`は88,089 bytes（SHA-256
  `b8d56550460b1f9934238c0b5720e485d1d828d15d38144b97645dd02fdf391e`、`release`は`2400.2.0`、`protocol`は`24.0.0`）
- coordinatorが見たこと：
  - PR #42はreadyで、headは`559bd4d`。候補のrunは同じcommitで成功（GitHubのAPI）。artifactのdigestは返却と同じ
  - artifactを落とし、13のfileのbytesとSHA-256が、上の表とすべて一致した。`candidate-manifest.json`の`version`は`2400.2.0`、
    `source.commit`は`559bd4d`、`tooling.commit`は`1a6bc1a`、Scratch OCIとBridge OCIのdigestは上のとおり
- 残り：human ownerがLANのZIPを3つのOSで見る（金曜）。Stackは、上のScratch OCIのdigestで`public-web-paper@21`のPRを作り、検証機で通す

### Stackの`public-web-paper@21`の返却（2026-12-10、12-11照合）

- 読んだknowledgeは`8fbdb4e`（`23a3352`の「Scratchの候補（2026-12-10）」を含む）
- PR #99（OPEN、MERGEABLE、`main`へ、まだmergeしない）、head `ee2a66837fea6a59a957e8ed38283923ca185a14`（`agent/public-web-paper-21-scratch-2400-2`）
- `public-web-paper@21`（`content_sha256` `ff3b7f3b15ebfbfc3c3aa7215f4b61dd048065ebcdc1cf8aa1e745e931195f78`、`21/preset.toml`は4,804 bytes、`fe9225727c61b2edef71c1df50be007ee2412bb887296f678d3752bc093033d4`）：
  - `@20`からの差分は、`revision = "21"`、`description`、`scratch-image`（`version = "v2400.2.0"`、OCIのindex digest `sha256:f52ef2a0fbf00c6fe9fa8334426018efa8c401bbc18e15d8630d93da19608286`）、`scratch_runtime_contract.image_digest`だけ。McRemote、Bridge、WireScope、Paper、`scratch_runtime_contract`の`source_commit`（`0ae8af41…`）と`directory_tree_sha`（`11b998a7…`）は変わらない
  - `2026-12-01-07`③のとおり、presetの一覧の固定配列を検査していた`test_bundled_registry_offers_only_current_profiles_and_presets`を消し、新しいtestは足していない。`rebuild-preset-catalog.py --check`、`pytest`、`ruff check`が通った
- 確かめたこと（返却）：
  - Scratchのrun `48484464752`のartifact `16372551661`を照合し、`artifact.zip`、`candidate-manifest.json`、`contracts.tar.gz`（同梱の`0ae8af41…`と全file一致）、`scratch.oci.tar`（内部`index.json`のindex digest `sha256:f52ef2a0…`、`linux/amd64`と`linux/arm64`）がすべて一致した
  - 検証機：`render`の差分が`compose.yaml`（`services.scratch.image`の差し替えと`io.mc-remote.lock`）と`render-manifest.json`だけで、`Caddyfile`、`runtime/*.json`、`wirescope*`、`bevy-app`が1バイトも変わらないことを確かめた。候補の`scratch.oci.tar`から全8つのcontainerを起動し（`restarts=0`）、ローカルのTLSのCaddy越しに`scratch`と`scratch-beta`（`v2400.2.0`）、`scratch-lts`（`2321.1.0`のまま）、`wirescope*`、`unity-app*`と`bevy-app*`の`/healthz`、`bevy-app_bg.wasm`（gzip、8,065,917 bytes）がすべてHTTP 200で、TCP `25575`、`25586`、`25585`が`expected_hello`を返すことを見た。検証のcontainer、volume、image、作業のdirectoryはすべて消した
  - 公開VPS：`public-web-paper@20`（lock `sha256:4c6470e48b55ab2fc3e13dc9a74c6150693eab4a5e7623b245979717acf44c22`）のまま変えていない。土曜の朝のhuman ownerのゴー、Scratch `v2400.2.0`のGHCR公開、PR #99のmergeを待ってapplyする
- coordinatorが見たこと：
  - PR #99はOPEN、MERGEABLEで、headは`ee2a668`、変更は4つのfile（GitHubのAPI）。diffにホスト名や手元のpathは無い
  - `20/preset.toml`と`21/preset.toml`のdiffが上の4か所だけであること、`21/preset.toml`のbytesとSHA-256、`preset_catalog.toml`の`content_sha256`（`ff3b7f3b…`）、`test_preset_registry.py`から固定配列のtest 1つ（32行）だけが消えていることを確かめた
- 残り：human ownerの実施票`00-hub/2400-2-live-test-instructions_ja.md`（Scratch LANの3つのOSと、Pythonの公開の`sb`）と、土曜の朝のゴー

## 12月12日の公開（2026-12-12）

- **ゴーまでの確認とPRのmerge**：
  - human ownerが`00-hub/2400-2-live-test-instructions_ja.md`（Scratch LANのUbuntu・Windows 11・macOS、およびPythonの公開`sb`。記録は`14-evidence/records/2026-12-12-2400-2-candidate-and-release-live-human_ja.md`）を確かめ、2026-12-12 11:27（JST）にゴーを出した。
  - 3つのPRがmerge commitでdefault branchへ入り、tag対象のcommitがdefault branchの祖先であることをGitHub APIで確かめた：
    - `Naohiro2g/scratch-editor#42` → `develop` `dece41fab8bd7cd6f28e5b392ebacf17b1ac8712`（head `559bd4d984071ef7af1e53909074e3f0bfab2df8`）
    - `Naohiro2g/minecraft-remote-api#21` → `main` `10335fa814c5cf4a0d59e91c783b02bbc190337d`（head `5d3017c92121def9548ec3f2c5f12efb8e0e0688`）
    - `Naohiro2g/mc-remote-stack#99` → `main` `33a26cbf96bb7ad0a83d6e4963a9951d570ad5a8`（head `ee2a66837fea6a59a957e8ed38283923ca185a14`）
- **Python（`Naohiro2g/minecraft-remote-api`）**：
  - `5d3017c92121def9548ec3f2c5f12efb8e0e0688`にannotated tag `v2400.2.0`（tag object `11812007aea3a9bb7243f542adc6449d61c09767`）、Actions run `48919853750`でGitHub Release（Latest）とTestPyPIへ公開。coordinatorが実fileを落として候補（wheel `200,200` bytes `2c159d4f7ddbad2612da192591262cec0e1fbe8132e8abf37123f8413dfb47b0`、sdist `192,407` bytes `5bc2a9bbe97bd30d1e0696241a4cd22cded20935c6a6a633b11c7948da5c6f5e`、Release添付`manifest.json` `675` bytes `6b9e631c8e59053e85ecfd595de671547fc7857fc6a04bbaf6d18385821d9edc`）と全桁一致を照合。
  - human ownerがActions runの`pypi` environmentを承認してPyPI.orgへ公開。coordinatorがPyPI.orgの配信実体（上記と同bytes・SHA-256、`yanked: false`）およびPEP 740 Integrity API（`/integrity/minecraft-remote-api/2400.2.0/<file>/provenance`、wheel・sdistともAttestation 1件・検証済み）を照合し、human ownerがSecurity画面の`Full provenance`表示とPyPIからの導入・接続を確かめた。
- **Scratch（`Naohiro2g/scratch-editor`）**：
  - `559bd4d984071ef7af1e53909074e3f0bfab2df8`にannotated tag `v2400.2.0`（tag object `7dd192bad66a3f2c30e9c8abfd05f04fac3084cc`）、GitHub Release（Latest、ID `479116485`、8つのassetがすべて候補と同じbytes・SHA-256、`manifest.json`は`2,093` bytes `fe6f56c300e43b875f68e4b477a6da45edb2e19dec6d3eafac6d2c75e557e2db`、本文4項目あり）、GHCR `ghcr.io/naohiro2g/mc-remote-scratch:v2400.2.0`（OCI index digest `sha256:f52ef2a0fbf00c6fe9fa8334426018efa8c401bbc18e15d8630d93da19608286`、`linux/amd64`と`linux/arm64`）を作り直さずに公開。coordinatorがGitHub APIとGHCR匿名Registry APIで照合した。
- **Stack（`Naohiro2g/mc-remote-stack`）**：
  - 公開VPS（`public-beta-2400-20261125`）へ`public-web-paper@21`（`content_sha256` `ff3b7f3b15ebfbfc3c3aa7215f4b61dd048065ebcdc1cf8aa1e745e931195f78`）をapply（12:24:23 JST開始、停止12:27:38〜12:28:23 JSTの44.733秒、新しいlock `sha256:8ca19a5ae6bc9ee9b1940fa6041639810ee30213852ed7fffabe7f68021d8208`、doctor 11行すべてPASS。なお同日先行して統合版`26.70`／Java `26.4`向けに`sb`・`sb-lts`のGeyser `2.12.2-b1333`、ViaVersion / ViaBackwards `5.13.0`、LuckPerms `5.5.96`を更新済みで、適用前lockは`sha256:188ea7ca03096aa122490498b23ff5e724b8eccb5443022363708c026ee4b316`）。
  - coordinatorが外から`scratch.mc-remote.com`（HTTP 200、`gui.js` `19,134,607` bytes、`2400.2.0`）、`scratch-lts.mc-remote.com`（HTTP 200、`gui.js` `18,448,139` bytes、`2321.1.0`不変）、`wirescope*`、`unity-app*`（`2400.1.0` / `2321.2.0`）、`bevy-app*`、TCP 4ポート（`25575`, `25586`, `25585`）の応答を確かめ、human ownerがブラウザで`scratch`と`scratch-lts`を確かめた。

### Stackへのホームページ同期とScratchお知らせ更新の依頼（2026-12-12）

- **ホームページの静的同期**：`30-広告宣伝/homepage/`（`2400.2.0`のお知らせ、LAN Scratch、リリース、LTS、ロードマップ、`/api/scratch/2400.2.0/`と最新52ブロック一覧）を公開VPSへ同期する（Caddyのみの反映で他containerは無停止）。
- **Scratchの`mc-remote-runtime-config.json`の`notices`更新**（`2026-07-31-01`および`00-hub/deployment-interface-design_ja.md` §3.2により`link`は任意）：
  - **最新版（`scratch.mc-remote.com`、および同じ組の`scratch-beta.mc-remote.com`）**：
    - `heading`：`Scratchクライアントのアップデート`
    - `body`：`コードエリアの有効活用、エラー対応、サーバー接続関連などで工夫しました。また、拡張機能パネル／ブロックにも変化があります。詳しくはリリース情報へ。あるいは、LTS版と比較してみてください。`
    - `link`：なし（下段の`product-config`側にリリースページとホームページのリンクがあるため省略）
  - **LTS（`scratch-lts.mc-remote.com`）**：
    - `heading`：`ここは LTS（2321系列）です`
    - `body`：`授業や教材で同じ版を長く使うための版です。新しい機能は最新版（scratch.mc-remote.com）でお試しいただけます。`
    - `link`：`{ "href": "https://mc-remote.com/lts/", "label": "最新版とLTSを見る" }`（または省略可）
- **Stack側の入力schema確認**：`connection-targets@4`（`vps-server@23`）では`[[notices]]`が組をまたいで共通だった経緯があるため（`00-hub/release-gate-notes_ja.md` PR #81の記録）、現在のStackで組（`[[selections]]`）ごとに別の`notices`を出し分けられるかを確かめる。すぐ出し分けられる場合はそのままホームページ同期とあわせて反映し、profile／inputの改訂（PR）が要る場合は先にホームページだけ無停止同期した上で、`vps-server@24`（12月14日〜17日のOrigin制限）とまとめるか今日単独PRで入れるかの段取りを返す。

### Stackからの告知更新の返却（2026-12-12）

- [Stack PR #100](https://github.com/Naohiro2g/mc-remote-stack/pull/100) の搬送元headは `6dd231faa08970ac423ee581d8b66482d071e175`。公開VPSに適用したStackは `1df2b1af19b163c5d0a624513750e16da6b6ed29`。 `lts-web@1` の任意の `[[notices]]` でLTS専用告知を渡し、省略時は共通告知を使う。
- Stack担当は3配信先のHTTPS応答で、最新版・betaに「Scratchクライアントのアップデート」、LTSに「ここは LTS（2321系列）です」と `/lts/#versions` へのリンクが出ることを確認した。適用後の `mcrctl doctor` は11項目すべて正常だったと返却した。
- 今回の返却で照合できる範囲は、単一言語の告知の反映まで。後続のL10N方針は `2026-12-12-01`。

### Stackの`/ws/sync` Origin制限（`vps-server@24` / `compose@26`）apply返却と照合（2026-12-15）

- 読んだknowledge commit：`5c8fa8a5f392ffa1ab64caa94afece033fd7752d`（`00-hub/2400-3-release-instructions_ja.md`「整理と追加（2026-12-13）」1、本ファイル「Stackへの続きの依頼」1、`2026-12-01-05`）および追伸 `245850631dbfade09c600efd7d40054c60d16c7c`。
- PR・適用元：[Stack PR #101](https://github.com/Naohiro2g/mc-remote-stack/pull/101)（merge済み、head `ebb8e3ab57127bac227aa34af244e2b331e4eef6` → `main` `e6e506de66fa39ae2a5078c03cbc0a3b424f6a1a`）。
  - `vps-server@24`（`compose@26`）を追加し、`unity-sandboxes` Webホストおよび `bevy-web` ルートの `/ws/sync`（`(?i)^/+ws/+sync(/.*)?$`）で許可Originのみ通し、Origin欠落および許可外Originを HTTP `403` で拒否（`dotnet-sb*` の 302 は維持）。`mcrctl doctor` に `compose@26` 向けの拒否プローブを組み込み、`AGENTS.md` の取得commandを一時ファイルを作らないシェル変数形式へ更新（`2026-12-01-06`①）。
  - 検証機で事前通過（`rebuild-preset-catalog.py --check`、`pytest -q`、`ruff check .`、`caddy validate`、実コンテナ上の許可・拒否・バイパス・302・`doctor`）のうえ公開VPSへ進み、検証残余物を撤去済み。
- **公開VPS（`public-beta-2400-20261125`）apply**：
  - `vps-server@23` → `vps-server@24`（`public-web-paper@21` 維持）、`plan_id` `sha256:cf9595c7a9b117d90639149c1604cbf3a228a4cb93bfcf1e1b9de086cbf3e1c6`。
  - 2026-12-15 16:07:07.126 JST 開始、停止 16:07:15.288〜16:08:08.867 JST（停止 **53.579 秒**、全体 61.788 秒）。
  - `lock_identity`：`sha256:3a1492b43e00a0acca0a028ebfbdb1aa0869d5e3c43916206dfb16aeddf6a12c` → `sha256:81b500dd567401f252f5b9e90f7eca4eea72b2582670ebec71175cb2ed55cf6d`。
  - `mcrctl doctor` 全11行 PASS。backstage 記録：`Naohiro2g/mc-remote-backstage` `main` `e139a25fbec9a547d43163be5ffe896b2f37597d`。
- **公開VPS 上の McRemote credential DB 配置確認（返却）**：
  - 永続ボリューム `minecraft-data`（コンテナ内 `/data`）配下の `/data/plugins/McRemote/config.yml`（`0644`）の設定と整合し、`/data/plugins/McRemote/session-only/`（`0700`）配下に `authority-sqlite/authority.sqlite`（`0600`、40,960 bytes）および `store/snapshot.json.sqlite`（`0600`、36,864 bytes）が存在することを確認。
- **coordinator が見たこと**：
  - GitHub API で PR #101（`merged: true`、head `ebb8e3ab57127bac227aa34af244e2b331e4eef6`、merge commit `e6e506de66fa39ae2a5078c03cbc0a3b424f6a1a`、変更 4 ファイル：`AGENTS.md`・`vps-server/24/profile.toml`・`doctor.py`・`render.py`）を確認。
  - 外から実 TLS WebSocket Upgrade プローブを実行し、許可 Origin（`unity-app`・`bevy-app`・`unity-app-lts`・`bevy-app-lts` 自身の HTTPS Origin、および `http://localhost`・`http://localhost:8080`・`http://127.0.0.1:5173`）で `HTTP/1.1 101 Switching Protocols`、拒否対象（Origin 欠落、`https://evil.example`、`http://localhost.evil.example`、`https://localhost:8080`、`https://dotnet-sb.mc-remote.com`、`/WS/SYNC`、`/ws/sync/`）で `HTTP/1.1 403 Forbidden`、`dotnet-sb.mc-remote.com/ws/sync`・`dotnet-sb-lts.mc-remote.com/ws/sync` で `HTTP/1.1 302 Found`、`unity-app*/healthz`・`bevy-app/`・`mc-remote.com/`・`scratch*` で `HTTP/1.1 200 OK` を照合した。
