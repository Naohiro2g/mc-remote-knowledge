# 用語集（terms-glossary）

このプロジェクトの**正典語（canonical terms）の唯一の置き場**。サーフェス（claude.ai / Claude Code）やセッションを跨いで用語が発散する（同じ概念に別の語を当てる）ドリフトを、語を1箇所に pin して抑える。`protocol.json` をクライアントへ投影するのと同じ構図＝正本に置き、各所はここを読む。

- **薄く保つ**：実際に再発し、サーフェス跨ぎで誤解を生む語だけ載せる。網羅は目的でない（陳腐化する）。判定は @import 規律と同じリトマス（`CLAUDE.md`）。
- **発散を見つけたら直す**：別の語が使われていたらここの正典語に寄せる。新概念を鋳造したらここに足す。
- 種まき出典＝セッション・ループ再設計（`2026-06-23-01`）。SSOT 機構としての本格運用は NOTES の起案（用語集 SSOT 化）で継続検討。

## Deployment 構成 / 食事語彙

食事語は認知入口に限らず、判断履歴・比較・言語化に用いる系術語である。各語を技術的実体へ明示的に写像し、いつでも実体を確認できるようにする。`apply` / `restore` / `stop` / `delete` / `resolve` / `render` 等の状態変更操作は、意味の曖昧化を避けるため技術語を正準とする（`2026-07-23-01` / `2026-07-23-03` / `2026-07-23-06`）。

| 正典表記 | 技術的な意味 | ドリフト注意 |
| --- | --- | --- |
| 献立（preset） | 名前と immutable な revision を持つ、検証済み component 構成の宣言。revision は moving selector を含まない | お品書き（一覧）や、exact deployment 全体を固定する lock と混同しない |
| お品書き（preset catalog） | preset registry から作る現在提供中の投影。machine keyは`preset_catalog`。deprecation / EOL、supported profile、deployment requirements / constraints 等を含む | Minecraft resource catalogや、immutableな全識別空間と混同しない |
| preset registry（献立帳） | immutable な base preset revision 群の identity 源。machine keyは`preset_registry` | Minecraft server registry、package registry、現在提供中だけを示すpreset catalog、artifactを置く冷凍庫と混同しない |
| 注文票（order） | 一つの environment に対する human-owned な論理的 desired state | 物理ファイル粒度を含意しない |
| lock（固定結果） | profile / preset / override / resolver・rendering tool / source order を解決した、特定 deployment の secret 値と runtime-owned state を除く exact artifact resolution および non-secret render plan の rerun 源。secret 依存生成物は参照 identity までを固定し、実値注入後の bytes は lock 単独の再現保証に含めない | order、secret store、runtime backup の代わりにしない |
| おまかせ（recommendation） | 目的から preset を推薦する開始方法。説明・判断履歴では日本語系術語を使い、機械 token は英語とする | 具体的な CLI / API surface を用語定義へ焼き込まない |
| 冷凍庫（artifact store） | content-addressed な artifact 保管 | 過去 preset の identity 空間は preset registry（献立帳）であり、冷凍庫へ二重写像しない |
| venue | 外部管轄の作業現地。Scratch upstream contribution 等で、こちらが正本や運用を所有しない場所 | deployment instance の schema 名へ流用しない |
| Minecraft resource catalog | server registryから生成・配送・cacheするblock / entity / particle等の版依存リソース。wire fieldは`catalogHash` | deploymentのpreset catalogではない。protocol文脈の歴史的な無修飾`catalog`はこの意味で存続できるが、横断文書ではresource / presetを修飾する |

### ケータリング系（構築方式と持ち運ぶもの）

構築方式・論理状態・可搬 bytes・構築済み機器・物理一式を、一語で束ねずに5段へ切り分ける（`2026-07-25-04`）。教室に限らずレンタル VPS サーバー・home サーバーへ適用する。

| 正典表記 | 推奨英語投影 | 技術的な意味 | ドリフト注意 |
| --- | --- | --- | --- |
| ケータリング型 | catering-type deployment | preset ・ order ・ lock ・ artifact を使う構築方式 | 教室限定の意味で使わない。`2026-07-16-04` の「ケータリング作戦」は教室向けの導入戦略名で、本語は host を問わない方式 |
| 準備済み deployment | prepared deployment | resolve ・ fetch ・ render 済みの論理状態 | 起動中の runtime、backup、lock そのものと同一視しない |
| 配備バンドル | deployment bundle | tool、order / lock、artifact、manifest 等の可搬 bytes。ケータリング概念に属するが、方式に依らず配備一般へ使えるため catering を冠さない | 準備済み deployment（論理状態）やケータリングキット（物理一式）と同一視しない |
| ケータリング PC | catering PC | 教室で server 役になる構築済み PC | 論理状態（準備済み deployment）や物理一式（ケータリングキット）と同一視しない |
| ケータリングキット | catering kit | 教室へ持ち込んで設営する物理一式。PC、AP、接続（USB または Ethernet ケーブル）、電源を含む | ケータリング PC 単体を指さない。AP topology を含むため AP を持たない home 構成には当てはまらない |

- 無修飾の `バンドル` / `bundle` は**配備バンドル**を指す既定とする。Gemini Notebook 取り込み用の生成投影（`2026-07-23-05`）は `Gemini Notebook 用ソースバンドル`（Gemini Notebook source bundle）と修飾し、Notebook 側の概念語である source に寄せる（`2026-07-25-04`）。

