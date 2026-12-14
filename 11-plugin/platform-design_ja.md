# 設計記録: マルチプラットフォーム対応（Gradle / Architectury / ターゲット選定）

> マイクラリモコン設計記録
> 関連: モノリポ構想、Paper / NeoForge / Forge / Fabric 対応
> 結節点: [versioning-design] の protocol 概念が各プラットフォームの対応版を一意に決める。

---

## 1. コンセプト: mod サーバーへの「同居」

vanilla（Paper）の「最新を追う」世界とは別に、**mod の世界には「踊り場」的バージョンが存在し、各々が独立したエコシステム（コミュニティ）として並行存在する**。

```text
1.18.1, 1.19.1, 1.20.1, 1.21.1 …
  - Forge/Fabric/NeoForge のメジャー対応が安定する節目
  - 主要 mod が揃い、modpack が組まれる
  - コミュニティが「固定」し、数年単位で生き続ける
```

マイクラリモコンを、これらの踊り場の mod サーバーに**同居できる形**で提供する。とくに Mekanism + Create との同居を想定。

### 教育的・実用的メリット

- protocol が同じなら、Python / Scratch 側のコードは MC バージョンや踊り場を**横断して再利用可能**。
- 学習者は MC バージョンを意識せず、「protocol 対応のリモコン API」を1つ覚えれば全踊り場で同じコードが動く。
- 教材・サンプルコード（`mc_remote_samples`）がバージョン横断で活きる。

---

## 2. モノリポ構想

プラグイン（Paper）と mod は別系統だが、**モノリポを目指す**。コア（のコア）は共通。

### 強みの前提: 「ゆるい依存」

> プラグインと Minecraft の依存は極めてゆるく、1.18.1 から 26.2 まで、現状ほぼ無修正で通っているはず。

マイクラリモコンが触る MC API は極めて狭い:

```text
- ブロック set/get（座標 → 種類）
- エンティティ操作（spawn, 座標, 種類）
- プレイヤー情報（位置, 権限）
- ワールドアクセス（複数 world 対応）
- TCP/wss リスナーのライフサイクル（25575）
- 権限チェック（PermissionProvider）
```

接触面が狭いからこそ、バージョン差・ローダー差を吸収するアダプタが薄く済む。一般の大型 mod では不可能だが、マイクラリモコンの設計だから成立する。

### モノリポ構造（案）

```text
mc-remote/  (monorepo root)
├─ core/                  ← protocol 実装・コマンド処理・状態管理（MC/ローダー非依存）
├─ platform-paper/        ← Paper/Bukkit アダプタ → mc-remote-1.21.11-221.x.x.jar
├─ platform-neoforge/     ← NeoForge アダプタ
│   └─ 1.21.1/
├─ platform-forge/        ← Forge アダプタ（1.20.1 まで）
│   └─ 1.20.1/
├─ platform-fabric/       ← Fabric アダプタ
│   ├─ 1.20.1/  1.21.1/  1.21.11/
└─ protocol/              ← protocol 仕様 SSOT → 各言語 constants/docs 生成
```

### 二軸の差分吸収

- **横（ローダー差）= Architectury** が吸収（Fabric/Forge/NeoForge）。
- **縦（MC バージョン差）= 自前の薄い mc-adapter** が吸収。Architectury 自体にはバージョン跨ぎ機構はない。
- Paper（Bukkit）は Architectury の枠外なので、**ビルド系統が2つ**モノリポに同居する（通常 Gradle + paper-api / Architectury 構成）。Gradle マルチプロジェクトで束ねる。

### core と platform の境界

各プラットフォームが提供すべき抽象（アダプタ・インターフェース）を上記「ゆるい依存」の6項目に保てば、モノリポはクリーンに保てる。

---

## 3. Architectury の役割（差分吸収の仕組み）

> 詳細な技術解析は別セッションに切り出し。ここでは設計判断に必要な要点のみ。

- **Loom**: 難読化（obf）↔ 可読マッピングの remap を自動化する Gradle プラグイン。Architectury Loom はそれを Forge/NeoForge に拡張したフォーク。
- **Architectury API**（実行時の共通 API）: レジストリ登録・ネットワークパケット・イベントなど、ローダーごとに書き方が違う部分を統一 API で包む。
- **@ExpectPlatform**（コンパイル時の差分注入）: common で宣言、各ローダーで実装。ビルド時に差し替え。
- 理想構成: common に 80〜90%、各ローダーは薄いアダプタ。

注意: Architectury は**ローダー差（横）**を吸収するが、**MC バージョン差（縦）**は吸収しない。縦は MC 版ごとの別 source set / サブプロジェクト + 自前の薄いアダプタで対応。

---

## 4. ターゲット選定（優先順位）

### 決定: NeoForge 1.21.1 を最優先

**裏付け（2026年6月時点の調査）:**

- NeoForge 公式（2025年振り返り）: 1.21 はリリース18ヶ月後も最も人気の高い NeoForge バージョンで、16,000+ mod を蓄積、成長率は 1.20.1 Forge を上回る。1.21.1 NeoForm アーティファクトが全インストールで使われる実質的な基盤。
- Mekanism: 最新リリースが 1.21.1 / NeoForge 向け（2026年4月時点で活発更新）。
- Create 系: NeoForge 1.21.1 ベースの modpack が現役（CreateVerse 等）。
- 大型 modpack（ATM10 等）も NeoForge 1.21/1.21.1 が中心。
- → **「Create + Mekanism を載せる現実のサーバー」はほぼ NeoForge 1.21.1 に集結。**

### 優先順位

```text
1. NeoForge 1.21.1   ← 確定（最優先）
2. Forge 1.20.1      ← 生きている踊り場（実用コミュニティあり）
3. Fabric 1.21.11    ← 更新あり
（Forge 切り捨ても選択肢。要・勢力図調査）
```

### バージョン潮流の認識

- Forge は 1.20.1 までが最後の大きな踊り場。1.21.1 以降は NeoForge へスイッチが大きな流れ。
- **Forge 1.21.1 は実運用ではほぼ選ばれない「過渡期の徒花」**（ただし教材としては比較軸に使える。[ai-learning-design] 参照）。
- 26 系（26.1〜）: NeoForge 公式は移行を推奨（非難読化のメリット）。だが Create/Mekanism 級の重量級エコシステムは未追従で、コミュニティは 1.21.1 に固着。**「適度に追いかける」方針**で正解。マイクラリモコンは依存がゆるいため、エコシステムが 26 に固まった時点で薄いアダプタ追加で対応可能。
- 1.21.1 は当面「長命な踊り場」になる見込み（1.20.1 が Forge 最後の踊り場として今も生きているのと同じ構図）。Phase 2 でここに投資する価値は高い。

---

## 5. 権限（PermissionProvider）の扱い

現状コードはすでに以下の構成:

```text
PermissionProvider
  ├─ LuckPermsProvider   （あれば使う）
  └─ FallbackProvider    （現状: フォールバック時は建築範囲だけが変わる）
```

- LuckPerms は NeoForge/Forge/Fabric 版が公式に存在し、1.20.1 / 1.21.1 ともにカバー。「LuckPerms 前提」は mod 環境でも維持可能。
- 認証の核（`pair_code` / `session_token` / long-lived credential＝旧 `player_token`・`2026-08-02-01` で改名）は LuckPerms 非依存。LuckPerms は**認可**部分のみ。
- この PermissionProvider インターフェースを mod 展開時もそのまま流用できる。Phase 1（Paper）では LuckPermsProvider のみ実装、インターフェースは既に切れている。
- **build range は paired UUID から load した LuckPerms User の effective meta として解決する**（`2026-08-06-01`）。`LuckPermsPermissionManager` は既存の `QueryOptions` を使い、
  `user.getCachedData().getMetaData(queryOptions).getMetaValue(buildRangeMetaKey)` の結果を整数化して返す。
  primary group の `Group#getCachedData()` だけを直接読まず、user node・継承 group・context・weight・meta stacking の優先順位を McRemote 側で再実装しない。
  hello の `permissions.buildRange` と実際の build guard は、この同じ `PermissionProvider` の値解決経路でhello時に
  一度解決したsession snapshotを使う（解決時点は`2026-09-01-02`で改訂）。
  `QueryOptions` の既存 `server=global` context、meta key `luckperm_permissions.build.range`、meta 欠落または整数 parse 失敗時の `0`、
  LuckPerms 不在時の `FallbackPermissionManager` は維持する。負値の契約は本決定で追加・変更しない。
