# Bevy Webアプリの先行デプロイの依頼（`bevy-app`と`bevy-app-lts`）

> Bevy Webアプリを、12月5日の.NET箱庭とUnity Webアプリのリリース（`2400.1.0`、`2026-12-01-02`）より前に、公開VPSへ先に出す
> （`2026-12-01-01`）。ホームページにはまだ載せない。Bevy担当とStack担当への依頼です。参照するknowledge commitは、この依頼が入った
> mainのcommitです。各担当は、自分の節と「共通」を読んでください。

## 共通

- 出す形（`2026-12-01-01`）
  - 名前：`https://bevy-app.mc-remote.com/`は最新版の.NET箱庭（`2400.0.0`）へ、`https://bevy-app-lts.mc-remote.com/`はLTSの.NET箱庭
    （`2321.2.0`）へつなぐ。DNSは、human ownerが公開VPSへのCNAMEを足した
  - LTSは、BevyがLTSの.NET箱庭で動くことを確かめてから出す。動かなければ、`bevy-app`だけを出す
  - Caddyが、Bevyのfileを静的に配り、同じhostの`/ws/sync`と`/healthz`を、その組の.NET箱庭のcontainer（`unity-app`と
    `unity-app-lts`と同じ先）へ中継する。新しいcontainerは足さない。新しいportは無い
  - 12月5日の入れ替えとは別のapplyで、用意ができ次第出す。公開VPSが約1分止まるのは、今は問題にならない（human owner 2026-12-01）
- 順
  1. Bevyが返す
  2. coordinatorが照合し、Stackへzipの識別（URL、bytes、SHA-256）と、LTSを出すかを渡す
  3. Stackが、検証機で通してから公開VPSを替え、外から確かめて返す。presetのPRのmergeはhuman owner
  4. coordinatorが照合する
  5. human ownerが`bevy-app`と`unity-app`を並べて開く
- 12月5日の`2400.1.0`で、.NET箱庭のブロックは10種類から86種類に、区画は3×3から5×5（外周は`400`から`800`）になる。Bevyはその前に出すので、知らない
  ブロックのIDを受けても落ちないことが要る
- この依頼に入れないもの：ホームページに載せること（デビュー）、Originの制限（Stackには案だけを聞く）、.NET箱庭を直すこと

## Bevy Webアプリ（`Naohiro2g/mc-remote-bevy-app`）

1. つなぐ先の既定を、開いたhostの`/ws/sync`（`wss://<開いたhost>/ws/sync`）にする。`?ws=`で上書きできるのは今のまま。
   `d9643fd`で足した任意の`app-config.json`（`defaultWsUrl`）は、公開では置かない（置くと、開いたhostより先に使われる）
2. 知らないブロックのID：.NET箱庭から、Bevyが描き方を知らないIDを受けても、落ちずに描き続ける（代わりの見た目など、形はBevyの案）。
   12月5日に増える86種類の一覧は、Unityの候補の返却をcoordinatorが照合した後に渡す。区画のワープなどを5×5に合わせるのは、
   デビューまででよい
3. 手元で、次の2つのimageを動かして確かめる。つながる、世界が描ける、chat、歩く、ブロックを置くと現れる
   - 最新版：`ghcr.io/naohiro2g/mc-remote-unity-sandbox@sha256:a34a1b3ff435f6d15ffdda89be3f8ce0022395258e7fabb218b07db1e4500465`（`v2400.0.0`）
   - LTS：`ghcr.io/naohiro2g/mc-remote-unity-sandbox@sha256:0737c28a1753847d8d1c4218a26561af083886def4457c2e3cd64d84f3c76828`（`v2321.2.0`）
4. 配るもの：tagを打ったcommitから、webのfile（`web/`の中身、wasm、JS）をzipにし、fileごとのbytesとSHA-256を書いたmanifestと
   一緒に、GitHubのReleaseに付ける。Releaseはpre-releaseにする（Latestにしない）。形はminecraft-remote-toolingのWireScope
   （`wirescope-app.zip`と`wirescope-app.manifest.json`）に合わせる
   - tagの名前：版の番号の決め方はデビューのときに決める。今回は日付のtag（例：`preview-20261203`）か、Bevyの案
   - `AGENTS.md`の「release workflowはknowledgeで決まるまで足さない」は、これで決まったものとする。container imageは足さない
   - 事前に圧縮したfileをzipに入れるかは、Stackの案（下の2）に合わせる。Stackから求めが無ければ入れない
