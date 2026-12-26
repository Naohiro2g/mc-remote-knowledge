# 世界データの永続化・やり直し・作品クリップ設計（`.NET箱庭`・`Python箱庭`・`マイクラ箱庭` 横断）

- 横断決定: `00-hub/DECISIONS_ja.md` `2026-12-27-05`（関連：`2026-12-14-01`、`2026-12-27-02`）
- 参照搬送元: `Naohiro2g/mc-remote-unity-sandbox` `main@5437a7f064d842889c07ed3924b632a9e1c7bd8f`（`handoff-materials/2026-12-27-world-persistence-and-clip-design/`） / `Naohiro2g/mc-remote-python-sandbox` `main@5b13f959ed9646293ec6524ae9e83866f92ddf17`
- 位置づけ: 2026-12-27 確定の設計正本（実装は Slice A〜C の段階投入、`#2`〜`#4` 本線）

---

## 1. 全体ビジョンと 3 本柱

> 「マイクラと同じ体験」を土台にしつつ、**箱庭ならではの軽さ（疎な差分表現・単一ファイル化・瞬時のやり直し・クラス作品の集合展示）** でマイクラを超える部分を伸ばす。

```mermaid
flowchart LR
  subgraph Storage["HOME/mc-remote/worlds/ (2026-12-14-01)"]
    Cur["current.json / current.prev.json\n(① 自動保存)"]
    Bm["bookmarks/*.json\n(② 名前付きしおり)"]
    Hist["auto-history/*.json\n(② 自動安全リング)"]
  end

  subgraph Clip["HOME/mc-remote/projects/ 等"]
    McClip[".mcrclip.json\n(③ 原点/海面基準の作品クリップ)"]
  end

  DotNet[".NET箱庭\n(25区画 / 800x800)"] <-->|"起動読込・非同期保存"| Cur
  DotNet <-->|"1クリック保存/復元"| Bm
  DotNet -->|"リセット・復元・上書き前退避"| Hist
  DotNet <-->|"区画クリック書出 / 集合展示一括配置"| McClip
  Py["Python箱庭\n(1区画相当 / 100x100x100)"] <-->|"同形式の自動保存"| Cur
  Py <-->|"1区画そのまま入出力"| McClip
  MC["マイクラ箱庭\n(Paper + McRemote)"] <-->|"TCP JSON-RPC 公式Python CLI"| McClip
```

---

## 2. 前提と SSOT・実コード調査結果

### 2.1 配置契約・保存先解決順・セキュリティ境界（SSOT 確認済み）

1. **`HOME/mc-remote/` 5枠契約（`2026-12-14-01`・`2026-12-27-02`）と保存先解決優先順位**
   - `tools/<pkg>/<version>/` は丸ごと捨てて更新・ロールバックできる版実体とし、**守る世界データは `HOME/mc-remote/worlds/` へ外出しする**。保存先は次の優先順位で解決する：
     1. **明示指定（最優先）**：`--world-dir <path>` または環境変数（`.NET箱庭`：`UNITY_SANDBOX_WORLD_DIR`、`Python箱庭`：`PYTHON_SANDBOX_WORLD_DIR`）。`--no-save` 指定時はインメモリ動作。非 root Docker（`uid=1654` 等）のコンテナ起動では `/app` が書込不可のため、`--world-dir` / 環境変数の明示指定時のみ永続化を有効化し、無指定時は現行どおりインメモリ動作を維持する。
     2. **標準 `mc-remote/worlds/` 解決＋親フォルダー名ガード**：
        - `.NET箱庭 LAN`（基準＝`<version>/`）：親フォルダー名が `mc-remote-dotnet-sandbox-LAN` を満たすとき、上流（`../../../` すなわち `mc-remote/tools/<pkg>/<ver>/`、または `../../` すなわち `mc-remote/<pkg>/<ver>/`）のフォルダー名が `mc-remote` であればその **`mc-remote/worlds/dotnet-sandbox/`** を使う。`mc-remote/` 外に `mc-remote-dotnet-sandbox-LAN/<version>/` 単体で置かれている場合（または既存 `../worlds/` がある場合）は、版更新で消えないツール親側の **`../worlds/dotnet-sandbox/`** を使う。
        - `Python箱庭`（基準＝`mc-remote-python-sandbox/`）：上流 1〜2 段（`../../`＝`mc-remote/tools/mc-remote-python-sandbox/` または `../`＝`mc-remote/mc-remote-python-sandbox/`）のフォルダー名が `mc-remote` であればその **`mc-remote/worlds/python-sandbox/`** を使う。
     3. **ローカルフォールバック（`./world/`）**：`Downloads/` や `Desktop/` 直下に `<version>/` 単体を展開した場合（親フォルダー名不一致かつ既存 `../worlds/` なし）や、`mc-remote/` 外へ clone した `Python箱庭` では、自分自身の `./world/`（`.gitignore` 対象）へフォールバックし、外の親フォルダーを汚さない。