- **construction permissionはsession admission snapshotへ統一する**（`2026-09-01-02`）。`mcr.online`と
  `mcr.offline`は状態別の独立permissionで、互いを包含しない。auth enforcement ONのhelloで両方とbuild rangeを
  一度解決し、現在onlineならonline、offlineならofflineがtrueの場合だけsessionを開始する。以後handlerごとに
  LuckPermsを再照合せず、online-onlyはquit、offline-onlyはjoinで閉じ、両方なら状態遷移をまたげる。permission／
  range変更は原則再接続時に反映し、即時停止はsession／credential revokeを使う。
- `2026-09-01-01`で導入した専用`mcr.lightning`は、体系のない個別permissionとして削除する。config、
  `PermissionProvider`、handler、fixtureから除外し、full lightningも同じsession admission、build range、rate、workを使う。
  全commandの個別permission体系を別途批准するまで、新しいmethod固有nodeを追加しない。

---

## 6. 段取り（ロードマップ）

```text
Phase 1: Paper 版で Python / Scratch クライアント整備
         + バージョンごとの分岐・リリース構成を確立
         （クライアントは protocol だけを見る = サーバー実装系統に非依存）

Phase 2: NeoForge 1.21.1 をトライ
         → モノリポ構造（Paper + 1 mod の2系統）を構築・検証
         → Architectury 横軸 + 自前アダプタ縦軸の二軸分担を確立

Phase 3: Forge 1.20.1 / Fabric 各踊り場へ展開
         → 3系統目以降は型ができている
         → Forge 切り捨て判断はここで（要・勢力図調査）
```

---

## 7. 未決事項・要調査（別セッション）

- mod ローダー／踊り場の勢力図精査（Forge 切り捨て可否、Fabric 優先度、1.18.1/1.19.1 を入れるか）。Phase 3 の意思決定ゲートとして切り出し。
- Architectury の技術詳細解析（@ExpectPlatform の実装パターン、ビルド設定）。
- Mekanism 等の大型 mod が内部で Architectury を使うか／Forge→NeoForge 移行で何が変わったか（registry, capability→data attachment, event bus 等）。コントリビュート参加を見据えた調査。
- Paper ビルド系統と Architectury ビルド系統を Gradle でどう束ねるか（includeBuild 等）の具体設計。Phase 2 で最初にぶつかる構造課題。

---

## 8. Paper版のavailability guardと観測

公開betaで優先するsecurity workは接続時PoPではなく、攻撃と正規の大量処理に共通して効くavailability guardである（DECISIONS `2026-07-16-03`）。pluginは次のbudgetを別々に持ち、一つの曖昧なrate limitへ畳まない。

- 認証前: 同時connection、accept rate、frame size、idle / hello timeout、pair begin / poll rate、pending pair数。
- 認証後: UUID別session、connection別inflight、queue depth、queue待ち時間、per-session / player / global work budget、backpressure / cancel。
- Minecraft workload: block変更数、entity生成、chunk load/generation、explosion/TNT、tickへ投入した実時間。

bulk APIは「大きいから拒否」だけにせず、bounded queueへ受け、Paper APIでmain threadの仕事を複数tickへ分割する。session間をfairに回し、上限超過はreasonとretry可能性を返す。connectionを閉じるべきprotocol abuseと、一時的backpressureを区別する。exact capはalphaの授業相当scenario / TNT / buggy loop / reconnect floodで較正し、実装前に推測で固定しない。

`world.strikeLightning`だけはfull lightning固有のburstを既存の汎用work budgetだけへ委ねず、専用rate admissionを
先に持つ。配布既定／fixtureはconnection epoch 1回/20 tick、同じbound playerの全connection横断1回/20 tick、
global同一tick 2回かつrolling 20 tick 8回である。続くWorkAdmission costは256で、1要求の上限（§8.2）には
届かない。rate／work通過後はchunk loadやPaper呼出しが失敗してもslotを戻さない。
数値はoperatorが変更できるruntime policyであり、clientやprotocol versionに焼き込まない。exact判定窓、FIFOと
notification、chunk／Paper副作用境界はwire §5.8.2を正とする。

観測は次の責務分担にする。

- Cockpit: host CPU / memory / swap / disk / network / process。
- Paper同梱sparkとspark API: MSPT、tick、GC、heap、plugin/JVM workload。
- McRemote: connection / session / inflight / queue / work / reject / throttle / cancel metric。

spark APIはsoft dependencyにし、利用不能時は固定capで動作を継続する。telemetryでcapを調整する場合はhysteresisと回復待ちを持たせ、metric欠落を「負荷ゼロ」と解釈しない。詳細profile採取はoperator操作に限定し、通常logや公開証跡へtoken、player情報、IPを出さない。Paper APIは仕事を安全にscheduleする面、spark APIは観測入力であり、互いの代替ではない。

長期player credential storeはworld dataと別lifecycleに置く。通常world restoreで触らず、revoke履歴を含む新しいstoreを復元できないdisaster recoveryでは、古いstoreを信頼するより全credential失効・再pairを既定とする。Proof of Possession用のkey / nonce / signature schemaは未批准であり、現在のplugin data modelへ先行追加しない。**この「revoke履歴」を独立backendとして具体化した実装契約は §9**（`2026-08-02-01`）。

### 8.1 `auth.enforcement`の既定と設定lifecycle（`2026-08-30-02`）

`auth.enforcement`は通常運用、新規生成config、field欠落時のJava fallback、release artifactのすべてで`true`を既定と
する。`false`は認証障害の診断、移行試験、特殊client検証のため、operatorが意図して選ぶ一時的なbypassである。
store障害、認証bug、clientの未対応を検出して自動的に`false`へ落とさない。

McRemote `fix/auth-enforcement-default@3ff052eeb532cf1312a7e284af996cb4ef13b52f`は、配布`config.yml`とJava fallbackを
`true`へ揃え、既定値回帰testを追加した。buildと150／150 tests PASSとの搬送報告を受理する。明示的な既存
`false`をmigrationで無条件上書きせず、実際の通常deploymentはStackの宣言的設定とdoctorで`true`を保証する。

設定と永続データは同じlifecycleへ畳まない。

| 種別 | ownerと扱い |
| --- | --- |
| plugin schema／安全なdefault／validation | McRemote pluginが所有する |
| operatorが調整するdesired config | Stack／host側の編集可能な宣言的入力が所有し、containerへ投影する |
| container内で生成された`config.yml` | 投影または初回生成物であり、変更不能なdefaultを固定する正本や不透明なdurable stateにしない |
| world、credential、revocation authority、log等 | 各data contractに従うruntime data。config投影と同一の更新／rollback単位と推測しない |
| JAR／OCI image | immutable artifactとしてdigestで固定する |

設定変更は秘密の実値を正本へ書かず、対象field、変更理由、再起動／reload要否、適用先、rollbackをreviewできる形で
管理する。upgradeやcontainer再作成でoperator選択を黙って初期defaultへ戻さない。default変更を全configの
編集不能化で守らず、schema／fallback、render validation、effective behaviorを確かめるdoctorで守る。

### 8.2 1要求のwork上限とTPSの位置づけ（`2026-10-07-01`）

budgetは、サーバーが止まることと際限のない連打を防ぐguardであり、TPSの維持を保証するものではない。work計算を
詰めても、未生成chunkの生成・loadやTNTの連鎖のように抑えきれない負荷は残る。重い操作で処理が重くなることは、
仕組みを知る観察の対象として扱い、spark／Cockpitの観測（§8冒頭）で見えるようにする。
負荷や待ちをすべて隠すことを改善の目標にせず、TPS、操作の完了時間、応答性、処理の進みやすさ、実装の複雑さを比べて
決める。観察を先に置くのは学習ループの正典順序（`20-教材/ai-learning-design_ja.md` §1）と同じである。TNTの連鎖のような
Minecraft側の波及負荷は、必要なら別の対策として扱い、block操作の分割で解消したとは扱わない。

1要求のwork上限（`work.per_request`）の配布既定は32768とする。各人に割り当てた100×100の建築範囲の整地が4096では
できないためである。tickごとのwork予算（session 4096／player 8192／global 32768）は別に持つ。1要求がtick予算を
超えても接続のFIFOが止まらない仕組みはMcRemoteが用意する（setBlocksの処理を複数tickへ分けるなど。手段は
契約にしない）。32768はprotocolの固定上限ではなく、operatorが変えられるserver-localの既定値である。既存configに明示した
値は自動で上書きしない。b5 fixtureの4096は当時の凍結値として残る。getBlocksの各軸10以下・最大1000（wire §7.1.1）は
当面維持し、広い範囲はloopで取得する。setBlocksの上限と混同しない。