5. 返却：tag、commit、CIのrun、ReleaseのURL、zipとmanifestのbytesとSHA-256（全桁）、2つのimageで確かめた結果、知らないIDの
   扱いと確かめ方、`AGENTS.md`の変更

## Stack（`Naohiro2g/mc-remote-stack`）

1. presetを改める（版の番号はStackが決める）
   - `bevy-app`と`bevy-app-lts`の2つのhostを足す。今のhostの道筋には触らない
   - 静的な配信：coordinatorが照合したBevyのzipを、SHA-256でlockに固定し、展開して配る。1つのzipを2つのhostで配る。
     `app-config.json`は置かない
   - 中継：`bevy-app`の`/ws/sync`と`/healthz`は最新版の.NET箱庭のcontainerへ、`bevy-app-lts`はLTSのcontainerへ
   - 圧縮：wasmは約25.7MB（gzipで約8.1MB、Bevyの返却）。事前に圧縮したfileを配るか、Caddyがその場で圧縮するかはStackが決める。
     事前に圧縮するなら、圧縮したfileを誰が作るか（展開のときにStackが作るか、Bevyのzipに入れるか）も決めて返す
   - wasmのMIME（`application/wasm`）とcacheのheader
   - doctorに、2つのhostの確かめを足す
2. 先に案だけを返してよい（Bevyの返却を待たない）：presetの改め方と、圧縮のしかた
3. 検証機で通し、今のhostが変わらないことを確かめてから、公開VPSを替える
4. 外からの確かめ：2つのhostのTLSと200、wasmが圧縮されて届くこと、`/ws/sync`の101、`/healthz`の版（`bevy-app`は`2400.0.0`、
   `bevy-app-lts`は`2321.2.0`）、今のhost（`unity-app`、`unity-app-lts`、`dotnet-sb`、`dotnet-sb-lts`、`scratch`、`scratch-lts`ほか）が
   変わっていないこと
5. Originの制限は、この依頼では入れない。次の4つの案だけを返す（hub NOTESの「Caddyで`/ws/sync`のOriginを絞る」）
   - 入れる時期（Bevyの後の単独のapplyか、12月5日の入れ替えと一緒か）
   - Originを送らない接続の扱い
   - `http://localhost`と`http://127.0.0.1`（portは問わない）を許すか。coordinatorの案は許す
   - `dotnet-sb`と`dotnet-sb-lts`の`/ws/sync`と`/healthz`を、302のままにするか、.NET箱庭のcontainerへ中継するか
6. 返却：presetの版とPR、CI、検証機の結果、applyの時刻と止まった時間、doctor、外からの確かめ、5の案
- Stackの見立ての2つ目と3つ目（2層の形、Unity Webアプリの静的なfile）は、hub NOTESの「Stackの中に残る旧名（`unity-sandbox`）」と
  「Unity Webアプリの静的なfileを、.NET箱庭のcontainerから出す」の行に置いた

## Stackの先の案の照合（2026-12-01）

Stackが、Bevyの返却を待たずに、Stackの節の2と5の案を返した（knowledge `7fe1184`を読んだ。codeと公開VPSはまだ変えていない）。
human ownerが、どちらも案のとおりにした（human owner 2026-12-01「49, 50、オッケー」）。

- 2（presetと圧縮）：凍結した`public-web-paper@20`は変えない。profileを`vps-server@23`にし、Bevyは、.NET箱庭と同じく任意の入力
  （`bevy-web@1`、`operator/bevy-web/bevy.toml`）にする。入力には、zipとmanifestのURLとSHA-256、hostと.NET箱庭の組（`routes`）を書く。
  LTSの有り無しは`routes`で出し分ける
  - resolveでlockに固定し、取得はSHA-256で確かめる（WireScopeと同じ）。展開は、path traversalを拒み、manifestの全fileのbytesと
    SHA-256を照合する。zipかmanifestに`app-config.json`があれば拒む
  - 圧縮：Bevyのzipには、圧縮していない元のfileとmanifestだけを入れる。Stackが展開のときにgzipのfileを作り（毎回同じbytes）、
    Caddyはそれをそのまま送る（`precompressed gzip`と`encode zstd gzip`）
  - wasmは`application/wasm`。file名が変わらない間は`Cache-Control: no-cache`（ETagで、変わっていなければ304）
  - doctor：hostごとに、200、`/healthz`、`/ws/sync`の101、wasmがgzipで届くこと
  - zipとmanifestのfile名は、入力で受ける（Stackの例は`bevy-app-web.zip`と`bevy-app-web.manifest.json`）