- `course` は curriculum / カリキュラム側の予約語とし、component 構成には使わない。
- `menu` は日本語と英語で指す対象が反転し得るため、schema / DECISIONS の正典語にしない。日常語としては使ってよい。
- deployment の schema / file / API / CLI に無修飾の `catalog` / `registry` を新設しない。CLI は `mcrctl preset list` / `mcrctl preset show` の preset namespace に置く。
- `サーバー` は computing / server-system 文脈（VPS、家サーバー、Games サーバー、Minecraft サーバー等）に予約し、飲食隠喩の役割に無修飾で使わない。給仕・ホール等の具体語と技術的実体の写像は、判断履歴で実際に使う段で確定する。

## Minecraft空間identity

| 正典表記 | 技術的な意味 | ドリフト注意 |
| --- | --- | --- |
| DimensionKey | protocol 22で建築先、player／entity所在、event発生先を識別する完全修飾`namespace:path`。plugin出力は`World#getKey()`由来 | Bukkit world folder名、`World#getName()`、Environment、Stackのworld identityと同一視しない |
| DimensionRef | DimensionKey、または`minecraft` namespaceだけを省略した入力path。省略時だけ`minecraft:`を補完する | `world`／`normal`／`nether`／`end`等のaliasを増やさない。一般namespaceを標準3dimensionだけのenumへ閉じない |
| build context | connection／stream単位の現在DimensionKeyとabsolute originの組`{dimension,origin}` | helloの初期snapshot、client入力alias、build execution modeと混同しない |
| Minecraft world | Bukkit `World` object、保存directory／volume、生成済みworld data等、実空間または永続対象 | wire上のdimension identity field名へ使わない。`world.*`操作namespaceと`world_constants`はidentityではないため存続する |

## resource ID

| 正典表記 | 技術的な意味 | ドリフト注意 |
| --- | --- | --- |
| resource ID | block、dimension、particle、entity、sound等のMinecraft registryのID。入力はコロンが無ければ`minecraft:`を補い、コロンがあれば完全修飾の正準形を求める。出力は常に完全修飾（wire §5.0.2、`2026-09-30-06`） | 種類ごとに補い方を書き直さない。新しい種別も個別に決めない限りwire §5.0.2に従う |
| canonical（ID・値の文脈） | 出力の正準形。IDでは完全修飾の`namespace:path`を指す（`2026-06-27-02`の「出力canonical-full」） | 入力を指定するときに「canonical ID」と書かない。「未知のIDをfallbackしない」の意味で使うと、無印の拒否と読み違える（`2026-09-30-06`の根本原因） |

protocol 21／b4以前の`build.setWorld`、`world` field、短縮値は履歴語彙であり、protocol 22の現行surfaceへ
aliasとして持ち込まない（`2026-08-22-02`）。

## Client成果物と公開面

言語別成果物、利用者へ見せるprogramming面、registry上の配布単位を一語へ畳まない
（`2026-08-29-03`）。

| 正典表記 | 技術的な意味 | ドリフト注意 |
| --- | --- | --- |
| Client Library | Python、Java、一般用途TypeScript、C#等で、application／ユーザーcodeからMinecraft Remote Protocolを利用するための言語別library成果物 | 横断成果物を無修飾の`API`、`module`、`SDK`で呼ばない。repository名、distribution／package名、namespace／import名が同じ文字列であることを含意しない |
| Client API | Client Libraryがconstructors、methods、types、errors等として利用者へ公開するprogramming面。既存の「機能実現の位置と昇格モデル」におけるclient API層は、Scratch extensionのblock等、library以外のclient surfaceも含む位置語 | 成果物であるClient Library、wire上のProtocol contract／method集合と同一視しない。既存の`Client-API`は歴史的な表記変種であり、新規文書ではhyphenなしの`Client API`へ寄せる |
| SDK | 将来、Client Libraryにtool、sample、generator等を加えたより広い配布単位が必要になった場合の予約語 | Client Library単体の同義語や、現存する製品名として使わない |

Scratch ClientはTypeScript／JavaScriptで実装されていても、Scratch forkへ焼き込まれる独立したclient surfaceであり、
一般用途のTypeScript Client Libraryとは別成果物である。`Minecraft Remote for TypeScript`や
`@mc-remote/client`からScratch extensionへの依存を自動的に導かない。

公開の面では、channelの`beta`を「先行環境」、そこで動く版を「先行版」と呼ぶ（`2026-10-24-04`）。12月1日からは、接尾辞の無い名前の環境を「最新版」、
`-lts`の名前の環境を「LTS」と呼び、「先行環境」と「先行版」は使わなくなる（`2026-11-16-05`）。rcの版は「最新版候補」と呼ぶ
（`2026-11-21-02`）。

| 正典表記 | 技術的な意味 | ドリフト注意 |
| --- | --- | --- |
| 先行環境 | 12月1日から使わない（`2026-11-16-05`）。channel `beta`の公開の呼び方。今のhost名は`sb-beta`、`scratch-beta`、`wirescope-beta`。新しい要素とともに不安定な要素も持ち込む、ベータテストの場所で、多少の不具合は容認する（human owner 2026-10-24） | 版の接尾辞`bN`（beta版）と同じものにしない |
| 先行版 | 12月1日から使わない（`2026-11-16-05`）。先行環境が出す版。安定版と同じか、それより進んだ版（`2026-10-24-03`）。それより新しいbetaが無い間は安定版と同じ | beta版（`bN`）とは限らない |
| 最新版 | 接尾辞の無い名前（`sb`、`scratch`、`wirescope`、`dotnet-sb`、`unity-app`）の環境と、そこで動く版（`2026-11-16-05`、名前は`2026-11-28-02`）。英語ではCurrent（`2026-11-21-02`） | 版の段階（rc、`bN`の付かない版）の呼び方と同じものにしない |
| LTS | `-lts`の名前（`sb-lts`、`scratch-lts`、`wirescope-lts`、`dotnet-sb-lts`、`unity-app-lts`）の環境と、そこで動く版。最新版と同じか、前の版（`2026-11-16-05`、名前は`2026-11-28-02`）。6か月ごと（今の案は3月と9月）に出し、2つまで。`-lts`の名前は新しい方を指す。続けるのはserverの側の直し（`2026-11-21-03`） | 教材の版と言い切らない（human ownerの近くの教材は最新版を使う） |
| 最新版候補 | rcの版の、公開の面での呼び方（`2026-11-21-02`） | 「最新版」と言い切らない。最新版の環境に出す前の候補 |

