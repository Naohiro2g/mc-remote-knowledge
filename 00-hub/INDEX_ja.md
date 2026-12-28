# mc-remote-knowledge INDEX

public 正本世代の入口です。ここに載る path は、このリポ内で解決できる現行文書です。

## ハブ

| Path | 役割 |
| --- | --- |
| `00-hub/DECISIONS_ja.md` | 公開可能で現行判断に必要な横断決定。旧世代から carry した行は同じ ID・同じ本文 |
| `00-hub/NOTES_ja.md` | 未確定の芽と archive carry-forward 欠落 |
| `00-hub/knowledge-repo-design_ja.md` | public SSOT の構造・trust boundary・運用理由 |
| `00-hub/document-style-guide_ja.md` | 拘束／説明／投影の三層と、骨格→柵→拘束層への錨という説明文書の様式 |
| `00-hub/grand-design-roadmap_ja.md` | 低 drift な粗い相マーカーと横断優先 |
| `00-hub/readme-sample-modernization-roadmap_ja.md` | 各public repoの人間向けREADMEと実行可能sampleをb7〜stableへ整える横断track |
| `00-hub/language-policy_ja.md` | 日本語SSOTの維持と公開面・アプリ・README（`README_L10N/`）の多言語展開方針、転換の経緯、Issue/PRの多言語歓迎（`LANGUAGE_POLICY.md`） |
| `00-hub/authentication-roadmap_ja.md` | 認証現在地、Client Library共通session credential UX、long-lived公開gate、credential-lifecycle再開順序 |
| `00-hub/credential-controls-notes_ja.md` | 草稿：認証の操作、管理コマンド、フラグをプレイヤー、運用管理者、開発で並べた表（long-livedの本格化の前の整理） |
| `00-hub/deployment-interface-design_ja.md` | Scratch product/runtime config、Scratch–Stack contract handoff、一order＋apply／doctorの通常deployment経路 |
| `00-hub/dev-repo-protocol_ja.md` | 4 dev リポの bootstrap、runtime marker、固定票三種 |
| `00-hub/claude-ai-guide_ja.md` | session loop と surface 間の着地方法 |
| `00-hub/claude-ai-instructions_ja.md` | claude.ai instructions |
| `00-hub/llm-agent-boundary-guide_ja.md` | agent の権限・実行・検証境界 |
| `00-hub/release-operations-responsibility-design_ja.md` | 公開runbook、物理host、deployment、component担当、gate coordinator、人間release ownerの責務、test tier／change cone／常設dev harness／gate manifest／release close、公開マイクラ箱庭の周辺プラグイン定例更新ルーチン（`2026-12-19-03`） |
| `00-hub/release-gate-notes_ja.md` | 公開release gateの確認票、coordinator、phase、exact set、許可済み次操作の状態集約 |
| `00-hub/release-train-notes_ja.md` | 横断の版（X.Y）の台帳。X.Yごとに出したcomponentと版、そのときのセット、protocolの版 |
| `00-hub/provisional-lts-switch-instructions_ja.md` | `#52`（2026-12-27 日曜午前）の`2400.3`仮LTS切り替え・`-beta` 3系統停止の依頼と、`#9`（2027年3月本LTS `rc1`）までの週次リリース全体計画 |
| `00-hub/2400-4-release-instructions_ja.md` | `#1`「入門・参加アプリの完成形」（`2400.4.0`、2027年1月9日目標）の各リポ依頼・確定スコープ・PR現在地・Stack WireScope CSP要件 |
| `00-hub/23212-gate-scratch-unity-test-instructions_ja.md` | `2321.2`横断release gateで、凍結した`2321.2-set-1`のScratchとUnity箱庭を試すhuman owner向けの実施票（LANの接続先の一覧と切り替え、両方の接続先でのペアリングとerrorの表示、Unity箱庭の建築とプレイヤーとチャット、パレットとpicker、Windowsのランチャー） |
| `00-hub/23212-gate-live-test-instructions_ja.md` | `2321.2`横断release gateで、McRemoteの候補をPaper 26.3で試すhuman owner向けの実施票（ゲーム内の文の言語、新しいreason、前のPythonとScratchがそのまま使えること） |
| `00-hub/23211-gate-live-test-instructions_ja.md` | `2321.1`横断release gateで、mc-remote.comに置いた候補を試すhuman owner向けの実施票（HUDを1.21.11と26.3で、Scratchのパレットとpickerと作品、Pythonの`sb`への接続、公開の後のタブレット） |
| `00-hub/decisions-deferral-inventory-plan_ja.md` | DECISIONSで「bN」へ送った残りの棚卸し計画（草稿、初回stableの後に実施） |
| `00-hub/b10-gate-live-test-instructions_ja.md` | b10横断release gateで、ケータリング型簡易版の固定した3つのZIPをWindows 11／macOS／Linuxで試すhuman owner向けの実施票（取得、警告の記録、1台構成とLAN構成、記録の注意） |
| `00-hub/b10-gate-close-instructions_ja.md` | b10横断release gateを閉じる前の、McRemoteとScratchの`handoff-materials`の分類の依頼 |
| `00-hub/stable-gate-confirmation-instructions_ja.md` | 初回stable（2321.0.0）横断release gateを開いたときの確認票の依頼（rc1のtagの後の変更、版の番号だけの変更、McRemoteのrc2で旧キーの移行の処理を外すこと、PyPIの既定の版、箱庭の名前） |
| `00-hub/stable-gate-work-instructions_ja.md` | 初回stable（2321.0.0）横断release gateの着手依頼（McRemoteのrc2の公開、各componentのstableの候補、Stackのrc2のpresetと事前の起動、WebのScratchとWireScopeの名前の影響の確認） |
| `00-hub/stable-gate-release-instructions_ja.md` | 初回stable（2321.0.0）の公開の依頼（2026-10-31に凍結したexact setを、11月1日 0:00から作り直さずに公開する順番、凍結値、公開の後の照合） |
| `00-hub/stable-gate-close-instructions_ja.md` | 初回stable横断release gateを閉じる前の、各担当の`handoff-materials`の分類と、公開の後の残り（Scratchのdevelopへの取り込み、StackのServerBackupの確認、ブロック一覧の照合の条件、旧セットの扱い）の依頼 |
| `00-hub/rc1-gate-confirmation-instructions_ja.md` | rc1横断release gateを開いたときの確認票の依頼（2321への切り替えの変更範囲、README導線、rollback、park確認の各項目） |
| `00-hub/rc1-gate-work-instructions_ja.md` | rc1横断release gateの着手依頼（toolingから始める依存順、各担当の作業、日程） |
| `00-hub/rc1-gate-live-test-instructions_ja.md` | rc1横断release gateで、mc-remote.comに置いた候補を試すhuman owner向けの実施票（b10からの版の更新、新しい`はじめに.html`、23.2.0と23.2.1の組み合わせ、26.3の名前） |
| `00-hub/rc1-gate-release-instructions_ja.md` | rc1横断release gateの合格の後、凍結した`rc1-integrated-artifact-set-1`をそのまま公開する依頼（順番、fast-forward、tag、prerelease、凍結値との照合、Release本文、PythonのWireScopeの注意書き、公開の後の作業） |
| `00-hub/rc1-gate-close-instructions_ja.md` | rc1横断release gateを閉じる前の、各担当の`handoff-materials`の分類と、Stackへの候補の置き場所の中身の削除の依頼 |
| `00-hub/stack-b9-b10-close-instructions_ja.md` | Stackのまだ分類していない`handoff-materials`（b9／b10の期間を含む）のclose分類と、Backstageのb9／b10のclose返却にあったStackへの確認4件の依頼 |
| `00-hub/b9-gate-confirmation-instructions_ja.md` | b9横断release gateを開いたときにMcRemote／Python／Scratchへ出す確認票依頼（契約2件、PyPIの準備、移管の材料）と、gateの条件にしないJavaへの問い |
| `00-hub/b9-gate-work-instructions_ja.md` | b9横断release gateの確認票の返却を受けて出す着手依頼（依存順、10/6の確認点、移管の実施、契約2件、PyPI.orgのjob） |
| `00-hub/b9-gate-live-test-sheet_ja.md` | b9横断release gateの凍結後、devの通常環境で行う統一実施票（JARの差し替え、live-auto、Python、移管したBridgeとWireScope） |
| `00-hub/b9-gate-close-instructions_ja.md` | b9横断release gateを閉じる前の、各repoの`handoff-materials`の分類の依頼 |
| `00-hub/b8-gate-confirmation-instructions_ja.md` | b8横断release gateを開いたときにMcRemote／Python／Scratch／Stackへ出す確認票依頼 |
| `00-hub/b8-gate-work-instructions_ja.md` | b8横断release gateの確認票の返却を受けて出す着手依頼（blockerと非blocker、依存順、日程の確認点） |
| `00-hub/b8-gate-live-test-sheet_ja.md` | b8横断release gateの凍結後、devの通常環境で行う統一実施票（環境準備、live-auto、Python、Scratch、live-human） |
| `00-hub/terms-glossary_ja.md` | 横断語彙 |
| `00-hub/sandbox-layers-guide_ja.md` | 考え方の正本「マイクラリモコンの「箱庭」とは何か」。日本語の部分と英語の部分。箱庭、参加アプリ、クライアントの3層（`2026-11-28-01`、`2026-11-30-01`） |
| `00-hub/participant-apps-alignment-notes_ja.md` | 参加アプリ2種（`Unity Webアプリ`・`Bevy Webアプリ`）の違い・軸B比較表（`2026-12-05-01`②） |
| `00-hub/favicons/README_ja.md` | `mc-remote`横断の赤キューブ系SVG favicon 7種マスター（`01-portal.svg`〜`07-wirescope.svg`）、リアルタイム確認・診断・書き出しページ（`preview.html`）、派生形式規約（`2026-12-27-04`・`2026-12-28-02`） |
| `00-hub/ogp/README_ja.md` | `mc-remote`横断の日英併記`1200×630`軽量JPEG OGPマスター5種と`<meta>`組み込み規約（`2026-12-28-01`） |
| `00-hub/world-persistence-design_ja.md` | `.NET箱庭`・`Python箱庭`・`マイクラ箱庭`横断の3層世界データ永続化・`viewerPoses`/`flying`再現・しおり/Undo・`.mcrclip.json`作品クリップ＆集合展示設計（`2026-12-27-05`） |
| `00-hub/external-facts_ja.md` | 決定が `F-<topic>` で参照する外部事実の生きた台帳（調査日・状態・次回確認を更新する） |
| `00-hub/domain-knowledge-modules-design_ja.md` | 起案。領域知識を domain knowledge module として分離する方式（`2026-07-02-01` の起案正本） |
| `00-hub/world-constants-facts_ja.md` | 旧世代 archive から carry。次元×世代別の世界定数実値表（`y_ground`/`y_sea`/`y_lava`/`y_cloud`/`y_steve_min`/`y_steve_max`）。domain knowledge の最初の実体候補 |
| `00-hub/world-coordinates-facts_ja.md` | 座標・方位・高度の読み方。ブロックは区間でプレイヤーは足の点、右手系と北向きの標準、本家の版ごとの変化、26.3とマイクラリモコンの値の対応（図は`00-hub/images/world-coordinates/`） |
| `00-hub/world-constants-provision-notes_ja.md` | 旧世代 archive から carry。世界定数・catalog をサーバーからクライアントへ配る動機（VS Code 自動補完のための実ファイル化・環境スイッチング構想）を記した設計メモ |

