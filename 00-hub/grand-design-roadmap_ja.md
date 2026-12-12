# マイクラリモコン グランドデザイン / 実行ロードマップ

> public 正本世代の粗い相マーカー。日々の task list は焼かず、各 dev session が INDEX・DECISIONS・NOTES から生成する。

## 現在地

**現在はR1／R2を基線として維持し、R3進行中**（2026-08-26更新）。R1／R2／R3は利用者価値と
成熟段階、b6／b7／b8／rc／stableはproduct release列、ケータリング／教材／広報はreleaseをまたぐ
並走trackであり、別の軸です（`2026-08-26-09`）。

機構モード（versioning-design §10.9）：Python API＝**mature**（b9からPyPI.orgへpre-release、`2026-10-05-03`）、McRemote＝**bootstrap**（GitHub留め）（`2026-09-26-03`）。

この節は R1／R2／R3 の粗い現在地を保持します。相を見直すときは理由を DECISIONS に残して反映します（`2026-09-26-01`）。

## 1. 戦略姿勢

- 初学者へ広く案内する前に、導入・観察・復旧の体験を揃える。
- 開発者・学習支援者・OSS contributor へは、判断理由と build-in-public を先行して開く。
- `stable` / `beta` を上下関係にせず、現状の公式提供は観察・検証・学習・貢献の主活動面である `beta` を優先する（`2026-07-22-01`）。
- 生成物の量より、利用者が観察し、自分で正しさを判断できることを gate にする。
- 公開 server package / runbook は `mc-remote-stack`、private ops は `mc-remote-backstage` に分ける。

## 2. 相

| 相 | 状態 | 残る意味 |
| --- | --- | --- |
| R1 — 作れる | 完了・回帰基線 | Python／API／建築機能を各releaseで維持する |
| R2 — 安全につながる | 完了・回帰基線 | pair／token／permission／Bridge／復旧境界を各releaseで維持する |
| R3 — 学べる・教えられる | 進行中 | Python／Scratch、WireScope、保存・再利用、ケータリング運用、教材、第三者setup／復旧を一つの体験へ閉じる |

R3は旧R3-A／B／Cを計画単位にせず、API learning surface、保存・再利用、観察・debug、release／運用package、
curriculum／teacher handoffの能力trackで管理する。これは旧記録を削除する意味ではなく、作業順、価値gate、
component sliceを同じ文字suffixへ重ねないための現行整理である。R4はpost-Aprilの価値目標が定まるまで新設しない。

初回stableまでのrelease列、Paper 26.x対応、method状態は
[betaから初回stableまでのreleaseロードマップ](../10-protocol/beta-to-stable-release-roadmap_ja.md)、
Scratch固有の現状は[Scratch roadmap](../13-scratch-client/scratch-roadmap_ja.md)、保存境界は
[作品の保存・移送設計](../13-scratch-client/scratch-project-storage-transfer-design_ja.md)を正とする。

## 3. 2027年4月までの粗い時間軸

| 時期 | product | 並走track |
| --- | --- | --- |
| 2026-08末 | b6／protocol 23.0.0公開済み | sign、poke、browser保存を横断統合 |
| 2026-09前半 | b7／23.1.0：direction、lightning、ParticleBuilder Stage 1 | README／sample Pass A、homepage骨格、Paper 26.2 pulse |
| 2026-10-03 | b8：entity lifecycle＋particle Stage 2＋サウンド、Windowsでの検証。MCは1.21.11だけ（`2026-09-30-02`、`2026-09-30-07`） | README／sample Pass B、ケータリングPC／kitで更新・rollback検証開始 |
| 2026-10-05 | b9公開：API freeze（APIは変えない）、Protocol／WireScope／Bridgeを`minecraft-remote-tooling`へ移管、Python APIをPyPIへ登録（`2026-09-30-03`、`2026-10-05-01`〜`-03`） | Javaは初回stable後に追従して移管を再検証（`2026-09-30-04`） |
| 2026-10-17 | b10：setBlocksのtick分割、単一JAR（1.21.11と26.3）、Scratch LANパッケージ。pre-releaseで試し、止まればb11（`2026-10-07-03`、`2026-10-13-02`、`2026-10-13-05`、`2026-10-13-07`） | 3 OSでのdogfooding |
| 2026-10-24まで | rc1 | 外部testerへ準備済み環境、手順、検証票、feedback導線を提供 |
| 2026-11-07 | 初回stable（`2026-10-13-06`） | stable導入／更新情報と採用Paper 26.x supportを公開 |
| 2026-12〜2027-01 | stable保守 | 運用手順化、機能実現位置とsampleを使った教材・学習path作成 |
| 2027-02 | fixes中心 | 別支援者によるcold setup、開始、障害復旧rehearsal |
| 2027-03 | classroom artifact freeze | 教材固定、本番相当dry run、修正だけを許可 |
| 2027-04 | 3月に選定したstableで新学年開始 | 学習者観察を後続releaseへ還流、独自Mob／agent型建築curriculumを段階開始 |

