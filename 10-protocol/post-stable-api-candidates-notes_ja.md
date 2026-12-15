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
| ③ 環境横断の互換性 | McRemote（Paper `1.21.11` と `26.3` の単一 JAR、`2026-10-07-03`）・Geyser 統合版・`.NET箱庭`・`Python箱庭` でどう振る舞うか（未対応環境は `method_not_found` か） |
| ④ クライアント投影の手間 | Python、`Scratch` ブロック、Rust、および1月以降の TS／C#／Java まで無理なく広げられるか |

---

## 3. 2026年12月15日追加候補の一次調査と設計論点

### 3.1 `attribute-scale` と歩く速さ・身体能力の連動（プレイヤー・エンティティ）— 【すぐ入れたい最有力】

- **概要**：Minecraft `1.20.5`〜（現行 `1.21.11` / `26.3` の双方に存在）の属性システム `Attribute.SCALE`（`minecraft:scale`、既定 `1.0`）でプレイヤーやエンティティの大きさを変える。自分が建てたミニチュア建築に小人になって入る等、教材・デモとの相性が非常に高い。
- **対象範囲（最初から `player` と `entity` の両方）**：`Player` と生体エンティティ（`LivingEntity`）はどちらも `Attributable` として `Attribute.SCALE` を持つため、第1候補から **本人（`player`）と自分が `world.spawnEntity` で出した `entity` handle の両方** を対象にする（他プレイヤー・他人のエンティティには適用しない）。なおボート・トロッコ・矢・`Marker` 等の非 `LivingEntity` に呼んだ場合のエラー `reason`（例：`unsupported_entity_attribute` 等）を明確に定める。
- **プレイヤーの歩く速さ・身体能力の同時導入と、`1.21.11` 実機確認で判明した仕様**：
  - `scale` だけを変えると目線高さや歩幅に対して地上移動速度・段差乗り越え・ジャンプ力が合わず操作感が崩れるため、プレイヤーの地上移動速度変更 API をセットで入れる。
  - **バニラ既定値が `1.0` ではない罠（`1.21.11` 実機確認済み）**：`minecraft:scale` の標準値は `1.0` だが、地上移動速度 `minecraft:movement_speed` のプレイヤー標準値は **`0.1`** である。`scale = 0.5` に対して `movement_speed = 1.0` を入れると通常の 10 倍速で暴走するが、**`0.05` を入れると大きさに見合った自然な速さになる**ことを実機で確認した。同様に `minecraft:step_height` は標準 `0.6`、`minecraft:jump_strength` は標準 `0.42` と基準値が散っている。
  - **プレイヤーには `minecraft:flying_speed` 属性は存在しない**：`flying_speed` はハチやオウム等の飛行 Mob 専用の属性であり、プレイヤーには無い。将来クリエイティブ飛行の速さも変える場合は属性ではなく `PlayerAbilities` 側の Bukkit `Player#setFlySpeed`（既定 `0.1`）の別系統になるため、まずは地上移動の歩く速さ（＋必要に応じた `step_height` / `jump_strength` の連動検討）を軸にする。
  - **マイクラリモコン API の設計原則（「通常 ＝ `1.0` の倍率」への正規化）**：不揃いな生値（`0.1`・`0.42`・`0.6`）を生徒へ見せず、リモコン API では大きさも速さもすべて **「通常の状態 ＝ `1.0`（倍率）」** に正規化する（`scale = 0.5` に対して歩く速さも `0.5` と書けるようにし、`scale` 変更時の連動オプションを用意するかも設計時に詰める）。