- 5（Originの制限）：`2026-12-01-05`。12月5日の後に安定してから、単独のapplyで入れる。この依頼には入れない

## Bevyの返却と照合（2026-12-03）

Bevyが、pre-release `preview-20261203`を出して返した（Bevyのrepoの`handoff-materials/2026-12-03-bevy-app-advance-deploy-return/`。
この依頼をknowledge `7fe1184`で読み、返却の時点で`b6750b6`を見た）。coordinatorが見たこと：

- tag `preview-20261203`は注釈つき（tag object `d62713c836ed1aac2c7afe231fd45a64ea675e7d`）で、`674a5003327bbc72aea4ebbfe22a755517db213b`を指す。
  これはPR #6（head `9d5d9b4`）のmerge commitで、mainの先頭（GitHubのAPI）
- Releaseはpre-releaseで、draftではない。repoにLatestのReleaseは無い。zipとmanifestは、tagのpushで動いたworkflow（run
  `47037334075`、`674a500`）が作った
- Releaseから2つを取って確かめた：

  | file | URL | bytes | SHA-256 |
  | --- | --- | --- | --- |
  | `bevy-app-web.zip` | `https://github.com/Naohiro2g/mc-remote-bevy-app/releases/download/preview-20261203/bevy-app-web.zip` | 8,124,853 | `c695799f764df09272e702f6058a3305d2f0622ecac09945e2f460b7610429f4` |
  | `bevy-app-web.manifest.json` | `https://github.com/Naohiro2g/mc-remote-bevy-app/releases/download/preview-20261203/bevy-app-web.manifest.json` | 2,407 | `cfe0103ac427c75efe7215b32cceb125c91dd4412d805f6e6fe14a1c62f1cbfa` |

- zipの中は5つのfile（`LICENSE`、`index.html`、`style.css`、`dist/bevy-app.js`、`dist/bevy-app_bg.wasm`（25,759,416 bytes））だけで、
  manifestのbytesとSHA-256に全て一致した。`app-config.json`、圧縮したfile、`..`を含むpathは無い。manifestは、元のcommit、作り方、
  `/ws/sync`の契約のcommit（`6ce475e`）を持つ
- LTSも出す：human ownerが手元で、上の「Bevy Webアプリ」の節の3の2つのimageにBevyをつなぎ、描画、chat、歩くこと、ブロックを置くと
  現れることを見た（返却）。Bevyの確かめのscriptも、それぞれの`/healthz`とhelloで`2400.0.0`と`2321.2.0`を返した
- つなぐ先の既定は、`d9643fd`から開いたhostの`/ws/sync`（`22-bevy/README_ja.md`）。zipに`app-config.json`は無い
- 知らないブロックのID：薄紫の格子の見た目で描き続ける（返却）。根拠は、12月5日の`2400.1.0`の候補のimageでBevyが本物を見ること
  にする（`2026-12-01-07`。返却が挙げた、足したtestは根拠にしない）
- `AGENTS.md`：公開の配信をGitHubのReleaseのpre-releaseのzipとmanifestにし、container imageは足さないとした
- Stackへ渡すもの：上の表の2つのURL、bytes、SHA-256と、LTSも出すこと（`routes`に`bevy-app`と`bevy-app-lts`の両方）

## Stackの返却と照合（2026-12-03）

Stackが、検証機で通してから公開VPSへapplyし、返した。Stackの返却にあったこと：

- preset、profile、入力：`public-web-paper@20`は変えず、`vps-server@23`（`compose@25`）と任意の入力`bevy-web@1`。入力は、上の表の
  zipとmanifest