## 現行 contract / client design

| Path | 役割 |
| --- | --- |
| `10-protocol/versioning-design_ja.md` | protocol version と release compatibility の contract |
| `10-protocol/beta-to-stable-release-roadmap_ja.md` | method成熟状態、b6 sign／b7 direction／b8 entity lifecycle、WireScope companion、Paper 26.x pulse、初回stableまでの現行roadmap |
| `10-protocol/polyglot-client-roadmap_ja.md` | Java bootstrapを起点に、developer experience評価、Python／Java比較、既存conformance資産の一般化、TypeScript／browser／C#展開へ進む多言語Client Libraryロードマップ |
| `10-protocol/polyglot-phase-ef-plan_ja.md` | Phase E（Protocol Inventory）とF（共有fixtureの一般化）の進め方。`2026-10-23-01`の案と判断 |
| `10-protocol/polyglot-e2-plan_ja.md` | E2の案。Inventoryの各行の分類と、未確定（承認の拒否、close、timeout、再送、再接続、serverの寛容さ）の案。未批准 |
| `10-protocol/protocol-inventory_ja.md` | E1の表。Protocolの各methodと能力を、どのcomponentが投影しているか（返却済みの列だけ埋める）とPhase Dの開発体験 |
| `10-protocol/protocol-tooling-migration-plan_ja.md` | b8後へ送ることが確定（2026-09-13-02）したProtocol／WireScope／Bridge／TCP接続の移管評価、monorepo・分離・hybrid候補、park境界 |
| `10-protocol/protocol-tooling-migration-human-guide_ja.md` | 同移管計画の人間向けverbatim版。自動開始を禁止するhard gate、再開前の提示事項、未決範囲 |
| `10-protocol/wire-format-design_ja.md` | wire envelope、hello/auth、command/error の contract |
| `10-protocol/dimension-key-design_ja.md` | protocol 22のDimensionKey入力／出力、build context、surface投影、protocol 21非互換境界 |
| `10-protocol/block-value-design_ja.md` | protocol 22の構造化block value、set／get対称性、多言語・Scratch投影の説明正本 |
| `10-protocol/catalog-block-tags-design_ja.md` | catalogのblockへのタグ（`2026-09-30-08`で採用、実装は初回stable後）の仕様案と担当別作業案 |
| `10-protocol/sound-extension-notes_ja.md` | 初回stable後のサウンド拡張（シーケンス演奏、イベント登録、後続の候補）の検討メモ。Paperのサウンドの事実とScratchの音のブロックとの対応を含む |
| `10-protocol/learner-error-diagnostics-notes_ja.md` | 学習者が直し方まで分かるエラー（reasonとdata）、適用中の権限と上限の照会、FASTの性能と専用JARの検討メモ。未決定 |
| `10-protocol/api-reference-metadata.json` | ホームページのAPI一覧の生成用metadata（載せる版、分類、一行の用途。契約の中身はwireから読む） |
| `11-plugin/platform-design_ja.md` | server plugin / loader の設計境界、availability guard、認証設定lifecycle、credential 永続化と失効耐性（§9） |
| `11-plugin/b7-live-gate-followup-instructions_ja.md` | b7 handle reason／session permission修正とtargeted再検証のMcRemote担当向け確定指示 |
| `12-python-client/python-client-guide_ja.md` | Python client の公開利用面 |
| `12-python-client/b7-permission-contract-followup-instructions_ja.md` | b7 successor fixtureとpermission説明へ追従するPython担当向け確定指示 |
| `12-python-client/pypi-soak-uv-readme-instructions_ja.md` | TestPyPI soak（遷移ゲート①〜④）とuv前提README／移行ガイド再構築のPython担当向け指示（`2026-09-26-03`） |
| `12-python-client/mc-constants-design_ja.md` | constants / catalog の生成・配布設計 |
| `13-scratch-client/debug-session-design_ja.md` | debug / observation session の設計 |
| `13-scratch-client/scratch-execution-model-design_ja.md` | Scratch 実行モデルと stream の前提 |
| `13-scratch-client/scratch-upstream-design_ja.md` | upstream 追従と contribution の一方向弁 |
| `13-scratch-client/scratch-roadmap_ja.md` | Scratch の現行 release scope、検収基線、R3 作業束 |
| `13-scratch-client/scratch-block-value-projection-design_ja.md` | protocol 22 block値のStateText／BlockInfoText／Picker／ErrorText投影 |
| `13-scratch-client/b7-permission-fixture-amendment-instructions_ja.md` | b7 session permission contractのsuccessor fixtureを発行するScratch protocol owner向け確定指示 |
| `13-scratch-client/scratch-project-storage-transfer-design_ja.md` | 作品共有の責任分界、ブラウザ／ファイル保存、スプライト・ブロックの移送モデル |
| `13-scratch-client/scratch-lan-package-design_ja.md` | Scratch LANパッケージの取得、置き場所、起動と終了、再開と更新、作品の保存、人間チェック |
| `13-scratch-client/scratch-plan_ja.md` | **原点文書（完全保存・改訂しない）**。再始動の起点。現行 contract の正本ではなく、食い違う場合は 10-protocol が優先（`2026-07-26-01`） |
| `16-java-client/README_ja.md` | 現行Java Client Libraryのrepository、group／root package、build境界、Java bootstrap baseline、次の縦slice |
| `17-typescript-client/README_ja.md` | 一般用途TypeScript Client Libraryのrepository、`@mc-remote/protocol`との関係、bootstrapの手順と範囲 |
| `18-csharp-client/README_ja.md` | C# Client Libraryのrepository、根のnamespace、target、Unityとの関係、bootstrapの手順と範囲 |
| `19-unity/README_ja.md` | .NET箱庭とUnity Webアプリのrepository（`mc-remote-unity-sandbox`に同居）、置くもの、Unityの版、公開の名前、旧for Unityと二つの世界、repoを分けるとき、bootstrapの手順 |
| `21-rust-client/README_ja.md` | Rust Client Libraryのrepository、位置づけ（Pythonから使う形とピュアRust、Bevy）、決めたこと（crate名、edition、toolchain、最初の縦slice）、開発環境、bootstrapの手順と範囲 |
| `22-bevy/README_ja.md` | Bevy Webアプリのrepository（`mc-remote-bevy-app`）、.NET箱庭のserverへつなぐBevy Webアプリ、`/ws/sync`の追い方、`bevy-sandbox`との境目、決まっていないこと、bootstrapの手順 |

