# 3月LTSに向けた API 拡張候補の棚卸しと検討メモ

> 状態：未批准の棚卸し・検討メモ。採否、method 名、引数の形、protocol の版番号はここでは確定しない。採用するものは人間レビューを経て `00-hub/DECISIONS_ja.md` と `10-protocol/wire-format-design_ja.md` で確定する。

## 1. 位置づけと3月LTSの時間軸

- `2026-12-03-04` の規定により、**2027年3月の本LTSに入れる機能は 2027年2月末までに凍結**し、3月第1週に `rc1`、上旬のうちに `final` と LTS を打つ。
- protocol への後方互換な API 追加は `24.2.0`、`24.3.0`… の minor 更新として 1月〜2月の週次リリースへ段階投入し、公開箱庭や教室試用で手触りを確かめてから 3月LTSに収められる。
- 本メモは、**2026年12月15日に human owner が追加提示した候補（7件）**と、**既存のナレッジ内に保留・未実装として残っている候補（10件）**を一枚の比較表に集約し、事前技術調査（コード非変更）と採否検討の叩き台とする。

## 2. 採否判断の4軸

| 軸 | 確認するポイント |
| --- | --- |
| ① 教材・体験価値 | 入門〜応用の学習ネタや「お楽しみ要素」をどれだけ広げるか |
| ② 公開共有箱庭での安全性 | 「本人／自分のエンティティだけ」「`buildRange` と work 予算の中」「管理者／LAN 限定」のどこへ閉じるか |
| ③ 環境横断の互換性 | McRemote（Paper `1.21.11` と `26.3` の単一 JAR、`2026-10-07-03`）・Geyser 統合版・`.NET箱庭`・`Pythonミニ箱庭` でどう振る舞うか（未対応環境は `method_not_found` か） |
| ④ クライアント投影の手間 | Python、`Scratch` ブロック、Rust、および1月以降の TS／C#／Java まで無理なく広げられるか |

---

## 3. 2026年12月15日追加候補の一次調査と設計論点

### 3.1 `attribute-scale` と移動速度・身体能力の連動（プレイヤー・エンティティ）— 【すぐ入れたい最有力】

- **概要**：Minecraft `1.20.5`〜（現行 `1.21.11` / `26.3` の双方に存在）の属性システム `Attribute.SCALE`（`minecraft:scale`、既定 `1.0`）でプレイヤーやエンティティの大きさを変える。自分が建てたミニチュア建築に小人になって入る等、教材・デモとの相性が非常に高い。
- **対象範囲（最初から `player` と `entity` の両方）**：`Player` と生体エンティティ（`LivingEntity`）はどちらも `Attributable` として `Attribute.SCALE` を持つため、第1候補から **本人（`player`）と自分が `world.spawnEntity` で出した `entity` handle の両方** を対象にする（他プレイヤー・他人のエンティティには適用しない）。なおボート・トロッコ・矢・`Marker` 等の非 `LivingEntity` に呼んだ場合のエラー `reason`（例：`unsupported_entity_attribute` 等）を明確に定める。
- **プレイヤーの移動速度・身体能力の同時導入と、実機確認で判明したバニラ既定値の罠**：
  - `scale` だけを変えると、目線高さや歩幅に対して地上移動速度・段差乗り越え・ジャンプ力が合わず操作感が崩れるため、プレイヤーの移動速度変更 API をセットで入れる。
  - **バニラ既定値が `1.0` ではない罠（`1.21.11` 実機観測）**：`minecraft:scale` の標準値は `1.0` だが、`minecraft:movement_speed` のプレイヤー標準値は **`0.1`** である。そのため `scale = 0.5` に合わせて速さを `1.0` にすると **標準の 10 倍速**（目線半減と合わせて体感約 20 倍の猛スピード）になる（`scale = 0.5` に見合う半分の速さは生値では `0.05`）。同様に `minecraft:step_height` は標準 `0.6`、`minecraft:jump_strength` は標準 `0.42`、`minecraft:flying_speed` は `0.4`、さらに Bukkit 側の `Player#getWalkSpeed()` は既定 `0.2`・`Player#getFlySpeed()` は既定 `0.1` と基準値がバラバラに散っている。
  - **マイクラリモコン API の設計原則（「通常 ＝ `1.0` の倍率」への正規化）**：上記の不揃いな生値（`0.1`・`0.2`・`0.42`・`0.6`）をそのまま生徒へ見せず、リモコン API では大きさも速さもすべて **「通常の状態 ＝ `1.0`（倍率）」** に正規化する（`scale = 0.5` に対して速さも `0.5` と直感的に書けるようにする）。歩く速さ・飛ぶ速さに加え、段差 `step_height`・ジャンプ `jump_strength` の調整や、`scale` 変更時の連動オプションを用意するかを設計時に詰める。