- 圧縮：Stackが展開のときにgzipのfileを作った（`app-config.json`は無い）

  | file | bytes | SHA-256 |
  | --- | --- | --- |
  | `dist/bevy-app.js.gz` | 16,305 | `afd3277ec05683fda8dbb05b13dc06fd6a67c15eb50a3373bc5fa630f07a7c85` |
  | `dist/bevy-app_bg.wasm.gz` | 8,065,917 | `4d00e5c9f37d65ef21a96f6cf7e8efb6c1333c7ead6957b26bf61b46a124fd57` |

- PR #98（head `b22827349fd5425ef6170e430ccbd9497e8b9752`、merge commit `fb4dbe4099f21a9baf373364217c0d20ebe9a8ea`）。Stackには、PRで
  動くCIは無い
- 検証機：`vps-server@22`と`@23`で作った設定の差は、Caddyfileに2つのhostの節が増えたこと（と先頭のcomment）と、composeでCaddyに
  Bevyのfileを読み取りだけでmountしたこと（とlockのlabel）だけだった。.NET箱庭の最新版とLTSのimageと一緒に起動し、2つのhostで、
  `/`の200、`/app-config.json`の404、wasmがgzipで届き、ETagで304になること、`/healthz`の版、`/ws/sync`の101を見た。今のhostも
  変わらなかった。見た後に片付けた
- 公開VPSへのapply：2026-12-03 17:37:06（JST）に始め、止めてから全containerが動くまで43.995秒（終わりまで50.845秒）。lockは
  `sha256:e701d1507e4c231d4abe2c2b14d3dcf1ce1f2a91395bd053c4cb20e7a8b254e8`から
  `sha256:6f671f2b3f9230cff757e33f2372a922a7e45db5a4db6bbd5cd10b08e6c7b432`へ（plan `sha256:8e40acc2ef07b68c65676790a878c55a30144a948785d2e4ce6c9680e9095e85`）。
  doctorは11行が全てOKで、`bevy-web=healthy count=2`を含む。containerの数は変わらない
- 外から：Stackの管理端末から、2つのhostのTLS（Let's Encrypt、2027年3月3日まで）、上の5つのfileとgzipのfile、`/healthz`、
  `/ws/sync`の101と、今のhost（`unity-app`、`unity-app-lts`、`dotnet-sb`と`dotnet-sb-lts`の302、`scratch`、`scratch-beta`、`scratch-lts`、
  WireScopeの3つ、ホームページ）、TCPのhello（`sb`、`unity-sb`、`unity-sb-lts`）を見た
- 運用の控えは、Stackがbackstageに入れた

coordinatorが見たこと（2026-12-03、外から）：

- PR #98はmerge済みで、mainの先頭は`fb4dbe4`（GitHubのAPI）
- `bevy-app`と`bevy-app-lts`の両方で、5つのfileを圧縮なしで取り、bytesとSHA-256がmanifestに全て一致した。gzipを求めると、
  `dist/bevy-app.js`は16,305 bytes、`dist/bevy-app_bg.wasm`は8,065,917 bytesが`Content-Encoding: gzip`で届き、SHA-256は上の表と一致し、
  展開するとmanifestの値になった
- `/bevy-app-web.manifest.json`は2,407 bytesで`cfe0103a…`、`/app-config.json`は404
- `/healthz`は、`bevy-app`が`2400.0.0`（protocol `24.0.0`）、`bevy-app-lts`が`2321.2.0`（`23.3.0`）。`/ws/sync`は両方とも101
- Originの制限の案（Stackの節の5）：Stackは返却で、Originを送らない接続を「ブラウザでないclientや直接の確かめを妨げない扱い」と
  書いた。決まっているのは`2026-12-01-05`②の「拒む（403）」。PythonやRustなどは、`/ws/sync`ではなくTCPでつなぐ。単独のapplyの票では、
  `2026-12-01-05`のとおりに入れる

human ownerの確認（2026-12-04）：4つのhostを並べて開き、Scratchから各組のBevyとペアリングしてブロックを置き、chatを送った。
ブロックとchatは同じ組のUnity Webアプリにだけ現れ、`/healthz`のseqは置いた組だけが進んだ（記録は
`14-evidence/records/2026-12-04-bevy-advance-deploy-live-human_ja.md`）。この依頼の残りは無い。

この後も、デビューまでは同じ形で出し続ける（`2026-12-04-02`）。

## Bevyの2回目の先行デプロイ返却と照合（`preview-20261215`、2026-12-15）