player別の1操作の量は、LuckPermsのeffective user meta `mcr.build.blocks`で別に制限する。`0`はsetBlock／setBlocksの禁止、負値や不正な値はwarningを出して`0`とする。値は接続時のsnapshotで、変更は
再接続で反映する。既定値はconfigのトップレベル`default_build_blocks`に持ち（配布既定32768。既存の`default_build_range`と並べる。
`luckperm_permissions.build.blocks`はmeta keyの名前の指定のまま）、build.rangeと同じく、LuckPermsが無いときはconfigの値、
LuckPermsがあってmetaが無いときは`0`とする（`2026-10-07-05`。b10で実装。`a5584fb`は未設定とLuckPerms未導入を4096と
していた）。既存configに明示した値は`0`も含めて上書きせず、keyが無いときだけ32768を補う。setBlocksは両端を含む直方体の体積を数え、超過はworld変更とwork消費の前に既存の`build_denied`で
拒否する。tokenに束縛されないauth bypassの接続はmetaの対象外で、work上限だけがかかる。helloの`permissions`は
この上限を返さない。`a5584fb`の実装が上限を足さなかったためで、当時はprotocol `23.2.0`とAPI freezeを保っていた（`2026-10-07-03`）。
理由の記録は無い。2026-11-10まで、ここを「helloのpermissionsは変えない」と書いていたが、実装の範囲の説明で、規則ではない。
返すかどうかは、hub NOTESの2026-11-10の行「適用中の権限と上限を照会する」で扱う。

到達点（McRemote担当の報告。unit／deterministicのみで、live・load・MSPT較正は未実施）:

- `a5584fbbe6f2cdac2583a1185c9d35069445e467`: `mcr.build.blocks`の導入（307 tests PASS）
- `cff92c09c39159bb1fe7964bfbb35de9a1c0f4d5`: 1要求の既定32768（311 tests PASS）。FIFOが止まらない仕組みは未実装で、
  metaを4096より大きくしたplayerやauth bypassの接続がtick予算を超えるFAST要求を送ると、その接続のFIFOが先頭で
  止まる。この状態のままrc1のcandidateにしない。setBlocksの施工を複数tickへ分ける作業はb10で行う（`2026-10-07-03`）

### 8.3 認証前の資源制限の到達点（`2026-10-07-02`）

§8冒頭の認証前budget（同時connection、accept rate、frame size、idle／hello timeout、pair begin／poll rate、
pending pair数）はMcRemote `43ab1c665d54fa54da1db7ae3ff523b862664dd5`で実装済みである（300 tests PASS、担当報告。
live・授業相当loadは未実施）。

- 値はoperatorが調整するconfigではなく、起動時のPaperの有効max-playersで16／24／32人用の内部テーブルを選ぶ
  （32人を超えるとwarningを出して32人用）。値の正本はMcRemoteのsourceで、ここへ写さない。先行commit `e9563ad`の
  10個の設定keyは起動時の移行で消し、logで知らせる
- 上限超過、frame超過、timeout、pairingの上限は接続を閉じるだけで、新しいwireのreason、tokenの発行、自動retryを
  足さない。clientには応答の前に接続が切れたように見える
- helloは接続からの絶対期限を持ち（既定180秒、pair codeのTTLを120秒より長くした場合はTTL＋60秒）、pairingや
  入力の途中でも延長しない
- 上限に当たった理由を固定の10種で数え、件数と使用量の最高値を、変化があったときだけ約30秒ごとにlogへ出す。
  token、pairing_id、IP、UUID、入力本文は持たない。授業相当の較正は、この理由別の集計を観察して行う
- **BAN拒否時の枠保護と集計の役割分担（`2026-12-14-02`）**：IP BANは`ServerListenerThread`の`accept()`直後に枠（lease）確保・スレッド生成なしで即切断し（`handleConnection`経路でも`RemoteSession.close()`で枠を返す）、`ConnectionLimitStats`の固定10種は増やさず`DiagnosticLog`の30秒・終了時サマリ（`Pre-hello/input rejections`の`IP_BANNED`）へ計上する
- **ソケットごとのTCP keepalive（`2026-11-13-02`①）**：全ソケット生成時に`SO_KEEPALIVE=true`および対応JDK／OSでは`jdk.net.ExtendedSocketOptions`で`TCP_KEEPIDLE=60s`、`TCP_KEEPINTERVAL=30s`、`TCP_KEEPCOUNT=8`（計300秒＝目安5分）を設定し、無応答ピアが保持する全体枠・`max_sessions_per_uuid`枠を回収する。非対応環境では`SO_KEEPALIVE=true`とOS既定を維持して起動時INFOログへ出す

### 8.4 未生成chunkへの操作の制限（候補・未確定）

生成済みで未loadのchunkは読み込んで使う。未生成のchunkへの反復操作は新しい地形の生成とworldの拡大を起こすので、
通常のblock数の制限とは分けて、荒らし対策の候補として検討する（McRemote担当の候補。数値・期間・permissionは未採用）。
候補は、新規生成を許すrole／playerの権限と、許可された人にもUUID別・server全体で有限な生成の予算を持つこと。読み取り
だけでなく、生成を起こす書込み、height、spawn／lightning、teleportの経路を揃える。導入するときは、wireの
「許可された操作ならload／generationして処理する。chunk generation policyが必要になればbNで別reasonとして設計する」
（`2026-07-01-08`、wire §7.3）と照合し、clientからの見え方を決めてから契約にする。

---

## 9. long-lived credential の永続化と失効耐性（確定 `2026-08-02-01`）

§8 末尾の「world data と別 lifecycle」を実装契約へ具体化した節。wire 側の正本は `10-protocol/wire-format-design_ja.md` §6.5 / §6.6 / §7.3 で、本節は **plugin 内部の構造・順序・失敗時挙動**を持つ。両者の境界＝wire は観測可能な意味だけを定義し、線形化や backend 構造を露出しない。

### 9.1 二 backend への分離

永続状態を、rollback domain の異なる二つの backend へ分ける。

- **`CredentialStore`**（管理用 snapshot）：`credential_id` / `token_hash`（SHA-256）/ `player_uuid` / `type` / `device` / `issued_at` / `last_used_at` / `expires_at` / `revoked_at` を持つ atomic snapshot。`credential_id` は server 生成 UUID＝公開してよい管理用 ID。日時は UTC ISO 8601。`device` は表示用ラベルで認証要素ではない（trim 後 1〜64 文字・重複可）。
- **`RevocationAuthority`**（失効の正本）：credential domain manifest と **create-only tombstone**。認証・`list`・active limit・`current` 判定へ**常に overlay** する。

**snapshot の `revoked_at` を revoke の security 正本にしない。** snapshot は管理用 projection であり、失効の真偽は authority が持つ。この非対称が、snapshot だけを巻き戻す rollback から revoke を守る。

**session token（`mcrs_`）も同じ snapshot へ収容する**（`2026-08-02-08`）。ただし `RevocationAuthority` の overlay 対象にはしない＝session token は revoke を持たず、無効化が `expires_at` という絶対時刻の評価と credential domain reset（§9.5）だけで決まるため、**snapshot を巻き戻しても「期限切れが期限内へ戻る」ことが起きず rollback 安全**である。したがって tombstone 機構は long-lived credential にのみ必要。session record は §6.6 の管理 wire（`auth.listCredentials` / `auth.revoke`）の対象にせず、long-lived の active 上限（§9 冒頭の 16）にも数えない。

**実装到達点（2026-08-18）**：b4候補`dab6908494290c894d8efbe6828707e544860fa1`はsession tokenを
in-memory storeだけに保持しており、同一b4 runtimeの通常再起動後に期限内tokenが`auth_required`となった。
この旧FAILは[b4 home-alpha統合・認証再起動evidence](../14-evidence/records/2026-08-17-b4-home-alpha-integration_ja.md)へ保持する。
後続`3496db9293baa6e1d4f79439cacbd239ba15e2b7`はsession recordをsnapshotへ収容し、JAR SHA-256
`331633ef15a729658496e89fe49cb8a5eb5ebcb2ec86937b7e5313528d7ec997`として再固定した。同一b4通常再起動と
b4再適用後の期限内token再利用は
[session persistence home-alpha evidence](../14-evidence/records/2026-08-18-b4-session-persistence-home-alpha_ja.md)でPASSした。
b3がこの新record typeを読めない観測は残るが、`2026-08-18-01`によりb4のコード保護gateから分離する。