- **公開箱庭での安全設計の論点**：
  - サイズ倍率だけでなく移動速度倍率にもサーバー側クランプ（例：大きさ `0.1`〜`4.0`、速度の上限など、極端な巨大化・極小化・超高速移動によるチャンク負荷や視界妨害の防止）をサーバー側設定・権限で持つ。
  - **切断・退出・接続リセット時の自動復帰**：`Attribute` base value や `walkSpeed` / `flySpeed` はプレイヤー NBT に永続化されるため、ペアリングが切れたときやワールド退出時に **`scale` と移動速度・段差等の変更をすべて標準値（`1.0` 相当）へ自動復帰** させる（戻さないと次のセッションや再入場時に巨人・超高速のまま残る）。
  - **要調査**：Geyser 経由の統合版プレイヤーに対して `Attribute.SCALE` の見た目・当たり判定と移動速度変更がどう同期されるか。

### 3.2 `fillbiome`（範囲バイオーム変更）— 【すぐ入れたい最有力】

- **概要**：指定範囲のバイオームを書き換え、草・水・空の色や雪・雨の振る舞いをコードで変える（`world.setBiome` / `world.fillBiome` / `world.getBiome` 等）。
- **Paper API とクライアント同期の注意点**：
  - 現行 Minecraft（1.18+ / 1.21+）のバイオームは 3次元（4×4×4 ブロック格子）で保持されている。
  - Paper の `World#setBiome(x, y, z, Biome)` はサーバー側の状態を変えるだけで、**すでにチャンクを読み込んでいるプレイヤーの画面には即座に色が変わらない**場合がある。`world.getPlayersSeeingChunk(chunk)` 等を使って対象チャンクを再送・リフレッシュする必要があるか、およびその帯域・TPS負荷の実測が必須。
- **公開箱庭での安全設計の論点**：
  - ワールド全体を変える `weather` と違い、`world.setBlocks` と同じく **`buildRange`・`out_of_bounds`・1回の上限（`mcr.build.blocks` / `work.per_request`）の内側に閉じ込められる** ため、公開共有箱庭でも一般生徒に開放しやすい。
  - バイオーム ID の配布：`catalog.get` に `biome` 一覧を追加するか（あるいはまず文字列／補完候補で受けるか）。`catalog.get` に足すと `catalogHash` が変わるため、クライアント側の互換（未知フィールド無視／受け入れ）と合わせて確認する。

### 3.3 `time` / `weather`（ワールド全体とプレイヤー個別画面の2層）

- **整理の軸**：コマンドの `/time`・`/weather` をそのまま公開箱庭へ開くと他の生徒全員の画面と時間を書き換えてしまい荒らしになる。そこで **①読み取り＋ワールド全体（管理者／LAN向け）** と **②プレイヤー本人の画面だけ変更（公開箱庭でも安全）** の2層に分けて検討する。
  - **層A（読み取り＋ワールド全体）**：`world.getTime` / `world.getWeather` は誰でも安全に読める。`world.setTime` / `world.setWeather` は権限（LuckPerms または LAN 専用）を絞って管理者・授業用ツール向けに置く。
  - **層B（本人画面のみ変更）**：Paper API には **`Player#setPlayerTime(long time, boolean relative)`**（`resetPlayerTime`）と **`Player#setPlayerWeather(WeatherType)`**（`WeatherType.CLEAR` / `WeatherType.DOWNFALL`、`resetPlayerWeather`）があり、**ペアリングした本人の画面にだけ夜や雨・雷雨の見え方を適用できる**。他の生徒に影響しないため、公開共有箱庭でも一般生徒に開放しやすい。切断／退出時は自動リセットする。