- 参照 knowledge commit：`5f24363bc0249e9b8629fa79913d909dcc518041`
- 搬送素材：`mc-remote-bevy-app` `handoff-materials/2026-12-15-bevy-app-preview-20261215-return/materials/return-handoff_ja.md`
- タグ・commit：annotated tag `preview-20261215`（tag object `9742a1c7ba66de2db5eaa9f5b423b6452b15738a`）→ `main` `41213171e7cbbe822ea084e80966dad254c481b2`
  - 内包 PR：#8（Wasm WebSocket `onerror` 時 `RefCell` 破損フリーズ修正、`8b32095`）、#7（13言語 L10N＋構造化 HUD ブリッジ、`4121317`）
- Release Workflow（`release-web.yml`）：Run `49491088769` `completed` / `success`。Release は pre-release（`draft: false`、`releases/latest` なし）

| file | URL | bytes | SHA-256 |
| --- | --- | --- | --- |
| `bevy-app-web.zip` | `https://github.com/Naohiro2g/mc-remote-bevy-app/releases/download/preview-20261215/bevy-app-web.zip` | 8,150,788 | `6286ef796796bdf74eab20c21118ab32681bc2cd5c2265261ecfe4497816879f` |
| `bevy-app-web.manifest.json` | `https://github.com/Naohiro2g/mc-remote-bevy-app/releases/download/preview-20261215/bevy-app-web.manifest.json` | 4,481 | `c411ca4c123844d1ac02427bb606d628de85a0d3542e4643d1505e2729726082` |

- **coordinator が見たこと**：
  - GitHub API で `preview-20261215`（pre-release、tag object `9742a1c…` → `main` `4121317…`）と workflow run `49491088769` 成功を確認。
  - 上記 2 件を実ダウンロードして照合し、`manifest.json` の `source.commit`（`4121317…`）、`protocols.display_sync_contract.commit`（`6ce475ef64155268037c8e13f063b7151aac6134`、`/ws/sync` 契約変更なし）、`archive`（`8,150,788` bytes、`6286ef79…`）と一致した。
  - `zip` 内の全 19 ファイル（`LICENSE`、`index.html`、`style.css`、`dist/bevy-app.js` 116,332 bytes、`dist/bevy-app_bg.wasm` 25,762,094 bytes、`i18n/*.json` 14 ファイル）がすべて `manifest.json` の `assets` の `bytes`・`sha256` と一致し、`app-config.json`・事前圧縮ファイル・`..` を含む path が存在しないことを確認した。

### Stackへの`preview-20261215`差し替え依頼（2026-12-15、本日単独apply）

- human owner 判断（2026-12-15、案A：本日単独デプロイ）により、`bevy-web@1` の入力を上記 `preview-20261215` の `zip`・`manifest` へ差し替える。`/ws/sync` 契約不変のため `bevy-app` と `bevy-app-lts` の両方が対象。
- 今版から `zip` 内に `i18n/*.json` サブディレクトリ（14 ファイル）が含まれるため、検証機でサブディレクトリの展開・配信、wasm/JS の gzip 生成、`doctor` を通した上で、公開 VPS（現行 `vps-server@24` / `public-web-paper@21`）へ単独 apply する。
- **返却**：apply 時刻・停止時間・新しい `lock_identity`・`mcrctl doctor` 全行・外からの確認（`bevy-app` と `bevy-app-lts` の `/`、`dist/bevy-app_bg.wasm` gzip、`i18n/index.json` と `i18n/ja.json` の HTTP 200、`/ws/sync` 許可 Origin `101`・Origin 欠落 `403`）。

### Stackの`preview-20261215` apply返却と照合（2026-12-15〜16）