- **公開箱庭での安全設計の論点**：
  - **バニラ側に実用的な上下限クリップが無いため McRemote 側クランプが必須**：実機確認のとおり、バニラの `/attribute` は極端な大値や負値でもコマンドレベルの実用クリップが効かない（`movement_speed` 内部上限は `1024.0` まで開いており、`<= 0` で動けなくなり、巨大値で未生成チャンク暴走・サーバー高負荷を起こせる）。そのため **McRemote サーバー側での厳格な入力検証（負値・`0`・`NaN`/`Infinity` 拒否）と安全な倍率クランプ**（公開箱庭の既定上限／下限＋LAN・管理者設定での緩和）を必ず実装する。
  - **切断・退出・接続リセット時の自動復帰**：`Attribute` base value や `walkSpeed` / `flySpeed` はプレイヤー NBT に永続化されるため、ペアリングが切れたときやワールド退出時に **`scale` と移動速度・段差等の変更をすべて標準値（`1.0` 相当）へ自動復帰** させる（戻さないと次のセッションや再入場時に巨人・超高速のまま残る）。
  - **統合版での同期確認（人間実機確認）**：Geyser 経由の統合版プレイヤーに対する見た目・当たり判定・移動速度の同期は、ヘッドレス環境の McRemote 調査では分からないため **§6 の人間実機確認** で確かめる。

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
  - Geyser（統合版）で `setPlayerTime` / `setPlayerWeather` が個人単位で正しく反映されるかは **§6 の人間実機確認** で確かめる。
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
  2. Geyser 経由の統合版プレイヤーで `showDialog` がどう扱われるか（何も出ないか、Bedrock Form に変換されるか）は **§6 の人間実機確認** で確かめる。
  3. 用途Bでは、任意コマンド実行（`runCommand`）を絶対に許さず、**クリック時の独自アクション ID／安全化された入力値のみを `events.poll` へ返す**（かつ連打によるスパム抑止）必要がある。

### 3.5 `clone`（直方体領域の複製・移動）— 【要調査】

- **役割**：WorldEdit が「人がゲーム内でコマンド操作して建てる道具」であるのに対し、McRemote API の `clone`（例：`world.cloneBlocks`）は **「生徒のコードが自分で作ったパーツを並べる・動かす道具」** になる。現在は `world.getBlocks`（最大1,000ブロック制限、wire §7.1.1）＋再送信のループが必要だが、サーバー側で直接コピーすれば 1往復で高速に複製でき、アニメーション建築にも使える。
- **要調査・設計論点**：
  - コピー元（読み込み可否・他人の範囲を誤って消さないこと）とコピー先（`buildRange`・`out_of_bounds`）の両方の権限・境界検査。
  - コピー元とコピー先が重なる場合（移動・ずらし複製）の一時退避と、`setBlocks` 相当の体積上限・マルチティック work 予算への計上。
  - `BlockData`（向き等の state）の維持と、看板テキスト・額縁など BlockEntity を初回対象にするか（または状態のみコピーとするか）。回転・ミラーを初回に含めるか（まずは並進コピーに絞ると `.NET箱庭`・`Python箱庭` とも仕様を揃えやすい）。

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
| **`attribute-scale`＋歩く速さ（地上移動速度）** | 2026-12 新規 / wire追加 | 本人・自スポーン `entity` の大きさ変更（`1.21.11` / `26.3`）とプレイヤー歩行速度の **`1.0` 倍率正規化**（`0.5` 倍＝生値 `0.05` 実機確認済、プレイヤーに `flying_speed` 属性なし） | バニラ側に実用クリップ無いためサーバー側上下限クランプ＋負値/`0`拒否が必須、非 `LivingEntity` 境界、切断時自動復帰（NBT 永続化対策）、統合版は人間確認 |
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

## 5. McRemote 担当への事前技術調査項目（コード変更なし・ヘッドレス隔離 Paper 技術確認）

McRemote エージェントが検証できるのは **ヘッドレス隔離 Paper（`1.21.11` と `26.3`）および単一 JAR（`2026-10-07-03`）ビルドの範囲** であるため、Geyser（統合版）や画面上の操作感確認は §6（人間実機確認）へ分離し、McRemote 担当へは以下の Paper API 技術仕様5点のみを **コード変更なしの調査票** として照会する。