## 箱庭、参加アプリ、クライアント

マイクラリモコンは、箱庭、参加アプリ、クライアントの3層で呼ぶ（`2026-11-28-01`）。考え方の正本は
`00-hub/sandbox-layers-guide_ja.md`。

| 正典表記 | 技術的な意味 | ドリフト注意 |
| --- | --- | --- |
| 箱庭 | リモコン命令を受け付ける世界と、その状態を持つserverの層。英語ではSandbox。実装ごとに並べる（マイクラ箱庭、.NET箱庭、Python箱庭、Rust箱庭）。マイクラリモコンが公開しているものだけでなく、利用者が自分で立てたものも箱庭（自分のMinecraftのserverにMcRemoteを入れれば、マイクラ箱庭）。公式が公開しているものは「公式の箱庭」と呼ぶ（human owner 2026-11-30「箱庭に関しては、世界サーバー＋リモコン機能の認識に変える。今までは、公式の、好きに使って良い、公園の砂場、という意味だったが。なので、マイクラ箱庭、.NET箱庭、Rust箱庭をOSS利用者も自分で持つことになる。」「（公式が）公開しているものは「公開の箱庭」　「公式の箱庭」で。」） | 層の名前なので、1つの箱庭を指すときは名前で書く。「箱庭サーバー」だけで書かない。2026年11月までのホームページの「箱庭」は、公式の公開server（だれでも好きに使ってよい、公園の砂場）を指す。英語では公開サーバーを`Public Sandbox`／`Public Sandboxes`と書き、`Official Minecraft ...`は使わない（`2026-12-17-04`） |
| マイクラ箱庭 | Minecraftのserverに、McRemoteを入れた箱庭。公開は`sb`（最新版）と`sb-lts`（LTS）。接続先として言うときは「マイクラ箱庭サーバー」（`2026-11-25-01`） | この決定より前の記録の「箱庭サーバー」は、Minecraftの公開serverを指す（`2026-11-13-04`⑤） |
| .NET箱庭 | .NETで作った世界のserverに、リモコン命令を受ける機能を組み込んだ箱庭。公開は`dotnet-sb`（最新版、12月19日の`2400.3.0`からTCP `25585`、それ以前は`25586`）と`dotnet-sb-lts`（LTS、12月19日からTCP `25586`、それ以前は`25585`、`2026-12-17-01`）。接続先として言うときは「.NET箱庭サーバー」（`2026-11-28-02`） | 分けるまでは、Unity Webアプリと同じrepo `mc-remote-unity-sandbox`、image、containerに同居し、版も組の版（`2026-11-28-01`④）。helloの`server.name`は`mc-remote-unity-sandbox`のまま |
| Python箱庭 | Pythonで作った世界のserverに、リモコン命令を受ける機能を組み込んだ箱庭（既定は100×100×100、TCP `25525`、`2026-12-17-03`、39種類カタログ）。`Pyxelアプリ`と同じrepo `mc-remote-python-sandbox`に同居し、helloの`server.name`は`mc-remote-python-sandbox`（`2026-12-15-01`） | 規模を名前に固定しない（「Pythonミニ箱庭」「ミニ箱庭」「`pyxel-mini-sandbox`」は`2026-12-15-01`より前の仮称。一般向けのサイズ感として「盆栽サイズ」等と呼ぶのは可） |
| Rust箱庭 | Rustで作る箱庭。検討中（`2026-11-28-01`③）。既定TCPポートは`25535`を割り当て済み（`2026-12-17-03`） | `2026-11-27-01`の「serverもRustにするか」のこと |
| 参加アプリ | 箱庭に入って、描画、視点移動、歩行をするフロントエンドの層。ふつうは「アプリ」。英語ではApp（マイクラアプリ、Unity Webアプリ、Bevy Webアプリ、Pyxelアプリ。デスクトップ版は検討中） | 一般の呼び方の「クライアント」と呼ばない。Unity WebアプリとBevy Webアプリは`/ws/sync`でつなぎ、JSON-RPCのclientではない |
| Pyxelアプリ | Pyxelで作りローカルPCで動かす、`Python箱庭`同梱の参加アプリ（`2026-12-15-01`） | `Python箱庭`と同じrepo `mc-remote-python-sandbox`に同居する |
| Unity Webアプリ | Unityで作り、ブラウザで開く参加アプリ。公開は`https://unity-app.mc-remote.com/`（最新版）と`https://unity-app-lts.mc-remote.com/`（LTS）（`2026-11-28-02`） | 前の記録の「Unity Web」 |
| Bevy Webアプリ | Bevyで作り、ブラウザで開く参加アプリ。手元で実験している（`2026-11-27-01`）。repoは`mc-remote-bevy-app`（`2026-11-28-03`） | 前の記録の「Bevy Web」と「Bevy箱庭」。Bevyで作ったゲームからblockを送る使い方は、クライアント（Rust Client Library）の側 |
| クライアント | 建築コードを実行して箱庭へ命令を送る層。Client Libraryと、その実行環境（Scratch、Python、Rust、Java、TypeScript、C#など）。英語ではClient | この語はこの層だけに使う（`2026-11-28-01`①） |
| mc-remote〜 | 「マイクラリモコンの〜」という形容。mc-remoteプラグインはMcRemote。mc-remoteサーバーはリモコン命令を受ける機能で、マイクラ箱庭ではMcRemoteが担い、.NET箱庭ではserverに組み込まれている（`2026-11-28-01`②） | 製品やrepoの名前と取り違えない |
| Unity箱庭 | `2026-11-28-01`より前の呼び方。.NET箱庭とUnity Webアプリの組を指す。「Unity箱庭のserver」は.NET箱庭のserver、「Unity箱庭サーバー」は.NET箱庭サーバー（`2026-11-28-01`④） | 新しく書くところでは使わない。前の記録は書き換えない。公開の旧名`unity-sb`と`unity-sb-lts`は、CNAMEで新しい名前へ向ける（`2026-11-28-02`③） |