- 読んだ knowledge commit：`6aa2891bc1ad4fa7ca5da9d24b3646af80d57ef2`
- 適用元 `mc-remote-stack`：`main` `e6e506de66fa39ae2a5078c03cbc0a3b424f6a1a`（既存 `bevy-web@1`・`compose@26` が `i18n/*.json` サブディレクトリ展開・権限設定・gzip 生成にそのまま対応していたため PR 追加なし、`bevy-web@1` 入力差し替えのみ）。
- 対象 deployment：`public-beta-2400-20261125`（`vps-server@24` / `public-web-paper@21` 維持、入力 `bevy-web@1` のみ `preview-20261215` へ差し替え）。
  - 検証機で事前確認済み：`bevy-app/` 配下全19アセット（`i18n/` 14件含む、ディレクトリ `0755` / ファイル `0644`）、`app-config.json`・事前圧縮なし、`dist/bevy-app.js.gz`（`16,254` bytes、`52c51b9f29138dc00eba2e32667b695dd940eefcb176fa560dba430c2c619636`）・`dist/bevy-app_bg.wasm.gz`（`8,066,216` bytes、`223325261aadcf5cecd190d7d828dd062ef14037b06aef4e15f91c20eefe84d7`）生成、`doctor` PASS、検証機片付け済み。
- **公開 VPS apply**：
  - `plan_id`：`sha256:957d3e55b50fca5e4042e31d8a161f9962e5546e0708d0cb45812af8d81a7126`
  - 2026-12-15 18:35:32.561 JST 開始、停止 18:35:38.074〜18:36:25.011 JST（停止 **46.937 秒**、全体 52.499 秒）。
  - `lock_identity`：`sha256:81b500dd567401f252f5b9e90f7eca4eea72b2582670ebec71175cb2ed55cf6d` → `sha256:2b0a75b3994ade1b41d692aaf2537738276f8704bf781bc417888dc9a8a9492a`。
  - `mcrctl doctor` 全11行 PASS（`bevy-web=healthy count=2`）。backstage 記録：`Naohiro2g/mc-remote-backstage` `main` `446d71b4364883d8b48cbc954565494f86fd4c92`。
- **coordinator が見たこと（2026-12-16、外から）**：
  - `bevy-app.mc-remote.com` と `bevy-app-lts.mc-remote.com` の双方で、圧縮なし（`Accept-Encoding: identity`）の全19アセットが HTTP 200 かつ `bevy-app-web.manifest.json` の `bytes`・`sha256` と全桁一致した（`index.html` 36,465 bytes、`i18n/index.json` 715 bytes、`i18n/ja.json` 3,830 bytes ほか全12ロケールと `LICENSE`・`style.css`）。
  - `/dist/bevy-app_bg.wasm`（`Accept-Encoding: gzip`）は両ホストで HTTP 200、`Content-Encoding: gzip`、`Content-Type: application/wasm`、転送 `8,066,216` bytes（`22332526…`、展開後 SHA-256 `9eecb279…` で manifest 一致）、`If-None-Match` 再要求で HTTP 304。`/dist/bevy-app.js` gzip は転送 `16,254` bytes（`52c51b9f…`）。
  - `/bevy-app-web.manifest.json` 200（`4,481` bytes、`c411ca4c…`）、`/app-config.json` 404、`/healthz` 200（`bevy-app` `2400.1.0` / `24.0.0`、`bevy-app-lts` `2321.2.0` / `23.3.0`）、`/ws/sync` は正規 Origin で 101、Origin 欠落・不正 Origin（`https://evil.example`）で 403 となることを照合した。

## Bevyの3回目の先行デプロイ返却と照合（`preview-20261220`、2026-12-20）

- 参照 knowledge commit：`739b55ef688ff222398557830d2d517fbd1655fc`
- 搬送素材：`mc-remote-bevy-app` `handoff-materials/2026-12-20-bevy-app-preview-20261220-return/materials/return-handoff_ja.md`
- タグ・commit：annotated tag `preview-20261220`（tag object `a549f81afc1e0e209e898f7bd8ef890a51a8fb4f`）→ `main` `bd3200b8b76e16a49a04558a49b93ce81b3b2868`
  - 内包 PR（`preview-20261215` 以降）：PR #9（ルート `README.md` の `LANGUAGE_POLICY.md` 注記＋英語版 `README_L10N/README.en.md`、`7fd47eb`）、PR #10（`.NET箱庭 2400.3.0` 追従：39種ブロックのコード生成 PBR／プロシージャルテクスチャ描画、`16×16×16` 疎チャンク 3D 貪欲結合、5×5 区画、`800×800` 外周、HUD 札 `脚 L` / `照準 +`、13 ロケール `🌐 Language`・小文字 `mc-remote`・`Português (Brasil)` 統一、`75e9c17`）、PR #11（切替式タッチ操作 `タッチ:ON/OFF`・仮想 D-pad・飛行/下降・ドラッグ視点・Pointer Lock 堅牢化、個人版昼夜ライティング［`0..23999` tick・進行既定 ON・南中 55°・WebGL2 単一カスケード `200m` `Gaussian`・1秒毎影向き更新・補助線 `NotShadowCaster`］＆夜間発光［`sea_lantern` / `unstable_tnt`＋近傍 `PointLight`］、`ja-Hira` 中黒 8 方位、`bd3200b`）