1. **`Attribute.SCALE`（プレイヤー・`LivingEntity`）と移動速度・身体能力属性の Paper API 仕様**：
   - `1.21.11` / `26.3` 単一 JAR での `Player` および `LivingEntity`（`world.spawnEntity` 対象）に対する `Attribute.SCALE` 挙動と、非 `LivingEntity`（ボート・トロッコ・`Marker` 等）の判定境界。
   - `Player` が持つ移動系 `Attribute` の実一覧（`FLYING_SPEED` 属性不在の確認、`MOVEMENT_SPEED` 既定 `0.1`・`STEP_HEIGHT` 既定 `0.6`・`JUMP_STRENGTH` 既定 `0.42` の両バージョン互換）、および `Attribute.MOVEMENT_SPEED` と Bukkit `Player#setWalkSpeed`（既定 `0.2`）/ `Player#setFlySpeed`（既定 `0.1`）の内部関係・競合有無（将来「飛ぶ速さ」も扱う場合の別系統整理）。
   - バニラ `RangedAttribute` の内部 min/max 定義と、範囲外・負値・`NaN`/`Infinity` を Paper API へ渡したときの挙動（McRemote 側での入力検証・クランプ境界設計の根拠確認）。
   - プレイヤー NBT 永続化に対する、切断・ワールド移動・リログ・サーバー停止/再起動時の標準値自動復帰の確実な実装パターン。
2. **`fillbiome`（`World#setBiome`）とチャンク即時再送 API**：4×4×4 格子仕様、読み込み済みクライアントへ即座にバイオーム変更を届ける Paper API（`refreshChunk` 等の `1.21.11` / `26.3` シグネチャ互換）とサーバー側負荷、`Registry` のバイオーム ID 一覧のサイズと版間差分。
3. **プレイヤー個別 `setPlayerTime` / `setPlayerWeather`**：Paper `1.21.11` / `26.3` 互換、他プレイヤーの状態を書き換えない境界、NBT 非永続性（退出・再接続で自動解除されるか、明示 `reset` が必要なケース）。
4. **`Dialog` / Quick Actions（`io.papermc.paper.dialog.*`）の単一 JAR バイナリ互換**：`1.21.11` と `26.3` の両 Paper API で同一クラス・シグネチャ（ボタン／入力結果のコールバックやイベント取得を含む）のまま単一 JAR でコンパイル・実行できるか、`@ApiStatus.Experimental` 等の注釈・破壊的変更リスク。
5. **`clone`（領域複製）の Paper API 手段と負荷**：`BlockData` コピーと BlockEntity / TileState コピーの `1.21.11` / `26.3` 共通 API、重なり領域の一時退避と `work.per_request` マルチティック分割への載せ方。

### 5.1 McRemote ヘッドレス隔離 Paper 実測・バイトコード照合結果（2026-12-16 受領）

Paper `1.21.11` API（Adventure `4.26.1`）に対して `--release 21` でコンパイルした単一プローブ JAR を、Paper `1.21.11` #132（Temurin `21.0.13.1+2-LTS`、Adventure `4.26.1`）および Paper `26.3` #244（Temurin `25.0.5.1+2-LTS`、Adventure `5.2.0`）の双方で実行し、`javap` バイトコード解析とあわせて以下を確認した（McRemote 本体のコードは未変更、一時物は削除済み）。

