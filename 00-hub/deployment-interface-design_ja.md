# Scratch–Stack deployment interface 設計

> Scratch担当、Stack担当、OSS管理者が、相手componentの内部や過去のdeployment経緯を調べずに
> 作業できるための横断contract。
>
> 拘束は `2026-08-31-01`／`2026-09-04-04`／`2026-09-04-05`、Scratchが公開する機械可読schema／fixtureはscratch-editor、
> operator向けcommand／runbookはmc-remote-stackを正本とする。

## 1. 管理者から見える通常経路

通常経路の入口は、「b6セットをVPSへ」「b7セットをdevへケータリング型で」のような人間の依頼である。
Stack担当は、それまでのsessionと追加対話を使ってrelease、target、構築方式を確定し、次の順で完了まで進める。

```text
1. Backstage inventoryを確認する
2. 対象hostをread-only preflightする
3. preset／order／lockを確定する
4. applyする
5. doctorで確認する
```

物理host写像はBackstage、exact artifactはpreset／lock、構築方式はprofileやhostと独立して管理する。
分離した入力を完全自動resolverで推測することは要求しない。Stack担当が会話とinventoryの既知情報を
一つの論理desired stateであるorderへ具体化する。利用者が最初から`mc-remote.toml`を用意する必要はない。

Stack内部のvalidate、preset解決、artifact lock、render、起動は通常経路が引き受ける。新規deploymentか
既存deploymentの更新かもStackが判定し、通常経路へbootstrap専用手順とupdate専用手順を露出しない。

`doctor`は実際に配信・接続されている結果を確認する。render済みJSON、Compose、Bridge allowlistは
生成物であり、管理者が個別編集する入力ではない。

## 2. 責務境界

```text
Scratch image
  ├─ Scratch browser application
  ├─ McRemote extension / GUI
  ├─ image-owned product config
  ├─ deployment runtime configの読込contract
  └─ 接続fail-close

Stack
  ├─ operator order
  ├─ immutable presetの解決
  ├─ exact artifact lock
  ├─ Scratch runtime configの生成
  ├─ Bridge設定の生成
  ├─ apply
  └─ doctor
```

Scratch担当はStackのorder、preset、renderer、profileを調査しない。Stack担当はScratchのReact、VM、
extension、webpack実装を調査しない。両者の接続点は、Scratch担当が公開するcontract directoryだけである。

## 3. 設定は所有者ごとに二つへ分ける

### 3.1 Product config

Scratch imageが所有する完成済みfileである。

```text
/usr/share/nginx/html/mc-remote-product-config.json
```

```json
{
  "schema_version": 1,
  "homepage_url": "https://example.org/",
  "notices": [
    {
      "heading": "開発元からのお知らせ",
      "body": "..."
    }
  ]
}
```

ここには製品homepage、開発元Notice、showcase等のbuild固有Noticeを置く。client versionとsource identityは
compile-time identityおよびOCI metadataで管理し、このfileやruntime configへ重複させない。

Stackはproduct configを生成、mount、上書きしない。

### 3.2 Runtime config

deploymentが所有する完成済みfileである。Stackはorderから生成し、Scratch imageの次のpathへread-onlyで
mountする。

```text
/usr/share/nginx/html/mc-remote-runtime-config.json
```

```json
{
  "schema_version": 1,
  "connection_enabled": true,
  "bridge_url": "wss://bridge.example.org/",
  "default_sandbox": "minecraft.example.org",
  "connection_targets": [
    {
      "id": "classroom",
      "label": "Classroom",
      "sandbox": "minecraft.example.org"
    }
  ],
  "wirescope_url": "https://wirescope.example.org/",
  "notices": [
    {
      "heading": "授業のお知らせ",
      "body": "本日の利用時間は16時までです。"
    }
  ]
}
```

`wirescope_url`と`notices`は省略できる。Noticeの一項目は`heading`と`body`、任意の構造化
`link: {href, label}`を持てる。本文はplain textとし、任意HTMLを入力にしない。

`connection_enabled`は通常operatorが選ぶ項目ではなく、Stackの通常出力は`true`とする。ただし意図的に
接続を持たないshowcaseと、missing／invalid configを区別する内部guardとしてcontractには残す。