record が 0 件でも domain を検証できるよう、snapshot は header を持つ。

```json
{
  "schema_version": 1,
  "credential_domain_id": "...",
  "records": []
}
```

authority は manifest を持つ。

```json
{
  "schema_version": 1,
  "credential_domain_id": "..."
}
```

各 tombstone は最低限これを持つ。

```json
{
  "schema_version": 1,
  "credential_domain_id": "...",
  "credential_id": "...",
  "token_hash": "...",
  "player_uuid": "...",
  "revoked_at": "..."
}
```

### 9.2 domain 整合と起動時の欠落（`2026-09-25-01`）

- 通常起動時に snapshot または authority manifest が存在しなければ、両方無い場合も片方だけ無い場合も、plugin が**新しい credential domain と空 snapshot／authority を生成する**。残っている旧 backend は新 domain の認証に使わず、旧 `mcrs_`／`mcrl_` token はすべて無効となり、利用者は再ペアリングする。旧 backend を復元して継続性を推測しない。
- 起動ログへ、どちらが欠けていたか、新 domain への初期化結果、旧 token の失効と再ペアリングの必要性を明示する。秘密の実値は記録しない。初期化が完了しなければ認証を受け付けず、`auth.enforcement` を OFF へ落とさない。
- I/O 障害などで存在を確認できない状態は欠落とみなさず、認証を停止して原因を起動ログへ出す。
- 未知 `schema_version`、backend の破損・読み取り不能、snapshot と authority の `credential_domain_id` 不一致は**fail closed** とする。存在する旧 backend を「空」と解釈して認証を継続しない。
- snapshot record 側にも domain を重複保持する場合、header との不一致を corruption として fail closed にする。
- 起動時に `credential_id` と `token_hash` の重複・矛盾を検査する。
- 可用性は認証を緩めることでなく、起動時の欠落初期化と domain health 確認で確保する。**自動的な無認証 fallback は行わない。**
- 実装到達点（McRemote `main@d6441fc90653ee593936b9206ef4a28cb544b30d`、PR #8 で `fix/credential-backend-auto-init@e60b1942889c8814d9e5d4f0a952c47ba8404a9f` を merge、2026-09-29）：欠落時は残った backend を sibling へ退避してから新 domain を作る。起動ログには欠落箇所、新 domain、退避先、旧 token の失効、再ペアリングの必要性を出す。既存の**空の** authority ディレクトリは退避せず、その場で初期化する（authority ディレクトリが volume の mount point そのものでも新規構築できるようにするため）。`./gradlew test` 207件 PASS。Docker と実際の compose@5 での確認、JAR build、deploy、live-auto／live-human は未実施（担当報告、coordinator は照合していない）。

### 9.3 revoke の線形化点

`auth.revoke` と `auth.logout` はこの順で処理する。

1. `credential_id`・token hash・所有 UUID を解決し、要求元 UUID が所有者であることを検証する。既存の正当な tombstone から解決できる再試行は idempotent に扱う。
2. authority と同じ directory の create-only temporary file へ tombstone を書き切る。
3. temporary file の `fsync` を完了する。
4. final へ非上書き publish し、authority directory の `fsync` を完了する。**ここを revoke の線形化点とする。**
5. 対象 credential で認証された**全ての** active `RemoteSession` を終了対象として mark する（同一 UUID は最大 16 の並行セッションを持てる＝`2026-07-04-03` 項7。一つでも残すと revoke 済み credential が既存接続を通じて動き続ける）。
6. 管理用 projection である snapshot の `revoked_at` 更新を試みる。
7. revoke 成功 response を返す。
8. step 5 で mark した**全 session** の socket を close する。

step 4 以降は credential が失効済みであり、**step 6 が失敗しても revoke 成功を失敗へ戻さない**。authority overlay により認証拒否・`list` からの除外・active limit からの除外・`current` からの除外を維持し、server health を degraded にして snapshot reconcile 対象へ送る。

`credential_store_unavailable` を返すのは **authority durable commit 前の失敗**、または起動・read 時に snapshot / authority の信頼性を確立できない場合に限る。**線形化後の snapshot projection 失敗には返さない。**

非上書き publish と directory `fsync` の境界で I/O 結果が不確定な場合は、authority を unhealthy として認証を fail closed にする。この reason は token が active であることを保証しない。正当な既存 final があれば directory `fsync` を再試行して commit へ進める。線形化直後の crash や response 喪失では client が結果を受け取れないまま revoke 済みになり得るが、再試行または旧 token での再接続により `token_revoked` へ収束する。

### 9.4 create-only file backend 契約

初期 `RevocationAuthority` の file backend はこれを満たす。

- server 生成 UUID を canonical 検証した値だけを final filename に使い、**wire の ID を path として信用しない**。
- authority と同じ directory へ temporary file を `CREATE_NEW` で作る。
- 全内容の write、file `fsync`、final への原子的な非上書き publish、directory `fsync` を行う。
- `REPLACE_EXISTING` 相当を使用せず、対象 filesystem での非上書き性を実装 test で実証する。
- final が既存なら全内容を検証し、同じ schema / domain / ID / hash / UUID で必要な directory `fsync` を完了できた場合だけ idempotent success とする。
- 同じ ID で内容が異なる final、壊れた final、未知 schema、symlink、非 regular file は無視せず authority corruption として fail closed にする。
- 中断された temporary file と final tombstone を名前空間・形式で区別する。

保存 path と serialization は plugin 内部実装であり **wire 契約にしない**。別 backend（SQLite 等）へ交換しても、同じ線形化・create-only / idempotency・domain 整合・durable-before-success を保証する。

**SQLite backend（`2026-10-09-02`、`2026-10-10-01`、b10）**：Windows では Java の `FileChannel.open(directory, READ)` で directory を
開けず、上の directory `fsync` ができなかった。b10 からは全 OS で、snapshot と authority を別々の SQLite DB（別々の WAL）に置き、
`journal_mode=WAL` と `synchronous=FULL` を設定して読み戻しで確かめる。§9.3 の step 2〜4（temporary file、file `fsync`、非上書き
publish、directory `fsync`）は、authority DB の一つの write transaction（未存在なら INSERT、既存なら全内容の比較、commit）に
置き換わり、**その commit の完了を revoke の線形化点とする**。`INSERT OR REPLACE` は使わず、同じ ID で内容が違えば fail closed に
する。snapshot と authority を一つの DB にまとめない（§9.1、§9.7）。DB と WAL は一組の復旧単位として扱う。SQLite JDBC は Paper が
提供するものを使い、使えなければ原因の分かる診断を出して fail closed にする。旧 file backend の token は引き継がず、旧 file は読まず、
消さず、退避しない（SQLite の DB が無ければ新しい domain を作る）。上の file backend の契約は b9 までの実装として読む。

### 9.5 初期化 / reset の所有境界

- **stack**：`CredentialStore` と `RevocationAuthority` の保存 resource を profile に従って用意・mount し、明示 reset の operator 操作を管理する。
- **plugin**：domain ID 生成、manifest、snapshot、tombstone の形式と生成処理の正本を持つ。
- plugin は§9.2の欠落を通常起動時に初期化する。stack は plugin 内部 JSON を独自生成しない。
- 初期化が完了するまで新 domain を認証可能にせず、途中失敗は fail closed とする。
- **既存の両 backend が揃っている domain の reset は明示操作**とし、破損や domain 不一致を通常起動時に自動修復しない。
- **既知の制約**：authority ディレクトリが volume の mount point そのもので、中身が残っている場合（片側欠落、明示 reset）は、ディレクトリを rename できないため、初期化も reset も fail closed になる。運用者が中身を手で退避してから再起動する（エラー文に対処を示す）。該当するのは mount point そのものを authority path にする profile（home-server@3／@5、compose@5）だけで、片側欠落は Stack 外の手作業でしか起きず、明示 reset は現行 runbook に無いため、format や他 repo を変えず既知の制約として持つ。却下＝authority 内の `retired-*/` へ退避する（§9.4 の「authority 内の非 regular file は corruption」の改訂が要る）／Stack が volume を親ディレクトリに mount する（既存 deployment の移行と、今後の配置形態への暗黙の制約を Stack に負わせる）／残った旧 backend を削除する（取り返しがつかず、誤判定時の調査と復旧の材料を失う）。**見直す条件**：mount point そのものを authority path にする profile を長く使い続けることになった場合、または明示 reset が runbook に入った場合、`retired-*/` への退避を再検討する。

