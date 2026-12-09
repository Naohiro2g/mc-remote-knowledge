# WireScope station attach 設計

> 状態: `2026-08-11-02`／`2026-08-11-03` の説明正本。配置とcapabilityの上位原則は
> [WireScope deployment設計](wirescope-deployment-design_ja.md)、observer snapshotのschema v1は
> `2026-08-06-03`を参照する。

## 1. 一つの画面へ、異なる入口から接続する

ScratchとPythonは同じ`@mc-remote/live` browser appを使う。共通にするのはschema検証、observer session、
view state、UIであり、sourceやdeploymentに固有のattach方法はadapterとして分ける。

```text
Scratch opener ── MessageChannel adapter ─┐
                                          ├─ observer session core ── common UI
loopback station ── HTTP attach adapter ──┘
```

Scratch固有のhandoffをPythonへ移植せず、Python専用UIも作らない。将来のconsoleは第三のbrowser adapterでは
なく、自前のpairingとcontrol capabilityを持つ独立sourceである（`2026-08-10-03`）。

b4ではScratch固有MessageChannel adapterを実装事実として維持する。第二のbrowser-based sourceが具体化した
場合は、これをそのままScratchとして流用せず、cross-origin browser source handoff familyの登録済みprofileへ
一般化する。common envelope／profile registryは後続fixtureまで未確定であり、この方向をb4へ遡及させずb5へも
自動追加しない（`2026-08-20-02`）。

## 2. Adapterの選択

browser appは、次の状態遷移で一つのadapterだけを選ぶ。

1. openerとdistinct absolute referrerがあればScratch adapterの**候補**にする。この時点では確定しない。
2. Scratch selection window内に、exact source／origin、protocol version、MessagePort数を満たすattachを
   受理した時点でScratch adapterを確定する。
3. selection window終了前にport／grant処理が始まらなかった場合だけScratch listenerを破棄し、same-origin
   station bootstrapを確認する。
4. 一度MessagePortを受理した後はstation adapterへfallbackしない。
5. station bootstrapが無い、または検証に失敗したdirect navigationには観察能力を与えない。

adapterの大分類は、cross-origin browser source handoff adapterとsame-origin station attach adapterの二つとする。
browser sourceごとに第三、第四のtransport adapterを増やさず、同じMessageChannel transportで成立するsourceは
fixture付きprofileとして追加する。ただし具体sourceがMessageChannelのsecurity／lifecycle条件を満たせない場合は、
無理に同familyへ押し込まず横断決定へ戻る。

Scratch参照実装のselection windowは`2,000ms`とする。source側のlaunch待機時間およびgrant発行後15秒の
寿命とは別定数として実装・testし、一方の変更から他方を暗黙導出しない。

## 3. Same-origin station attach protocol

初版endpointは次とする。

```text
GET  /__mcremote/wirescope/bootstrap/v1
POST /__mcremote/wirescope/attach/v1
```

bootstrapは、station attach version、observer session version、observer schema name／version、artifact
identity、station readinessだけを返す。target一覧、display alias、grant、attach code、Minecraft接続情報を
返さない。target未成立時は`readiness=false`である。

attach codeは`POST`のJSON bodyだけで受け取る。URL、fragment、cookie、Web Storage、IndexedDB、
BroadcastChannel、referrerへ置かない。target／code未成立時はboundedな`target-not-ready` errorとし、codeの
試行回数を消費しない。malformed codeも消費せず、canonical形式だが不一致のcodeだけを試行上限へ数える。
redeemは並行request間でもatomicとする。成功時は新しいsession tokenやcookieを発行せず、単一の
`application/x-ndjson` responseをobserver sessionとして返す。

両endpointでexact authorityを検証する。bootstrapの`Origin`は省略可能だが、存在する場合はexact originを
要求する。attachではexact `Origin`を必須とし、exact `Host`、loopback bind、`Content-Type`、request byte
上限も検証する。CORSとredirectを許可せず、responseは`Cache-Control: no-store`とする。profileはCSP、
`Referrer-Policy`、`X-Content-Type-Options`を応答headerで保証する。

### 3.1 Station attach v1 fixture

station attach v1の機械可読正本は、Scratch参照実装commit
`192d1e3ccd213fb5012b92655e51b779270e15be`の
`mc-remote/live/test/fixtures/station-attach-v1.json`である。fixture内容のSHA-256は
`b50ce8e0cb8a6bb06f75d9bdad59b83006c92683bd73ced84a18223dde21fa81`とする
（`2026-08-12-01`）。Scratch browser adapter、Python loopback HTTP station、将来のStack stationは、
client別のwire shapeを作らず同じfixtureへconformanceする。