## 4. 現在の横断優先

1. 初回stable（protocol `23.2.1`／artifact `2321.0.0`）を2026-11-01に4 repoのLatestとPyPI.orgへ出し、`2321.1.0`（PythonとScratchの改善）を2026-11-09に出した。b9からrc1までの経緯は`00-hub/release-gate-notes_ja.md`にある
2. 2026-12-01に`2400.0.0`（protocol `24.0.0`）を出した。`2321`の系列（McRemote `2321.2.0`は11月26日、Unity箱庭`2321.2.0`は12月1日）を最初のLTSにして、公開の箱庭では`-lts`の名前で出している（`2026-11-19-02`、`2026-11-21-01`、`2026-11-21-03`）。現在の`2321`は試験運用中の仮LTS。出した版は`00-hub/release-train-notes_ja.md`の台帳にある
3. 12月から当面、公開のreleaseを毎週土曜の12時（JST）までに出し、出すものがある週だけ台帳で番号を取る（`2026-12-03-01`）。12月5日に、最新版の.NET箱庭とUnity Webアプリを`2400.1.0`にした（ブロック39種類、区画5×5、プレイヤーの位置と向きの直し。`2026-12-01-02`、`2026-12-04-01`）。12月12日にScratchとPythonの`2400.2.0`を公開し、公開の最新版Scratchを差し替えた。PythonはPyPI.orgで公開済み。この公開でプロトコルは`24.0.0`のまま（[12月12日の公開記録](2400-2-release-instructions_ja.md#12月12日の公開2026-12-12)）
4. protocol `24.1.0`（helloの世界定数）と`2400.3.0`は12月19日に最新版として公開予定。12月26日に`2400.3.0`を次の仮LTSに指定し、`-lts`の名前を切り替える予定。次のLTSは2027年3月で、第1週にrc1を出し、上旬のうちにLTSを打つ。2027年4月から使う人には3月のLTSを勧める（`2026-12-03-03`、`2026-12-03-04`）。サウンドの拡張と、titleとactionbarのAPIは`24.1`の後
5. .NET箱庭とUnity Webアプリを入門の入口にする。ホームページのはじめる（1）は`scratch-lts`から`dotnet-sb-lts`へつなぎ、`unity-app-lts`で見る（`2026-11-20-03`、名前は`2026-11-28-02`）。Bevy Webアプリは、デビューまで公開VPSへ先に出し続け、デビューのときにUnity Webアプリとの違いを揃える。2つのアプリは、どちらが先に作ってもよい（`2026-12-04-02`、`2026-12-05-01`）
6. `lookAt`、空間query、player別previewを含むサウンド以外の新APIは、初回stable後へ送った（`2026-09-30-03`）。
7. rc1から外部testerが会話履歴なしで開始・更新・復旧・feedbackできる入口を用意し（feedbackはknowledgeのGitHub Issues）、homepage／release情報／技術記事を並走させる。
8. long-lived credentialの公開gateは閉じたまま、ケータリングで実需要を観察してから再開する。

個別 repo の「次の一手」は保存せず、その repo の NOTES と contract から都度生成します。

README／sample trackの説明正本は
[README・sample近代化ロードマップ](readme-sample-modernization-roadmap_ja.md)です。本格的な独自Mob、
独自AI、教育版agent式建築の再構成、Scratch extension分割は初回stableへ押し込まず、2027年春からの
curriculum／product trackとして段階化します。

## 5. 不変の gate

- protocol / plugin / clients の互換主張は test evidence を伴う。
- `live-human` は sanitized evidence record を残す。
- vanilla Java / Bedrock の基線を壊さず、追加観察面は任意導入にする。
- public contributor が archive / backstage を読まなくても判断できる。