## WireScope roles

WireScopeでは、実装processや物理hostでなく、観察データ経路上の責務をsource／station／browserの三役で表す
（`2026-08-10-02`）。

| 正典表記 | 技術的な意味 | ドリフト注意 |
| --- | --- | --- |
| WireScope source | McRemote通信を観察し、generation-side allowlist済みのobserver dataを自targetとして差し出すrole | observer dataのpublishとMinecraft command能力を同一視しない |
| WireScope station | あるdeploymentでapp artifact提供、source ingress、target／observer session broker、browser endpoint、有限buffer roleを組み合わせる論理runtime境界 | 物理PC、単一process、source transport、artifact registryと同一視しない。正典表記は英字とし、無修飾の「ステーション」を別名として増やさない |
| WireScope browser | attach capabilityで許可されたtarget／streamをread-only表示するobserver tab／window | sourceやMinecraft control主体へ昇格させない |
| WireScope browser surface | 利用者が共通WireScope appを開くbrowser endpoint。公式public canonical hostnameは`wirescope[-channel].mc-remote.com` | station process、source ingress、source kind、物理host、artifact versionと同一視しない |

roleはdeploymentごとに同じprocessへ融合または複数processへ分離できる。`source`、`station`、`browser`という
短い表記はWireScope文脈内でのみ上記の意味に使う。

| 正典表記 | 技術的な意味 | ドリフト注意 |
| --- | --- | --- |
| station attach protocol | WireScope browserがdeployment内のstationへattach codeを提示し、read-only observer sessionを得るversioned contract | Minecraft pairing、Scratch handoff、source ingressと同一視しない |
| browser source handoff | browser-based source appから別originのWireScope browserへ、登録済みsource profileと`MessageChannel`でobserver targetを引き渡す経路 | 公開source registration、station attach、backend source ingress、Minecraft controlと同一視しない |
| source ingress | WireScope sourceがgeneration-side allowlist済みobserver dataをstationまたは共通session coreへpublishする論理入口 | browser attach、multi-source UI、station federationと同一視しない。ScratchではMessageChannel、Python loopbackではin-process callbackが初期投影 |
| observer session envelope | schema v1 snapshotの外側でsnapshot＋history-windowとendを運ぶversioned envelope | `mcremote.observer` schema v1へtransport／loss fieldを追加しない |
| browser-loopback profile | source、station、browserが同じnetwork namespaceにあり、browserがloopback top-level originを開くprofile | 「個人利用」「localhost一般」「public pageからlocalへ接続」と同義にしない |
| in-process station | source processがstation roleを同一process内で兼任する梱包 | station roleそのもの、全Python profile、cross-process relayと同一視しない |
| compatibility set | app artifact、runtime、schema、session／attach／ingress protocol、profile等を互換な一組としてlock・検証する単位 | 各componentを常に同時deployするという意味ではなく、変更後も完全なsetを検証する |
| Java bootstrap baseline | `2026-08-29-04`が新Java Client Libraryの比較用に固定したprotocol 23.0.0／artifact 2300.0.0b6のexact基線 | 一般概念`compatibility set`の同義語、将来の全Java release基線、その時点の最新互換一式とみなさない |

## Release運用の役割

release運用では、物理host、deployment、実装、進行、最終批准を一つの「担当」へ潰さない
（`2026-08-21-03`／`2026-08-21-04`／`2026-08-23-01`）。一人が複数roleを兼ねても正本と判定境界は維持する。

| 正典表記 | 技術的な意味 | ドリフト注意 |
| --- | --- | --- |
| 物理host | 実在するmachineと、backstageで管理するinventory／SSH aliasのidentity | deployment、environment、profile、channelをhost名から推測しない |
| private opsリポ | 利用者が自分のprivateな運用情報（handoff値、deployment project、inventoryの記述など）を置く非公開リポ。Stackの仕組みで立ち上げる。公式運用では`mc-remote-backstage`がこれにあたる（`2026-09-29-01`） | 公開テンプレートリポから複製するものではない。`backstage`を一般名詞として使わない |
| component担当 | 一つの開発repoで実装、手元での観測、push済みcandidate、artifact、事実票を所有するrole | 他repoの着手、shared環境deploy、横断GREENを所有しない |
| deployment担当 | Stackのprofile／order／lock、artifact取得、apply、doctor、deployment evidenceを所有するrole | component候補やproduct contractを独自に選ばない |
| gate coordinator | 一つの横断release gateでscope、依存順、exact set、統一実施票、evidence集約、横断判定を一人で進行するrole | 全実装・全操作の実行者、human release owner、複数repoのcomponent担当と同義にしない |
| human release owner | 公開tag、release、registry publish、public deploy等の最終外部操作を批准する人間role | componentの自己申告だけで技術gateをGREENにするroleではない |
| test tier | 仕様成熟度と必要な主張に応じて、変えたものを手元で動かして見ることからRC総合受入までを0〜4に分ける進行段階（`2026-08-23-01`、`2026-12-01-07`） | 手元／`live-auto`／`live-human`という観測の種類と同義にしない |
| change cone | 一つの変更からrelease主張へ至る、contract・component・artifact・environment・assertionの影響範囲 | exact set失効を、過去の観測が無条件に失効することと混同しない |
| 単独更新のrelease gate | change coneが一つのcomponent内で閉じるreleaseを、横断gateを開かずに判定する形。結果は「基準set＋差し替え」として記録する | 横断release gateの省略版ではない。影響が他componentへ及べば横断gateにする |
| 通常dev integration harness | 人間とagentが代表的な横断確認に共用する、必要時起動・対話的・再利用可能なserver暖機 | public deployment、ケータリングprofile、特定host、Docker／systemdと同義にしない |
| gate manifest | knowledge commit、component／artifact identity、maturity、change cone、必要tier、再利用PASS、環境、許可済み操作を一gateへ束ねる機械可読投影 | DECISIONS、component source、Stack lock、formal evidenceに代わる新しい二重正本にしない |