Scratch実装とgeneratorはsource commit `192d1e3ccd213fb5012b92655e51b779270e15be`、remote `develop`への
着地はmerge commit `27f8906170bec5146714358d7017dbd601504775`である。clean checkoutから生成した
`wirescope-app.zip`のSHA-256は`947a6d478439ce60199be1b18b3c8d3cebdb46d2c022f8d9933138b23b2a5897`、
detached manifestは`4310ae34ec04997dbf136afa463a39de08ef97acc651f6fb70357b272ea1a143`である。
同一入力からの2回生成と全asset照合はPASSしたが、distributionへの同梱・配布gateは未完である。

Python側の機械的conformanceは
`Naohiro2g/minecraft-remote-api@14a662e173e3805870987691a938292a5de6e456`へ固定した。
同実装はfixture provenance／SHA、strict codec、error mapping、security header、byte上限、NDJSON framing、
既存attach capabilityとの整合を検査する。後続のin-process loopback HTTP stationは実装commit
`d4899f1ed4d139d579174527f6014677d78c4fbb`、merge済みmain
`973c7f44211ad0fc2f87e1d119dcdbf04983a52f`へ固定した。実artifact配布、attach code再発行trigger、
browser起動、real-browser E2Eの成立を意味しない。

bootstrap responseはstrict JSONで、次のfieldだけを持つ。

```json
{
  "station_attach_protocol_version": 1,
  "observer_session_protocol_version": 1,
  "observer_schema": {
    "name": "mcremote.observer",
    "version": 1
  },
  "artifact": {
    "manifest_sha256": "64桁の小文字hex"
  },
  "station_ready": true
}
```

`station_ready=false`でもshapeは変えない。attach requestは
`{"attach_code":"00000000"}`のstrict JSON shapeとし、codeをURLへ置かない。error bodyは
`{"error":"<code>"}`のstrict JSON shapeで、HTTP statusと試行消費を次に固定する。

| HTTP status | error | code試行を消費 |
| --- | --- | --- |
| 409 | `target-not-ready` | しない |
| 400 | `malformed-code` | しない |
| 403 | `invalid-code` | する |
| 429 | `attempts-exhausted` | する |
| 410 | `code-expired` | しない |
| 409 | `already-redeemed` | しない |
| 400 | `invalid-request` | しない |

byte上限は、bootstrap responseとerror responseを各`4,096` bytes、attach requestを`1,024` bytes、
NDJSON 1行を`524,288` bytesとする。live NDJSON response全体を一括bufferへ保持する上限ではなく、
lineごとに逐次処理する。

station responseは次のheaderを必須とする。

| Header | 値 |
| --- | --- |
| `Cache-Control` | `no-store` |
| `Content-Security-Policy` | `default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'` |
| `Cross-Origin-Opener-Policy` | `same-origin` |
| `Referrer-Policy` | `no-referrer` |
| `X-Content-Type-Options` | `nosniff` |

この`Cross-Origin-Opener-Policy: same-origin`はsame-origin station attach profileのheaderであり、
`wirescope[-channel].mc-remote.com`のcross-origin browser source handoffへ機械的に流用しない。public handoffは
source側のreferrer送出とWireScope側のopener維持を含む両originのheader fixtureを別に持つ。同じURLをqueryで
header profile切替する方式は採らない（`2026-08-20-01`）。

bootstrap／errorは`application/json`、attach成功は`application/x-ndjson`をexact content typeとする。
NDJSONはstrict UTF-8、LF区切り、各line末尾LFを必須とし、CR／CRLF、UTF-8 BOM、空line、未終端の
最終line、上限超過lineを拒否する。正常なend envelope前のdecode／framing／limit errorまたはEOFは、
stationがwire reasonを送ったことにせず、browser coreが`transport-lost`をlocal合成する。

## 4. Observer schemaとsession envelope

`mcremote.observer` schema v1はsanitized snapshotのshapeを所有し、strict validatorと現行method allowlistを
維持する。`catalog.get`は初期sliceへ追加せず、helloの`catalog_hash`だけを観察できる。transport、履歴窓、
終了理由をschema v1の未知fieldとして加えない。

外側のversioned observer session envelopeが次を所有する。