2. **非秘密・非アカウント原則（`13-scratch-client/scratch-project-storage-transfer-design_ja.md` §2〜§3）**
   - 一般利用者アカウントや公式クラウド作品共有サービスは持たない。
   - 世界保存ファイルにも作品クリップにも、**runtime secret（`token`, `pair_code`, `pairing_id`, 生 `viewerId`, `streamId`, IP アドレス）を一切含めない**。

### 2.2 3 つの箱庭の幾何学的共通点（コード実査結果）

| 箱庭 | 水平範囲・区画構成 | 高さ範囲 / 海面・地上 | 現在のデータ構造 |
| --- | --- | --- | --- |
| **`.NET箱庭`**（`WorldConstants.cs` / `SandboxWorld.cs`） | `[-400, 399]`（`800×800`）、**`5×5 = 25` 区画（各 `100×100`）**。既定建築原点＝区画 24 `(200, 0, 200)` | `y: -64..319`、`y_sea=62`・地上 `y=63` | 初期地形（`InitialTerrain`）との差分だけを `16×16×16` 疎チャンクに保持し、直方体結合 `regions`（`min`, `max`, `block: { block_id, state }`）として出力済み（2万ブロックでも数十箱・数 KB） |
| **`Python箱庭`**（`mini_sandbox/world.py`） | **`(200, 0, 200)` 中心の `100×100`（`150..249`）**＝ **`.NET箱庭` の区画 24 と完全同寸・同座標** | `y: 56..155`、`y_sea=62`・地上 `y=63` | `100×100×100` の密バイト配列（`blocks.VARIANTS` 番号、0=air）。差分抽出は単純走査で可能 |
| **`マイクラ箱庭`**（Paper + McRemote） | 無限 / world border。`build.setOrigin` で任意原点 | `y: -64..319`、`y_sea=62`（平地箱庭前提） | バニラチャンク＋McRemote 共通 `BlockValue`（`block_id` + `state`）契約 |

> [!TIP]
> **決定的な発見**: `Python箱庭` の `100×100×100` は、`.NET箱庭` の区画 24（`(200, 0, 200)` 中心 `±50`、`y_sea=62`）と完全に同寸・同基準面です。また `.NET箱庭` の `SandboxWorld` は既に「初期地形＋差分直方体リスト（`WorldBoxChange`）」の構造を持っているため、複雑な独自バイナリを作らなくても JSON ベースで軽量・高速・可読な保存形式が成立します。

---

## 3. 柱①：既定の自動保存（意識せず続きから再開）

マイクラと同じく「普段は保存操作を意識せず、閉じても次回そのまま続きから遊べる」体験を既定にします。

- **保存先と有効化条件（解決順は §2.1）**
  - `.NET箱庭 LAN`: 明示指定が無ければ上流 `mc-remote/worlds/dotnet-sandbox/current.json`（単体配置ガード時は `../worlds/dotnet-sandbox/current.json`、非該当時は `./world/current.json`、世代控え `current.prev.json`）。LAN モードでは既定 ON（`--no-save` で一時インメモリ体験も可）。
  - `Python箱庭`: 明示指定が無ければ上流 `mc-remote/worlds/python-sandbox/current.json`（`mc-remote/` 外では `./world/current.json`）。
  - Docker / 公開サーバー: `--world-dir <path>` または `UNITY_SANDBOX_WORLD_DIR` 指定時のみ ON（コンテナ更新・ボリューム運用は `Stack` 側で管理）。