### 9.6 rollback / disaster recovery

- world restore と credential snapshot restore は **revocation authority を書き戻さない**。
- snapshot が revoke 前へ戻っても、authority tombstone により旧 credential を拒否する。
- 存在する authority を読めない・信頼できない、または snapshot と domain が一致しない場合は fail closed にする。backend の欠落は§9.2の起動時初期化を適用する。
- host 全損等で current authority を回収できなければ、古い snapshot を昇格せず、**新 domain ＋ 空 snapshot で全 credential 失効・再ペアリング**とする（§8 末尾および `2026-07-16-03` の安全側既定）。通常起動時の欠落も§9.2に従って新 domain とする。存在する store の破損を検出した場合は、黙って空 store へ置換しない。
- offline catering では cloud authority を必須にせず、local 分離により通常 rollback だけを保護する。
- VPS で host 全損後の credential 継続を保証する場合は、revoke 線形化前に off-host authority の durable commit まで同期完了させる。非同期複製だけで継続性を主張せず、remote freshness を証明できない復旧は全失効へ倒す。

### 9.7 plugin が保証する範囲と deployment が保証する範囲

rollback domain は物理 volume の個数ではなく、**ある rollback 操作が何を書き戻すかという write set** で決まる。同一 filesystem でも snapshot path だけを戻す操作なら別 domain として機能し、逆に別 volume でも VM snapshot や storage 全体を同時点へ戻せば両方が戻る。plugin から物理的な保護強度は判定できない。したがって契約を二層に分ける。

**plugin が保証する**：`CredentialStore` と `RevocationAuthority` が別 backend 境界であること、保存先を独立して設定できること、snapshot header と authority manifest の domain 検証、create-only tombstone、authority durable commit を revoke 線形化点にすること、起動時の欠落では新 domain を生成して旧 token を無効にし、破損・domain mismatch では fail closed にすること、authority と snapshot を同じものとして扱わないこと。加えて plugin が検証できる範囲として、同一 canonical path の拒否、一方が他方の配下になる設定の拒否、同一 backend identity を判定できる場合の拒否。**「別 volume であること」「VM snapshot から独立していること」は検証も保証もしない。**

**deployment が保証する**：authority を保護対象 rollback の write set から外すこと、profile ごとの同一 filesystem / 別 volume / off-host の選択、その構成でどの障害まで保護できるかの宣言、backup / restore / doctor による構成の検証。

> plugin が保証するのは domain 整合、authority overlay、revoke 線形化である。authority が対象 rollback の write set 外にあること、および物理的な分離強度は deployment profile が保証する。**snapshot と authority を同時に rollback した場合の revoke 維持を、plugin 単独では保証しない。**

**二 volume は plugin の起動不変条件にしない。** stack profile の推奨構成として扱う。

**fileの権限（`2026-11-11-03`）**：plugin が保証するのは、POSIXで、専用のcredentialのDB（snapshotとauthority）とその
sidecar（`-wal`、`-shm`、`-journal`）を`0600`にし、保存のために作ったdirectoryを`0700`にして、読み戻して確かめることである。
作る時だけでなく、今あるfileを開く時と書込みのtransactionの時にも合わせる。`0600`にできなければ認証を止める。ownerとgroupは
変えず、前からあるdirectoryのmodeも変えない。symlinkとregular fileでないものは拒む。POSIXのmodeが使えない環境では、OSの
ACLのままにする。deployment が保証するのは、共有の親directoryとvolume rootのmodeとowner、mountの配置、同じvolumeを見られる
ほかのprocessやcontainer、McRemoteを動かすuserとfileのownerを合わせることである。

### 9.8 旧 `mcrp_` からの移行

`2026-08-02-01` が `player_token` / `mcrp_` を long-lived credential / `mcrl_` へ改名した際の移行規則。

- 現行実装の `mcrp_` は server 側が in-memory で、**再起動を越える移行対象 record が存在しない**。したがって server-side migration は行わない。
- 新実装は `mcrp_` を**新規発行しない**。
- 保存済み `mcrp_` は `token_not_found` 等の**既存**認証 reason で無効化する（移行専用の新 reason を足さない）。
- client は破棄して一度だけ `mcrl_` を再取得する＝`2026-07-04-03` 項3 の破棄・再ペアリング側のフローにそのまま乗る。
- **一時的な二重 prefix 発行期間は設けない。**
- plugin / Python / Scratch の wire 変更は**同一互換単位で着地させる**。
- **改名は §9.1〜§9.6 の実装と同時に行う**（2026-08-02 の McRemote 着地確認で明確化）。`mcrp_` / `player_token` は config・`TokenStore`・pairing 試験など現行実装そのものに残っており、**名称だけ先に変えると実装と wire 契約が不整合になる**。`CredentialStore` と `RevocationAuthority` の導入に合わせて一括で移行する。

### 9.9 検証、credential checkpoint、gate（`2026-08-06-02`）

#### 9.9.1 McRemote が所有する checkpoint

credential health projection は常駐 telemetry ではなく、**Stack doctor が明示要求した時点の checkpoint 応答**である。heartbeat、定期更新、常駐 polling、起動時または health 遷移時の自発更新は行わない。

- Stack が container-local console から `credential checkpoint <checkpoint_id>` を実行したときだけ生成する。command は console-only とし、player command、RCON、McRemote wire へ公開しない。
- `checkpoint_id` は Stack が doctor run ごとに生成する非 null の不透明な nonce である。McRemote は要求値を projection へそのまま相関値として返し、現在性を時刻から推測しない。
- McRemote は checkpoint のたびに snapshot、revocation authority、credential domain の完全な read / schema / integrity / domain consistency 検証を行う。backend を変更せず、reconcile、bootstrap、reset、修復を副作用として起動しない。
- 検証結果は `/data/plugins/McRemote/credential-health.json` へ atomic publish する。途中書き込みを final path で観測させず、publish 失敗時に古い file の `checkpoint_id` を新しい run の結果として扱わせない。
- schema v1 の top-level は `schema`（固定値 `mcremote.credential-health`）、`schema_version`（`1`）、`emitted_at`、`checkpoint_id`、`health`、`reasons`、`credential_snapshot`、`revocation_authority`、`domain_consistency`、`reconcile_pending` とする。credential record、token / token hash、player UUID、device label を projection へ含めない。
- `credential_snapshot`、`revocation_authority`、`domain_consistency` の nested object shape と enum vocabulary は McRemote と Stack が同じ schema revision の fixture で固定し、双方の parser / writer test を通してから利用可能とする。未確定の値を Stack が寛容に推測しない。

checkpoint は観測 surface であり、§9.5 の初期化 / reset transaction ではない。外部 transaction ID を checkpoint へ流用せず、doctor や restore を契機に初期化 / reset しない。通常起動時の backend 欠落だけは§9.2に従う。

#### 9.9.2 Stack consumer 境界

Stack doctor は次を満たす。

1. deployment 単位で doctor を直列化し、一回の run につき新しい `checkpoint_id` を一つ生成する。
2. Stack CLI 内部から container-local console helper を使って checkpoint command を投入する。operator に直接 Docker command を要求せず、RCON と McRemote wire を代替 transport にしない。
3. 同一 run 内の短い bounded read / retry だけを許し、projection file を 16 KiB 以下の UTF-8 regular file・non-symlink として読む。
4. schema 名、version、必須 field、enum、field 間の整合、`checkpoint_id` の完全一致を検証する。欠落、timeout、上限超過、unknown version / enum、矛盾、nonce 不一致は fail closed にする。
5. `emitted_at` は形式と明白な未来値だけを sanity check し、固定秒数の freshness window には使わない。古い `HEALTHY` の排除は同一 doctor run の nonce 一致で行う。
6. snapshot / authority の内部 JSON を解析・生成・修復せず、plugin 所有 projection の公開 schema だけを consume する。
7. console helper の前提である `CREATE_CONSOLE_IN_PIPE=true` を render / doctor で確認する。実行 UID / GID は preset lock と render へ固定して container 実体と照合するか、同等に再現可能な実証契約を持つ。権限の偶然一致を runtime contract にしない。

#### 9.9.3 公開 gate