## セッション・ループ（`claude-ai-guide_ja.md` §7）

| 正典語 | 意味 | 避けたい揺れ |
| --- | --- | --- |
| 経路（path） | 入口から判断に至る道筋。どのサーフェス・どのハブ/スポークを渡り歩くか。**自由**（規制しない） | フロー／パイプライン（線形を含意するので不可） |
| 着地（landing） | 判断・芽が既知の置き場に収まること。**規制対象はここ** | 記録／保存（場所と条件を混ぜがち） |
| sink（着地場所） | 判断・芽が落ちる**場所**。確約＝確定の home（DECISIONS／スポーク §）、捕捉＝NOTES。工房は sink ではない（着地せず湧く） | gate と混同しない（場所 vs 条件）。旧称 Sink 1 / Sink 2 は廃止（`2026-07-16-07`） |
| gate（着地条件） | sink への**着地が有効かを判定する条件**。Gate (b)＝着地妥当性（検証可能なサーフェスでのみ確定を確約へ）＝確約 ↔ 捕捉 の振り分け器 | sink と混同しない |
| park | 未確定・今やらない芽を捕捉（NOTES）へ退避すること | 保留（DECISIONS の状態語 `保留` と紛れる）／放置 |
| escalation-sweep | dev NOTES に park した横断の芽を、セッション終いに hub NOTES へ拾い上げる掃き出し | escalate 単発（sweep＝終い儀式の一括である点が要） |
| 確定搬送票 | dev repo や非リポ側サーフェスで固まった判断を、人間が knowledge リポへそのまま渡す固定 Markdown ブロック。中身だけを運び、DECISIONS の ID 採番・staging・commit 手順は含めない | 要約／申し送り（自由形で揺れやすい） |
| 着地確認依頼 | knowledge リポでの ID 採番・配置・commit/push 後に、元リポへ戻って「正しく着地したか」を確認させる固定 Markdown ブロック | 完了報告（戻り確認が抜ける） |
| セッションクローズ票 | セッション終了時または長時間作業の節目に出す、次回再開用の短い作業状態ブロック。決定の正本ではなく、必要なら NOTES / DECISIONS / 確定搬送票への入口を示す | 長文要約／会話ログ（再開に不要な情報が混ざる） |
| evidence record | 人間参加・横断型実機テストなど再現コストが高い検証を、後から監査できるように `14-evidence/records/<test_id>_ja.md` へまとめた構造化サマリ。搬送票の根拠/検証欄から record path と commit/SHA で参照する | ローカル未追跡ファイル名／会話内の PASS 要約 |
| pair code | `auth.pairBegin`が返す約120秒・一回限りの6桁表示・操作用コード。credential／永続identityではなく、通常log、transcript、公開evidenceへ収録できる | token、`pairing_id`、attach code |
| sanitized artifact | token / `pairing_id` / private host / UUID 等の秘密実値・個人識別値を redaction した、`14-evidence/artifacts/<test_id>/` または private evidence 保存先へ置ける証跡。pair codeは必須redaction対象ではない | raw secret log の公開 commit |
| handoff materials | dev repo 側でセッションを跨いで knowledge へ渡す素材を保持する一時置き場。公式パスは `handoff-materials/<handoff_id>/`、構成は `MANIFEST_ja.md`＋`materials/`、既定 gitignore。正式証跡ではなく、knowledge 着地と着地確認OK後に削除。private ops として保持が必要なら `mc-remote-backstage` へ移す | `14-evidence-handoff/`／root 直下 tarball／dev 側 `records/`・`artifacts/`／frozen archive への追記 |

### 裁き状態（確約 / 捕捉 / 工房）

内容が「どの裁き状態にあるか」の三語（`2026-07-16-06` / `2026-07-16-07`）。サーフェス（＝どこで働くか）と直交する軸。**「面」の字はこの体系の用語として使わない**——英語に潰すと surface になり、サーフェス軸と同一カテゴリ語として混線するため（機械読解・翻訳・LLM コモンズ焼き込み）。三語に共通接尾辞も与えない（共通軸の再発明＝Sink 番号と同じ誤りの反復になる）。

| 正典語 | 意味 | ドリフト注意 |
| --- | --- | --- |
| 確約 | 判断した。確定の home（横断＝DECISIONS 1行／局所＝スポーク §）への有効着地 | 旧称 Sink 1／「確約面」（面は使わない）。英語投影は decided（surface にしない。committed も不可＝Git の commit と衝突し、Git では push まで行って着地＝commit は未着地なので意味論もズレる） |
| 捕捉 | いつか判断する。未確定・今やらない芽の park 先（hub / per-repo NOTES） | 旧称 Sink 2／「捕捉面」（面は使わない）。英語投影は captured（surface にしない） |
| 工房 | 判断しない。独立公開リポ `mc-remote-tinker`。ID 無し・「なぜ」無し・Gate 無し・履歴保証無し・捨ててよい。sink ではない（着地せず湧く）。義務は発見の hub NOTES への1行 sweep のみ（一方向弁） | 砂場/Sandbox（箱庭サーバー sb.mc-remote.com と衝突）。environment channel `dev`（tinkering状態。exposureは別軸・`2026-07-23-01`）と混同しない。英語投影は tinker |
| サーフェス | 「作業する場所」（LLM が動く面＝claude.ai / Claude Code 等）**専用に予約** | 確約・捕捉・工房を「〜面」と呼ばない（英訳で surface に潰れ軸衝突）。詳細は §サーフェス |