- `snapshot`: schema v1 snapshotと、同じ時点の`history-window` metadata
- `end`: station／sourceが送信できるobserver終了
- envelopeのline順序、size上限、終端規律

`history-window`とsnapshotは同じenvelopeで原子的に適用する。snapshotの`frames[]`は、そのenvelopeが示す
retained windowそのものである。`dropped_frames`はobserver session内で単調増加し、target／session開始時に
resetする。snapshot coalescingは欠落ではなく、rolling windowから実際に退去したframeだけを数える。

session protocol v1の初期serialized shapeとline順序は、Scratch参照実装の
`mc-remote/live/test/fixtures/observer-session-lifecycle.ndjson`を正規fixtureとする。同fixtureの
`dropped_frames:0`は退去frameがないcaseであり、全snapshotを0へ固定する規則ではない。scratch-editor
`agent/b6-wirescope-display-filter@c720341a2cee4b01f2b2a227cf6379ac0ac92db2`以降のScratch adapterは、
Scratch VMの保持windowから実際に退去したframe累積を同fieldへ渡す。UI filterで非表示にしたframeは加えない。
これはschema v1 snapshot内部へfieldを追加する変更ではない。Python station adapterは同じsession envelope意味論へ
conformanceする。

wireで送れるend reasonは次である。

- `target-ended`
- `source-closed`
- `backpressure`
- `capacity-exhausted`

`transport-lost`はwire reasonではない。正常なendを受ける前のEOF、fetch rejection、NDJSON framing error、
message上限違反では、browser coreがlocal terminal stateとして合成する。

## 5. Rolling historyと処理能力境界

初期Python profileの調整可能な既定値は、100 framesかつUTF-8 compact JSONのencoded合計256 KiBである。
古いframeから退去させ、`history-window`で省略を可視化する。通常の小さいframeが続く大量建築ではobserverを
終了しない。

単一encoded frameが64 KiBを超える場合は、黙ってdrop／truncate／summary化せず
`capacity-exhausted`でobserverだけを終了する。Minecraft RPCと利用者codeは継続する。summary、gap marker、
recording／replay向けloss表現は後続schema sliceで同時に設計する。

Python sourceのobserver hookはMinecraft RPC thread上でnetwork待機やsnapshot serializeを行わず、有限の
in-process ingress queueへ`put_nowait`する。ingress overflowは`backpressure`でobserver sessionだけを終了
する。station workerはrolling windowを更新し、未送信snapshot envelopeを最大1件だけ最新状態へ置換できる。
terminal end envelopeは置換しない。

初期outbound queueの調整可能な既定値は16 envelopesかつencoded合計1 MiBである。ingress queueの具体上限、
rolling window、frame、outbound queueの数値はPython spokeとfixture／testで固定し、横断不変条件は有限・
非永続・沈黙したloss禁止・Minecraft側fail openとする。

## 6. Immutable artifact

共通appは次のdetachedな二artifactとして生成する。

```text
wirescope-app.zip
wirescope-app.manifest.json
```

manifestは少なくとも、manifest／archive format version、archive SHA-256、Scratch source repository／commit／
subdirectory、build recipe／toolchain／入力identity、observer schema／session version、Scratch handoff version、
station attach version、asset inventoryと各hash、component license expression、対応source URLを持つ。
runtime portやattach codeをassetへ埋め込まない。

初期generatorは、同じclean checkoutとbuild入力からbyte-identicalな`wirescope-app.zip`を生成する。正式artifact
生成はclean-checkout gateを通過したsourceだけに限定し、dirty worktreeから作ったarchive／manifestを正式な
artifact identityとして配布しない。manifestはZIPへ内包せずdetached JSONとし、自分自身のhashをmanifest内へ
持たせない。manifest shapeは上記field集合とversioned protocol constantsをgenerator／unit testで固定する。

consumerはarchiveだけでなくmanifest自身のSHA-256も外側の信頼境界で固定する。Python wheelはwheel
`RECORD`、Stackはdeployment lockでmanifestとarchiveの双方をpinし、manifest内のarchive hashとも照合する。
archiveには`AGPL-3.0-only`本文とcomponent noticeを含め、asset inventoryへ登録する。

Scratchからconsumerへ渡すdelivery unitは、canonical filenameとbytesを変更しない次のexact 2-file pairである
（`2026-08-12-02`）。

```text
wirescope-app.zip
wirescope-app.manifest.json
```

