# `#1`「入門・参加アプリの完成形」（`2400.4.0`）の依頼と進捗（2027年1月9日目標）

> **2027-01-09（土）12:00 JST** までに、`#1`「入門・参加アプリの完成形」（台帳 `2400.4`、protocol `24.1.0` 据え置き、仮 LTS `2400.3` 据え置き）を出す。
> 参照する knowledge commit は、本ファイルと関連更新が入った `main` の commit。全体スケジュールは `00-hub/provisional-lts-switch-instructions_ja.md` §1、版の台帳は `00-hub/release-train-notes_ja.md` を正とする。

## 共通・日程・依存順

- **対象（`2400.4.0`）**: Unity（`.NET箱庭`・`Unity Webアプリ`・`.NET箱庭 LAN`）、Bevy Webアプリ（正式デビュー）、`minecraft-remote-tooling`（WireScope）、Scratch（Scratch Web・`Scratch LANパッケージ`）、Rust（`minecraft-remote-client` 初公開・`crates.io`）、および公開 VPS 最新版反映＋大改訂ホームページ合流（Stack）。
- **据え置き**: `McRemote 2400.3.0`、`minecraft-remote-api 2400.2.0`、`mc-remote-python-sandbox 2400.3.0`、公開 `-lts` 系列（仮 LTS `2400.3` セット）、Java / TypeScript / C#。
- **日程・依存順**:
  - `2027-01-05〜06`：`minecraft-remote-tooling v2400.4.0` 先行候補確定（`Scratch LAN 2400.4.0` の独立 WireScope 同梱元になるため先行凍結）
  - `2027-01-07（木）`：全対象コンポーネント候補凍結・返却
  - `2027-01-08（金）`：coordinator 照合 ＋ human owner 実機確認（3 OS・iPad・Chromebook `live-human`）
  - `2027-01-09（土）午前`：human owner ゴー → annotated tag `v2400.4.0` / GitHub Release（Latest）/ GHCR 昇格 / `crates.io` `cargo publish` → Stack 公開 VPS 最新版 apply ＋ `homepage sync` → coordinator 外向き照合・`14-evidence/` 記録
- **公開ゲート規律**: `2027-01-09` の human owner ゴーが出るまで、`v2400.4.0` Git タグ作成・GitHub Release 公開・本番 GHCR `v2400.4.0` タグ付与・`crates.io` `cargo publish` は行わない。候補ビルドは再ビルドせずそのまま昇格する。

---

## 1. Unity（`Naohiro2g/mc-remote-unity-sandbox`：`.NET箱庭`・`Unity Webアプリ`・`.NET箱庭 LAN` `2400.4.0`）