### セッションループ状態名

人間が「セッションループの現在地は？」「今どの step/status？」と聞けるように、**step（どの工程か）** と **status（その工程がどういう状態か）** を分ける。step は経路を縛るための手順ではなく、経路自由な作業を現在地として投影するための語。実際の作業は前後・往復してよいが、問い合わせへの返答では次の正典語を使う。

#### step（工程）

| 正典語 | machine key | 意味 | 完了条件 |
| --- | --- | --- | --- |
| 入口整理 | `intake` | repo、surface、作業範囲、読むべき SSOT、既知の制約を確認する | 何をどこで扱うか、最初に読むものが言える |
| 読み込み | `context_read` | AGENTS / CLAUDE / knowledge / 関連スポーク / 既存差分を必要分だけ読む | 根拠ファイル・既存状態・未読リスクが言える |
| 検討 | `deliberation` | 選択肢、理由、却下案、影響範囲を整理する | 判断候補と未確定点が分かれている |
| 検証 | `verification` | 実行サーフェスでテスト・ビルド・差分確認・実機確認を行う | 検証結果、または検証不能な理由が言える |
| 振り分け | `routing` | Gate に従い、確約に確定させるか、捕捉に park するか、追加検証へ戻すかを決める | 行き先（確約 / 捕捉 / 追加検証）が明示されている |
| 搬送 | `handoff` | `確定搬送票` で dev repo / 非リポ側から knowledge リポへ中身だけを渡す | ID 未採番・commit 手順なしの搬送票が出ている |
| ナレッジ着地 | `knowledge_landing` | knowledge リポ側でレビュー、ID 採番、配置、stage、commit、push を行う | commit SHA、着地先、DECISION ID、調整点が言える |
| 着地確認 | `landing_verification` | 元リポ側で knowledge 着地先を読み、元の実装・検証・搬送票と照合する | `着地確認OK` または `着地差分メモ` が出ている |
| 掃除 | `cleanup` | 解決済みの NOTES / park / 未着地メモを `[→DEC <ID>]` / `[done]` 化または削除する | 再開時に古い未決が入口に残らない |
| 終了 | `close` | `セッションクローズ票` を出し、次回再開に必要な状態だけを残す | 次に読むもの、次の一手、未着地物が短く言える |

#### status（状態）

| 正典語 | machine key | 意味 | 避けたい揺れ |
| --- | --- | --- | --- |
| 未開始 | `not_started` | まだその step に入っていない | 未着手／未処理の混在 |
| 進行中 | `in_progress` | agent が今その step を進めている | 作業中（広すぎる） |
| 人間待ち | `waiting_human` | 命名・確定・権限・外部操作など、人間判断なしに進めると危険 | 保留（park と紛れる） |
| 検証待ち | `waiting_verification` | 実行サーフェス、実機、CI、外部事実確認が必要 | できない（権限不足と混ざる） |
| 着地待ち | `waiting_landing` | 中身は固まり、knowledge リポ側の ID 採番・配置・commit/push を待つ | 完了待ち（どの完了か不明） |
| 確認待ち | `waiting_confirmation` | 着地後に元リポ側の照合、または人間の確認を待つ | レビュー待ち（PR review と紛れる） |
| park済み | `parked` | 捕捉に退避済み。捨てていないが今は進めない | 保留／放置 |
| 完了 | `done` | その step の完了条件を満たした | 済み（何が済んだか曖昧） |
| ブロック | `blocked` | 同じ阻害条件が続き、外部入力や状態変化なしに前進できない | 難しい／未確定（まだ進められるものと混ざる） |

### 言語間投影の既定

全文翻訳の正本は作らない。ズレると困る語だけ、推奨投影語と machine key を pin する。

| 正典語 | 推奨英語投影 | machine key |
| --- | --- | --- |
| セッションループ現在地 | Session Loop Current Position | `session_loop_current_position` |
| 入口整理 | Intake | `intake` |
| 読み込み | Context Read | `context_read` |
| 検討 | Deliberation | `deliberation` |
| 検証 | Verification | `verification` |
| 振り分け | Routing | `routing` |
| 搬送 | Handoff | `handoff` |
| ナレッジ着地 | Knowledge Landing | `knowledge_landing` |
| 着地確認 | Landing Verification | `landing_verification` |
| 掃除 | Cleanup | `cleanup` |
| 終了 | Close | `close` |
| 未開始 | Not Started | `not_started` |
| 進行中 | In Progress | `in_progress` |
| 人間待ち | Waiting for Human | `waiting_human` |
| 検証待ち | Waiting for Verification | `waiting_verification` |
| 着地待ち | Waiting for Landing | `waiting_landing` |
| 確認待ち | Waiting for Confirmation | `waiting_confirmation` |
| park済み | Parked | `parked` |
| 完了 | Done | `done` |
| ブロック | Blocked | `blocked` |
| 確定搬送票 | Decision Handoff Ticket | `decision_handoff_ticket` |
| 着地確認依頼 | Landing Verification Request | `landing_verification_request` |
| セッションクローズ票 | Session Close Ticket | `session_close_ticket` |
| 投影 | projection | `projection` |
| context-local 投影 | context-local projection | `context_local_projection` |
| 確約 | Decided | `decided` |
| 捕捉 | Captured | `captured` |
| 工房 | Tinker | `tinker` |
| サーフェス | Surface | `surface` |