- **書き込み安全性・非ブロッキング**
  - `SandboxWorld` の `BlockDeltaEmitted` を受け、RPC スレッドをブロックせず **デバウンス非同期保存**（変更後 2〜3 秒静止、または連続建築時は最大 10 秒間隔）＋ 終了時／LAN リバインド前に同期フラッシュ。
  - 手順：`current.json.tmp` 書き出し → `fsync` → 既存 `current.json` を `current.prev.json` へ退避 → アトミック rename。
  - **Fail-closed 破損保護**: 起動時に JSON 破損や未知の将来 `formatVersion` を検出したら、黙って空世界で上書きせず、元ファイルを保全したまま起動ログ／`/launcher` にエラーを表示する（`formatVersion` が古い場合は前方マイグレーションで救済）。
- **保存データ内容（`current.json` スキーマ）**
  - `format`: `"mc-remote-world"` / `formatVersion`: `1`
  - `savedAt`, `serverVersion`, `worldEpoch`, `seq`, `easterEggMode`
  - `regions`: `[{ "min": [x1,y1,z1], "max": [x2,y2,z2], "block": { "block_id": "...", "state": {...} } }]`（`SandboxWorld.GetSnapshot()` と同一の疎な直方体列。将来 `signs` / `biomes` 等を追加可能）
  - `viewerPoses`: **前回の位置・向き・フライトモード再現**（`00-hub/NOTES_ja.md` 2026-11-27 要望）
    - 生 `viewerId` は保存せず **`SHA-256("mcr-viewer-v1:" + viewerId)`** をキーに、直近最大 64 件の `{ "dimension", "pos": [x,y,z], "yaw", "pitch", "flying", "updatedAt" }` を保持する。
    - 表示同期 `/ws/sync` の `playerPose` に任意フィールド `flying?: boolean` を追加し、クライアント（`Unity Webアプリ` / `Bevy Webアプリ`）は初期接続・再同期時のみ前回の空中視点・向きをそのまま復元する。
    - なお、稼働中の「世界をリセット」「しおり復元」「クリップ配置」では観察者の位置を強制テレポートしない。

---

## 4. 柱②：しおり（スナップショット）と自動巻き戻し

特に教室・家庭の LAN 環境で「試す→壊れた／やりすぎた→すぐ戻す」を心理的安全に回せる仕組みです。

- **名前付き「しおり」（`bookmarks/<timestamp>_<slug>.json`）**
  - `/launcher` から 1 クリックで **「しおりを挟む（任意メモ付き）」「このしおりに戻す」「ファイルへ書き出し／読み込み」**。
  - 復元時は `SandboxWorld` の中身を差し替えて `worldEpoch++` で全参加アプリ（`Unity Webアプリ` / `Bevy Webアプリ`）へ既存 `snapshot` を配信するだけなので、Web 側プロトコル変更なしで全員の画面が即座に切り替わる。
- **破壊操作前の自動安全リング（`auto-history/` 直近 5〜10 件）**
  - 以下の操作の直前に、サーバーが自動で直前状態を退避する：
    1. 「世界をリセット」
    2. しおりへの復元
    3. 作品クリップの区画クリア配置・集合展示の一括配置
  - `/launcher` に **「直前の状態に戻す（Undo）」** ボタンを置き、誤リセットや暴走ループ直後でも 1 クリックで復旧できるようにする。
- **権限境界**
  - `.NET箱庭 LAN`: 既存の `127.0.0.1` loopback ＋ `X-McRemote-Launcher: 1` ガードの内側のみ（生徒端末からは操作不可）。
  - 公開 VPS: 一般利用者には一切公開せず、管理者 CLI／運用経路に限定する。

---

## 5. 柱③：原点・区画相対の「作品クリップ（`.mcrclip.json`）」と集合展示

WorldEdit の「角を叩く `pos1`/`pos2` 操作・立ち位置オフセットの勘違い・サーバー側ファイル権限要求」を取り除き、**誰でも作品を 1 ファイルで切り出して持ち寄り、集合展示できる**体験を目指します。

### 5.1 `.mcrclip.json` フォーマット（3 箱庭横断・単一ファイル）

基準は **「区画（または建築原点 X/Z）＋ 海面 `y_sea = 62`」** に固定します（地上 1 段目＝`dy: +1`、地下掘削＝`dy <= 0`）。