実装の検証項目と、公開導線を開く gate の開放条件は `2026-08-02-03`（DECISIONS 未確定節）が持ち、同条件 (5) の欠落時挙動は `2026-09-25-01` が改訂する。Stack 側の world restore と recovery archive import が credential を書き戻さない deterministic write-set 試験は実施済み。credential checkpoint は同条件 (6) の doctor 観測契約を具体化するが、**契約確定だけでは gate を開かない**。`RevocationAuthority` 本体、二 backend profile、checkpoint の両 repo test、runtime UID / GID の再現可能性、plugin live test、live restore 後の authority 継続が正式証跡として揃うまで gate は閉じたままとする。

### 9.10 b3後の停止点と再開順序（`2026-08-07-01`）

b3 の横断スコープは credential lifecycle の完了を待たずに閉じる。§9 の contract、実装済み部分、unit／live evidence は破棄せず後続 slice の入力にするが、long-lived の一般公開、Python 既定化、Stack 一般 profile への露出は行わない。

ケータリング実践で session の期限切れ、server 再起動、複数日にまたがる利用に伴う再 pairing の負荷を観測し、長期 credential の実需要が確認された後に再開を横断決定する。再開後は次の順序を守る。

1. `auth.listCredentials`／`auth.revoke`／`auth.logout` の plugin・client／CLI・conformance・live evidence を正式な管理面として閉じる。
2. §9.9 の checkpoint と Stack doctor を共通 fixture、deterministic test、実 profile で接続する。
3. 秘密を公開 artifact／logへ出さない live runner を固定する。
4. snapshot rollback、authority 継続、backup 非包含、失敗時 rollback を一つの transaction として閉じる。
5. 明示 reset、途中失敗からの再試行、authority 喪失時の新 domain＋全失効＋再 pairingを含む災害復旧を閉じる。

段階の途中で公開 gate を開かない。b3完了とlong-lived公開可否を同一判定へ戻さず、最終的な開放条件は引き続き §9.9.3 と `2026-08-02-03` が持つ。観察と再開判断の正本は `00-hub/authentication-roadmap_ja.md`。

## 10. protocol 22／b5とprotocol 23／b6のevent・entity・dispatcher基盤

b5は、イベントを受けて調べ、生成・操作するAPIを支える大規模な共通基盤を閉じる段である
（DECISIONS `2026-08-16-04`〜`07`）。構造化block valueによる破壊的変更を境界として、b5から
protocolを`22.0.0`へ上げる（`2026-08-19-02`）。b6は`block_right_click`を`pickaxe_poke`へ置換する
破壊的変更のためprotocol `23.0.0`へ上げるが、この基盤上の中規模API追加というscopeを維持し、別のidentity、
transport、queueを作らない（`2026-08-26-06`）。b5 GREENは有限な暫定runtime policyと境界fixtureを要求するが、授業相当負荷に
対するcapacityの本較正とfull soakはb8実装後・API freeze前に一組で行う（`2026-08-21-02`を`2026-08-26-08`で配置改訂）。暫定値を無制限や
未設定の代用にせず、candidate lock／evidenceへexact値を記録する。

### 10.1 Event captureとepoch別ring

Bukkit Event objectをsession寿命へ持ち越さず、listener実行中にimmutable DTOへ変換する。paired playerの
対象eventは、そのplayerへ束縛された全active connection epochへ複製する。epochごとに独立した有限ringと
1始まりの単調増加sequenceを持ち、reconnect時に全て破棄する。

- overflowは最古から退去し、`overflow_dropped_total`へ加算する。
- resource admissionで投入不能なら`capacity_dropped_total`へ加算する。
- pollは非破壊で、response喪失後も同じcursorを再取得できる。
- `events.clear`による削除だけを`explicitly_discarded_total`へ加算する。
- event DTOに発生時点の完全修飾DimensionKey／originをcaptureし、後続のbuild state変更で書き換えない。
- right-clickは同一player／dimension／x／y／z／tickの2回目callbackをhandに関係なく重複として
  1件へ正規化する。main／off-handだけでなく、同一handの二重発火も同じkeyで抑止する。protocol 23では
  `Tag.ITEMS_PICKAXES`に合致する所持itemだけを`pickaxe_poke`として投入し、旧`block_right_click`は投入しない。
- `pickaxe_poke`を受け取るactive sessionが一つ以上あるcapture成立時だけ、
  `player.swingHand(hand)`で腕振りを返す。sessionのないplayerへは適用せず、vanilla interactionはcancelしない。

このdedupとfeedbackはMcRemote
`codex/b6-pickaxe-poke@b0f5503301f9ca1b8226eea0c6ca56c947aab196`で実装・対象検証済みである
（`2026-08-26-07`）。同一hand二重発火は独立2 roundのlive-humanで観測されたが、正式な
sanitized evidence recordは未作成である。

ring件数、総byte、server poll既定／上限のexact値はruntime policyである。b5 candidateは有限な暫定値を
unit／境界fixtureと短いsmokeで固定し、b8実装後・API freeze前にload／live試験で本較正する。`events.poll`の
`max_events`はclient希望上限であり、server上限を拡張しない。compact JSON-RPC responseの61,440 bytes
上限はwire contractとして先に適用し、observer schema v1（compatibility revision v1.1）／session envelopeへ通したencoded frameが
64 KiBを越えないことをb5 fixtureで確認する。

### 10.2 Entity handle registry

registryはconnection epochごとにentity handleとentityの対応を保持し、同一epoch／同一entityへは同じ
handleを返す。protocol 22／b5は`mceh_`、protocol 23／b6以降は`mcr_eh_`を新規発行し、23で旧prefixを
alias受理しない。handleはUUIDや認可情報を符号化せず、操作ごとにepoch ownershipとpermissionを再検証する。
playerはregistryへ収容しない（`2026-08-26-08`）。

このprefix切替とprotocol 23 registry cleanupを含む現行McRemote sourceは
`codex/b6-protocol23-cleanup@88d818703be5e7314bc1e45597a66237796db641`で実装済みcandidateである。
旧`mceh_`はlookupでNOT_FOUNDとなり、`world.getNearbyEntities`、entityのpos／rotation／pitch／yaw各get／set、
`entity.remove`の計10 methodは未登録のため通常の`method_not_found`になる。専用legacy handlerは削除したが、
`world.spawnEntity`、handle registry、availability等のb5共通基盤は維持する。Scratch owner fixture二件を
exact bytesで配置してsign／event／handle testへ接続し、`data.allowed`順を含む共有fixtureへ適合した。
全143 testsはPASS、実serverでのlive-auto／live-humanは未実施・未主張である。

後続のdefault branch統合は`main@4e8f1ff1bd48bfa28c465f2dc24060fbb419317f`で完了した。b6 candidateとの
機能差分はなく、main側にあったsession token永続化fixを保持する。統合後は149/149 testsとJAR生成をPASSした。
credential production blobはb4実機PASS済み`3496db9…`、b5修正`2978db5…`、統合後mainで同一である。
統合JARの報告SHA-256は`0ec8d4c0b105f3034361b260fc39fcb78013e932e684d34d5ca95c9a6c6a87a6`で、
旧candidate JARとはbyte列が異なるため、最終artifact固定と最小runtime smokeは別gateとする。

### 10.2.1 DimensionKey resolver（protocol 22）

pluginの公開空間identityはBukkit world nameでなくMinecraft DimensionKeyとする。入力は完全修飾
`namespace:path`または`minecraft` namespaceを省略したpathだけを受け、`NamespacedKey`へ変換して
`Bukkit.getWorld(NamespacedKey)`でloaded dimensionを解決する。`World#getName()`、Environment、folder名、
先頭worldをfallbackに使わず、出力は`World#getKey().toString()`へ正準化する。build state、hello、player、
event、entity handleのissued locationは全てこのidentityを共有する。詳細は
[DimensionKey設計](../10-protocol/dimension-key-design_ja.md)を正とする。

spawnではdimensionへの副作用前にhandle slot、permission、chunk／work admissionを一括確認する。epoch別handle capは
有限なruntime policyとし、b5 candidateで暫定値と上限fixtureを固定して、b8実装後・API freeze前に本較正する。slotを予約できない
場合は`entity_capacity_exhausted`で終了し、副作用を起こさない。spawn失敗時は予約を解放する。
disconnect／reconnect、remove成功、外部dimension移動でhandleを失効させる。成功した`entity.setPose`による
dimension移動ではissued dimensionを更新する。

Paper上でremoved／unloaded／dimension-changedをどこまで安定して判別できるかは実装試験で確認し、判別不能な
状態を推測でreasonへ割り当てない。

### 10.3 Dispatcherとavailability admission