- CI / Release Workflow：`ci.yml` Run `50580618705`（`success`）、`release-web.yml` Run `50580683739`（`completed` / `success`）。Release は pre-release（`draft: false`、`releases/latest` なし）

| file | URL | bytes | SHA-256 |
| --- | --- | ---: | --- |
| `bevy-app-web.zip` | `https://github.com/Naohiro2g/mc-remote-bevy-app/releases/download/preview-20261220/bevy-app-web.zip` | 8,182,729 | `ff910f5126fbd569175fd8fcd55fe3344169b0b7060fbf840026273c45f06c43` |
| `bevy-app-web.manifest.json` | `https://github.com/Naohiro2g/mc-remote-bevy-app/releases/download/preview-20261220/bevy-app-web.manifest.json` | 4,482 | `308a6910d57a284e6874d2aee9bda479ea8c9e591d74980b640aed0071e2db35` |

- **human owner の実機確認（LAN 検証環境、`.NET箱庭 v2400.3.0` コンテナ相手）**：
  - デスクトップブラウザ：Scratch ペアリング・操作、`にほんご`（`ja-Hira`）の中黒 8 方位、昼夜ライティング（影のちらつき・途切れなし）および夜間の `sea_lantern` 発光と近傍 `PointLight` を目視確認した。
  - モバイル実機（iPad 第 6 世代 / iPhone）：両機でタッチ操作（`タッチ:ON/OFF` 切替・仮想 D-pad・ジャンプ/飛行/下降・ドラッグ視点）を含め一連の動作を確認した（410 ブロック表示時の iPad 第 6 世代は約 10 FPS ながら観察用途に支障なし、iPhone はより良好）。
  - 次回改善メモ（非ブロッキング）：iPad 等でのタッチコントローラー位置をもう少し画面中央寄りへ調整すること、および低スペック端末向けの影 ON/OFF トグル検討。
- **coordinator が見たこと**：
  - GitHub API で `preview-20261220`（annotated tag `a549f81…` → `main` `bd3200b…`）と `ci.yml` Run `50580618705`・`release-web.yml` Run `50580683739` の成功を確認した。
  - 上記 2 件を実ダウンロードして照合し、`manifest.json` の `source.commit`（`bd3200b8b76e16a49a04558a49b93ce81b3b2868`）、`protocols.display_sync_contract.commit`（`854af789698578d3be1934d8c8c85ddbf5efc728`、`/ws/sync` 契約変更なし）、`archive`（`8,182,729` bytes、`ff910f51…`）と一致した。
  - `zip` 内の全 19 ファイル（`LICENSE`、`index.html`、`style.css`、`dist/bevy-app.js` 116,332 bytes、`dist/bevy-app_bg.wasm` 25,828,546 bytes、`i18n/index.json` ＋ 13 ロケール JSON 計 14 ファイル）がすべて `manifest.json` の `assets` の `bytes`・`sha256` と一致し、`app-config.json`・事前圧縮ファイル（`.gz`/`.br`/`.zst`）・`..` を含む path が存在しないことを確認した。

### Stackへの`preview-20261220`差し替え依頼（2026-12-20、本日単独apply）

- 日曜（金曜・土曜の公開 release 作業日外、`2026-12-04-02`②）の単独 apply として、`public-beta-2400-20261125`（現行 `vps-server@25` / `compose@27` / `public-web-paper@22` 維持）の `bevy-web@1` 入力を上記 `preview-20261220` の `zip`・`manifest` へ差し替える。`/ws/sync` 契約不変のため `bevy-app` と `bevy-app-lts` の両方が対象。
- 構成ファイル数（全 19 ファイル）は `preview-20261215` と同一のため既存 `bevy-web@1`・`compose@27` のまま差し替えできる。検証機で全 19 アセット展開・gzip 生成・`doctor` を事前確認して片付けた上で公開 VPS へ apply する。
- **返却**：apply 時刻・停止時間・新しい `lock_identity`・`mcrctl doctor` 全 11 行・外からの確認（`bevy-app` と `bevy-app-lts` の `/`、`dist/bevy-app_bg.wasm` gzip・ETag `304`、`i18n/index.json` と `i18n/ja-Hira.json` の HTTP `200`、`/app-config.json` `404`、`/ws/sync` 許可 Origin `101`・Origin 欠落/不正 `403`）。