- **注意点**：
  - Bukkit `WeatherType` は `CLEAR` と `DOWNFALL` の2値のため、稲妻（雷鳴含む）の再現は別扱いになる（雷演出自体は既存の `world.strikeLightning` がある）。
  - Geyser（統合版）で `setPlayerTime` / `setPlayerWeather` が個人単位で正しく反映されるかは要実機確認。
  - `.NET箱庭` で1月以降に予定している「太陽と月（夜＋発光ブロック）」とも綺麗に連携できる。

### 3.4 `dialog`（Paper Dialog API と `G` キー Quick Actions）— 【要事前調査】

- **技術確認**：Minecraft Java `1.21.6` 以降で導入された `/dialog` コマンドと `G` キーの **Quick Actions（`#minecraft:quick_actions`）** は、Paper 上では共通の **Dialog API**（`io.papermc.paper.dialog.Dialog`、`DialogTagKeys.QUICK_ACTIONS`、`player.showDialog(dialog)`）として提供されている。
- **用途は性格の異なる2つに分かれる**：
  - **用途A：McRemote 自身のゲーム内 UI（wire 非変更の候補）**
    - `11-plugin/platform-design_ja.md` §11.4 に残る「Quick Actions（`G` キー）＋複数接続の切り替え・HUD 足元/照準・WireScope リンク」の受け皿。protocol を増やさずプラグイン内部だけで導入できる。
  - **用途B：学習者のコードからダイアログを出す wire RPC（例：`ui.showDialog`＋ボタン／入力イベント）**
    - 生徒が Python や Scratch からクイズ・選択肢・入力フォームを Minecraft 画面上に出し、結果を `events.poll`（または応答）で受け取るインタラクティブ教材を作れる。
- **要調査事項（着手の前提）**：
  1. McRemote は `1.21.11` と `26.3` の単一 JAR（`2026-10-07-03`）だが、Paper `1.21.11` と `26.3` の間で `io.papermc.paper.dialog.*` のバイナリ互換（シグネチャ差分なし）が保たれているか。
  2. Geyser 経由の統合版プレイヤーで `showDialog` がどう扱われるか（何も出ないか、Bedrock Form に変換されるか）。
  3. 用途Bでは、任意コマンド実行（`runCommand`）を絶対に許さず、**クリック時の独自アクション ID／安全化された入力値のみを `events.poll` へ返す**（かつ連打によるスパム抑止）必要がある。

### 3.5 `clone`（直方体領域の複製・移動）— 【要調査】

- **役割**：WorldEdit が「人がゲーム内でコマンド操作して建てる道具」であるのに対し、McRemote API の `clone`（例：`world.cloneBlocks`）は **「生徒のコードが自分で作ったパーツを並べる・動かす道具」** になる。現在は `world.getBlocks`（最大1,000ブロック制限、wire §7.1.1）＋再送信のループが必要だが、サーバー側で直接コピーすれば 1往復で高速に複製でき、アニメーション建築にも使える。
- **要調査・設計論点**：
  - コピー元（読み込み可否・他人の範囲を誤って消さないこと）とコピー先（`buildRange`・`out_of_bounds`）の両方の権限・境界検査。
  - コピー元とコピー先が重なる場合（移動・ずらし複製）の一時退避と、`setBlocks` 相当の体積上限・マルチティック work 予算への計上。
  - `BlockData`（向き等の state）の維持と、看板テキスト・額縁など BlockEntity を初回対象にするか（または状態のみコピーとするか）。回転・ミラーを初回に含めるか（まずは並進コピーに絞ると `.NET箱庭`・`Pythonミニ箱庭` とも仕様を揃えやすい）。

### 3.6 `compute`（Minecraft `26.3` `/compute` コマンド）— 【原則見送り候補】

- **一次調査の結果**：`/compute` は Minecraft Java `26.3`（Snapshot 10）でデータパック・コマンド制作者向けに導入された機能（`/compute <default|block|entity> <integer|float> <number_provider> [<scale>]`、OP Level 2+ 必須）。
- **本来の目的**：バニラのコマンド体系ではスコアボードが整数しか扱えない制約があり、データパックの **Number Provider**（一様分布・二項分布などの乱数や小数の数式評価）をコマンドから直接評価して `/execute store result` に渡すための仕組みである。
- **見送りとする理由**：
  1. マイクラリモコンのクライアント（Python、Scratch、Rust、TypeScript、C#、Java）は **手元に汎用プログラミング言語そのものを持っており**、小数計算・乱数分布・三角関数などはクライアント側で自由に計算できる。
  2. `1.21.11` には `/compute` 自体が存在しないため、McRemote の単一 JAR・両対応方針とも噛み合わない。
  3. したがって、データパック制作者向けコマンドの調査完了として記録し、3月LTS の RPC 候補からは**原則見送り**とするのが妥当と判断される。