```json
{
  "format": "mc-remote-clip",
  "formatVersion": 1,
  "title": "レンガの塔",
  "authorNote": "",
  "createdAt": "2026-12-27T00:00:00Z",
  "source": {
    "sandbox": "mc-remote-unity-sandbox",
    "version": "2400.4.0",
    "ySea": 62
  },
  "originRule": "plot-center-and-y-sea",
  "bbox": {
    "min": [-12, 1, -10],
    "max": [12, 24, 10]
  },
  "blockCount": 1480,
  "regions": [
    {
      "min": [-4, 1, -4],
      "max": [4, 12, 4],
      "block": { "block_id": "minecraft:bricks", "state": {} }
    }
  ]
}
```

- 秘密情報（`token`, `viewerId`, `streamId`, IP, 絶対座標を前提とする依存）は含めない。
- 将来 `signs` / `biomes` / `entities` 配列を追加できるよう、読み込み側は未知の任意トップレベルフィールドを無視（または保持）する。
- 大規模作品でファイルサイズが大きくなった場合は、任意で `.mcrclip.json.gz`（gzip 圧縮）を将来追加可能。

### 5.2 切り出し・持ち込み・集合展示 UX

1. **切り出し（Export）**
   - `.NET箱庭 LAN` `/launcher`: **5×5 区画ミニマップ**（各区画の変更ブロック数を表示）から区画をクリックするだけで、その区画（原点 `±50` 内の初期地形差分）を `.mcrclip.json` として 1 クリック保存。
   - `Python箱庭`: 100×100×100 全体（`(200, 0, 200)` + `y_sea=62` 基準）がそのまま 1 区画クリップとして入出力できる。
2. **単一持ち込み（Import）**
   - 配置先の区画 `Plot 0..24` を選び、**`90°` 回転（0/90/180/270°）** と **「区画を更地にしてから配置 / 上に重ねて配置」** を選択。直前状態は自動安全リングへ退避される。
3. **複数ファイル一括ドロップ「集合展示（Exhibition Mode）」**
   - 先生が生徒から集めた複数の `.mcrclip.json` を `/launcher` へまとめてドロップすると、**中央広場（区画 12）から渦巻き順（または番号順）に空き区画へ自動割り当て**して一括配置する。
   - 1 つのワールド上でクラス全員の作品をそのまま歩き回って鑑賞でき、気に入った展示配置は「しおり」でそのまま保存できる。
4. **`マイクラ箱庭`（Paper + McRemote）との相互乗り入れ**
   - 中身は McRemote 標準 `BlockValue` の直方体列なので、サーバー側のファイル権限が無くても **既存 TCP JSON-RPC（`build.setOrigin` ＋ `world.setBlocks` / `world.getBlocks` 10³ タイル走査）だけで動く短い公式 Python ヘルパー／CLI** 経由で `マイクラ箱庭 ⇔ .NET箱庭 ⇔ Python箱庭` 間の双方向持ち込みが成立する（将来 plugin 側に高速 export/import を足す余地も両立）。
   - **ブロックカタログ差の扱い（3 段階互換ルール）**: `マイクラ箱庭`（バニラ全種）→ `.NET`/`Python箱庭` への持ち込み時は、置換先を対象箱庭の現行サポート済みブロックに実在する ID に限定したうえで、次の 3 段階で処理する。いずれのモードでも元の `.mcrclip.json` は書き換えず、置換・スキップ件数の内訳サマリを表示する。
     1. **第 1 段階（そのまま採用）**: 対象箱庭の現行サポート済みブロック（`.NET箱庭` では `SandboxBlockRegistry.cs` の現行 39 種）はそのまま採用し、未対応の `state` キーのみ除去して既定値へ丸める。
     2. **第 2 段階（現行サポート済みブロックへの単純命名規則マッピング）**: 置換先は対象箱庭の現行サポート済みブロックに実在する ID に限る（例：16 色 `*_concrete` / `*_terracotta` / `*_concrete_powder` → 同色 `minecraft:*_wool`、16 色 `*_stained_glass` → `minecraft:glass`、`glowstone` / `shroomlight` / `*lantern` / `*froglight` → `minecraft:sea_lantern`）。※現行未登録のブロック群（木材系など）は第 2 段階の置換ルール・例示ともに含めない。
     3. **第 3 段階（残る未対応ブロックの扱い）**: **`skip`（既定：読み飛ばし）** / **`placeholder`（`minecraft:glass` へ置換）** / **`strict`（配置前にエラー停止）** を選択可能とする。