別のwrapper archiveへ再包装せず、Scratch側で第三のgenerated lock fileを加えない。receiving distributionが
両file hashの外側pinとpackage inventory検証を所有し、Python wheelでは2 fileを個別package dataとして
`RECORD`で検証する。一時handoff directoryとその人間可読manifestは搬送手段であり、public artifact channel／
release identityではない。公開channel確定の判定条件は`release-operations-responsibility-design_ja.md`§12の
release close確認へ集約する（`2026-09-06-01`）。本書はcomponent設計事実（下記§10の実装進捗）だけを保持する。

delivery contractのScratch実装は
`agent/wirescope-artifact-delivery@09ccd563c93048f8a1d0a3dc1cee2d1f0ffb4681`へ固定した。clean source
`192d1e3ccd213fb5012b92655e51b779270e15be`から再生成した既存ZIP／manifest hashとの一致、ZIP integrity、
AGPL license、NOTICE、対応source導線、protocol compatibility setを確認し、`@mc-remote/live` 48 testsと
buildがPASSした。Python consumer／launcherは
`codex/wirescope-wheel-browser-e2e@8c2360abffe64d3d0b84e2a8b3e1c5da7d25d018`へ固定した。exact pairを
個別package dataとして同梱し、両hash／byte数／asset inventory／wheel `RECORD`、PEP 639
`MIT AND AGPL-3.0-only`、MIT／AGPL／NOTICE、対応source導線を検証する。固定branch上のwheel buildと標準browser
launcher経由NDJSON lifecycleは合格したが、main merge、公開release、実browser UI E2Eは未完である。

## 7. Python browser-loopback参照profile

初版はsource、station、browserが同じnetwork namespaceにあるprofileだけを実装し、station roleをPython
source processへ融合する。

```python
from mc_remote.wirescope import WireScopeStation

mc = Minecraft.create(wirescope=WireScopeStation.local())
```

`wirescope=None`は無効である。`wirescope=True`はlow-floor APIとして恒久的に
`WireScopeStation.local()`の省略形とし、将来profileを追加しても意味を変えない。初期sliceで実装するdescriptor
は`local()`だけであり、LAN／VPS descriptorと`connect()`は後続決定まで作らない。

stationは`127.0.0.1`のephemeral portだけへbindする。`localhost`の名前解決、固定port、`0.0.0.0`、LAN
addressを使わない。attach codeを非永続のinteractive TTYへ安全に表示できない環境ではWireScopeだけを
actionable warning付きで開始せず、Minecraft接続を継続する。Jupyter等の非TTY attach経路は後続profileとして
parkする。

起動順序は次である。

1. TTY、artifact、stationをpreflightする。
2. loopback stationを起動する。
3. secretを含まないtop-level URLでbrowserを開く。
4. observer hookを接続し、通常の`Minecraft.create()`接続、pairing、authenticated helloを進める。
5. browser attachを待たない。
6. authenticated hello成功後にtarget ID、display alias、target-scoped attach codeを生成する。
7. attach後にmain streamのlive observationを開始する。
8. `mc.close()`、connection epoch終了、create失敗時にtarget、observer、thread、socketを回収する。

preflight失敗またはWireScope無効時はobserver hook自体を接続しない。station起動、browser起動、attach、observer
送信の失敗はactionable warningとし、Minecraft connectionと利用者codeへ伝播させない。

## 8. Attach codeとlifecycle

attach codeはMinecraft pair codeやcredentialとは別物で、初期profileでは次を満たす。

- 暗号学的乱数による40 bit、ambiguity-free base32のcanonical 8文字
- target 1件へbinding、120秒有効、atomicな一回redeem
- canonical形式の不一致を最大5回まで許し、失効時はboundedな回数だけcooldown付きで再発行
- 新code発行時に旧codeをatomicに無効化
- terminalとbrowser入力欄だけに表示し、URL、通常log、exception、project file、credential store、browser
  storageへ保存しない

alphabet、大小文字正規化、表示区切り、malformed／well-formed判定、clock境界、再発行回数とcooldownは
Python fixtureで機械化する。

attach前に保持するのは、sanitized authenticated hello summaryと、allowlist済みhello request／responseと、認証の後の一般frame
（rolling windowの上限の中。`2026-12-09-06`）である。pairing frame、未認証hello、`auth.*`、catalog bodyは保持しない。
attachしたbrowserへは、helloと保持した履歴をまとめて渡す。