## WireScope

| Path | 役割 |
| --- | --- |
| `15-wirescope/README_ja.md` | source／station／browser三役モデルから入る人間向け入口 |
| `15-wirescope/wirescope-deployment-design_ja.md` | public browser hostname、browser source handoff、station、deployment profile、capability、LNA、failure semantics、長期ビジョンの説明正本 |
| `15-wirescope/wirescope-station-attach-design_ja.md` | 共通appのadapter、observer session、artifact、Python browser-loopback参照profile、Stack gateの説明正本 |

## 耐久層

| Path | 役割 |
| --- | --- |
| `20-教材/ai-learning-design_ja.md` | 学習支援の哲学、AI 委譲境界、Scratch / Python の並列ビークル論 |
| `20-教材/client-sample-learning-ux_ja.md` | Client repoのREADME隣接examplesと`mc_remote_samples`のconcept-first多言語比較面のowner・学習UX |
| `20-教材/environment-guide_ja.md` | 教材・OSS の想定実行環境、uv 統一、deployment profile とケータリング型の区別 |
| `20-教材/curriculum-design_ja.md` | カリキュラム：決まった道筋を方便として作る位置づけ、①2進数からドットマトリクスフォントと時計、②モンテカルロ法、③マイクラ課題の順番、言語と出力先、これまでの教材の場所、これまでの記録とのつながり、置き場所の候補 |
| `20-教材/xyz-space-learning-design_ja.md` | 最初のコマの教材：XYZ軸を足場にブロックを置く、並行動作を試して分かる、マイクラ課題とPythonへのつなぎ |
| `20-教材/jupyter-notes_ja.md` | デモ .ipynb の autoreload / CWD / 実行順序依存の注意点 |
| `token-hygiene-guide_ja.md` | 情報を失わず context token を減らす運用 |