- **着地確認済み**: `2026-12-27-05`（`00-hub/world-persistence-design_ja.md`）着地確認 OK（`0f91884045956bafa606918ef71699f8aa93c6c4` / `7c7a96db815a8f62229151a75487913d2e00d88b`）、`handoff-materials/2026-12-27-world-persistence-and-clip-design/` 整理済み。
- **完了（`main` マージ済み）**:
  - スコープ 1（12 ロケール L10N ＋ LAN 起動案内バナー静音化、`2026-12-27-03`）：[PR #9](https://github.com/Naohiro2g/mc-remote-unity-sandbox/pull/9)（head `54214c2b7c5d1a294d84c937c6a85d569e94d67d` → `main@417bd7853196707ff77d18009ef6e9c161be25c2`）。
  - スコープ 2（横断 SVG favicon `03-unity-sandbox.svg` / `06-launcher-settings.svg` ＋ Windows `.exe` `<ApplicationIcon>`、`2026-12-27-04`）：[PR #10](https://github.com/Naohiro2g/mc-remote-unity-sandbox/pull/10)（head `ad1fd123d27441c9b414279837bf34df4e236a27` → `main@5437a7f064d842889c07ed3924b632a9e1c7bd8f`）。`unity/WebAssets/` 配置で `WebGL.data` 増加 `0 B`、`launcher-app.ico`（`16/24/32/48/256` RGBA）の PE `.rsrc` `RT_GROUP_ICON`＋`RT_ICON` 5 件および Chrome CDP 3 画面確認済み。
- **確定方針（2026-12-27 合意）**:
  1. **スコープ 5（世界データ永続化 Slice A、`2026-12-27-05`）— `#1`（`2400.4.0`）同梱・`main` マージ承認**:
     - OPEN [PR #11](https://github.com/Naohiro2g/mc-remote-unity-sandbox/pull/11)（`feat/2400-4-world-persistence-slice-a@037f13ab556629af7b3d58fffbf441269037b139`）を `#1` に含め、`main` へマージしてよい（3 段保存先解決 6 パターン、非 LAN / Docker 無指定時はインメモリ維持、`current.json`/`current.prev.json` デバウンス非同期＋`.tmp` `fsync`＋fail-closed `/launcher` バナー、`SHA-256("mcr-viewer-v1:" + viewerId)` 鍵 `viewerPoses` 最大 64 件 LRU、後方互換 `/ws/sync` `playerPose.flying?: boolean`＋複数タブ `poseSeq` 同期修正、`check_webgl_data.py`＋ヘッドレス Chrome WebGL CDP 検証済み）。
     - マージ後の `main` commit SHA を `Bevy Webアプリ` 側の `playerPose.flying` 追従基準として共有する（Bevy が `#1` で未追従でも後方互換のためブロッカーにはならない）。
  2. **残り PR の実施順序（④ → ③-A → ③-B）**:
     - **④ `2026-12-27-02`**：`<version>/data/wwwroot/` → `<version>/data/webapps/unity-app/` 分離、および親フォルダ名ガード（`mc-remote-dotnet-sandbox-LAN` または既存 `../settings.json`）付き `../settings.json`（非該当時 `./settings.json`、兄弟旧 `<version>/settings.json` 初回引き継ぎ、`LanOpen` 非永続化で毎回 `127.0.0.1` 起動）。
     - **③-A（照明・影・フォグ＋個人版昼夜・夜間発光）**：環境光／太陽光バランス、影距離 `200m` 相当、線形フォグ、`0〜23999` tick 個人時刻（`20 ticks/s` 進行 ON/OFF・南中 55°・夜間 `sea_lantern`／不安定 `tnt` 発光と近傍 `PointLight`）。
     - **③-B（切替式タッチ操作）**：`タッチ:ON/OFF`（仮想 D-pad＋飛行/上下＋ドラッグ視点＋狭画面時パネル自動折りたたみ）。
     - `2027-01-07` 候補凍結時点で実機安定確認できた範囲まで `#1` に統合する。
  3. **Unity Editor 版（`2026-11-11-02`③）**:
     - **`#1`（`2400.4.0`）は実績のある `6000.6.8f1` を維持**する。Unity `6.7 LTS`（`6000.7.1f1`）への移行検証は、WebGL 照明・シェーダ・タッチ変更と混在させないよう `#1` 凍結後の別単独 PR で実施する。
  4. **`06-launcher-settings.svg` グレー導火線更新（`2026-12-28-02`）**:
     - `00-hub/favicons/06-launcher-settings.svg`（`2,166` B / `0351264fd35e033f14d1f1d3f31abebd1d0322f2320433f671439385e9bf9f21`）の `#505050` 6 点折れ線導火線更新に伴い、`.NET箱庭 LAN` の `/launcher`・`はじめに.html` inline data URI・Windows `.exe` `launcher-app.ico` を再生成・差し替える（`03-unity-sandbox.svg` と `03-unity-app-ogp.jpg` は変更なし。OGP／`mc_remote_lang` 等の次 PR と併せて実施可）。
- **返却目安（`2027-01-07`）**: `VERSION=2400.4.0` の `candidate-<sha7>` GHCR digest 全桁、3 OS LAN ZIP の bytes・SHA-256、各 PR の merge SHA、実機確認結果、軸 B 更新 1〜2 行。

---

## 2. Bevy Webアプリ（`Naohiro2g/mc-remote-bevy-app`：`2400.4.0` 正式デビュー）

- **`preview-20261220` 着地確認**: `00-hub/bevy-advance-deploy-instructions_ja.md`・`00-hub/participant-apps-alignment-notes_ja.md`・`22-bevy/README_ja.md` を照合し、ローカル整理を行う。
- **`#1`（`2400.4.0` 正式デビュー）スコープ**:
  1. `00-hub/favicons/04-bevy-sandbox.svg`（`1,043` B、`d96c09a730f75c3f9c55a04fca4e98d4a4e608576c6e8ed7c913cfb61bf93f8d`）からの `favicon.svg`・透過 `16/32/48` `favicon.ico`・`#EEF2F7` 背景 `180×180` `apple-touch-icon.png` 組み込み（`2026-12-27-04`）。
  2. 実機フィードバック 2 点（iPad 等の仮想タッチコントローラー位置調整、低スペック端末向け影 ON/OFF トグル検討）。
  3. 軸 B `Legs` 訳語揃え確認（`Gambe`/`Piernas`/`Jambes`/`Beine`/`Benen`/`Ben`/`Pernas`/`腿`、`2026-12-27-03`）。
  4. 画面・メタデータの版表記を `preview-YYYYMMDD` から `2400.4.0` へ移行し、`bevy-app-web.zip` / `bevy-app-web.manifest.json` 候補を `2027-01-07` 目安で提出する。
  5. （任意・`#2`〜`#4` 可）Unity PR #11 マージ後の確定 `main` commit を基準に `/ws/sync` の任意 `playerPose.flying?: boolean` を追従する（`2026-12-27-05`）。

---

## 3. tooling / WireScope（`Naohiro2g/minecraft-remote-tooling`：`v2400.4.0`、`2027-01-05〜06` 先行確定）

- **`#1` 合流確定**: Scratch 最終候補凍結より前の **`2027-01-05〜06`** までに `v2400.4.0` 候補を確定して `#1` へ合流する（公開タグ・Release は `2027-01-09` ゴー後）。
- **完了（`main` マージ済み）**:
  - ① 横断 SVG favicon 組込み（`07-wirescope.svg`、`2026-12-27-04`）：[PR #16](https://github.com/Naohiro2g/minecraft-remote-tooling/pull/16)（head `a328c014cea78ebeb5b7d8f2745940652a6d2eed` → `main@531c04f52205eff1c04d94a56b79e4f1c8d597c2`）。透過 `16/32/48` RGBA `favicon.ico`（`6,123` B）、`#EEF2F7` 10% 余白 `180×180` `apple-touch-icon.png`（`9,045` B）を組込み、`index.html` `<meta>` CSP に `img-src 'self';` を追加（`station-attach-v1.json` 固定契約は非変更）。
  - 中間 artifact（`main@531c04f`、CI run `52048402837` / artifact `17951078139`）：`wirescope-app.zip` `101,467` B / `sha256:793c72854c3f9524533745b03d35613982e124acfa12b14ba6954752314d37`、`wirescope-app.manifest.json` `2,786` B / `sha256:cef9c9e037739aaae7bd611b60c0819c82dc031faf0fb1e20c3db8099045d88a`（Bridge ソース変更なし、CI digest `sha256:81d624bcaf72afa94ba2b66dea32275a984f41a4d54bd27673e875e417ad0b85`）。
- **残りスコープ（`v2400.4.0` 収録）**:
  - ② `packages/live/src/l10n.ts`（約 65 キー）：3 言語トグルを廃止し、地球儀アイコン＋全ロケール固定 `Language` ラベル＋統一 `nativeName` 13 ロケールプルダウンへ更新（`00-hub/terms-glossary_ja.md`・`2026-12-19-01`①・`2026-12-19-02` 準拠、`ja-Hira` やさしい日本語＋分かち書き）。
  - ③ **`protocol 24.1.0` `dimension_constants` ハンドシェイク受理・表示（重要バグ防止）**：現行 `packages/live/src/observer.ts` の `parseHello` が `exactFields` で未知キーを拒否するため、raw `24.1.0` `hello` を送る source 観察時に弾かれないよう、`@mc-remote/protocol` および WireScope で `24.0.0` `world_constants` と `24.1.0` `dimension_constants`（`2026-12-09-04`）を両立受理・表示する（Bridge の既存契約・挙動は無変更）。
  - ④ 英語 README を添える場合は `README_L10N/README.en.md`（相対リンク `../` 補正、`2026-12-17-04`②）。
  - ⑤ **`07-wirescope.svg` グレー導火線更新（`2026-12-28-02`）**：`00-hub/favicons/07-wirescope.svg`（`1,909` B / `322a78916925b1c4e95f5cb58ea050de6ac8a4eee5026c6aaecf53392fa5236d`）の `#505050` 6 点折れ線導火線更新に伴い、`2027-01-05〜06` 凍結前に `favicon.svg`・透過 `16/32/48` `favicon.ico`・`#EEF2F7` `180×180` `apple-touch-icon.png` を再生成して差し替える（あわせて §7 の更新後 `07-wirescope-ogp.jpg` を参照）。
- **返却目安（`2027-01-05〜06`）**: `release_version=v2400.4.0` で再凍結した `wirescope-app.zip` / `wirescope-app.manifest.json`（および更新がある場合の Bridge OCI）の確定 bytes・SHA-256 / digest。

---

## 4. Scratch（`Naohiro2g/scratch-editor`：Scratch Web ＋ `Scratch LANパッケージ` `2400.4.0`）

- **完了（`develop` マージ済み）**:
  - `2026-12-25` 確定搬送票（PR #45 / #46）着地確認 OK、`AGENTS.md` bootstrap 更新（`48551ac01c`）。
  - 本家 `v16.1.0`（Blockly `13.5.1`）追従：[PR #45](https://github.com/Naohiro2g/scratch-editor/pull/45)（`develop@546bd6b00592ad1b28d10b5d23c73de476943c13`）。
  - 明示 LAN 簡易 mode `"lan_http_mode"` ＋ `Python箱庭 127.0.0.1:25525`：[PR #46](https://github.com/Naohiro2g/scratch-editor/pull/46)（head `4e9f1620d7f2cf06853f115f9a28238efe016dbf` → `develop@aef98391079e05f7a06311461349a8fcce65daa3`）。
  - 親階層 `../settings.json`（`2026-12-27-02`）＋横断 SVG favicon `02-scratch-cat.svg` / `06-launcher-settings.svg`（`2026-12-27-04`）：[PR #47](https://github.com/Naohiro2g/scratch-editor/pull/47)（head `b08da59e44997a1be6f77846285d411f477a2870` → `develop@592b284098ee456540717022388e1ecc3804ccb2`）。親フォルダ名ガード・兄弟旧 `<old-ver>/settings.json` 初回引き継ぎ・`lan_open` 非永続化・エディタ `02`／設定画面と `はじめに.html` `06`（非 loopback `02` 配信、`node.exe` 無改変）。
- **確定した Web L10N 分割方針（2026-12-27 合意）**:
  - **`#1`（`2400.4.0`、`2027-01-07` 凍結）収録**:
    1. `packages/scratch-gui/src/lib/mcremote-l10n.js` 集約文言（約 200 キー）の 13 ロケール展開（`00-hub/terms-glossary_ja.md`・`2026-12-19-02` 準拠、`ja-Hira` やさしい日本語＋分かち書き）。
    2. 先行確定する `minecraft-remote-tooling v2400.4.0`（`07` favicon＋🌐 `Language` 13 ロケール＋`24.1.0` `dimension_constants`）の `mc-remote/tooling-lock.json` 取り込み。
    3. `00-hub/favicons/06-launcher-settings.svg`（`2,166` B / `0351264fd35e033f14d1f1d3f31abebd1d0322f2320433f671439385e9bf9f21`、`2026-12-28-02`）更新に伴う `Scratch LAN` 設定画面・`はじめに.html` の `06` 由来アイコン差し替え（`02-scratch-cat.svg` は変更なし）。
  - **`#2`〜`#4`（1 月末期限）へ送る範囲**:
    1. カタログピッカーのブロック名・クリエイティブタブ検索辞書多言語化（`mcremote-block-names/`・`mcremote-block-aliases/`）と一体で、**`#2`（`2027-01-16` 目標）向けに単一 ID 共通ピッカー基盤（`spawnEntity` エンティティピッカー先行＋`spawnParticle` パーティクルピッカー拡張）**を準備する（Mojang 言語アセットから `entity.minecraft.*` も同時抽出し、`particle` は公式キー有無を確認のうえ不在分を軽量ラベル／分類 alias で補完。設定レポーター接続保護およびデータ必須パーティクルの専用設定ブロック併用表示を含む）。
    2. 配信設定 JSON 側のお知らせ本文（`notices[].{heading,body,link}`）のロケール別マップ化（Stack スキーマ調整含む）。
    3. 保留ブランチ `docs/l10n-readme-and-block-reference`（`README_L10N/`・静的ブロックリファレンス多言語化）および `Scratch LAN` ローカル設定面（`setup.html`・`はじめに.html`）多言語化。
- **`live-human` 実機確認（`2027-01-08` 金目安）の 3 部構成**:
  1. **3 OS 展開・親 `../settings.json`・ファイアウォール確認**（Win 11 x64 / macOS arm64 / Linux x64）：兄弟旧版からの `../settings.json` 引き継ぎ、`はじめに.html` と設定画面 `http://127.0.0.1:8601/` の `06` favicon、`[LANに公開する]` ON 時の OS ファイアウォール挙動・QR・HTTP 制限注意書き、`[このPCのみに戻す]`／再起動での即切断。
  2. **同一 PC での `.NET箱庭 LAN` 並走確認**：`.NET箱庭 LAN`（HTTP `8701` / TCP `25585`）と `Scratch LAN 2400.4.0`（`8601` / `8602` / `8603`）の同時起動・無競合、プリセット `.NET箱庭 (127.0.0.1:25585)`（必要に応じて `Python箱庭 127.0.0.1:25525` / Paper `25575`）接続。
  3. **iPad（Safari）・Chromebook（Chrome）通し確認**：QR 読取で `http://<LAN-IP>:8601/` → `/editor/?extension=mcremote` 転送・`02` favicon・管理ルート `403` → WireScope mini 接続／ペアリング → ブロック設置（非 Secure Context 純 JS SHA-256 ピッカー）→ 13 ロケール切替 → `.sb3` ダウンロード保存／再読込 → `http://<LAN-IP>:8603/` 独立 WireScope（`07` favicon・`Language` プルダウン・通信観察）。

---

## 5. Rust（`Naohiro2g/minecraft-remote-rust`：`minecraft-remote-client 2400.4.0` 初公開 ＋ `crates.io`）

- 規律：`crates.io` は一度 publish すると削除不可のため、`2027-01-09` の human owner ゴーまで `cargo publish` および `v2400.4.0` タグ push を行わず、`cargo publish --dry-run` と候補 PR までに留める（`2026-12-03-02`②・`2026-12-03-05`）。
- スコープ：① `protocol 24.1.0` `dimension_constants` 受理・`mc_constants.rs` 投影（`2026-12-09-04`④⑥⑦、直下 `world_info::Y_SEA` なし）、② `starter/` 接続先ポート体系追従（`Python箱庭 127.0.0.1:25525`・`.NET箱庭 25585`/`25586`、`2026-12-17-01`・`2026-12-17-03`）、③ `README_en.md` → `README_L10N/README.en.md` 移行（`2026-12-17-04`②）、④ `2400.4.0` メタデータ検証・`cargo package --list`・`cargo publish --dry-run`・実サーバー疎通。
- 返却目安（`2027-01-07`）：候補 PR・`.crate` bytes / SHA-256・CI run・実機疎通結果・公開当日 publish 手順。

---

## 6. Stack（`Naohiro2g/mc-remote-stack`：`#1` 事前準備・公開 VPS 最新版 apply 要件）

1. **【重要】WireScope 配信面の HTTP `Content-Security-Policy` ヘッダへ `img-src 'self'` を追加**:
   - `minecraft-remote-tooling` PR #16（`main@531c04f`）で `index.html` の `<meta>` CSP に `img-src 'self';` を追加済みだが、現行の公開 `https://wirescope.mc-remote.com/`（`mc-remote-stack` Caddy）の HTTP `Content-Security-Policy` ヘッダには `img-src 'self'` が無く、HTTP ヘッダと `<meta>` の積集合により `/favicon.svg`・`/apple-touch-icon.png` 等がブロックされる。
   - `#1` 向け preset / Caddy 設定更新で、**WireScope 配信面の HTTP CSP ヘッダへ `img-src 'self'` を追加**する（共通テンプレートであれば `wirescope`・`wirescope-lts` 双方に付与してよい）。
2. **最新版（`latest`）の `2400.4.0` 差し替え・仮 LTS（`-lts`）据え置き**:
   - 凍結候補が揃い次第、`latest` 側（`scratch`・`wirescope`・Bridge・`dotnet-sb:25585`/`unity-app`・`bevy-app`）を `2400.4.0` へ差し替える新 preset / operator 入力を準備し、検証機で確認のうえ `2027-01-09` ゴー後に公開 VPS へ apply する。
   - `-lts` 系列（`2400.3` 仮 LTS）は据え置く。
3. **定例周辺プラグイン確認とホームページ同期**:
   - `2026-12-19-03` に基づき Paper `26.3` 向け周辺プラグイン 9 本の最新確認（更新分は `sb` 適用＋外部 `sb-lts` 用同一セット用意）を行い、大改訂ホームページの `mcrctl homepage sync` を実施する。同期後は更新済み `/favicon.svg`・`/favicon.ico`・`/apple-touch-icon.png`（`2026-12-28-02`）および `/images/ogp.jpg`・`/robots.txt`・`/sitemap.xml`・`/llms.txt` の HTTP `200` も確認する（`2026-12-28-01`）。

---

## 7. 横断追補（`2026-12-28-01`）：日英併記 OGP・`mc_remote_lang` 共通 Cookie・検索／AI 向けメタデータ（`#1`〜`#2`）

各開発リポ（Unity / Bevy / Scratch / tooling）は、`#1`（`2027-01-07` 凍結）に無理なく入るものから先行同梱し、間に合わないものは `#2` で合流して改善する（ホームページ側は `30-広告宣伝/homepage/` で反映済み）。

- **日英併記 OGP 画像（`00-hub/ogp/`、`2026-12-28-02` で `01`/`02`/`07` 再生成済み）**:
  - Scratch：`02-scratch-ogp.jpg`（`103,752` B、`fccae57f618e4a58e29f0a899897638c970007c7a7d8006a4976f275790b7c11`）
  - `Unity Webアプリ`：`03-unity-app-ogp.jpg`（`81,727` B、`77e473a5b4168b8bcfa9f3cb51ac71a03115381e3fb8e6fca9b773e483c906c6`）
  - `Bevy Webアプリ`：`04-bevy-app-ogp.jpg`（`82,084` B、`19af56f289ddba41b5f3693a367a5f7b9a7ed50ffccf587c638c5385314a1946`）
  - `WireScope`：`07-wirescope-ogp.jpg`（`73,293` B、`4d62b494c7a6e7aefa8a775fcc52a09910a5d07ead51e3a351df427a2c7e6479`）
  - 組み込み用 `<meta>` テンプレートは `00-hub/ogp/README_ja.md` を参照（`og:image` / `twitter:image` は公開 HTTPS の絶対 URL）。
- **共通言語 Cookie `mc_remote_lang`**:
  - 書き込み：ユーザーが言語切替 UI を操作したときのみ保存（`*.mc-remote.com` は `Domain=.mc-remote.com; Path=/; Max-Age=31536000; SameSite=Lax; Secure`、LAN／ローカルは `Domain` なしホスト Cookie）＋`localStorage` 併用。
  - 読み取り（単一 URL アプリ）：`URL明示指定（?lang=等） → mc_remote_lang Cookie → localStorage → navigator.language → en`（Unity 等の未対応ロケール `hi` は `en` へフォールバック）。
