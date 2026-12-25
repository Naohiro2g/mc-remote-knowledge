# `2400.3` 仮LTS切り替え・`-beta` 停止の依頼（#52・12月27日日曜午前）と 3月本LTS（#9）までの全体計画

> `#52`の公開切り替え実施を当初の12月26日（土）から **2026-12-27（日）午前（12:00 JST まで）** へ1日順延し、`2400.3.0` を仮の LTS へ切り替え（`2026-12-03-03`・`2026-12-03-04`④）、`-beta` 3 系統（`sb-beta`・`scratch-beta`・`wirescope-beta`）を停止する**運用切り替え回**とする。新しいリリース番号（`2400.4`）は採番せず、新規ビルド・タグ作成も行わない。
>
> 参照する knowledge commit は、この依頼が入った `main` の commit。公開 VPS への実際の apply は **12/27（日）午前の human owner ゴーの後**に行い、Stack の事前 PR・検証機確認は **12/26（土）中まで**に済ませる（2026-12-25 時点で `mc-remote-stack` `main@c1b3c0d` 上に `#52` 準備 PR は未作成）。

## 1. `#52`〜`#9` リリース全体計画（2026年12月〜2027年3月）

2026年末の運用整理から 2027年3月の本 LTS（`2026-12-03-04`）まで、計画単位を明示して迷いなく並走できるよう全体見取り図を置く（各週の可否・採番有無は該当週の確認で確定する）。

| 週通称 | 土曜（JST） | 性格・新番号 | 主な対象・マイルストーン |
| --- | --- | --- | --- |
| `#52` | 2026-12-26（実施 12-27 日午前） | **運用切替回**（新番号なし） | **必須（公開切替）**：`-lts` を `2400.3` 系へ切替、`sb-beta`/`scratch-beta`/`wirescope-beta` 停止、ホームページ LTS 案内更新。**並走試行**：大改訂ホームページ仕上げ、主要対象 13/12 ロケール化試行（無理に #52 公開へ押し込まず順次 `#1` へ合流）、McRemote `24.2` API 試作 |
| `#53` | 2027-01-02 | **年末年始お休み** | リリースなし・公開停止なし（週番号通称は ISO 週・年またぎ継続規則 `2026-12-03-01`④ 準拠） |
| `#1` | 2027-01-09 | **入門・参加アプリの完成形**（`2400.4` 目標） | **Bevy Webアプリ 正式デビュー**（`2400.4.0` で初採番 `2026-12-03-02`③、タブレット位置・影トグル調整検討）、**.NET箱庭／Unity Webアプリ追従**（環境光／太陽光バランス・影距離延長・線形フォグ・個人昼夜、タッチ・コントローラー調整）、**Rust クライアント初公開**（`starter/`・`crates.io` `2026-12-03-05`）、**`Scratch LANパッケージ` 新版**（明示 LAN 簡易 mode＋`.NET箱庭 LAN` オフライン併用対応 `2026-12-20-01`・`2026-12-20-02`＋`Python箱庭 25525` 追加＋3 OS・iPad／Chromebook 実機確認＋`.NET箱庭 LAN` バナー視認性改善）、**ホームページ大改訂本番合流**（日英＋専用学校導入 LAN ページ＋Notebook 先生実録 FAQ＋WireScope 解説ページ＋12 月基本カリキュラム整理の完結） |
| `#2`〜`#4` | 2027-01-16〜01-30 | **protocol `24.2` 投入・多言語・`README_L10N/` 整備** | McRemote `24.2` 機能投入（`scale`＋速度・`fillbiome`・個人 `time`/`weather`・最小音/曲仕様；`dialog`/`compute` は採否または見送り整理）、各クライアント（Python/Rust/TS/C#/Java）・両箱庭追従（`.NET箱庭` 世界保存候補含む）、1 月末までの多言語展開＆全リポ `README_L10N/README.<locale>.md` 統一（`2026-12-17-04`）・リファレンス版別整理（最新版 1＋現役 LTS 2 上限、`2026-12-19-01`②）・Microsoft Store（MSIX）試作 |
| `#5`〜`#8` | 2027-02-06〜02-27 | **大枠凍結・安定化** | `#5`（2/6）で大型新規機能の枠を閉じ、2 月末までに機能・protocol を完全凍結（`2026-12-03-04`①）。`#6`〜`#8` でバグ修正・3 段階教材・L10N 仕上げ |
| `#9` | 2027-03-06 | **3月本 LTS `rc1`** | 3 月第 1 週 `rc1` 公開 → 翌週〜3 月中旬 **3 月本 LTS 正式版**（`2026-12-03-04`②③；2027年4月からの教室利用向け推奨版） |

---

## 2. `#52`（12月27日 日曜午前）の仮 LTS 切り替え・`-beta` 停止の確定入力

決定根拠：`2026-12-03-03`③④⑤、`2026-12-03-04`④⑤、`2026-12-12-01`、`2026-12-17-01`、`2026-12-19-03`。

### 2.1 対象と変更前後の一覧（すべて公開検証済みの `2400.3` 固定成果物を使用）

| 対象 | 変更前（旧 `2321` LTS） | `#52` 切替後（`2400.3` 仮 LTS、protocol `24.1.0` / `24.0.0` 互換） | 備考・戻し先 |
| --- | --- | --- | --- |
| 外部 **`sb-lts.mc-remote.com:25575`**（マイクラ箱庭 LTS） | McRemote `2321.2.0` (`23.3.0`) | **`mc-remote-2400.3.0.jar`**（`366,926` bytes、`sha256:ee4d0d2dea013edced998a090735f5ab94d353023a4bac373a130c29570de2c6`） | Paper `26.3`＋周辺プラグイン 9 本（2026-12-20 最新化済み）および Minecraft ワールドデータは継続（`2026-12-03-03`③）。旧 JAR を戻し先保持 |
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

---

## 4. 12/27（日）午前の実施順序（人間ゴー後、12:00 JST までに完了）

1. **human owner 作業（外部 `sb-lts`）**：外部 `sb-lts` サーバーの McRemote JAR を `2321.2.0` → `mc-remote-2400.3.0.jar`（`366,926` bytes、`sha256:ee4d0d2d…`）へ差し替えて再起動する（Minecraft 世界データは継続。Paper `26.3`・周辺プラグイン 9 本は 12/20 更新済みのまま）。
2. **coordinator 作業（ホームページ LTS 表記更新、`main` へ commit / push）**：`30-広告宣伝/homepage/`（トップ・`lts/`・`releases/`・`en/` 対応頁）の「LTS `2321`」表記を「仮 LTS `2400.3`（3月正式 LTS まで）」・`-beta` 終了反映へ更新して push する。
3. **Stack 作業（PR マージ → 公開 VPS apply → `homepage sync`）**：準備済み PR をマージし、`unity-sandboxes` の `id = "lts"` 差し替えを含む公開 VPS apply を実施したあと、`homepage sync` を実行する。
4. **外向き実機確認・記録**：`mcrctl doctor` PASS、`-beta` 3 ホスト停止確認、`scratch-lts` → `sb-lts:25575` ＆ `dotnet-sb-lts:25586`（`unity-app-lts` / `bevy-app-lts` `/healthz` `2400.3.0` / `24.1.0`）の実疎通・ペアリング確認を `14-evidence/` と `00-hub/release-train-notes_ja.md` に記録して完了とする。