```text
connection_enabled=false
  → bridge_url、default_sandbox、connection_targetsを省略できる正常なdisabled状態

connection_enabled=true
  → bridge_url、default_sandbox、1件以上のconnection_targetsが必須
```

imageには特定deploymentへ接続しないdisabled runtime configを同梱できる。Stackによるmountはこのfile全体を
置換してよい。product情報は別fileなので失われない。

接続先ごとにhostとportを持つ形は`schema_version: 2`で、`default_target_id`と`{id, label, host, port}`の
`connection_targets`を持つ（§6、`2026-11-16-01`）。

`schema_version: 2`では任意のbooleanフィールドとして**`"lan_http_mode"`**（正本：`packages/scratch-gui/contracts/runtime-config/schema.json`、`2026-12-20-01`、[scratch-editor PR #46](https://github.com/Naohiro2g/scratch-editor/pull/46)）を持てる（`schema_version: 1`では未知フィールドとして拒否される）。既定（省略または`false`）では非loopbackの平文`ws:`／`http:` URLを拒否（fail closed）し、`https:`／`wss:`または`http:` loopbackページとloopback Bridge／WireScopeの組だけを受理する。`"lan_http_mode": true`かつScratchページ自体が`http:`で配信されているときに限り、同一`host`（`hostname:port`完全一致）のsame-origin `ws:` `bridge_url`（例：`ws://<host>/ws`による内部loopback Bridge中継）と、同一`hostname`・別ポートの`http:` `wirescope_url`（例：`http://<hostname>:8603/`、別オリジン分離と`MessageChannel` 1回限りgrant `2026-08-10-02`を維持）を受理する。`https:`ページ上では`"lan_http_mode": true`であっても平文`ws:`／`http:`を受理しない。

運用者告知はStackが配信先に応じて選ぶ（`2026-12-12-01`）。現行の公開運用では最新版とbetaで同じ告知を
使い、LTSには専用の告知を渡す。Stackの `lts-web@1` は任意の `[[notices]]` を受け、指定がなければ
共通告知を使う。リンク先には `/lts/#versions` のようなページ内アンカーを含められる。
先行配信は既存形式のまま日本語を渡す。[Stack PR #100](https://github.com/Naohiro2g/mc-remote-stack/pull/100)

### 3.3 Browserでの扱い

browserは二fileを別々に読み、第三のeffective config fileを生成しない。Notice UIは次の固定順で並べる。

```text
1. deployment / operator Notice
2. product Notice
```

runtime configがmissing、HTTP error、schema不正なら、Scratch Editorは起動したままMcRemote接続だけを
fail-closeし、設定異常を表示する。product configが読めない場合もEditorと正常なruntime接続は止めず、
product情報の異常を表示する。

二つのconfigと`index.html`は`no-store`相当、hash付きbundle assetは長期cache可とする。

お知らせのL10N導入後は、Scratchが自身の表示言語に応じて文面を選ぶ（`2026-12-12-01`）。
初期の文面は日本語が原文で、表示言語に対応する文面がないときは英語を使う。既存の単一言語の告知も引き続き
表示できるようにする。翻訳の入力・配信形式と、製品告知と運用者告知に同じ選択を適用できるかは後続の設計で扱う。

## 4. Scratchが公開するcontract directory

scratch-editorは次を一組で所有する。

```text
packages/scratch-gui/contracts/runtime-config/
├── schema.json
└── fixtures/
    ├── valid.json
    ├── disabled.json
    └── invalid/
```

schemaはnested objectを含め未知fieldを拒否する。fixture、loader test、container mount path、cache header testを
同じ変更で維持する。deployment runtime configはMinecraft Remote Protocolではないため、
`@mc-remote/protocol`へ入れない。

product configのschema／fixtureはScratch内部contractとして、隣接する次のdirectoryへ置く。

```text
packages/scratch-gui/contracts/product-config/
```

Stack担当への正式な入力は、Scratch GitHub Releaseへ添付された`manifest.json`と`contracts.tar.gz`（同等のcontracts
archiveを含む）である。manifestはrelease tag、source commit、role別artifact identity（Scratch／Bridge image
digest等）を一括で確定するため、Stack担当は個別項目を会話やhandoffテキストから聞き出さない（`2026-09-06-02`〜
`2026-09-06-04`）。

Stack担当はこのcontracts archive以外のScratch sourceからfieldを発掘しない。

正式なReleaseがまだ無い候補段階では、contract directoryを`git archive`またはGitHub Git Data APIで対象commitから
直接取得する経路を維持する。候補段階の参照を公式releaseの完了待ちでblockしない（`2026-09-06-02`）。

`manifest.json`は、各repoの固定workflowがそれを生成するrelease以降で利用できる。それ以前に公開済みのrelease
（b7以前）にはmanifestが無いため、artifact identityの正本は[release gate notes](release-gate-notes_ja.md)の
凍結済みexact setとする。

## 5. Stackのorder

通常orderの外形は次とする。

```toml
schema_version = 1
deployment = "school-a"
preset = "classroom@1"

[surfaces]
scratch_url = "https://scratch.example.org/"
bridge_url = "wss://bridge.example.org/"
wirescope_url = "https://wirescope.example.org/"

[[targets]]
id = "classroom"
label = "Classroom"
sandbox = "minecraft.example.org"
default = true

[[notices]]
heading = "授業のお知らせ"
body = "本日の利用時間は16時までです。"
```

`surfaces.wirescope_url`と`notices`は省略できる。surfaceはhostnameでなく完全URLを受け取るため、公開DNS、
LAN、private network、同一hostnameのport分離を別schemaへ分けない。

operatorに通常指定させない値はpresetが所有する。

- component versionとimage digest
- renderer revision
- container topologyと内部port
- volumeとcomponent固有の配置
- channel、exposure、purpose等の内部分類

presetは名前付きのimmutable revisionであり、movingな`latest`や未固定branchを含めない。component単位overrideは
具体的な運用要求が現れるまで通常surfaceへ追加しない。

依頼に合うpresetが無い場合、Stack担当は人間が指定したrelease tagについて各component Releaseに添付された
`manifest.json`から確定したcomponent／artifact setと構築方式から新しいimmutable presetを作成して進める。これは
Stack担当がcomponent候補を独自選定するという意味ではない。実際に使うartifactのidentityをpreset／lockへ固定する。

## 6. 一つのtargetから導出する

targetはorderへ一度だけ書く。`default=true`は正確に一件とし、0件または複数件はorder errorにする。

Stackは同じtarget集合から次を生成する。

```text
Scratch runtime config
  connection_targets = [{id, label, sandbox}, ...]
  default_sandbox = default=trueのtargetのsandbox

Bridge config
  sandbox allowlist = targets[].sandbox
  upstream target = presetとtargetから導出
```

`sandbox`はtarget集合内で一意とする。Scratch用targetとBridge allowlistを別々に入力させない。

当面は`{id, label, sandbox}`を維持する。browser selector、gameplay address、Bridge upstreamを別modelへ
分解するのは、現行modelで表現できない実deploymentが現れた場合の別判断とする。

同じhostの別port（通常方式）がそれにあたり、`2026-10-24-06`で、接続先ごとに`id`、`label`、`host`、`port`を持ち、
Bridgeが`id`から`{host, port}`を引く対応表を持つ方針にした。入力の形は`2026-11-16-01`で決めた。Bridgeが読む一覧は
`connection-targets.json`（toolingの`schemas/connection-targets-v1.schema.json`）、`?sandbox=`の値は`id`、Scratchのruntime
configは`schema_version: 2`。最初に出すのは`2321.2`（`2026-11-17-01`）で、それまでの公開は`{id, label, sandbox}`と共通portのまま。

### 6.1 配置topologyとbrowser TLS

同じrelease setでも、Scratch／BridgeとMinecraft／McRemoteを置く場所により、証明書の要否と運用負担が変わる。
次の三形を既知のtopologyとして扱い、毎回ゼロから選択肢を調査しない。

| topology | Scratch／Bridge | Minecraft／McRemote | browser transport |
| --- | --- | --- | --- |
| 通常dev | 開発者workstationのloopback | LAN内server host | server hostの証明書は不要。HTTP loopback pageからWS loopback Bridgeへ接続する開発用例外を使う |
| 一体型 | deployment host | 同じdeployment host | 明示profile内のHTTP＋same-origin WS簡易mode、または信頼済みHTTPS／WSSを選ぶ |
| Web edge／Sandbox分離型 | Internet到達可能なedge host | 外部のMinecraft host | edgeでHTTPS／WSSを終端し、BridgeからMcRemoteへTCP接続する |

ケータリング型はpreset、order、lock、artifactを用いる構築方式であり、上表のtopology名ではない。通常dev、一体型、
Web edge／Sandbox分離型のいずれも、対応profileとartifactがあればケータリング型で構築できる。

一体型をprivate network／教室だけで使う場合は、次の二本立てからbrowser transportを選ぶ（Caddy等のinternal CAで自前ルート証明書を発行し各PC／tabletへ信頼配布する方式は、MDM管理下の学校iPad／Chromebook等で導入できず教室規模の手動運用にも耐えないため選択肢から外した、`2026-12-20-01`）。

- **証明書なしの明示LAN簡易mode（HTTP＋same-origin WS）**：`Scratch LANパッケージ`の「LANに公開」ON時（`2026-12-20-01`）や`classroom-all-in-one`等の明示profileに限り、`runtime-config`（`schema_version: 2`）の`"lan_http_mode": true`を有効にしてHTTP配信＋同一`host`の`/ws`中継（same-origin WS）＋同一`hostname`別ポートのHTTP独立WireScopeを使う。証明書作業やInternet接続なしにiPad／Chromebook等から利用できる一方、平文`http://<LAN-IP>`（非Secure Context）となるため、カメラ・マイク・音声認識、`storage.persist()`、File System Access API等のsecure-context必須機能が制限されることをランチャー等で利用者へ明示する（カタログSHA-256検証は純JSフォールバックで維持する。なおb7〜`2400.2.0`以前のScratchはこのフラグを持たないため非loopback平文WSを受理しない）。
- **公開DNS名と正規public CA証明書（標準ケータリングPC等のHTTPS／WSS）**：Secure Contextを含むフル機能が必要な場合は公開CA証明書を使う。学校・閉域LANへ持ち込む標準ケータリングPCでは、学校環境外でACME DNS-01等により正規証明書を事前取得・更新し、専用AP＋ローカルDNSと組み合わせてHTTPS／WSSを配信する（Internet到達がある環境でのACME HTTP-01 validationにはTCP/80、公開HTTPS surfaceの提供には別にTCP/443への到達が必要。DNS-01等を使う場合はDNS provider、credential、Caddy buildを別途確定する）。

通常devはこの問題をserver側で解いているのではない。Scratch browserとBridgeをworkstationのloopbackへ置き、
Minecraft／McRemoteだけをLAN serverへ置くため、server hostにWeb証明書を配備しない。

Web edge／Sandbox分離型では、Bridge allowlistをorderのtarget集合と完全一致させ、外部McRemote portへの到達性、
認証強制を必須とする。初期presetがtarget一件だけを扱う場合は、そのpresetの制約として明示する。backendが対応する
場合はMcRemote portの接続元をedge hostへ制限する。現行contractでは
browser→edgeだけをTLSで保護し、edge→McRemoteの平文TCPは採用時に明示して受容するresidual riskである。
source制限を提供しないmanaged game hostをbackendに使う場合も、この制約と認証強制を確認した条件付きtopologyとして
扱える。

channelとexposureは`2026-07-23-01`どおり独立であり、`alpha`／`dev`というchannel名から公開／非公開を導出しない。
非公開規定を持つenvironmentを公開するには、orderへ`exposure=public`を明示し、human ownerの公開承認をapply入力として
記録し、profile／purpose／security policyとのcross-field validationを通す。compact deployment interface v1は
exposureと公開承認をまだorder／lockへ表現しないため、この組合せを許可せず、対応schemaとvalidationの実装まで
public `alpha`／`dev` applyをfail closedとする。

最初の`classroom@1`縦sliceは同一Compose network内へMinecraftを置く一体型である。Web edge／Sandbox分離型は
利用可能な設計選択肢だが、Stackが対応profile／presetと外部到達を検査するdoctorを実装するまでは、既存presetへ
hostnameだけを差し替えて適用しない。

## 7. Stackのrender、apply、doctor

Stackの意味は次の一文で表す。

> immutableなpresetと一つのoperator orderから、exact artifact setとcomponent設定を生成し、環境を起動して
> 実際の到達性を確認するdeployment tool。

rendererはpresetごとに全体を複製せず、共通pipelineをpreset dataとorderで駆動する。解決したartifactとimageは
identity／digestでlockする。

通常commandは次の二つである。

```text
apply <mc-remote.toml>
doctor <deployment>
```

`apply`はdeploymentの有無からcreate／updateを判定し、通常利用者へ別のbootstrap／update手順を要求しない。
同じorder、preset revision、artifact setは意味的に同じcomponent設定を生成する。timestampや絶対pathまでの
byte一致は要求しない。

`apply`前のread-only preflightは、同名Compose projectだけでなく、host-native process、別Compose project、
対象topologyが使用する全TCP／UDP portのlistenerと所有者を確認する。対象deploymentと衝突しない無関係なserviceを
停止することは通常経路の前提にしない。

Minecraft releaseの後退拒否は、既存worldを引き継ぐupdateで旧versionへ戻そうとする場合に適用する。独立した
新規deploymentや新規worldは、同じhost上に新しいidentityと非衝突資源で作る限り、この拒否の対象にしない。

`doctor`は最低限、次を実環境から確認する。

- Scratch URLが応答する
- 配信runtime configがScratch schemaを満たす
- Scratch target集合とBridge allowlistが一致する
- default targetが一件存在する
- BridgeからMcRemoteへ到達できる
- McRemote認証が通常既定のenforcement ONで動作する

## 8. 担当別実装境界

### Scratch担当

この文書、repo固有指示、Scratch側contractだけを読む。Stack repoは調査しない。

実装するもの:

1. product configとruntime configの分離
2. 二fileの独立読込と固定Notice順
3. schema／fixture／loader test
4. missing／invalid時のEditor継続と接続fail-close
5. mount pathとcache header
6. showcaseのdisabled runtime configとproduct Noticeへの移行
7. merge用entrypoint、`jq`、environment matrixを持たないScratch image
8. CIでのimage build
9. Stackへのcontract handoff

完了条件:

- runtime configを全面置換してもproduct Noticeとhomepageが残る
- operator Noticeがproduct Noticeより先に表示される
- 片方または両方のconfig異常でもEditor自体は起動する
- invalid runtime configではtoken読出しとWebSocket生成へ進まない
- valid runtime configでは指定targetへ接続できる
- nested unknown fieldをtestで拒否する
- deployment hostnameやsecretをimageへ焼かない
- container内merge機構がない
- unit／deterministic testとimage buildがPASSする

### Stack担当

この文書、repo固有指示、Scratchから返されたcontract handoffだけを読む。contract directory以外のScratch sourceは
調査しない。

実装するもの:

1. 一つの`mc-remote.toml`
2. 最小preset一件
3. 一つのtarget集合からScratch configとBridge allowlistを生成
4. Scratch schemaによるrender validation
5. runtime configだけのread-only mount
6. preset dataで駆動する共通renderer
7. create／updateを隠蔽する通常`apply`
8. 最小`doctor`
9. exact image lock
10. operator向けREADMEを「一file・apply・doctor」から始める

完了条件:

- target入力がorder内の一箇所だけにある
- runtime configがScratch schemaを通る
- Stackがproduct config、product Notice、release identityを生成しない
- 一つのorderと`apply`で最小環境を起動できる
- 管理者がrender済みfileを編集しない
- preset追加のためrenderer全体を複製しない
- unit／deterministic testがPASSする

## 9. 最初の縦slice

最初に次だけを通す。

- preset一件
- target一件
- operator Notice 0件または1件
- Scratch image
- Bridge image
- 現在利用可能なMinecraft／Paper＋McRemote配置
- optionalな既存WireScope URL

横断確認は、exact artifact setで`apply`し、Scratch表示、Notice順、pairing／認証、block write／read、doctorを
確認する。

## 10. 今回作らないもの

- product defaults＋overlay＋effective configの三層merge
- environment入力とfile入力の二経路
- Noticeのinherit／prepend／append／replace
- WireScope OCI image
- McRemote専用server image
- managed／external／host-native mode taxonomy
- target modelの先行再設計
- backup、restore、credential lifecycleの再設計
- component単位overrideの一般公開
- 多地点doctor分類
- 新しいSBOM／provenance体系

これらを将来禁止するのではない。最初のdeployment interfaceを成立させる条件にしない。
