# `2400.3` 仮LTS切り替え・`-beta` 停止の依頼（#52・12月27日日曜午前）と 3月本LTS（#9）までの全体計画

> `#52`の公開切り替え実施を当初の12月26日（土）から **2026-12-27（日）午前（12:00 JST まで）** へ1日順延し、`2400.3.0` を仮の LTS へ切り替え（`2026-12-03-03`・`2026-12-03-04`④）、`-beta` 3 系統（`sb-beta`・`scratch-beta`・`wirescope-beta`）を停止する**運用切り替え回**とする。新しいリリース番号（`2400.4`）は採番せず、新規ビルド・タグ作成も行わない。
>
> 参照する knowledge commit は、この依頼が入った `main` の commit。公開 VPS への実際の apply は **12/27（日）午前の human owner ゴーの後**に行う。Stack の事前準備 PR（[mc-remote-stack PR #106](https://github.com/Naohiro2g/mc-remote-stack/pull/106)、`docs/provisional-lts-2400-3-and-beta-stop@1b732619eb35ff3142555ffeef44cc46cc6169ca`）および検証機確認は完了済み（下記 §3.4・§5）。

## 1. `#52`〜`#9` リリース全体計画（2026年12月〜2027年3月）

2026年末の運用整理から 2027年3月の本 LTS（`2026-12-03-04`）まで、計画単位を明示して迷いなく並走できるよう全体見取り図を置く（各週の可否・採番有無は該当週の確認で確定する）。

| 週通称 | 土曜（JST） | 性格・新番号 | 主な対象・マイルストーン |
| --- | --- | --- | --- |
| `#52` | 2026-12-26（実施 12-27 日午前） | **運用切替回**（新番号なし） | **必須（公開切替）**：`-lts` を `2400.3` 系へ切替、`sb-beta`/`scratch-beta`/`wirescope-beta` 停止、ホームページ LTS 案内更新。**並走試行**：大改訂ホームページ仕上げ、主要対象 13/12 ロケール化試行（無理に #52 公開へ押し込まず順次 `#1` へ合流）、McRemote `24.2` API 試作 |
| `#53` | 2027-01-02 | **年末年始お休み** | リリースなし・公開停止なし（週番号通称は ISO 週・年またぎ継続規則 `2026-12-03-01`④ 準拠） |
| `#1` | 2027-01-09 | **入門・参加アプリの完成形**（`2400.4` 目標） | **Bevy Webアプリ 正式デビュー**（`2400.4.0` で初採番 `2026-12-03-02`③、タブレット位置・影トグル調整検討）、**.NET箱庭／Unity Webアプリ追従**（環境光／太陽光バランス・影距離延長・線形フォグ・個人昼夜、タッチ・コントローラー調整）、**Rust クライアント初公開**（`starter/`・`crates.io` `2026-12-03-05`）、**`Scratch LANパッケージ` 新版**（明示 LAN 簡易 mode＋`.NET箱庭 LAN` オフライン併用対応 `2026-12-20-01`・`2026-12-20-02`＋`Python箱庭 25525` 追加＋3 OS・iPad／Chromebook 実機確認＋`.NET箱庭 LAN` バナー視認性改善）、**ホームページ大改訂本番合流**（日英＋専用学校導入 LAN ページ＋Notebook 先生実録 FAQ＋WireScope 解説ページ＋12 月基本カリキュラム整理の完結） |
| `#2`〜`#4` | 2027-01-16〜01-30 | **protocol `24.2` 投入・多言語・`README_L10N/` 整備** | McRemote `24.2` 機能投入（`scale`＋速度・`fillbiome`・個人 `time`/`weather`・最小音/曲仕様；`dialog`/`compute` は採否または見送り整理）、各クライアント（Python/Rust/TS/C#/Java）・両箱庭追従（`.NET箱庭` 世界保存候補含む）、**Scratch カタログピッカー拡張（エンティティ先行・パーティクル対応＋13 ロケール辞書）**、1 月末までの多言語展開＆全リポ `README_L10N/README.<locale>.md` 統一（`2026-12-17-04`）・リファレンス版別整理（最新版 1＋現役 LTS 2 上限、`2026-12-19-01`②）・Microsoft Store（MSIX）試作 |
| `#5`〜`#8` | 2027-02-06〜02-27 | **大枠凍結・安定化** | `#5`（2/6）で大型新規機能の枠を閉じ、2 月末までに機能・protocol を完全凍結（`2026-12-03-04`①）。`#6`〜`#8` でバグ修正・3 段階教材・L10N 仕上げ |
| `#9` | 2027-03-06 | **3月本 LTS `rc1`** | 3 月第 1 週 `rc1` 公開 → 翌週〜3 月中旬 **3 月本 LTS 正式版**（`2026-12-03-04`②③；2027年4月からの教室利用向け推奨版） |

---

## 2. `#52`（12月27日 日曜午前）の仮 LTS 切り替え・`-beta` 停止の確定入力

決定根拠：`2026-12-03-03`③④⑤、`2026-12-03-04`④⑤、`2026-12-12-01`、`2026-12-17-01`、`2026-12-19-03`。

### 2.1 対象と変更前後の一覧（すべて公開検証済みの `2400.3` 固定成果物を使用）

| 対象 | 変更前（旧 `2321` LTS） | `#52` 切替後（`2400.3` 仮 LTS、protocol `24.1.0` / `24.0.0` 互換） | 備考・戻し先 |
| --- | --- | --- | --- |
| 外部 **`sb-lts.mc-remote.com:25575`**（マイクラ箱庭 LTS） | McRemote `2321.2.0` (`23.3.0`) | **`mc-remote-2400.3.0.jar`**（`366,926` bytes、`sha256:ee4d0d2dea013edced998a090735f5ab94d353023a4bac373a130c29570de2c6`） | Paper `26.3` 本体系統と Minecraft ワールドデータは継続（`2026-12-03-03`③）。周辺プラグイン 9 本は `2026-12-19-03` の定例ルーチンに従い当日最新確認・更新し `sb` と同一セットへ同期。旧 JAR 群を戻し先保持 |
| 公開 VPS **`.NET箱庭` LTS**（`dotnet-sb-lts.mc-remote.com:25586` / `unity-sb-lts` / `unity-app-lts.mc-remote.com`） | `v2321.2.0` (`sha256:0737c28a…`) | **`ghcr.io/naohiro2g/mc-remote-unity-sandbox:v2400.3.0@sha256:495effd6c847b7dfa025d9a2568532d624c611e09348161d4d8fda9f38ad26f7`** | 外向き TCP `25586` 維持（`2026-12-17-01`）。旧 `v2321.2.0` を戻し先保持 |
| 公開 VPS **`scratch-lts.mc-remote.com` ＋ LTS Bridge ＋ `wirescope-lts.mc-remote.com`** | Scratch `v2321.1.0` / Bridge `v2321.0.0` | **Scratch `v2400.2.0` ＋ `minecraft-remote-tooling v2400.0.0`**（`runtime-config` `schema_version: 2`） | `default_target_id`＋`connection_targets` は LTS 系列のみ（`sb-lts:25575` と LTS `.NET箱庭`）、`wirescope_url: "https://wirescope-lts.mc-remote.com/"`。告知は下記 2.2 の仮 LTS 文面へ更新 |
| 公開 VPS **`bevy-app-lts.mc-remote.com`** | 配信ファイルは `preview-20261220`、裏が `v2321.2.0`（`/healthz` `2321.2.0`/`23.3.0`） | **引き続き `preview-20261220`**（`8,182,729` B、`ff910f51…`）＋裏 LTS `.NET箱庭` `v2400.3.0` | 裏コンテナが `v2400.3.0` へ上がることで `/healthz` も `2400.3.0` / `24.1.0` となり 39 種ブロック・5×5 区画へ揃う |
| **`-beta` 3 系統**（`sb-beta`・`scratch-beta`・`wirescope-beta`） | 稼働中（最新版と同じ内容を指す保険） | **停止**（`2026-12-03-03`⑤） | 旧 `2321.2` 系は 2 本目の現役 LTS として配布物・リファレンス上は保持するが公開箱庭には出さない（`2026-12-03-03`④） |

- **最新版系統（`sb`・`dotnet-sb`・`unity-app`・`bevy-app`・`scratch`・`wirescope`）は変更しない**（すでに `2400.3` 系列で稼働中のため）。

### 2.2 `scratch-lts` 運用者告知 `notices`（`2026-12-12-01`）

`scratch-lts` の `mc-remote-runtime-config.json` に載せる運用者告知 `notices`（`link: {href: "https://mc-remote.com/lts/#versions", label: "最新版とLTSについて"}` 付き、既存単一言語形式）は、旧「ここは LTS（2321系列）です」から次の仮 LTS 文面へ更新する：

- **`heading`**: `ここは仮 LTS（2400.3）です`
- **`body`**: `2026年12月27日に切り替えた仮のLTSです。2027年4月からの授業・講座には3月公開予定の正式なLTSをご利用ください。`

---

## 3. Stack 担当への事前準備依頼（12/26 土中まで：PR＋検証機確認、公開 apply なし）

`Naohiro2g/mc-remote-stack` 担当は、12/26（土）中までに次を準備して返却する（**12/27 日曜午前の human owner ゴーが出るまで公開 VPS への apply は行わない**）。

1. **新 preset / 設定の PR 準備**:
   - `-lts` 側の Scratch（`v2400.2.0`）・Bridge／WireScope（`v2400.0.0`）・`runtime-config`（`schema_version: 2`・`connection-targets.json` で LTS 系列 `sb-lts:25575` と LTS `.NET箱庭` を接続先化）・上記仮 LTS `notices` を反映し、あわせて `-beta` 3 系統（`sb-beta`・`scratch-beta`・`wirescope-beta`）を停止した構成（必要に応じ新 revision の preset／`vps-server`／`compose` および `mcrctl doctor` の期待値［例：`web-pairs=2` 等］を更新）を作成する。
   - **継続維持の確認**：`vps-server@25` 系に入った `/ws/sync` Origin 制限、`mc-remote.com/notebook` `302` リダイレクト、`unity-app`／`bevy-app`／`latest` `.NET箱庭`、`dotnet-sb:25585` / `dotnet-sb-lts:25586` ポート体系、`sb-lts` 以外の外部ターゲット定義は壊さずに保つ。
   - `-beta` 3 系統の公開 DNS レコード・監視・Caddy 証明書や Backstage 上の後始末要否（apply 後に削除するか保留するか）も整理して返却に添える。
2. **決定チェック・テスト・検証機実機確認（実施後に残余物撤去）**:
   - `uv run tools/rebuild-preset-catalog.py --check`、`pytest -q`、`ruff check .` が PASS すること。
   - 検証機で「最新版（`2400.3`）＋新 LTS（`2400.3`・`scratch v2400.2.0`・`runtime-config` `schema_version: 2`・`notices`）」および「`-beta` 停止後の `mcrctl doctor` 全項目・Caddy 設定検証」を実起動で確認し、本番 `mc-remote-2400.3.0.jar`・`v2400.3.0` Unity イメージと組み合わせて異常がないことを確認後、検証機残余物を片付ける。
3. **返却してほしい項目（事前準備完了時点）**:
   - 読んだ knowledge commit、作成した Stack PR URL・branch・head commit・変更ファイル要約（preset 名と `content_sha256` 等）
   - 事前チェック結果・検証機での確認結果（`-beta` 停止後の `doctor` 出力、`scratch-lts` `mc-remote-runtime-config.json` 全文）および 12/27 当日実行コマンド／`-beta` DNS 整理手順

### 3.4 Stack 事前準備の返却と照合（2026-12-27 朝確認）

- **PR**: [mc-remote-stack PR #106](https://github.com/Naohiro2g/mc-remote-stack/pull/106)（OPEN、`docs/provisional-lts-2400-3-and-beta-stop@1b732619eb35ff3142555ffeef44cc46cc6169ca`、base `main@c1b3c0d`、参照 knowledge `291f973f5f0276f297722d9bb5447d12d46b7849`）
- **実装・プリセット変更なし確認**: `#52` 仮 LTS の固定成果物（`mc-remote-2400.3.0.jar` / Scratch `v2400.2.0` + v2 契約 / Bridge・WireScope `v2400.0.0`）は既存 `public-web-paper@22`（`content_sha256 = 184583795e4801c0516f952c57d5a2d7fe01886518f76af1d4c50840de1408e5`）に完全収録済みのため、新規 preset / profile / renderer revision の追加は不要。現行 `vps-server@25` / `compose@27` のまま、operator 入力（`operator/lts-web/lts.toml`・`operator/public-routes/routes.toml`・`operator/connection-targets/targets.toml`・`operator/unity-sandboxes/sandboxes.toml`）の差し替えで完結する。PR #106 では `docs/dual-line-and-external-targets-guide_ja.md` を 2 系列構成・`-beta` 停止手順・`mcrctl doctor` `web-pairs=2` 出力へ更新済み。
- **検証結果**: ローカルチェック（`uv sync --extra dev`、`rebuild-preset-catalog.py --check`、`pytest -q`、`ruff check .`、`git diff --check`）PASS。検証機での本番ドメインレンダリング・`Caddyfile` 検証・3 系列（旧 LTS `2321` + `-beta`）→ 2 系列（`web_pairs = []`・`public-web-paper@22` + 12/27 仮 LTS `notices`・Unity LTS `v2400.3.0` `:25586`）`mcrctl deployment update apply` 実機確認 PASS（`doctor` 全 11 行 PASS `web-pairs=2`、4 アプリ `/healthz` `2400.3.0` / `24.1.0`、6 ホスト `/ws/sync` Origin 許可 `101` / 欠落・不正 `403`、`/notebook`・`dotnet-sb`・`dotnet-sb-lts` `302`、`scratch-beta` / `wirescope-beta` TLS 拒否、TCP `25575` / `25585` / `25586` `hello(24.1.0)` `auth_required`、全 8 コンテナ `restarts=0`）。検証機残余物は完全撤去済み。
- **apply 後 DNS・証明書整理方針**: Caddy 管理外の生 TCP 用 DNS 別名（`sb-beta.mc-remote.com`、必要に応じて `scratch-beta` / `wirescope-beta` DNS レコード）は apply 後に削除する。Caddy 既存証明書は手動削除不要で自然失効とする。

---

## 4. 12/27（日）午前の実施順序（人間ゴー後、12:00 JST までに完了）

1. **coordinator 作業（完了）**：`30-広告宣伝/homepage/`（日英 11 ページ）の「仮 LTS `2400.3`」・`-beta` 終了表記更新を `main` へ commit / push 済み。
2. **Stack 作業（PR #106 マージ ＋ `2026-12-19-03` 周辺プラグイン 9 本最新確認・更新 ＋ 公開 VPS 一括 `apply` ＋ `homepage sync` ＋ `sb-lts` 用同一プラグインセット用意）**：Paper `26.3` 向け周辺プラグイン 9 本の 12/27 時点最新版を確認し、更新分があれば `operator/minecraft-plugins/plugins.toml`（SHA-256 固定）へ反映して `#52` 切り替え（`lts-web` `public-web-paper@22`＋仮 LTS `notices`、`-beta` 停止、`unity-sandboxes` `id = "lts"` `v2400.3.0` `:25586`）と一括で公開 VPS へ `deployment update apply` し、`homepage sync` を実行するとともに、外部 `sb-lts` 用の同一検証済み周辺プラグイン JAR セットを用意する。
3. **human owner 作業（外部 `sb-lts` 更新・再起動）**：外部 `sb-lts` サーバーの `McRemote` を `2321.2.0` → `mc-remote-2400.3.0.jar`（`366,926` bytes、`sha256:ee4d0d2d…`）へ差し替え、あわせて周辺プラグインを本日の検証済み最新セットへ更新して再起動する（Paper `26.3` 本体と Minecraft ワールドデータは継続、旧 JAR 群は戻し先保持。※`mc-remote-2400.3.0.jar` 差し替えを先行し、Stack が用意した周辺プラグイン更新分を続けて反映しても、一括で差し替えてもよい）。
4. **外向き実機確認・記録**：`mcrctl doctor` PASS、`-beta` 3 ホスト停止確認、`scratch-lts` → `sb-lts:25575` ＆ `dotnet-sb-lts:25586`（`unity-app-lts` / `bevy-app-lts` `/healthz` `2400.3.0` / `24.1.0`）の実疎通・ペアリング確認を `14-evidence/` と `00-hub/release-train-notes_ja.md` に記録して完了とする。

---

## 5. Stack への公開 VPS `apply` ＋ 周辺プラグイン定例最新化 ＋ `homepage sync` 実行依頼（2026-12-27 日曜午前）

`Naohiro2g/mc-remote-stack` 担当は次を実施して返却する（外部 `sb-lts` 側は `mc-remote-2400.3.0.jar` 差し替えと並行、または本作業で用意する `sb-lts` 用同一プラグインセットを受けて反映する）。

1. **PR #106 マージ**: [mc-remote-stack PR #106](https://github.com/Naohiro2g/mc-remote-stack/pull/106)（`1b732619eb35ff3142555ffeef44cc46cc6169ca`）を `main` へマージする。
2. **周辺プラグイン 9 本の定例最新化確認・`sb-lts` 用同一セット用意（`2026-12-19-03` 準拠）**:
   - 現在稼働中の Paper `26.3` 向け周辺プラグイン 9 本の 12/27 時点最新版を確認する（新 Paper 系統への移行確認は対象外）：
     - ①最優先：`Geyser-Spigot` / `Floodgate`
     - ②準最優先：`ViaVersion` / `ViaBackwards`（`2026-11-21-04` の `block-versions` 設定を維持）
     - ③機会ベース安定版：`LuckPerms` / `WorldEdit` / `AdvancedPortals` / `DiscordSRV` / `ServerBackup`
   - 12/20 時点から更新があるプラグインは `operator/minecraft-plugins/plugins.toml` と content-addressed store（SHA-256 固定）を更新し、下記 3. の一括 `deployment update apply` に含めて公開 `sb` へ適用するとともに、外部 `sb-lts` 用の同一検証済み JAR セットを用意する（すべて最新で変更なしの場合も確認時刻・版・SHA-256 を報告）。
3. **公開 VPS `public-beta-2400-20261125` へ一括 `deployment update apply`**:
   - 現行 `vps-server@25` / `compose@27` を維持し、operator 入力を次のように更新する（2. で周辺プラグイン更新があれば同時に含める）：
     - `operator/lts-web/lts.toml`：`preset = "public-web-paper@22"`（`content_sha256 = 184583795e4801c0516f952c57d5a2d7fe01886518f76af1d4c50840de1408e5`）＋ §2.2 の仮 LTS `[[notices]]`（`heading = "ここは仮 LTS（2400.3）です"`、`body = "2026年12月27日に切り替えた仮のLTSです。2027年4月からの授業・講座には3月公開予定の正式なLTSをご利用ください。"`、`link = {href = "https://mc-remote.com/lts/#versions", label = "最新版とLTSについて"}`）
     - `operator/public-routes/routes.toml`：`web_pairs = []`
     - `operator/connection-targets/targets.toml`：`-beta` の `[[selections]]` を削除
     - `operator/unity-sandboxes/sandboxes.toml`：`id = "lts"` を `ghcr.io/naohiro2g/mc-remote-unity-sandbox:v2400.3.0@sha256:495effd6c847b7dfa025d9a2568532d624c611e09348161d4d8fda9f38ad26f7`（外向き TCP `25586` 維持）へ差し替え
   - 既存戻し先（旧 `mc-remote-2321.2.0.jar` / `v2321.2.0` イメージ / 更新前の周辺プラグイン JAR 群等）は保持する。`/ws/sync` Origin 制限、`/notebook` `302` リダイレクト、`bevy-app` / `bevy-app-lts`（`preview-20261220`）、`latest` 側（`sb` / `dotnet-sb:25585` / `unity-app` / `scratch` / `wirescope`）は維持する。
4. **`mcrctl homepage sync` 実行**:
   - 本節と `30-広告宣伝/homepage/`（仮 LTS `2400.3`・`-beta` 終了・新規 `01-portal` favicon 一式 `favicon.svg` / `favicon.ico` / `apple-touch-icon.png`）を含む `mc-remote-knowledge` 最新 `origin/main` commit を同期し、公開 `mc-remote.com` で更新ページと favicon 3 ファイルの HTTP `200` を確認する。
5. **外向き確認・後始末・記録**:
   - `mcrctl doctor` 全項目 PASS（`web-pairs=2`）、`-beta` 3 ホスト停止（TLS 拒否）、4 アプリ `/healthz`（`2400.3.0` / `24.1.0`）、`scratch-lts` `mc-remote-runtime-config.json`（`schema_version: 2`・仮 LTS `notices`）、TCP `25575` / `25585` / `25586` の `hello(24.1.0)` `auth_required`、`/notebook` `302`、6 ホスト `/ws/sync` Origin 制限を確認する。
   - Caddy 管理外の生 TCP 用 DNS 別名（`sb-beta.mc-remote.com`、および不要な `scratch-beta` / `wirescope-beta` DNS レコード）を整理し、Backstage 運用記録を更新する（Caddy 既存証明書は手動削除不要・自然失効）。
6. **返却項目**:
   - 参照した knowledge commit SHA、マージ後の `mc-remote-stack` `main` commit SHA、および `mc-remote-backstage` commit SHA
   - 周辺プラグイン 9 本の最新確認・更新結果（確認時刻、更新有無、各版・SHA-256、`sb-lts` 用同一セットの用意状況）
   - `plan_id`、更新前後の `lock_identity`、実行時刻・停止時間（JST）、全コンテナ稼働状態（`restarts=0`）
   - `mcrctl doctor` 結果・`scratch-lts` `mc-remote-runtime-config.json` 全文・`homepage sync`（favicon 3 ファイル配信含む）確認結果・`-beta` 停止／DNS 整理結果・戻し先保持確認

---

## 6. 公開適用・外部 `sb-lts` 更新・外向き照合の完了記録（2026-12-27）

- **状態**: **完了（`#52` クローズ）**。詳細・全プラグイン SHA-256・外向き実測ログは [`14-evidence/records/2026-12-27-provisional-lts-2400-3-switch-live_ja.md`](../14-evidence/records/2026-12-27-provisional-lts-2400-3-switch-live_ja.md) を参照。
- **コミット・ロック**: Stack `abf2da58e5840aefc79bf60ee1fa1c798821688c`（[PR #106](https://github.com/Naohiro2g/mc-remote-stack/pull/106) マージ）、Backstage `bf5b5c41822cb92d0e28f2612981a2b8b9b243c8`、`lock_identity` `sha256:50e0bb96…` → `sha256:6196072ce6d80625ec27386815ad02bc95f10e156947fe4c4f079b3109ce6630`（停止約 `53.7s`、全 8 コンテナ `restarts=0`、`mcrctl doctor` 全 11 行 PASS `web-pairs=2`）。
- **周辺プラグイン更新・`sb-lts` 同期（`2026-12-19-03`）**: `Geyser-Spigot 2.13.0-b1357`・`LuckPerms 5.5.98`・`DiscordSRV 1.30.6` の 3 本を更新し、公開 `sb` 適用および外部 `sb-lts` 同期（`mc-remote-2400.3.0.jar`＋同一プラグインセット）を完了。
- **ホームページ同期**: `00ecdbf06836ccc6af446efb545d3baf917c3930`（実行時 `main` `0f918840`、`30-広告宣伝/homepage/` 無変更）を同期（`546` ファイル）。日英更新頁の仮 LTS `2400.3` 表記と `01-portal` favicon 3 種（`/favicon.svg`・`/favicon.ico`・`/apple-touch-icon.png`）の HTTP `200`・SHA-256 完全一致を確認。
- **外向き実測（`12:03 JST`）と `-beta` 停止**: 外部 `sb-lts:25575`（`24.1.0`・`24.0.0`→`auth_required`）、`sb:25575`・`dotnet-sb:25585`・`dotnet-sb-lts:25586`（`24.1.0`→`auth_required`）、`sb`／`sb-lts` Geyser `/v1/join`（HTTP `200`・`26.71`）、4 アプリ `/healthz`（`2400.3.0`／`24.1.0`）、`scratch-lts` `mc-remote-runtime-config.json`（`schema_version: 2`・仮 LTS `notices`）、および `-beta` 4 サブドメイン（`sb-beta` / `scratch-beta` / `wirescope-beta` / `bridge-beta`）の権威 DNS 応答 `NXDOMAIN` を確認した。