### 公開面・L10N の固定対訳と言語切替 UI・`ja-Hira` 原則（`2026-12-17-02`・`2026-12-17-04`・`2026-12-19-01`・`2026-12-19-02`）

Web・GUI 面（ホームページ、Scratch、WireScope、Unity Webアプリ、Bevy Webアプリ）は **`ja`, `ja-Hira`, `en`, `it`, `es`, `fr`, `de`, `nl`, `sv`, `pt-BR`, `hi`, `zh-TW`, `zh-CN` の 13 ロケール**、OS ロケールに `ja-Hira` が存在しない文字コード系クライアント（Python、Rust、TypeScript、C#、Java 等）は `ja-Hira` を除く **12 ロケール**とし、未対応ロケールは `en` へフォールバックする。公開面では日本語原文からまず英語（`en`）を作って下記の固定対訳で品質確認し、他言語は「日本語原文＋確定英語＋固定対訳表」を入力として翻訳する。各公開リポの多言語 README は、ルート直下の日本語 `README.md`（冒頭に言語切替リンク）＋`README_L10N/README.<locale>.md` に統一する（`2026-12-17-04`）。また、ホームページの API リファレンス（`api/<protocol>/`）および Scratch ブロック一覧（`api/scratch/<version>/`）は、版別ページを **最新版 1 つ＋現役 LTS 最大 2 つ** に限り、多言語化（13 ロケール）は**最新版以降のみ**に限定して過去・既存の LTS へは遡及適用しない（`2026-12-19-01`）。

**独自言語切替 UI の世界共通標準（`2026-12-19-01`）**：Scratch 本家の既存地球儀バーを除く全公開 Web／GUI 面（ホームページ、WireScope、Unity Webアプリ、Bevy Webアプリ、多言語化リファレンス頁）では、誤って読めない言語へ切り替えても迷わず戻せるよう、UI ラベルを**全 13 ロケール共通で「地球儀アイコン（SVG／ベクターアイコンまたは `🌐` 絵文字）＋ 固定英字ラベル `Language`」**に統一し、選択肢 `nativeName` も下記 13 種で統一する（`Language` や `nativeName` を表示言語ごとに翻訳しない）。

- `ja`: `日本語` / `ja-Hira`: `にほんご` / `en`: `English` / `it`: `Italiano` / `es`: `Español` / `fr`: `Français` / `de`: `Deutsch` / `nl`: `Nederlands` / `sv`: `Svenska` / `pt-BR`: `Português (Brasil)` / `hi`: `हिन्दी` / `zh-TW`: `繁體中文` / `zh-CN`: `简体中文`

| 日本語正典語 | 推奨英語表記 | ドリフト注意（避ける揺れ） |
| --- | --- | --- |
| マイクラリモコン | `mc-remote`（初出補足で `mc-remote (Minecraft Remote)` 可。Paper プラグイン名・ブランド名として固有言及する場合のみ `McRemote`、形容詞的修飾は小文字 `mc-remote` を優先） | 無修飾の独自製品名へ変えない、`McRemote Bevy Web App` のような不統一な大文字混在を避ける |
| 遊びながら学び方をつかむ／小さくまとまった（ミニ・盆栽規模） | `Learn How to Learn` / `Bonsai-sized`（または `minimal` / `compact`） | `Study Method` や規模固定の `Mini` を製品名に残さない（`2026-12-15-01`） |
| 箱庭／公開（公式）の箱庭／〜箱庭サーバー | `Sandbox` / `Public Sandboxes`（個別 `Public Minecraft Sandbox`, `Public .NET Sandbox`、運営主体明示時は `mc-remote Public Sandboxes`）/ `... Sandbox Server` | **`Official Minecraft ...` は使わない**（Mojang 公式と誤認されるため、`2026-12-17-04`）。工房 `tinker`・個人利用一般と混ぜない |
| マイクラ箱庭／.NET箱庭／Python箱庭／Rust箱庭 | `Minecraft Sandbox` / `.NET Sandbox` / `Python Sandbox` / `Rust Sandbox` | `Unity Sandbox`（旧称）を使わない、規模語を入れない |
| 参加アプリ（アプリ） | `App`（層説明では `App (Participant App)` 可） | **`Client` と訳さない**（3層目のクライアントと衝突） |
| マイクラアプリ（Java版／統合版） | `Minecraft App (Java Edition / Bedrock Edition)` | クライアント呼ばわりしない |
| Unity Webアプリ／Bevy Webアプリ／Pyxelアプリ | `Unity Web App` / `Bevy Web App` / `Pyxel App` | Web クライアントと書かない |
| クライアント／建築コード | `Client` / `Build Code` | 参加アプリ層を含めない |
| 最新版／LTS／仮LTS／最新版候補 | `Current`（初見向け見出し等で `Current (Latest)` 補足可）／`LTS`／`Provisional LTS`／`Release Candidate (RC)` | `Newest` や `Temporary LTS` 等へ散らさない（`2026-11-21-02`） |
| 建築原点／建築範囲／次元 | `Build Origin` / `Build Range` / `Dimension` | `Spawn` と建築原点を混同しない |
| 相対座標／世界座標 | `Relative Coordinates` / `World Coordinates` | 建築原点基準と Minecraft 実世界座標を混ぜない |
| 世界定数／次元ごとの定数／海抜／地面の高さ | `World Constants` / `Dimension Constants` / `Sea Level` / `Ground Level` | `y_sea`・`dimension_constants` 等の JSON キー説明時以外で表記揺れしない |
| 区画／再同期／ワールドリセット | `Plot` / `Resync` / `World Reset` | `Chunk`（技術単位 `16×16`）や `Reload` と混ぜない |
| ブロックカタログ／39種基本セット | `Block Catalog` / `39-Block Basic Set` | `Block List` だけへ崩さない |
| 建築モード／`DEBUG`・`TRACE`・`FAST` | `Build Mode` / `DEBUG`, `TRACE`, `FAST`（モード識別子は大文字固定・非翻訳） | `DEBUG`/`TRACE`/`FAST` を翻訳・小文字化しない |
| 接続先／設定先／実接続先／保存したペアリングを消す | `Connection Target`（Scratch 設定メニュー見出しは既存 `Connection` 維持可）／`Configured target` / `Actual target` / `Forget Saved Pairing` | `Server URL`・`Clear Auth` 等へ散らさない（Scratch 既実装と整合） |
| ペアリング／ペアコード／ペアリングコマンド | `Pairing` / `Pair Code` / `Pair Command`（補助文では `Pairing Command` 可） | `Login`・`Auth Code` 等へ散らさない。WireScope 観戦局コード `Attach Code` と混同しない |
| 観戦コード（WireScope 観測局の接続コード） | `Attach Code` | `Pair Code` と混同しない |
| 接続状態（未接続／接続中／ペア待ち／接続済み／切断／エラー） | `Not connected` / `Connecting` / `Pairing` / `Connected` / `Disconnected` / `Error` | 同じ状態の表現を面ごとにバラつかせない |
| 言語切替ラベル／表示言語（全ロケール固定） | **`Language`**（＋ 地球儀アイコン `🌐` 等、全 13 ロケールで非翻訳固定） | `表示言語`・`言語`・`ことば`・`Lang` 等へ翻訳・分散しない（`2026-12-19-01`） |
| LANパッケージ | `LAN Package` | 本番サーバー用バンドルと混ぜない |

