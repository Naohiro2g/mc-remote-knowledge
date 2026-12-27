# 参加アプリの違い（Unity WebアプリとBevy Webアプリ）

.NET箱庭へ`/ws/sync`でつなぐ2つの参加アプリの違いを、対等な2列で並べる（`2026-12-05-01`②）。どちらが先に作ってもよく、
もう一方が後から合わせる。マイクラ箱庭と.NET箱庭の違い（軸A）は、ここに置かず、`Naohiro2g/mc-remote-unity-sandbox`の中の
文書に置く（同①）。

## 状態の語

| 語 | 意味 |
| --- | --- |
| 先行実装 | こちらが先に作った |
| 追従済み | 先に作った方に合わせた |
| 追従待ち | 先に作った方に、まだ合わせていない |
| 環境デフォルト | エンジンや実行環境の既定のまま |
| 意図的差分 | わざと違えている。比べてどちらが良いか、調整できるようにするのが良いかを判断する材料にする |

## 表の直し方

各担当が返却を返すときに、該当する行を1〜2行添える。coordinatorが着地させる（同③）。細かな実装と設計は、各dev repoに置く。

## 表

基準は.NET箱庭`2400.3.0`（2026-12-19、描画・区画仕様は`2400.1.0`から継続）。Unity Webアプリは`2400.3.0`（`#1` `2400.4.0`候補：[Unity PR #9](https://github.com/Naohiro2g/mc-remote-unity-sandbox/pull/9) `main@417bd78`・[PR #10](https://github.com/Naohiro2g/mc-remote-unity-sandbox/pull/10) `main@5437a7f`マージ済み、OPEN [PR #11](https://github.com/Naohiro2g/mc-remote-unity-sandbox/pull/11) `037f13ab`同梱承認済み、`00-hub/2400-4-release-instructions_ja.md` §1）、Bevy Webアプリは`preview-20261220`（公開VPSの`bevy-app`と`bevy-app-lts`、2026-12-20反映済み、`#1`で`2400.4.0`正式デビュー予定）。`#1`〜1月の先行開発分担として、`Bevy Webアプリ`はタッチ操作・個人時刻の昼夜運行・シャドウ／フォグを先行し、`.NET箱庭`／`Unity Webアプリ`はワールド保存（自動保存・しおり・作品クリップ／集合展示）の設計を先行する（`2026-12-27-03`②）。

| 項目 | Unity Webアプリ | Bevy Webアプリ (`preview-20261220`) | 事情と乗り越えの軌跡 |
| --- | --- | --- | --- |
| ブロック | 先行実装：39種類を、それぞれの見た目で描く | **追従済み**：39種類すべてをコード生成 PBR／プロシージャルテクスチャで描画（Mojang 素材不使用） | 両アプリとも外部テクスチャに頼らずコード生成で 39 種を実装 |
| 大量ブロック描画（`2400.3.0`） | 先行実装：`16×16×16` チャンク 3D 貪欲結合（[Unity PR #7](https://github.com/Naohiro2g/mc-remote-unity-sandbox/pull/7)） | **追従済み**：`sync-core` に `16×16×16` 疎チャンク＋フレーム末 `flush_dirty_chunks` 3D 貪欲結合を実装（2 万 `setBlock` 検証済み） | WebGL 描画ドローコール削減のため両者ともチャンク単位の貪欲結合を採用 |
| 区画とワープ | 先行実装：5×5、25個 | **追従済み**：5×5（`0〜24`）、折りたたみ操作ガイド付き | 右下パネルに 5×5 グリッドと `<details>` 折りたたみを収めた |
| 地面と歩ける範囲 | 先行実装：外周 `800×800`（`[-400, 399]`）で停止 | **追従済み**：`±399.7` で外周停止、`y <= -100.0` で初期位置リスポーン | — |
| HUDの札 | 先行実装：`脚 L` / `照準 +`（`Q`を2回で替わる） | **追従済み**：`脚 L` / `照準 +`（括弧なし、13 ロケールで `L`/`+` 統一） | 10 月以降使ってきた視認性の高い札表記へ両アプリで統一 |
| UIの構成 | 意図的差分：Unity内UIを本線として保つハイブリッド（WebGLの文字入力・多言語描画等の難所のみ最小JSブリッジで補う、`2026-12-19-05`） | 意図的差分：ブラウザのHTML／CSSオーバーレイUI | BevyはWeb専用オーバーレイに割り切ってIMEと多言語を軽く越えた。UnityはEditor再生・単体ビルドでも動く「Unityアプリ制作入門の見本」の価値を守るためエンジン内UIを本線に残す |
| L10N | **意図的差分（12ロケール・[Unity PR #9](https://github.com/Naohiro2g/mc-remote-unity-sandbox/pull/9) `main@417bd78`マージ済み、`2026-12-27-03`）**：`hi`除く12ロケール（`hi`・未対応は`en`）、水色地球儀＋`Language: <nativeName> ▼/▲`、`ja-Hira` 8方位は音読み（`なんせい`等）、`Legs`下半身訳統一（`Gambe`/`Piernas`/`Jambes`/`Beine`/`Benen`/`Ben`/`Pernas`/`腿`）、中文はネイティブ指摘待ち | 先行実装：13ロケール更新（`🌐 Language` 固定、`mc-remote` 小文字統一、`Português (Brasil)`、`ja-Hira` やさしい日本語＋中黒 8 方位） | Unityはハイブリッド（`2026-12-19-05`、IMGUI＋同梱`NotoSansJP-Subset.ttf`、フォント増0 B）維持のため結合文字の`hi`を見送り、13ロケール全対応はHTML/CSSオーバーレイのBevyが担う。`ja-Hira` 8方位は音読み／訓読みの比較分岐とし、中文訳語は全12ロケール対応表で直接照合・ネイティブ待ち |
| タッチ操作 | 追従待ち（`#1`の3-B PRで切替式`タッチ:ON/OFF`実装予定） | **先行実装**：切替式（`タッチ:ON/OFF`、仮想 D-pad＋飛行/上下＋ドラッグ視点）、iPad 第6世代・iPhone で実機確認 | 狭い画面でチャット/区画UIと干渉しないよう ON 時はパネル自動折りたたみで解決 |
| 個人版の昼夜・夜間発光 | 追従待ち（`#1`の3-A PRで照明・影`200m`・線形フォグ・個人昼夜・夜間発光を実装予定） | **先行実装**：`0〜23999` tick 個人時刻（既定 20 ticks/s 進行 ON、南中 55°、1秒影更新）、太陽・月＋夜間 `sea_lantern` / 不安定 TNT 発光・近傍 `PointLight` | WebGL2 は単一カスケード `200m`＋`Gaussian`＋1秒ステップ更新で影ちらつきと GPU 負荷を両立 |
| アイコン／タブ識別（`2026-12-27-04`） | **反映済み（[Unity PR #10](https://github.com/Naohiro2g/mc-remote-unity-sandbox/pull/10) `main@5437a7f`）**（正本 `00-hub/favicons/03-unity-sandbox.svg`、`WebGL.data`増0 B）：草天面＋緑の垂れ赤キューブ＋上寄せ**黒**正方形 `#111318`。`.NET箱庭 LAN` `/launcher`・`はじめに.html`・Windows `.exe` `<ApplicationIcon>` は `06-launcher-settings.svg`（歯車抜き） | 反映待ち（正本 `00-hub/favicons/04-bevy-sandbox.svg`）：同キューブ＋上寄せ**白**正方形 `#FFFFFF` | 共通の赤＋白帯キューブでブランドを示しつつ、`16×16` 実寸タブで一目で区別できる黒／白マーカー色差と `<mask>` 歯車を採用（iOS 用 `apple-touch-icon.png` は `#EEF2F7` 背景プレート） |
| 観察者姿勢・飛行状態の復元（`2026-12-27-05`） | **設計先行・Slice A 実装・2段WebGL検証済み（OPEN [Unity PR #11](https://github.com/Naohiro2g/mc-remote-unity-sandbox/pull/11) `037f13ab`、`#1`同梱承認）**：`/ws/sync` の `playerPose` へ任意 `flying?: boolean` を追加し、初期接続・再同期時のみ前回の位置・向き・飛行状態を復元（複数タブ`poseSeq`同期修正含む） | 追従待ち：`.NET箱庭` PR #11 マージ後の確定 `main` commit 基準で `sync-core` / `bevy-app` で任意 `playerPose.flying` を追従 | 生 `viewerId` を保存せず `SHA-256("mcr-viewer-v1:" + viewerId)` 鍵で最大 64 件 LRU 保持。ワールド復元自体は `worldEpoch++`＋既存 `snapshot` 配信のため新メッセージ不要 |

出典：`14-evidence/records/2026-12-04-unity-2400-1-candidate-live-human_ja.md`、`00-hub/unity-2400-1-release-instructions_ja.md`の
「Bevyの返却と照合（2026-12-05）」、`00-hub/bevy-advance-deploy-instructions_ja.md`の「Bevyの2回目の先行デプロイ返却と照合（`preview-20261215`、2026-12-15）」「Stackの`preview-20261215` apply返却と照合（2026-12-15〜16）」「Bevyの3回目の先行デプロイ返却と照合（`preview-20261220`、2026-12-20）」「Stackの`preview-20261220` apply返却と照合（2026-12-20）」、および`2026-12-27-03`（Unity確定搬送票 2026-12-21、[Unity PR #9](https://github.com/Naohiro2g/mc-remote-unity-sandbox/pull/9)）、`2026-12-27-04`（横断SVG favicon 7種、`00-hub/favicons/`）、`2026-12-27-05`（3箱庭横断の世界データ永続化・`viewerPoses`/`flying`再現・`.mcrclip.json`、`00-hub/world-persistence-design_ja.md`）。
