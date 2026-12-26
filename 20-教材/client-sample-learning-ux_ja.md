# Client sampleの配置と多言語学習UX

## 1. 骨格

Minecraft Remoteのsampleは、一か所へ集約するのではなく、役割の異なる二つの面で育てる。

| 面 | owner | 主な役割 |
| --- | --- | --- |
| Client Library開発repoの`examples` | 各Client Library repo | 現行Client APIと同時にbuild／testできる、README隣接の最短実行例と入門〜発展の縦の道 |
| `mc-remote-samples`（新規創設、`2026-12-27-01`） | sample repo | 1つのZIP／リポで全体像と動く作例に出会えるショーケース／コレクション（各クライアント約3本の厳選重複＋2軸一覧。旧`mc_remote_samples`は`1214`世代アーカイブ化） |

各Client Library repoのexamplesは、API利用法の鮮度と各言語の専門道場（入門〜発展）を守る。`mc-remote-samples`は、
それらすべてを無差別に複製せず、複数リポを巡回しない入門者を内側へ導く厳選ショーケースと横断比較の入口を担う。

拘束は`2026-08-30-01`および改訂・具体化の`2026-12-27-01`、sample全体の段階とmetadataは
[README・sample近代化ロードマップ](../00-hub/readme-sample-modernization-roadmap_ja.md)、多言語展開の順序は
[多言語Client Libraryロードマップ](../10-protocol/polyglot-client-roadmap_ja.md)を正とする。

## 2. Client Library repoが所有する最小examples

各Client Library repoは、少なくとも次を満たす小さな実行可能examplesを持つ。

- top-level READMEから最初の成功へ直接辿れる。
- 同じcheckoutのClient Libraryと一緒にbuild／testできる。
- public Client APIの変更時に、READMEと利用例のずれを同じrepoで発見できる。
- 接続、必要なpairing、期待結果、world変更範囲、cleanupを短く説明する。
- Python、Java、TypeScript、C#、Scratchそれぞれに自然な書き方と実行方法を使う。

この面は、現行Client APIの利用例に最も近いownerである。一方、Protocol、wire shape、cross-client semanticsの
正本ではない。sampleから共通の意味や曖昧さを発見した場合は、Protocol／Client Libraryの正本へ戻す。

Client repoへconcept／application sampleを追加することも妨げない。ただし、全言語比較のためだけに同じfile構造や
行構成を機械複製しない。

## 3. `mc-remote-samples`が所有するショーケース／コレクション面（`2026-12-27-01`）

`Naohiro2g/mc-remote-samples`（旧`mc_remote_samples`を`1214`世代としてアーカイブ化し新規創設）は、全リポを見て回らない入門者が1つのZIPダウンロード（またはclone）だけで全体像をつかみ、スクリーンショットや短いムービーを見ながらちょこっと操作して動かせるショーケース箱である。

- **各クライアント3個程度の厳選コレクション重複を許容する**：正本が専門クライアントリポやテーマ専用リポにある作例でも、出典リポ・対象版・期待結果を明示した厳選コレクションとして`mc-remote-samples`内へ重複収録してよい（ただし全リポの無差別ミラーにはしない）。
- **収録目安（基準点＋お楽しみ）**：各クライアントについて、**①マイクラ課題**（整地・XYZ軸〜ピラミッド：あまり派手な娯楽ではなくても「各言語、常にここから」の共通基準点）と、**②③お楽しみ要素2本程度**（ドットマトリクス時計など、動かすだけ・見るだけで楽しめるもの。公開`.NET箱庭`で見せやすい題材に加え、箱庭不要の単体動作も可）を並べる。
- **2つの一覧ページで案内する**：
  - **クライアント一覧ページ**：クライアント別のリストと収録代表作のみを示し、言語ごとの入門〜発展の詳細は各専門クライアントリポへ誘導する。
  - **テーマ一覧ページ**：「テーマ × クライアント」のモジュールマトリクスで俯瞰できるようにし、詳細は各テーマページやテーマ専用リポへ誘導する。