---

## 4. 全候補一覧（2026年12月時点・3月LTSに向けた棚卸し）

既存ナレッジの保留候補（10件）と今回追加候補（7件）を合わせた全体一覧です。

### 第1群：1月前半〜 `24.2` 先行投入候補（公開箱庭で安全・すぐ入れたいもの）

| 候補 | 典拠 / 種別 | 概要と狙い | 主な確認事項・安全境界 |
| --- | --- | --- | --- |
| **`attribute-scale`＋移動速度（歩速・飛速等）** | 2026-12 新規 / wire追加 | 本人・自スポーン `entity` の大きさ変更（`1.21.11` / `26.3`）とプレイヤー移動速度等の **`1.0` 倍率正規化**（バニラ `0.1` 罠の解消） | サイズ/速度クランプ、非 `LivingEntity` 境界、切断・退出時自動復帰（NBT 永続化対策）、Geyser 同期 |
| **`fillbiome`** | 2026-12 新規 / wire追加 | 範囲バイオーム変更（`buildRange`・体積上限内） | チャンク即時再送の負荷、`catalog.get` 拡張要否 |
| **`player.setTime` / `setWeather`** | 2026-12 新規 / wire追加 | **本人画面だけ**の時刻・天候変更（公開箱庭で安全） | 切断時リセット、Geyser 反映、`CLEAR`/`DOWNFALL` 説明 |
| **`title` / `subtitle` / `actionbar`** | 2026-11 既存 / wire追加 | `ui.postTitle`・`clearTitle`・`postActionBar`（`UI_TEXT_API_PROPOSAL_ja.md`） | 本人宛て既定・`all` 権限制御、HUD の actionbar 拡張、`.NET箱庭` |
| **エラー詳細・不在通知・上限照会** | 2026-11 既存 / wire改善 | `work_limit_exceeded` の数値、`mcr.build.blocks` 照会、相手プレイヤー離席通知（`10-protocol/learner-error-diagnostics-notes_ja.md`） | `hello.permissions` 拡張の非破壊確認、共有 fixture・Scratch 表示 |

### 第2群：1月〜2月中旬に仕様・試作を固めて 3月LTS 採否を決める候補

| 候補 | 典拠 / 種別 | 概要と狙い | 主な確認事項 |
| --- | --- | --- | --- |
| **サウンド拡張（初版）** | `2026-09-30-03` / `10-protocol/sound-extension-notes_ja.md` | シーケンス演奏・イベント駆動音、`playSound` / `playMusic` | `24.1` の次の大型枠。time 分解能、作品例、Scratch 音ブロック連携 |
| **`world.clone`（領域複製）** | 2026-12 新規 / wire追加 | 建築パーツのコピー・並進配置（ループ高速化） | 重なり対策・マルチティック分割、`buildRange`、BlockEntity 範囲 |
| **`world.setTime` / `setWeather`（全体）** | 2026-12 新規 / wire追加 | ワールド全体の時刻・天候（`get` は全員、`set` は管理者／LAN） | LuckPerms 権限ノード設計（一般生徒に開放しない） |
| **`dialog`（Quick Actions / RPC）** | 2026-12 新規＋§11.4 | (A) `G` キー管理・HUD切替UI、(B) `ui.showDialog`＋イベント | Paper `1.21.11` / `26.3` 単一 JAR バイナリ互換、Geyser 対応 |
| **`catalog.get` ブロックタグ** | `2026-09-30-08` / `10-protocol/catalog-block-tags-design_ja.md` | 各ブロックに `tags`（`minecraft:logs` 等）を付与し Scratch 絞り込み | 仕様は採用済み・未実装。`1.21.11` / `26.3` タグ解決と Scratch UI |
| **HUD 複数接続・`WireScope ID`・原点の独立** | `11-plugin/platform-design_ja.md` §11.4 | Quick Actions での stream 切替、HUD 原点独立、座標/ブロックコピー | `dialog` 調査と一体で試作すると効率が良い |
| **long-lived credential 管理面** | `2026-08-07-01` / `NOTES_ja.md`（1月予定） | `mcrl_` の一般利用再開（`list`/`revoke`/`logout`、CLI、Jupyter 継続接続） | Mojang 認証済み Minecraft のみ（`.NET箱庭` 対象外）、Stack checkpoint |
| **エンティティ操作拡張・`lookAt`・`Marker`** | `2026-09-30-03` / §10.2 | `world.getNearbyEntities` の整理、`lookAt`、カメラ・案内用 `Marker` 等 | `.NET箱庭` の「エンティティの試し」構想と優先度調整 |
| **`rayTraceBlocks`・`player` 別 preview** | `2026-09-30-03` / `NOTES_ja.md` | 1本 ray 判定（距離制限）、実ワールドを壊さない設計図ゴースト表示 | `.NET箱庭`・`WireScope` との責務整理、Geyser での preview 見え方 |