1. **`Attribute.SCALE` と移動速度・`addTransientModifier`・巨大化デスポーン要因**：
   - **`LivingEntity` 境界（両版一致）**：`VILLAGER`・`CREEPER`・`ARMOR_STAND`・`BEE` は `Attributable` かつ `getAttribute(Attribute.SCALE)` が非 null（既定 `1.0`、変更後のバウンディングボックスはスポーン 2 tick 後までに `scale` 倍へ更新）。`OAK_BOAT`・`MINECART`・`ARROW`・`MARKER`・`ITEM_DISPLAY` は非 `Attributable` であり、`unsupported_entity_attribute` 等のエラー境界として明確に弾ける。
   - **Player 移動系属性と `setWalkSpeed` / `setFlySpeed`（両版一致）**：Player に `minecraft:fly_speed`（`Attribute.FLYING_SPEED`）は存在しない（飛行 Mob 専用）。実在基準値は `scale = 1.0`（`0.0625..16.0`）、`movement_speed = 0.1f`（`0.0..1024.0`）、`step_height = 0.6`（`0.0..10.0`）、`jump_strength = 0.42f`（`0.0..32.0`）。なお `Player#setWalkSpeed(speed)`（既定 `0.2`）は `Abilities.walkingSpeed` と **`Attribute.MOVEMENT_SPEED` base value の双方を `speed / 2.0f` で上書き**（NBT 永続）するため `Attribute.MOVEMENT_SPEED` と直接競合し、一方 `Player#setFlySpeed(speed)`（既定 `0.1`）は `Abilities.flyingSpeed` のみ更新する別系統（NBT 永続）。
   - **バニラ `RangedAttribute` のサイレント丸め（実測確認）**：`setBaseValue` に `0.0`・`-1.0`・`NaN`・`±Infinity`・`99999.0` を渡しても例外は飛ばず、`baseValue` には生値が残り、`getValue()` 時のみ `NaN → minValue`・他は `[min, max]` へ丸められる。McRemote 側での `Double.isFinite` 検査、`> 0` 検査、安全倍率クランプが必須。
   - **`addTransientModifier` によるクラッシュ耐性のある自動復帰（重要知見）**：`setBaseValue` や永続 `addModifier` は `AttributeInstance#pack()` に含まれて NBT 永続化されリスポーン時 `restoreFrom` でも引き継がれるが、**`addTransientModifier(AttributeModifier)` は `pack()` に含まれず NBT へ一切保存されない**（再ログイン／サーバー再起動・強制終了後も変更が残らない）。したがって、実装時は専用 `NamespacedKey` で適用前 `removeModifier(key)`（同一 key 重ね付け時の `IllegalArgumentException` 回避）とセッション切断・退出・死亡時の明示 `removeModifier(key)` を併用する形が最も堅牢（将来 `setFlySpeed` を扱う場合は `Abilities` の元値退避＋明示復帰が別途必要）。
   - **巨大 Creeper が消えた事象のサーバー側要因**：① `world.spawnEntity` 既定の `removeWhenFarAway = true` による通常デスポーン／`PEACEFUL` 消滅、② `Entity.refreshDimensions()` は `width <= 4.0f && height <= 4.0f` のときのみブロック押し出し（`move`）を行うため、`scale >= 5.0`（`3.0 × 8.5` 等）の大型個体は壁・天井近くで拡大すると押し出されず `isInWall()` 窒息死を起こし得る。クライアント側フラスタム／Geyser 描画カリングとの切り分けは §6 人間実機確認へ回す。
2. **`fillbiome`（`World#setBiome`）とチャンク即時再送（両版一致）**：
   - `CraftWorld#setBiome` は内部で `x >> 2, y >> 2, z >> 2` の **4×4×4（quart）単位** で書き換え、未読込チャンクには無動作、パケットも送らない。
   - `World#refreshChunk(int chunkX, int chunkZ)` は `1.21.11` / `26.3` でシグネチャ完全一致かつ非 `@Deprecated` で、`ClientboundLevelChunkWithLightPacket`（チャンク＋ライト全体）を再送する（バニラ `/fillbiome` が使う `ClientboundChunksBiomesPacket` 相当の公開 Paper API は存在しない）。
   - `32³`（9 チャンク）実測：4 刻みサンプリング（512 回 `setBiome`）は `1.21.11` `5.24 ms` / `26.3` `12.83 ms`、1 刻み（32,768 回）は `34.60 ms` / `63.63 ms`。実装は 4 刻み＋境界端補正とし、末尾に可視プレイヤーがいるユニークチャンクだけ 1 回ずつ `refreshChunk` する（帯域負荷のためチャンク数／頻度の制限を置く）。
   - `RegistryKey.BIOME` 登録数は `1.21.11` で `65` 件、`26.3` で `67` 件（`+2`: `minecraft:dappled_forest` / `minecraft:sulfur_caves`、削除 `0` 件）。
3. **プレイヤー個別 `setPlayerTime` / `setPlayerWeather`（両版一致）**：
   - 8 メソッドすべて `1.21.11` / `26.3` でシグネチャ完全一致。`ServerPlayer` 上の `timeOffset` / `relativeTime` / `weatherType` のみを書き換えて本人の `connection` へ送信し、ワールドや他プレイヤーへは一切干渉しない。
   - **NBT 非永続（インメモリのみ）**：退出・再起動で自動的にワールド標準へ戻るため安全だが、オンラインのまま McRemote セッションだけ切断／ペアリング解除された場合やリスポーン時は自動解除されないため、終了フックでの明示 `resetPlayerTime()` / `resetPlayerWeather()` を必須とする。