## 広告宣伝

| Path | 役割 |
| --- | --- |
| `30-広告宣伝/README_ja.md` | homepage、半自動release notes、技術記事とproduct gateの境界 |
| `30-広告宣伝/homepage-architecture-design_ja.md` | 公式ホームページ（mc-remote.com）の位置づけ、サブドメイン集約、収容・デプロイ契約、反ドリフト規律（文言の正本はページ） |
| `30-広告宣伝/homepage/` | 公式ホームページ（mc-remote.com）の公開HTML/CSS/アセット実体（マスター） |
| `30-広告宣伝/tech-blog/tech-blog-notes_ja.md` | テックブログのネタのポケットと、下書き、投稿、投稿後の流れ |

## Evidence

| Path | 役割 |
| --- | --- |
| `14-evidence/README_ja.md` | public / private / Git 外の visibility policy |
| `14-evidence/beta-verification-design_ja.md` | b5〜b8 event・sign・direction・entity・WireScope compatibilityのassertion inventory、test class／tier、横断検証境界 |
| `14-evidence/INDEX_ja.md` | public sanitized record の索引。新世代開始時点では空 |

## 初回 seed に含めないもの

- 旧 `NOTES`、session memo、過去 release 固有の gate notes
- 過去の evidence / raw artifact
- private ops、provider / account / cost / host の実値
- superseded または移行中の protocol / API / wire 詳細
- 公開可否・ライセンスが未確認の資料

必要になって archive を参照した場合は、archive link を恒久依存にせず `00-hub/NOTES_ja.md` へ carry-forward 欠落を登録します。