> [!IMPORTANT]
> 初期地形の「区画原点直下イースターエッグ」や掘削（`minecraft:air`）の扱い：クリップ切り出しは **「初期地形からの差分」** を正本とし、`minecraft:air` は「地上・地下を掘った穴」としてそのまま保存・復元する。

---

## 6. 段階実装スライス（無理のない分割）

| スライス | 対象範囲 | 主な成果物 |
| --- | --- | --- |
| **Slice A（最小の永続化）** | **① 自動保存 ＋ プレイヤー位置/向き/飛行再現** | `WorldPersistence`（デバウンス非同期書込・`fsync`・`current.prev`・破損保護・`SHA-256` キー `viewerPoses`・`--world-dir` / 上流 `mc-remote/worlds/dotnet-sandbox/`＋親ガード）、`/ws/sync` の任意 `flying` フィールド |
| **Slice B（安心のやり直し）** | **② 名前付きしおり ＋ 自動安全リング（Undo）** | `/launcher` の「しおりを挟む・戻す・一覧」「直前の状態に戻す（リセット/復元前自動退避）」、`bookmarks/`・`auto-history/` |
| **Slice C（3 箱庭横断・展示）** | **③ `.mcrclip.json` ＋ 集合展示 ＋ `Python箱庭` / `マイクラ箱庭` 連携** | 5×5 区画ミニマップ書出、単一／複数ドロップ集合展示（回転・互換置換サマリ）、`Python箱庭` 入出力、TCP JSON-RPC 公式 Python CLI |

※ リリース計画（`00-hub/provisional-lts-switch-instructions_ja.md` §1・`00-hub/NOTES_ja.md`）上は `#2`〜`#4`（2027年1月後半）に `.NET箱庭 LAN` 世界保存候補が位置づいており、**Slice A と `2026-12-27-02`（`../settings.json` と `data/webapps/unity-app/` 分離）は同じタイミングまたは前後して綺麗に進められる**。

---

## 7. 確定した設計方針（2026-12-27、`DEC 2026-12-27-05`）

1. **保存形式**: 人間が読めてデバッグ・外部 CLI 連携しやすい **非圧縮 UTF-8 JSON（`current.json`, `current.prev.json`, `bookmarks/*.json`, `auto-history/*.json`, `.mcrclip.json`、疎な直方体結合 `regions`）** で先行実装し、巨大ワールドでサイズ課題が出た場合のみ `.gz` を追加する。
2. **前回の位置・向き・フライトモード再現**: 生 `viewerId` は保存せず **`SHA-256("mcr-viewer-v1:" + viewerId)`** をキーに直近最大 64 件を LRU 保持する。`/ws/sync` の `playerPose` に任意フィールド `flying?: boolean` を追加し、初期接続・再同期時のみ復元する（稼働中の「世界をリセット」「しおり復元」「クリップ配置」では観察者を強制テレポートしない）。
3. **`.mcrclip.json` 3 段階ブロック互換ルール**: 第 1 段階＝対象箱庭の現行サポート済みブロックをそのまま採用（未知 `state` 除去）、第 2 段階＝現行サポート済みブロックに実在する ID への単純命名規則マッピング（16 色 `*_concrete` / `*_terracotta` / `*_concrete_powder` → 同色 `minecraft:*_wool`、16 色 `*_stained_glass` → `minecraft:glass`、`glowstone` / `shroomlight` / `*lantern` / `*froglight` → `minecraft:sea_lantern`；未登録のブロック群は例示・ルールともに含めない）、第 3 段階＝残る未対応ブロックを **`skip`（既定）** / **`placeholder`（`minecraft:glass`）** / **`strict`（エラー停止）** の選択制とし、いずれのモードでも元ファイルは不変で件数内訳サマリを表示する。
4. **権限境界と実装分割**: LAN `/launcher` のしおり・Undo・集合展示は `127.0.0.1` loopback＋`X-McRemote-Launcher: 1` 内側限定とし、公開 VPS では一般利用者へ公開しない。実装は Slice A → B → C の順で段階投入する。