- **版管理・配置・衛生**：`main`は`最新版`1トラック＋LTS時タグ／Releaseスナップショット最大2つ（`2026-12-16-01`）、READMEはルート`README.md`＋`README_L10N/README.<locale>.md`（`2026-12-17-04`）、各作例はサブフォルダー自己完結・Git submodule不使用・ルート`mc_constants.*`非配置（`2026-12-09-02`）とし、再配布禁止フォント（`natumemozi.ttf`）は含めない。
- **PC上の置き場所**：公式参照用は`$HOME/mc-remote/samples/`、改造・fork作業は`$HOME/mc-remote/projects/`とし、初期案内する言語別フォルダは`projects/scratch/`と`projects/python/`までにとどめ、その先（Rustや横断リポ、リポ単位の整理）は学習者に任せる（`2026-12-27-01`④）。

同じconceptの各言語版は、同じ外部意味と観察対象を共有してよいが、同じclass構成、変数名、制御構造、file名を
要求しない。比較するのはcodeの逐語対応ではなく、次である。

- 何をMinecraftへ依頼するか。
- Minecraft上で何が起きるか。
- どのClient APIとProtocol capabilityへ投影されるか。
- どの部分が言語固有か。
- world変更とcleanupがどこまで同じか。

## 4. 学習者の進み方

基本導線は次とする。

```text
Client repoの最小exampleを動かす
        ↓
Minecraft上の結果を観察する
        ↓
一箇所を言語nativeに書き換える
        ↓
mc_remote_samplesで同じconceptの別言語表現と比べる
        ↓
必要ならWireScopeでwireへの投影を観察する
        ↓
自分の作品または再構成sampleへ進む
```

入口は比較から始めてもよい。この順序は固定curriculumではなく、最短実行面、比較面、観察面を行き来できるための
地図である。

## 5. sample metadata

各実行例またはconcept一覧は、規模に応じて次を示す。

- concept名または安定したconcept ID
- 言語、Client Libraryのversion／source identity、minimum Protocol
- 確認したMinecraft／Paper target
- prerequisites、接続、pairing、実行方法
- 期待結果
- 実world変更かplayer限定の一時表示か
- 変更範囲、cleanup、完全復元にbackupが要るか
- 利用するClient APIと主要Protocol capability
- sample段階（minimum／concept／application／reconstruction）
- source ownerまたは正準exampleへのlink
- 現在の検証状態

広い範囲を破壊的に変更するsampleは、実行commandより前に範囲とbackup要否を示す。

## 6. Java Phase Bで得た最初の実体

`Naohiro2g/minecraft-remote-java@f259b396bfbde6e37e65b3c7916c25af37dc6a29`は、この配置を具体化した
最初のJava sliceである。

- `examples/`をClient Libraryと同じGradle buildへ接続した。
- READMEから`MyWorld`、Hello、Set and Read、AxisFlatへ辿れる。
- pairing、chat、block write／readを実Minecraft 1.21.11で確認した。
- AxisFlatはPython版と同じ幾何を使う一方、Javaに自然なclassとrunnerで実装した。
- world変更範囲、部分cleanup、完全復元にはbackupが必要なことを明示した。

これは`mc_remote_samples`の多言語再編が完了した証拠ではない。Java exampleを比較面へどう案内するか、および
Python／Scratchの既存sampleをどうconceptへ対応付けるかは、既存資産をinventoryしながら段階的に行う。

## 7. Scratchの投影

ScratchではJava／Pythonと同じsource file構造を要求しない。project、sprite、定義block、block stack等の
Scratch固有artifactを使い、同じconcept、期待結果、変更範囲、保存／cleanup境界へ対応付ける。

一般用途TypeScript Client LibraryとScratch Clientを同一物にしないのと同様に、Scratch sampleをTypeScript exampleの
機械投影として扱わない。