対話の端末で`wirescope=True`のとき、processが終わってもstationをすぐに閉じず、端末のEnterかCtrl+C、attachしたbrowserの切断、
上限の時間のどれかまで待ってから閉じる（`2026-12-09-06`。上限の時間はPythonの実装で決める）。

Python lifecycleからsession endへの写像は次である。

- authenticated connection epochのclose、remote EOF、reconnect: `target-ended`
- WireScope sourceだけの正常停止: `source-closed`
- ingress／outbound処理能力の超過: `backpressure`
- 単一frame admission上限超過: `capacity-exhausted`

target成立時の`display_alias`は共通alias contract v1（`2026-08-12-03`）へ従う。canonical fixtureはScratch
`develop@3b3d1f1c8a0dd66d265c5c6ea515cc5ac291209b`の
`mc-remote/live/test/fixtures/display-alias-v1.json`（SHA-256
`85c8159a8b74788c0cf978078094d23a3cdae83c0be5e9aa9552bb820c8389ca`）である。stationは同時にactiveな
aliasの衝突を検出し、sourceに再生成させる。aliasをattach code、target列挙、認可へ昇格させない。

初期profileは1 target、1 browser、main stream 1本に限定し、自動reattach、複数browser、複数targetを実装
しない。引数なし`mcremote wirescope` subcommandはcross-process transport決定まで予約のままにする。

## 9. Python実装起点とStack gate

Pythonはobserverだけを部分移植せず、b3 catalog、projection、CLI、adapter、station contract／runtimeを
`main@973c7f44211ad0fc2f87e1d119dcdbf04983a52f`へ統合した。内部HTTP station、verified artifact loader、
NDJSON stream、lifecycle cleanupはunit／deterministic段階で合格したが、通常の公開起動はcompatibility setが
揃うまでWireScopeだけをfail closedにする。

Python wheelへAGPL componentを同梱する前に、distribution-level license expression、license files、component
notice、対応source導線をPEP 639 metadataと配布物で確定する。projectのlicense原則`2026-08-11-01`は
2026-08-11に人間批准済みである。未完なのは方針の批准でなく、各distributionが同原則を満たすことの実装・
検証gateである。

初期Python profileは`mc-remote-stack`をruntime dependencyにしない。StackがLAN／public HTTPS stationを
実装するのは、共通artifact／session／attach contractとPython loopback real-browser E2Eが合格し、source
ingress、multi-user／multi-target isolation、TLS、rate limitが別途批准された後である。

Stackではapp artifact、station runtime、browser endpoint、source ingressを別capabilityとして扱う。同一
service／portへ載せてもpath、credential、rate limit、request schemaを分離し、最初のmessage種別だけで権限を
分岐しない。McRemote credentialを再利用しない。変更・rollback後もartifact、runtime、schema、session、attach、
ingress、profileを完全なcompatibility setとしてlock・検証する。未批准fieldを先にprofile schemaへ追加しない。

公式cross-origin browser handoffのpublic canonical hostnameと、将来のLAN／public same-origin station originは
同義ではない。Python browser-loopbackはpublic hostnameを使わず、loopback top-level originのまま維持する。

## 10. 実装順序とpark

実装は次の順で進める。

1. [done] 共通observer session envelopeとclient core
2. [done] Scratch adapter選択の状態機械と既存handoff regression
3. [done] detached app artifact／manifestの生成・再現性確認（distribution配布は項8）
4. [done] Python main統合と新しい固定SHA
5. [done] Python in-process station、有限queue、attach code
6. [done] Python fixture／unit／conformance
7. [component candidates PASS] 共通appとのreal-browser loopback E2E（Python main streamの実browser UI操作は
   `4d510442db58a94f8b249ddcd9d959381f97276c`、Scratch MessageChannelの実browser操作は
   `56011f71291f47ced69cc4e3c377734f501b6081`で個別にPASS。同一artifactを両sourceで順に使う横断E2Eと
   home alphaは未完）
8. [Python candidate PASS] 人間批准済みの`2026-08-11-01`に従うwheel同梱／license inventory／launcher実装
9. Stack後続gateの再判定

次は今回確定しない。

- b5 schema v1.1とは別の後続version／sliceで扱うgap marker、oversized frame summary、recording／replay loss表現
- 非TTY／Jupyter向けattach
- cross-process、LAN、public stationのsource ingress
- multi-user／multi-target isolation、LAN CA、公開rate limit
- artifact signing
- consoleのprotocol、pairing、command scope、教材gate