dispatcherは位置配列だけを前提にせず、b6のsignと後続のdirection／entity lifecycle／typed particleまで有限なstructured JSON paramsを
検証済みDTOとしてhandlerへ渡せる構造にする。permission、handle capacity、入力byte、chunk走査、work量を
副作用前に検証する。

同じdispatcher境界で、`world.setBlock`／`world.setBlocks`の`BlockSpec`と`world.getBlock`の
`BlockValue`を`{block_id,state}`の構造化DTOとして扱う。pluginはcatalog／稼働中registryを正本に、
短縮vanilla IDの補完、state property／value検証、部分stateからの新規block data生成、get時の完全修飾IDと
full state正準化を一度だけ所有する。旧`block_state_ref`文字列をparseするprotocol 21経路とprotocol 22を
同じhandlerで自動判別せず、helloのprotocol major不一致で先に拒否する。

event DTO内のblockは同じ`BlockValue` codecを使う。id付きset成功resultは`null`とし、適用後の観察は
明示的なget系へ分ける。`world.getBlocks`は各軸10、
総数1000のadmissionをworld access前に行い、min／max正規化後にx→y→z（z最速）で走査する。
`world.getBlockWithData`はregistryへ載せない。JSON numberは十進値としてscale非依存でcatalogと比較し、
原因fieldを一意に示せる`invalid_params`だけに任意の`data.path`を付ける（`2026-08-19-03`）。

spawn系はprotocol 22でもハードフォーク前からの座標先行順を維持する。`world.spawnParticle`は
`[x,y,z,offset_x,offset_y,offset_z,particle,speed,count,(force)]`の9／10 paramsとし、force省略時は
`true`とする。`world.spawnEntity`はexact `[x,y,z,entity]`とする。いずれも連続座標を表示桁へ事前roundせず、
canonical ID、型、値域、permission、capacity、chunk／work admissionを副作用前に検証する。未知entityを
`minecraft:cow`等へfallbackしない。particle-first／entity-firstを型で自動判別する経路やunion handlerを
作らない（`2026-08-21-01`）。

particle実装は`2026-08-29-02`に従い三段階で移す。b7 Stage 1は同じ検証済みDTOとwire意味論のまま、Paper側の
実行だけを`ParticleBuilder`へ置換する。receiver、source、data、既定値、result／errorをこのrefactorで変えず、
1.21.11／26.2の双方で既存particle描画を確認する。b8 Stage 2で初めてreceiver選択と有限typed dataをcontractし、
明示receiverへ絞る場合はplayerのvanish／visibilityを壊さない`source`の扱いも実装試験する。b9 Stage 3はb8と
同じspecを使うbounded batchだけを候補とし、builder再利用をwire batchやpacket削減と同義にしない。
`2026-09-30-03`によりStage 3は初回stable後の候補になった。26.xの対象は`2026-09-30-07`で26.2から26.3へ切り替え、
b8は1.21.11だけで出す。Paper 26.3がstableになっていれば、初回stableまでに同じcompatibility pulseを26.3で通す。
2026-10-13、Paper 26.3がstableになり、b10で1.21.11と26.3を対象にする（`2026-10-13-07`）。

`world.strikeLightning`はb7のdamage-capableなfull lightning methodとして扱う。旧候補
`world.strikeLightningEffect`はhandler、alias、fallbackへ入れない。params／identity／permission／range／rate／
workを副作用前に検証し、必要なchunkを最大1回load／generateした後、Paper
`World#strikeLightning(exactTarget)`をexactly once呼ぶ。返されたLightningStrikeをhandle化せず、通常returnは
`null`である。event cancellationを尊重し、例外は部分副作用の可能性を持つ`internal_error`として自動retryさせない。
damage、fire、rod、copper、entity変化、音／可視範囲、後続tickはserverが独自保証・rollbackしない
（DECISIONS `2026-09-01-01`、wire §5.8.2）。

このb7 surfaceとpermission snapshot／handle reason修正は
`main@3d5f710db97f4b14613f7e0abaafd535701d1906`へstrict fast-forward済みである。統合後mainのPaper
1.21.11全203件、Paper 26.2／Java 25対象61件がPASSし、生成JAR 222,951 bytes／SHA-256
`f08388cf393e02db1eb605e707dfaec890792e7a475de5a51caacbc940028ee9`はtargeted live PASS JARとbyte一致した。
これはsource統合とJAR再現の完了であり、tag／GitHub release／shared deploy完了を意味しない。

`backpressure`は副作用前の一時的拒否、`work_limit_exceeded`は入力縮小が必要な拒否、
`entity_capacity_exhausted`はhandle capacity拒否である。副作用開始後に結果を確定できない場合は
`internal_error`とし、spawn後のresponse喪失を含めclientへ自動retryを許さない。

#### 10.3.1 Connection FIFOとflush barrier

protocol 22／b5では、一つのconnectionで受理したcommandをboundedかつthread-safeなFIFOへ登録し、Paper
main threadで同じ順序に処理する。client APIの呼出開始時刻でなく、このFIFOへの登録順を受理順とする。
一時的backpressureで先頭commandを延期しても、後続`connection.flush`が追い越してはならない。queue飽和時に
notificationだけを黙って捨てず、保持不能ならconnectionを失敗させて後続flushも失敗させる。exact容量は実測と
fixtureで固定する。b5はfiniteであること、境界時の無言drop／追越し不在、candidateの暫定値を閉じ、最適容量の
load較正はb8実装後・API freeze前に行う。

`connection.flush`はauthenticated hello後、integer id、exact `params: []`のrequestとして受理する。
build origin／construction permissionは不要で、work budgetを消費しない。同じconnection epochで先に登録された
commandが成功または拒否の終端へ到達した後、`result:null`を返す。permanentなvalidation／permission／work-limit
拒否も終端だが、その個別errorをflushへ集約しない。

処理完了はMcRemote handlerと必要なPaper API呼出しの完了までであり、chunk永続保存、client描画、後続tickの
物理収束を含まない。既存の出力queueを吐いて切断するclose-after-flushと、このcommand barrierを同一視しない。
idなし`connection.flush`はresponseを持たず、呼出元へ完了保証を与えない。

`world.getHeight`のcolumn走査、nearby entityのradius／件数／chunk走査、particle count、sign更新は
§8のper-session／player／global work budgetへ計上する。`world.setSign`は全入力検証後に変更し、
更新失敗時の完全rollback方法をPaper実装で実証する。

### 10.4 連続座標・角度の正準化

artifact b5から、Minecraft由来の連続位置を小数第3位、yaw／pitchを小数第2位へ十進`HALF_UP`で
正準化する（DECISIONS `2026-08-19-01`、wire §5.0.1）。pluginが唯一の正準化ownerとなり、handlerごと、
Python／Scratchごとに丸めを重ねない。

- 入力はfinite／pitch値域を副作用前に検査するが、位置とyawを表示桁へ丸めてから適用しない。
- player／entityのset成功resultは入力echoでなく、適用後のPaper stateを再取得して正準化する。
- yawは`[-180,180)`へnormalize→小数第2位へround→境界再normalizeの順とする。
- pitch範囲外はclampせず`invalid_params`とし、Minecraft状態を変更しない。
- `-0`はJSON生成前に`0`へ直す。
- projectile hitの連続位置はevent capture時に正準化し、ring投入後は変更しない。
- integer fieldとmethod固有scalarへ共通rounding helperを誤適用しない。

tie、負値、yaw境界、pitch両端、負のゼロ、set後再取得、event captureをplugin fixtureで固定する。

### 10.5 実装・検証の停止線

`world.getHeight`候補は搬送元worktreeでunit 26件、Gradle build、diff checkまで合格したが未commitである。
event listener、ring、handle、spawn、Paper状態reason、sign rollbackは未実装・未実証であり、設計確定を
到達証拠へ読み替えない。plugin fixture完了と、Python／Scratch／WireScopeを含むcompatibility setおよび
real-browser E2Eを別gateとして扱う。

## 11. 座標・時刻HUD（`2026-10-13-01`、初版は`2026-11-07-01`）

McRemoteが、Minecraftの画面の上部に1行で、座標、方位、時刻を表示する。初版は`2321.1.0`。protocolは変えない
（`23.2.1`）。初版の表示と操作は、human ownerが設計と確認を繰り返して確定した（`2026-11-07-01`）。

### 11.1 表示

playerごとに、BossBarを1本使う。配置は標準の画面上部で、actionbarとchatは使わない。更新はmain threadで10 tickごと。