## 8. WireScopeの境界

WireScopeは、異なるClient APIが同じProtocol methodへ投影される様子を見る補助観察面にできる。sampleから
WireScopeを開く案内を置いてもよい。

ただし、WireScopeはread-only observerである。sampleを実行するcommand surface、Minecraftを変更するconsole、
pairing／credential操作面へ昇格させない。「つつく」操作が必要な教材では、Client Library、Scratch、または将来の
独立したconsole sourceを使い、observerへcommand権限を追加しない。

## 9. 同期と完了の考え方

- Client API変更では、同じClient repoが所有する最小exampleとREADMEを一緒に確認する。
- `mc_remote_samples`は各Client Library releaseの機械的mirrorまたは自動completion gateにしない。
- 比較面に掲載する実装は、参照するClient／Protocol identityと検証状態を更新する。
- 言語ごとの進度差を許容し、存在しないexampleを空の機械複製で埋めない。
- sampleが独立contractにならないよう、意味の正本へlinkする。

`mc-remote-samples`は旧`mc_remote_samples`（Python `1214`世代中心）を置き換える新規ショーケースリポとして創設が決まった（`2026-12-27-01`）。既存資産は一括移動せず、出典・ライセンス（`natumemozi.ttf`除外等）・対象版・スクショ／ムービーを揃えながら、各クライアント約3本の厳選収録から段階的に整える。

## 10. Pythonの作例の形（`2026-12-09-02`）

- 定数の最初のimportは`from mc_remote.mc_constants import block, world_info`（39種類の共通の基本セット）。サーバーにだけある
  ブロックと、starterでつなぐ前と後の違いを見るときは、投影の`from mc_constants import block, block_state, world_info`を使う。
  共通のstateの例は、39種類にある`grass_block`（`snowy`）と`tnt`（`unstable`）を使う
- 世界定数は、dimensionの階層を変数に取ってから使う。これを普段使いとして勧める（human owner 2026-12-09、`2026-12-09-04`）。
  直下の`world_info.Y_SEA`は互換で、protocolのmajorまで残る

  ```python
  from mc_constants import block, world_info
  ow = world_info.OVERWORLD
  # 以後: ow.Y_SEA, ow.Y_GROUND で参照。
  ```

- 作例と作品は3段に分ける：①通常のimport ②環境と定数の配線（`param_mc_remote`、`mc_constants`、`BASE_DIR`）③接続済みの`mc`を
  引数に取る本体。接続は`if __name__ == "__main__":`の側で行う。本体は、どの箱庭、実行の形、Jupyterからも書き換えずに使える
- 複数の作例を並べるrepoは、トップ、`src/`、`typings/`に`mc_constants.*`や実行するscriptを置かず、subfolderごとに閉じる。
  単体でコピーして持ち出すフォルダには、`.gitignore`と`param_mc_remote.template.py`も入れる
- 作例のrepoはGitのsubmoduleで分けない
- importの並べ替えと整形はRuffにそろえる（`BASE_DIR`はimportの後に置く）
- 詳しい理由は`12-python-client/mc-constants-design_ja.md`の§2.7

## 11. 却下した配置

- 実行可能sampleを`mc-remote-samples`だけへ集約し、Client repoからREADME隣接例をなくす。
- 全Client repoのsampleを共通repoへ無差別・機械複製する（各クライアント3本程度の出典明記ショーケース収録のみ許容、`2026-12-27-01`）。
- 比較しやすさのため、各言語へ同じcode構造を強制する。
- Client repoとsample repoへ同じcodeをowner不明のまま二重配置する。
- Client Libraryのfeature levelとsample追加を全言語で同期releaseする。
- 学習者に操作させるため、WireScope observerへcommand権限を追加する。
- 作例をGitのsubmoduleで分ける（clone直後に空のフォルダになり、GitHubの「Download ZIP」で欠ける。`2026-12-09-02`）。