4. **`Dialog` / Quick Actions の単一 JAR バイナリ互換と Adventure 5 地雷**：
   - `io.papermc.paper.dialog.*` / `io.papermc.paper.registry.data.dialog.*` / `PlayerCustomClickEvent` / `DialogTagKeys` / `DialogKeys` の **全 49 クラスが `1.21.11` と `26.3` で 100% バイナリ互換**（`@ApiStatus.Experimental` は `1.21.11` の `8/49` から `26.3` で `0/49` へ安定化）。
   - **単一 JAR 非互換の地雷（Adventure `4.26.1` → `5.2.0`）**：`26.3` 同梱の Adventure 5.2.0 では `BinaryTagHolder.of(String)` や文字列ベースの `ClickEvent.custom(Key, String)`・`changePage(String)`・`clickEvent(Action, String)`・`value()` が削除されており、`26.3` 実行時に `NoSuchMethodError` を起こすことを実測確認した。代替の `BinaryTagHolder.binaryTagHolder(String)` および `ClickEvent.custom(Key, BinaryTagHolder)` は両版で動作するため、共通 API のみを使い薄いアダプタへ隔離したうえで、`26.3` ランタイム上での CI 実行テストを必須化する。
5. **`clone`（領域複製）の手段と負荷**：
   - `BlockData` コピーと `BlockState#copy(Location) → update(true, false)`（看板・チェスト等 `TileState` 含む）は両版互換で、`+1` マスずらしの重なりコピーでもスナップショット退避により破綻なく複製できた。
   - 負荷実測：`BlockData` `16³` ＝ `131.6 ms` (`1.21.11`) / `68.3 ms` (`26.3`)、`32³` ＝ `315.8 ms` / `214.3 ms`、一方 `TileState`（`OAK_SIGN` 1,000 個）＝ `762.2 ms` / `596.3 ms`（`BlockData` の約 60〜100 倍）。1 tick 超過を防ぐため、**ソース一括スナップショット方式＋既存 `BlockEditCursor` / `WorkAdmission` マルチティック分割** と未読込チャンク事前検査が必須。加えて `TileState` はコスト重み付け・上限・コンテナ増殖防止（初回は `BlockData` のみ案も含め比較）を設計時に定める。

---

## 6. 人間による実機確認項目（操作感・Java 画面描画・Geyser 統合版）

以下はヘッドレス環境・自動実行では判断できないため、1月の先行試作〜教室試用の段階で人間が Java 版・統合版クライアントを実際に動かして確かめる。

1. **`scale`＋歩く速さの手触りと Geyser 統合版での同期**：
   - `scale` 変更時に `movement_speed` だけでなく `step_height`・`jump_strength` も連動させた方が自然か、および公開箱庭で許可する倍率の上下限（見た目・操作感の快適範囲）。
   - Geyser（統合版）で `Attribute.SCALE` と `movement_speed` 変更（および切断時リセット）がプレイヤー・`LivingEntity` の双方で正しく同期するか。
   - **巨大化 Creeper が消えた現象の視覚側切り分け**：開放空間かつ至近距離（`removeWhenFarAway=false` 相当）で依然として消えて見えるなら Java フラスタム／Geyser 描画カリング、見え続けるなら §5.1 のデスポーン・窒息要因と切り分ける。
2. **`fillbiome` のクライアント画面反映**：Java 版・統合版の双方で、チャンク外へ出ずにコード実行直後の視界内で草・水・空の色がその場で変わるか。
3. **`setPlayerTime` / `setPlayerWeather` の統合版反映**：Geyser 経由でも他プレイヤーへ漏れず本人の画面だけ昼夜・雨が変わるか。
4. **`dialog` / Quick Actions の体験と統合版対応**：Java 版 `G` キー UI の使い勝手と、統合版クライアントで `showDialog` を受けたときの見え方（Bedrock Form に変換されるか、無反応で非対応時の代替表現が要るか）。