### Stackの`preview-20261220` apply返却と照合（2026-12-20）

- 参照 knowledge commit：`16ab0f6728ccbefab9873fb2313c60768aa92f94`
- 適用元 `mc-remote-stack`：`main` `c1b3c0da63d41c102050ef8faf07045d06fd713c`（`vps-server@25` / `compose@27` / `public-web-paper@22` 維持、`bevy-web@1` 入力のみ `preview-20261220` へ差し替え、PR 追加なし）。
- 対象 deployment：`public-beta-2400-20261125`
  - 検証機事前確認済み：実 Caddy＋実 `unity-sandbox` コンテナ構成で全 19 ファイル展開・`.gz` 生成（`dist/bevy-app.js.gz` `16,253` bytes `c04c96a2b6b57aaef20c12806db51847a7b3eeaf4bc249e6238539c155398836`、`dist/bevy-app_bg.wasm.gz` `8,091,641` bytes `a92dfc2ce362071df7acd44725056f994732913db27635f179f5b364e813d17e`）・`doctor`・`bevy-app` / `bevy-app-lts` 双方の全 19 ファイル `200` / SHA-256 一致・gzip / ETag `304`・`/app-config.json` `404`・`/ws/sync` `101`/`403` を確認後、検証機残余物 0 まで撤去済み。
- **公開 VPS 単独 apply**：
  - `plan_id`：`sha256:714a040e479d17157bd91097dd59868982f2f0cdf3b97f7f92545874d010d0f7`
  - `2026-12-20T14:16:45.075+09:00` 開始（`pull-target-images`）、停止 `14:16:47.499`〜`doctor` `14:17:33.751`（`46.252s`）、完了 `14:17:41.332`（停止開始から **`53.833` 秒**、全体 `56.257` 秒）。
  - `lock_identity`：`sha256:a3c9e331dd1e43857d83612b12397807a75ae184867303e7ef97e0e361ac6c3f` → `sha256:50e0bb96890027936e38a1ad0377fb86751b3ec6466ebfc0961257f526953cca`。
  - 戻し先 `preview-20261215` CAS（`6286ef79…` / `c411ca4c…`）保持。`mcrctl doctor` 全 11 行 PASS（`bevy-web=healthy count=2`）。backstage 記録：`Naohiro2g/mc-remote-backstage` `main` `335acb456b1f406b4dd5522026beb1a765db460f`。
- **coordinator が見たこと（2026-12-20、外から）**：
  - `bevy-app.mc-remote.com` と `bevy-app-lts.mc-remote.com` の双方で、圧縮なし（`Accept-Encoding: identity`）の `/`（`58,923` bytes、`66844ad8…`）、`/i18n/index.json`（`719` bytes、`ae1bb91b…`）、`/i18n/ja-Hira.json`（`4,863` bytes、`147486e0…`）、`/bevy-app-web.manifest.json`（`4,482` bytes、`308a6910…`）が HTTP `200` かつ `manifest.json` の `bytes`・`sha256` と全桁一致した。
  - `/dist/bevy-app_bg.wasm`（`Accept-Encoding: gzip`）は両ホストで HTTP `200`、`Content-Encoding: gzip`、転送 `8,091,641` bytes（`a92dfc2c…`、展開後 `25,828,546` bytes / `a4863b44…` で manifest 一致）、`ETag="dnpazv5hz05y4tfjt"` 付き `If-None-Match` 再要求で HTTP `304` となった。
  - `/app-config.json` は両ホスト HTTP `404`、`/healthz` は HTTP `200`（`bevy-app` `2400.3.0` / `24.1.0`、`bevy-app-lts` `2321.2.0` / `23.3.0`）、`/ws/sync` は Origin 欠落および不正 Origin（`https://evil.example`）で HTTP `403` となることを実測照合した。