```text
絶対X Y Z / 相対X Y Z / #北東# / 12340 / 12:34
```

- 対象の点：既定は足元（足の位置を含むブロック。立っている床ではない）。照準に切り替えると、16ブロック以内で
  照準が当たったブロックを対象にする（ブロックの形を考える）。液体とentityは対象にしない。照準が外れても、足元へは戻さない
- 絶対：対象の点の各軸をfloorした整数。`player.getPos`の連続座標は変えない
- 相対：対象の点のブロック座標から、表示している接続の建築原点のブロック座標を、全軸で引く。接続が無いとき、原点が無い
  とき、またはplayerのいるworldが原点のworldと違うときは、相対だけを`[ - - - ]`にする
- 照準が当たらないとき：絶対は`[-]`。相対は、原点があれば`[-]`、無ければ`[ - - - ]`。方位と時刻は表示を続ける
- 方位：水平の視線から8方位で出す。clientの言語がjaなら北〜北西、それ以外はN〜NW。`#`だけを太字にする。色相は視線の
  向きから連続的に決める（北0°→東90°→南180°→西270°）
- 時刻：playerのいるworldの時刻。tickは0〜23990で、10の単位に切り捨てる。その右に24時間の時計（hh:mm）を出す。
  0 tickは06:00に当たる。`/time`、睡眠、昼夜の停止に従う
- 色：`config.yml`の`hud.colors`で、HSBで指定する。絶対はH40、相対はH320。照準はS90、足元はS40。起動のときに読む

### 11.2 表示する接続

候補は、そのplayerに束縛され、helloを終えて、まだ終わっていない接続。初版は、受け付けた順の先頭の1本だけを表示する。

| 契機 | 表示する接続 |
| --- | --- |
| まだ選んでいない | 受け付けた順の先頭 |
| 2本目が加わる、2本目で操作する | 変えない |
| 表示している接続が切れた | 残りの、受け付けた順の先頭 |
| 再接続 | 新しい接続として末尾に加わる |

WireScope IDは表示しない。McRemoteにはIDを知る経路が無く、初版では見分ける対象も無い（`2026-11-07-01`）。

### 11.3 操作

`/mcremote`の短縮形として`/mcr`を入れる。HUD以外のcommandも`/mcr`で使え、権限は同じ。
commandはMinecraftの作法に従い、値は下の表のとおりにする。`/mcr hud status`も、状態を`on`／`off`で表示する
（`2026-11-07-01`④）。

| command | 動作 |
| --- | --- |
| `/mcr hud on`／`off` | 本人の表示 |
| `/mcr hud legs`／`target` | 足元／照準。非表示なら非表示のまま |
| `/mcr hud toggle` | 足元と照準の切り替え |
| `/mcr hud toggle-on-swap on`／`off` | オフハンド交換で切り替えるかどうか（本人、参加中だけ） |
| `/mcr hud status` | 状態の表示 |

オフハンド交換（標準のF）での切り替えは、配布の既定で有効（`hud.toggle_on_swap: true`）。HUDを表示していて、本人の
切り替えが`on`のときだけ、交換を取り消して足元と照準を切り替える。Shiftは要らない。ほかのpluginが取り消した交換は
扱わない。

本人の設定（表示するか、足元か照準か、交換で切り替えるか）はメモリだけで持ち、退出とサーバーの再起動で初期値に戻る。
`hud.enabled: false`で、HUD全体を止める。HUDのための権限のnodeは無い。

### 11.4 後続

- HUDを接続に結びつけるか、playerごとの原点で持つか（NOTES 2026-11-07）。複数の接続の対応とQuick Actionsを試作するときに、試して決める
- 複数の接続の対応と、WireScope IDの表示。Quick Actions（Gキー）と一緒に入れる（`2026-11-07-01`）
- HUDのAPIと、WireScope IDを取得するAPI（protocolの変更、`2400`の範囲を決めるとき）
- 接続ごとの表示の設定、WireScopeを開くクリックリンク（ボスバーは押せない。リンクに観察の権限を含めない）
- 座標のコピー、A点とB点の記録、ブロックの情報のコピー、個人の設定の保存（protocolを変えない案。human ownerがMcRemote担当と
  次に試作する）
- ゲーム内でIDを指定して表示する接続を選ぶ操作が欲しくなったら、`2026-08-12-03`の「検索のキーに使わない」の文言を
  見直す（選べるのが本人の認証済みの接続だけで、観察の権限を与えないなら、主旨は損なわれない）

## 12. playerに見せる文の言語（`2026-11-12-02`）

McRemoteがplayerに見せる文（chat、commandの返事、BossBarなど）は、clientのlocaleのlanguageが`ja`なら日本語、それ以外は英語で
出す。HUDの方位（11.1）と同じ規則で、McRemote PR #17（`cdafcfd`）から。protocolは変えない。

- localeがまだ取れない、または空のときは英語にする。応答のたびにlocaleを読み、言語を保存しないので、接続中に言語を変えると、
  次の応答から変わる。HUDの方位は、いつもどおり10 tickごとの更新で変わる
- 日本語と英語を併記しない。日本語の文は前からの表現を使う。前は英語だけだった管理の案内（credentialのstatus、bootstrap、
  resetなど）にも、日本語の文がある
- 訳さないもの：command名、引数（`on`／`off`など）、UUID、code、healthの値などの識別子。playerが書いたchatと看板は原文のまま。
  例外のdetailなどの診断の値は原文のまま、外側の案内の文だけを切り替える
- 対象にしないもの：serverのconsoleとlog。consoleへの管理の応答は英語のまま
- 静的なmetadata（`plugin.yml`のpluginとcommandの説明、usage）は、viewerごとに言語を選べないので、製品名と構文だけにする
- 統合版（Geyser）：sourceの上では、clientの言語をJava版のlocaleとして渡している（GeyserMC/Geyser `c8758b8`の`GeyserSession`）。
  実機ではまだ確かめていない

## 13. 運用ログ・抗洪水対策・動的診断スイッチ（`2026-12-14-02`）

wire仕様を変えず、通常運用の静音化とボット／ループ暴走によるログ洪水防止、荒らし追跡の帰属記録、調査時の動的診断を両立させるため、McRemote `2400.3.0`（PR #24、`89032e1`）から以下を採る。

- **通常運用ログの静音化と集約**：スレッド起動（`Starting input thread!`等）、`PermissionManager instance`、毎接続の`Fallback: always allowing`、未認証切断、dead code由来の退出ログ、およびclient起因のAPIパラメーター誤り・`method_not_found`・不正JSON-RPC行・通常時の`hello`前個別WARNを廃止し、30秒ごとおよび終了時のサマリ（`Pre-hello/input rejections`）へ集約する。既存の`ConnectionLimitStats`の固定10種enumは増やさない（§8.3）
- **サニタイズと`chat.post`帰属ログ**：client由来の文字列はすべて`mcrs_`／`mcrl_`トークン除去（`[REDACTED_TOKEN]`）、改行・制御文字・ANSIエスケープ、および長さ制限を通してからログへ出す。`chat.post`はゲーム内broadcast動作を変えず、10秒あたり最大5件のレート制限つきで`[chat.post]`送信元（`session=<epoch8>`、`remote=<ip>:<port>`、`player=<name>(<uuid>)`）をサーバーログへ残す
- **インメモリ動的診断スイッチ（`/mcremote log`／`/mcr log`）**：
  - 権限は`mcremote.admin`（コンソール、DiscordSRVコンソール連携、OP player）に限定する
  - `config.yml`へは保存せず、サーバー起動時は常に`OFF`とする
  - `/mcr log on [1-1440]`（分省略時は`120`分で自動`OFF`）、`/mcr log off`、`/mcr log status`を提供する
  - `ON`の間だけ、一時圧力（`backpressure`）を除く認証済みRPCエラーと`hello`前拒否・不正行の詳細を10秒あたり5件までのレート制限つきで`[diag]`（`session`／`remote`／`player(uuid)`相関つき）へ出力し、抑止件数は切断時等（`(suppressed_logs diag=... chat=... tick_warn=...)`）に出す
- **到達点**：`2400.3.0`候補 PR #24（`89032e1a53cdd6719add92419c7af2e1a73ec9ea`、JAR `mc-remote-2400.3.0.jar` `366,926` bytes SHA-256 `ee4d0d2dea013edced998a090735f5ab94d353023a4bac373a130c29570de2c6`）で隔離Paper `1.21.11` #132上のOFF時0行・ON時5件レート制限・自動OFF復帰・サニタイズを確認済み
