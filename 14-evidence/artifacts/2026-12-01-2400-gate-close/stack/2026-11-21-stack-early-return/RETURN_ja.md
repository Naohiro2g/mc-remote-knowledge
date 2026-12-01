# Stack からの先行返却（Geyser b1305 照合・ViaVersion `block-versions`・Unity 見張り中間経過・`2400` / GAMEs 引っ越し調査・PR #91）

- 対象 repo: `Naohiro2g/mc-remote-stack`
- knowledge contract path:
  - `00-hub/2400-gate-stack-instructions_ja.md`（「GAMEsの引っ越し（2026-11-21に足した）」を含む）
  - `00-hub/release-gate-notes_ja.md`（`2321.2` 節の Geyser `b1305` 照合）
  - `00-hub/release-operations-responsibility-design_ja.md` §1.2（private ops 運用方式）
- 実際に読んだ knowledge commit: `873f3f50e349f37988d3c5b46906fe977e18ff4e`
- 種別: 現時点で完了・確定済みの実機照合・設定変更・設計調査・オープン PR（[PR #91](https://github.com/Naohiro2g/mc-remote-stack/pull/91)）の先行返却（11/25・12/1 向け `vps-server@21` / テンプレート PR と 11/25 実機適用は後続で返却）

---

## 1. 公開 VPS（`sb.mc-remote.com`）の `Geyser-Spigot.jar` `2.12.1-b1305` 実物 SHA-256 照合完了

- **対象配布物**: `Geyser-Spigot.jar`（`2.12.1-b1305`, `git-master-1760ffb`）
  - Geyser 公式 API: `https://download.geysermc.org/v2/projects/geyser/versions/2.12.1/builds/1305/downloads/spigot`
- **設定・lock との一致**:
  - 11/19 更新時（`plan=sha256:3ee1fc99edf69bc104de3e893da9a02768e417bde08567e5f665a9fbfccbf6fc`, `lock=sha256:d134074a9d51e50a8c51f88bd16e01c0a4f7786398b869f3e1f31eb2b9435f93`）で `operator/minecraft-plugins/plugins.toml` へ固定し、現在の `vps-server@20`（`lock=sha256:a5d69bf032885361affc09d14d458e8510827c37cecef4e02e51dc53d520a0d8`）へ同一ハッシュで継承されている。
- **稼働中 `minecraft` コンテナ内の実物計測結果（2026-11-21 実測、`sha256sum` / `wc -c`）**:
  - マウント元 `/plugins/Geyser-Spigot.jar`: `590802b7811176b1ccb23d65ae09f4848f32e4262fb76f18869c1698a46b3057`
  - 展開先 `/data/plugins/Geyser-Spigot.jar`: `590802b7811176b1ccb23d65ae09f4848f32e4262fb76f18869c1698a46b3057`（`52,219,091` bytes）
  - Geyser 公式 API の SHA-256 と全桁一致を確認した。
- **応答確認**:
  - Geyser `/v1/join`（HTTP 200、`protocol: 2225`, `version: "26.65"`, `transportLayer: 2`）
  - Java `25565` SLP（`Paper 26.3`, `protocol: 770`）
  - `mcrctl doctor` 全項目 PASS
- **未検証境界**: 実機 Bedrock 端末からのワールド参加操作は本報告の範囲外。

---

## 2. 現行公開 VPS（`sb`）への ViaVersion `block-versions` 適用・警告消滅・配布既定の案（`DEC 2026-11-21-04`）

### 2-1. 実機適用と起動ログ確認

- オンラインプレイヤー `0` 人（`players.online == 0`）を確認した上で、稼働中 `minecraft` コンテナ内の `/data/plugins/ViaVersion/config.yml`（mode `0644`, UID/GID `1000:1000`）を原子的に更新し、コンテナを再起動した（`39s` で `healthy` 復帰）。
- **設定差分（`diff -u`）**:

```diff
-block-versions: []
+block-versions: ["1.20.5-1.20.6", "1.21-1.21.1", "1.21.2-1.21.3", "1.21.4"]
```

- **起動ログの前後比較（`/data/logs/latest.log`）**:
  - **変更前**:
    `[02:20:22] [Server thread/WARN]: [ViaVersion] The Vanilla protocol of Minecraft 1.20.5-1.21.4 is easily exploitable. If you don't need to support these versions, consider adding them to block-versions in the ViaVersion config: "1.20.5-1.20.6", "1.21-1.21.1", "1.21.2-1.21.3", "1.21.4"`
  - **変更後**:
    `[22:58:10] [Server thread/INFO]: [ViaVersion] Enabling ViaVersion v5.12.2` → `[22:58:10] [Server thread/INFO]: [ViaVersion] ViaVersion detected server version: 26.3 (777)` → `[22:58:17] [Craft Scheduler Thread - 2 - ViaVersion/INFO]: [ViaVersion] Finished mapping loading, shutting down loader executor.`
    （`exploitable` / `consider adding them to block-versions` 警告は **0 件＝消滅**）
- **再起動後の健全性維持**:
  - `mcrctl doctor` 全項目 PASS（`unity-sandbox=healthy count=2`、`protocol=responsive auth=required`、`homepage=current`、`scratch-runtime=current web-pairs=2`、`wirescope=current handoff=cross-origin web-pairs=2`）。
  - `/data/plugins/McRemote/session-only/` 配下はディレクトリ `0700`・ファイル `0600`（UID/GID `1000:1000`）を維持。
  - Geyser `/v1/join`（HTTP 200、`version: "26.65"`）および Java SLP（`Paper 26.3`）の正常維持を確認。

### 2-2. Stack の配布の既定の案（human owner と方向性合意済み）

- `Geyser` + `Floodgate` + `ViaVersion` + `ViaBackwards` はマイクラリモコン公開箱庭の「大体、何でもつながる」を支える準必須 4 プラグインであり、`block-versions` も採用する。
- 一方、ViaVersion の `config.yml` は設定項目が多く版ごとに自動マイグレーションされる上、Stack の `/data` は運営者編集を尊重する seed-once（`SYNC_SKIP_NEWER_IN_DESTINATION=true`）契約を採っており、さらに `DEC 2026-11-21-04` の局面は ViaVersion がこの警告を出している間の対策である。
- そのため、**`mcrctl` の自動生成コード（`render.py`）へ直接ハードコードすることはせず、Stack リポジトリの `examples/`（周辺プラグイン設定テンプレート）および公開準備手順書（`docs/public-vps-preparation-guide_ja.md` の Geyser `19132`/`nethernet` 設定と並ぶ箇所）へ「4 プラグイン構成例 ＋ `ViaVersion/config.yml` `block-versions` テンプレート」として標準収録する**（次 PR に同梱予定）。

---

## 3. 公開 VPS Unity箱庭（`25585` / `25586`）の見張り中間報告（`1,131` サンプル・`guarded` 再開確認）

- **継続監視実績（`2026-11-21 04:46:01 JST .. 23:35:02 JST`、root cron 1 分周期 `1,131` サンプル）**:
  - **異常件数 0 件**（両 Unity コンテナとも再起動 `0` 回・OOM `false`・ローカル TCP `hello` 失敗 `0` 件）。
  - `25585`（`unity-sandbox-lts` / `2321.2.0`）：最大メモリ `72.5 MiB`、最大 CPU `1.63%`、最大 PID `18`、`hello` 最大応答 `9.7 ms`、最大 WS 接続 `4`、最大確立 TCP ソケット `9`（最大ユニーク送信元 `2`・同一送信元最大 `7`）。
  - `25586`（`unity-sandbox-latest` / `2400.0.0rc1`）：最大メモリ `60.5 MiB`、最大 CPU `0.77%`、最大 PID `19`、`hello` 最大応答 `3.1 ms`、最大 WS 接続 `2`、最大確立 TCP ソケット `6`（最大ユニーク送信元 `1`・同一送信元最大 `6`）。
  - `25565`（`minecraft`）：最大メモリ `3,397.6 MiB`、最大 PID `143`、再起動 `0`。
  - ホスト全体：最小空き RAM `1,745 MiB`、最大 Swap 使用量 `199 MiB`。
- **Host Firewall モード履歴と外部着弾数（送信元アドレス非保存）**:
  - `04:46〜05:30 JST`：`guarded (limit 32)`
  - `05:31〜23:34 JST`：human owner の判断で安全のため一時 `closed`（外部 TCP `25585`/`25586` 遮断、HTTPS/WSS `443`・内部 `app` 経路は継続）へ切り替えて保管。この約 18 時間の `closed` 期間に外部から **`25585` へ `127` パケット（`5,188` bytes）**、**`25586` へ `1` パケット（`40` bytes）** の通信があり、すべて `DROP` された。
  - **`2026-11-21 23:35 JST` より `guarded (limit 32)` での外部開放を再開済み**。外部インターネット越しに `unity-sb-lts.mc-remote.com:25585`（`protocol="23.3.0"`）および `unity-sb.mc-remote.com:25586`（`protocol="24.0.0"`）の両方から `hello` に対して `auth_required` が返ることを確認した。
- 今後の `guarded` 開放下での観測および手動自己攻撃 4 テストの結果は、件数およびコンテナ・機械への影響のみで追補する（送信元アドレスは一切書かない）。

---

## 4. `00-hub/2400-gate-stack-instructions_ja.md`（「GAMEsの引っ越し」含む）の先行調査・相談結果

- **Bridge → 有料 GAMEs TCP `25575`（11/25 の `sb`・12/1 の `sb-lts`）は DNS 切り替えだけでは不可（Stack 側修正が必要）**:
  - 現行 `compose@22`（`src/mc_remote_stack/render.py` 1153・1394・1445 行）を照合した結果、次の 2 点により外部 DNS 切り替えだけでは動作しないことを確認した：
    1. Unity 以外の接続先ホスト名（`sb.mc-remote.com` を含む）がすべて公開 VPS 上のローカル `minecraft` コンテナの `networks.app.aliases` に登録されるため、外部 DNS を GAMEs へ向けても VPS 内の Bridge からはローカル `minecraft`（11/25 以降は `2400.0.0rc1`）へ接続してしまう。
    2. 現行 `bridge` コンテナは外部遮断された `app`（`internal: true`）ネットワークのみに所属しており、外部 GAMEs TCP `25575` へ発信できない。
  - これから実装する次 PR（`vps-server@21` / `compose@23`）で、① 外部接続先のローカル `aliases` 除外、② 外部接続先を持つ Bridge への `egress` 付与、③ 公開 VPS 上での `2321` 系列（`schema_version: 1` / Bridge `2321.0.0`）と `2400` 系列（`schema_version: 2` / Bridge `2400` / WireScope `2400`）の Web/Bridge 2 組並立、④ `mcrctl doctor` での `sb`・`sb-lts`（GAMEs）および `sb-beta`（VPS）検査を実装する。
- **有料 GAMEs の `credential` ファイル権限（`0600` / `0700`）の確かめ方（human owner と確認済み）**:
  - 有料 GAMEs には SSH シェルが無く、管理パネルのファイルマネージャおよび SFTP のみである旨を human owner から確認した。11/25 の引っ越し完了後、SFTP クライアントの属性一覧（`sftp` の `ls -ln plugins/McRemote/session-only` および配下ディレクトリ、またはファイルマネージャの権限表示）でディレクトリ `0700`・ファイル `0600` を確認する手順を用意する。
- **公開 VPS 側ワールドと Paper / plugin の 11/25 更新方針**:
  - 11/25 以降の公開 VPS 側ワールドは現時点で未定（human owner 判断待ち）のため、既存 volume 継承／新規作成のどちらでも対応可能な手順とする。
  - Paper と周辺プラグインは 11/25 に `2400.0.0rc1` を配置する時点の最新版を実機取得・SHA-256 固定し、11/25〜30 に試した同一の組み合わせを 12/1 へそのまま出す前提で進める。

---

## 5. 未提出だった 2026-11-19 完了項目（[PR #91](https://github.com/Naohiro2g/mc-remote-stack/pull/91) 等）

1. **private ops リポ運用方式の確立（`00-hub/release-operations-responsibility-design_ja.md` §1.2 報告）**:
   - Stack [PR #91](https://github.com/Naohiro2g/mc-remote-stack/pull/91)（`agent/private-ops-guide` @ `836182296a0cea44dfc6eff45374a99f85965e6c`、open、全 `pytest` 688 passed / `ruff` / catalog check PASS）。
   - `docs/private-ops-guide_ja.md`・`examples/private-ops/`（5 ファイル）・`README.md` 導線を追加。「秘密実値・生ログ・送信元 IP を Git に入れない」境界を明確化し、現在状態台帳＋ホストから回収した非秘密 `deployments/<project>/` 控えを正とする方針を公式 private ops でもドッグフーディング適用済み。
2. **リモート Docker ビルド構成パターンの実証共有**:
   - GUI・ライセンス依存ツール（Unity Editor 等）を動かす手元端末には Docker CLI のみを導入し、`DOCKER_HOST=ssh://<build-host>` で別ホスト上の Docker Engine へマルチステージビルド（コンテキスト転送約 27 MB）・スモーク・GHCR push を委譲するパターンを実証・確認済み（`19-unity/` 等の参考知見）。
3. **既存環境の検知事項と片付け判断待ち**:
   - 公開 VPS でローカルの ServerBackup ZIP は正常生成継続中である一方、off-host バックアップ転送用 systemd drop-in が 10 月セット向きのまま `status=226/NAMESPACE` で停止していることを検知し private ops 台帳へ記録済み（ホスト `sudo` にて切替予定）。
   - `2321.1` gate close（2026-11-10）から D+7 経過後の `/candidates/2321.1.0/set-2/`（5 ファイル、約 535 MB）等の片付け可否は coordinator / human owner の判断に従う。