**`ja-Hira`（にほんご）表記 4 原則**（Scratch 本家に倣いつつ、**漢字学習前の子どもと日本語を学んでいる学習者の双方**を想定利用者とする、`2026-12-19-02`）：
1. **やさしい日本語（平易な和語への言い換え）**にする：「言語 → げんご」のように漢語を機械的にひらがなへ開くと同音異義で読みにくいため、**「言語 → ことば」**のように日常的で分かりやすい和語・短い表現へ言い換える（ただし言語切替 UI 自体のラベルは誤操作からの復帰しやすさを優先して `Language` 固定を維持する）。
2. **文節ごとの半角スペース分かち書き**にする。
3. **製品名・固有名詞・コード識別子・コマンド・定数識別子**（`Scratch`, `Minecraft`, `WireScope`, `WireScope mini`, `Python`, `.NET`, `Unity`, `Bevy`, `Pyxel`, `/mcremote pair`, `y_sea`, `DEBUG` 等、および固定 `Language` ラベル）はひらがなに開かず**英字のまま維持**する。
4. **定着したカタカナ語**（「ブロック」「サーバー」「アプリ」「クライアント」「ペアリング」「ペアコード」「コマンド」「エラー」「リセット」「コード」「ブラウザ」「ストリーム」「フィルター」等）は**カタカナのまま維持**する（「ぶろっく」「さーばー」へ開かない）。

## 判断スコープ

| 正典語 | 意味 | ドリフト注意 |
| --- | --- | --- |
| マイクロワールド | 問いに必要な因果関係が閉じた、境界づけられた空間／コンテクスト。問題原因・境界契約・必要な相互作用を含む範囲で、条件に応じて大きさを変えられる | 単に小さい範囲、局所だけを見ること。問題を成立させる因果関係まで切り落とさない |
| mind-size | 選んだマイクロワールドを、人間の認知容量・LLMのコンテクスト容量に収まる単位へ調整する尺度。Scratchがマイクロワールドなら、ブロック／スタックはmind-sizeの単位になり得る | マイクロワールドの別名、常に固定サイズの最小単位 |

両語はPapertの語法を、学習支援とLLM支援開発の検証スコープへ適用したもの（DECISIONS `2026-07-19-05`）。

## サーフェス

| 正典語 | 意味 |
| --- | --- |
| サーフェス（surface） | LLM が動く面（claude.ai / Claude Code 等）。各々独立サンドボックス（`knowledge-repo-design_ja.md` §2） |
| 合成サーフェス | 共有ベース instructions ＋ ツール固有 overlay で構成する運用面（NOTES `2026-06-22` / DEC `2026-06-22-05`） |
| 実行サーフェス | 対象作業に必要なコード・実機・test を動かし、結果を検証できるサーフェス。特定の製品名や model 名に固定しない |
| head / hands | 決定の handoff 契約での役割。head＝非リポ側（claude.ai 等、中身だけ渡す）、hands＝リポ所有サーフェス（ID 採番・配置・実行）。`2026-06-22-03` |

## Stream

| 正典語 | 意味 |
| --- | --- |
| identity | player / client の継続主体。stream key そのものとは同一化しない |
| connection epoch | authenticated `hello` の成立から切断または reconnect までの、一つの接続寿命。event ring、sequence、entity handle はこの単位を越えて持ち越さない |
| main stream | identity に対する既定の executor stream |
| substream | 同じ identity が追加で持てる独立 executor stream |
| executor stream | `1 stream = 1 connection = 1 build state`。world / origin / build state は stream ごとに独立 |
| entity handle | connection epoch 内だけで entity を指す `mceh_` prefix の opaque identifier。UUID、認可 capability、player identity ではない |

main / substream の方向は `2026-07-21-07`、土台は `2026-06-24-01`。Scratch object との写像は b4 scope freeze 前の未決。