### 第3群：3月LTS より後、または原則見送り候補

| 候補 | 典拠 / 状態 | 位置づけ |
| --- | --- | --- |
| **`/compute`（26.3 Number Provider）** | 2026-12 新規 | **原則見送り候補**：クライアント言語側で計算でき、`1.21.11` に存在しないため |
| **particle batch（Stage 3）** | `2026-09-30-03` | 負荷・帯域の実測が必要になるまで保留 |
| **`pair_denied`・未生成 chunk 制限・保護系強化** | `NOTES_ja.md` 2026-10 / 2026-11 | 授業負荷・荒らし実態の観察を待って採否決定 |
| **独自 Mob・agent 型建築** | `NOTES_ja.md` 2026-08 | **2027年春以降**（3月LTS の対象外） |

---

## 5. McRemote 担当への事前技術調査項目（コード変更なし・`2400.3.0` とは別枠）

3月LTS 候補の絞り込み前に、McRemote 担当へ **コード変更なしの調査票** として以下5点（Paper `1.21.11` と `26.3` の単一 JAR 互換性、および Geyser 統合版での見え方）を先に確かめてもらうと、1月の設計・実装が止まりません。

1. **`Attribute.SCALE`（プレイヤー・`LivingEntity`）と移動速度・身体能力連動**：① `1.21.11` / `26.3` 単一 JAR での `Player` および `LivingEntity`（`world.spawnEntity` 対象）の `Attribute.SCALE` 挙動と非 `LivingEntity`（ボート・トロッコ・`Marker` 等）の扱い、② 地上移動速度とクリエイティブ飛行速度の制御手段（`Attribute.MOVEMENT_SPEED` 既定 `0.1` / `Attribute.FLYING_SPEED` 既定 `0.4` と Bukkit `Player#setWalkSpeed` 既定 `0.2` / `setFlySpeed` 既定 `0.1` のどちらが両バージョンで確実に効き、「通常＝`1.0` 倍率」へ綺麗に写像できるか）、③ `STEP_HEIGHT`（既定 `0.6`）・`JUMP_STRENGTH`（既定 `0.42`）連動の手触り、④ リログ・切断・ワールド移動時の NBT 永続化に対する標準値復帰の確実性、⑤ Geyser 統合版での見た目・当たり判定・移動速度同期。
2. **`fillbiome`（`World#setBiome`）**：4×4×4 単位の仕様、既存プレイヤー画面への即時反映に必要なチャンク再送 API と負荷、`Registry.BIOME` 一覧のサイズと `catalog.get` 同梱可否。
3. **プレイヤー個別 `setPlayerTime` / `setPlayerWeather`**：Java 版・Geyser 統合版の双方で他プレイヤーへ漏れず個人画面だけ変わるか、リログ・退出時の解除。
4. **`Dialog` / Quick Actions（`io.papermc.paper.dialog.*`）**：`1.21.11` と `26.3` の両 Paper API で同一クラス・シグネチャのまま単一 JAR に載るか、Geyser 統合版での動作（または未表示）。
5. **`clone`（領域複製）**：`BlockData`・BlockEntity のコピーコスト、重なり範囲・マルチティック分割との相性。
