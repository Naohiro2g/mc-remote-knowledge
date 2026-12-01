# 公開VPS Unity箱庭 外部TCP（25585/25586）配備・隔離・見張り報告（2026-11-20／2026-11-21 更新）

- knowledge contract path: `00-hub/2400-gate-stack-instructions_ja.md`（「公開VPSのUnity箱庭のport（2026-11-20に足した）」および「上限の無い間の対策と見張り（2026-11-20に足した）」）
- 実際に読んだ knowledge commit: `ce1517a787f7cce56b984ad2a27e60d35eab66cb`（`DEC 2026-11-20-03`・`2026-11-20-04` 反映済み）
- 種別: Stack 実装・テスト (`unit/deterministic` 702 passed) ＋ 公開 VPS への配備 ＋ 公開網越し外部 TCP `hello`・HTTP `/healthz` 実測（`live-auto`、送信元アドレス非記録）＋ **`guarded` (`connlimit 32`) 本番有効化＋43 サンプル異常なし観測済み**。通常のマイクラリモコン操作・ログ確認・手動自己攻撃テストは休憩後に実施し、件数と container・機械への影響のみを追補で返却する。

---

## 1. Stack PR と手順・検証結果

- **Stack PR**: [#92 — Add vps-server@20 (Unity sandbox external TCP ports and container isolation)](https://github.com/Naohiro2g/mc-remote-stack/pull/92)
  - branch / head: `agent/unity-sandbox-tcp-ports` @ `27eb7be644b6bb0021836546527f9ef38283e604`
  - `main` merge commit: `2a0a3d0b4630ea55a563fbb07b27c8eea49d96cc`
  - 変更ファイル（9 件）: `src/mc_remote_stack/data/profiles/vps-server/20/profile.toml`, `operator_inputs.py`, `resolver.py`, `data/schemas/lock.schema.json`, `render.py`, `doctor.py`, `examples/unity-sandbox/compose.yaml`, `docs/unity-sandbox-deployment-guide_ja.md`, `tests/test_unity_sandboxes.py`
  - 手順書: `docs/unity-sandbox-deployment-guide_ja.md`
- **テスト・静的検査**:
  - `uv sync --extra dev`（exit 0）
  - `uv run ruff check .`（`All checks passed!`）
  - `uv run tools/rebuild-preset-catalog.py --check`（`status=unchanged`）
  - `git diff --check`（exit 0）
  - `uv run pytest`（**702 passed** in `1976.23s`）

---

## 2. 公開 VPS 上の配備状態・イメージ digest・中の port 設定

### 更新メタデータと健全性

- profile / preset: `vps-server@19` / `public-web-paper@18` → **`vps-server@20` / `public-web-paper@18`**（`compose@22` / `unity-sandboxes@2`）
- plan ID: `sha256:64ca20a2052fd3b13271fb8ea9f649881c81db1cb84ba3fe33cb6e672bce28e1`
- lock: `sha256:d134074a9d51e50a8c51f88bd16e01c0a4f7786398b869f3e1f31eb2b9435f93` → `sha256:a5d69bf032885361affc09d14d458e8510827c37cecef4e02e51dc53d520a0d8`（`status=complete`）
- `mcrctl doctor`: 全項目 PASS（`OK doctor unity-sandbox=healthy count=2`、`protocol=responsive auth=required`、`homepage=current`、`scratch-runtime=current web-pairs=2`、`wirescope=current handoff=cross-origin web-pairs=2`）
- ファイル権限維持: `generated/{compose.yaml,render-manifest.json}`=`0600`、コンテナ内 `/data/plugins/McRemote/session-only/` 配下はディレクトリ `0700`・ファイル `0600`（UID/GID `1000:1000`）を維持。Java SLP（`Paper 26.3`, `players.online=0`）・Geyser `/v1/join`（HTTP 200, `version="26.65"`）正常維持。

### 動かした Unity箱庭コンテナと digest

| 公開ポート | hostname | service id | 版 | 動かした index digest（`docker image inspect` 一致） | ロールバック保持 |
| --- | --- | --- | --- | --- | --- |
| `25585/tcp` | `unity-sb-lts.mc-remote.com` | `unity-sandbox-lts` | `2321.2.0` (`candidate-f7d0f9a`) | `ghcr.io/naohiro2g/mc-remote-unity-sandbox@sha256:b11d435f2cd327d66d1af0a424d130970044eeeb55cb2838ff5ad763e008bfc0` | 従来 `candidate-be17313`（`sha256:eef8787de7f61f17e155742900a25013057e06a3b6c879f17d724e490b13460c`）は 12/1 まで削除せず保持 |
| `25586/tcp` | `unity-sb.mc-remote.com` | `unity-sandbox-latest` | `2400.0.0rc1` (`candidate-1dc3cbd`) | `ghcr.io/naohiro2g/mc-remote-unity-sandbox@sha256:563f55f456eab1aae90cb522b23e34ed7b0d79b4f9c29b8c9b43bb279ecf67a0` | 同上 |

### Bridge の接続先設定（中の port）と Scratch 一覧（現在 ＋ 11/25・12/1 予定）

- **中の port（Docker `app` ネットワーク統一）**: 両 Unity コンテナとも内部待ち受けは `--tcp-port 25575` のままとし、ホスト公開部だけ `0.0.0.0:25585:25575/tcp`（LTS）・`0.0.0.0:25586:25575/tcp`（最新版）として割り当てた。これにより、`BRIDGE_SANDBOX_PORT=25575` しか持たない LTS 版 Bridge（`v2321.0.0`）および `2400` 版 Bridge・GAMEs `sb-lts:25575` のすべてに対して追加設定なしで疎通する。
- **Scratch 接続先一覧の現在（11/20〜11/24・予行演習前）**:
  - `scratch.mc-remote.com`（`2321.1.0` / protocol `23.x`）：`["stable", "beta", "unity-lts"]`（既定 `sb.mc-remote.com`、`unity-lts` は `2321.2.0`）
  - `scratch-beta.mc-remote.com`（現在 `2321.1.0` / protocol `23.x`）：`["beta", "stable", "unity"]`（既定 `sb-beta.mc-remote.com`）
  - **現在の観測事実との整合**: 今の `scratch-beta` はまだ `2321.1.0`（protocol `23.x`）のため、一覧に追加した `unity`（`unity-sb.mc-remote.com`、`2400.0.0rc1` / protocol `24.0.0`）を選ぶと major 不一致（`protocol_mismatch`）で断られる（human owner の実画面確認および §4 の `hello` 検証結果と一致）。
- **11/25 に `scratch-beta` を `2400.0.0rc1`（protocol `24.0.0`）へ更新した後の一覧予定（11/25〜11/30、`2026-11-19-02`③「組ごとに同じ系列だけ」・依頼票「すること 1」）**:
  - **`scratch.mc-remote.com`**（`2321` 系列：Scratch `2321.1.0` / Bridge `2321.0.0`）：既定 **`sb.mc-remote.com`**、一覧 **`["stable" (sb.mc-remote.com), "unity-lts" (unity-sb-lts.mc-remote.com)]`**。`sb-beta` は `2400.0.0rc1` へ進み `23.x` の `scratch` から拒まれるため一覧から**外す**（`unity-sb` も含めない）。
  - **`scratch-beta.mc-remote.com`**（`2400.0.0rc1` 系列：Scratch `2400.0.0rc1` / Bridge `2400.0.0rc1`、runtime config `schema_version: 2`）：既定 **`sb-beta.mc-remote.com`**、一覧 **`["beta" (sb-beta.mc-remote.com), "unity" (unity-sb.mc-remote.com)]`**。`sb`（`stable`）は 11/30 まで `2321.1.0` のまま断られるため一覧から**外す**（`unity-sb-lts` も含めない）。
- **12/1 0:00 JST 以降（`2400.0.0` 正式公開＋LTS 導入後、`2026-11-19-02`③④）**:
  - **`scratch.mc-remote.com`**（最新版 `2400` 系列）：既定 **`sb.mc-remote.com`**、一覧 **`[sb.mc-remote.com, unity-sb.mc-remote.com]`**
  - **`scratch-lts.mc-remote.com`**（LTS `2321` 系列）：既定 **`sb-lts.mc-remote.com`**、一覧 **`[sb-lts.mc-remote.com, unity-sb-lts.mc-remote.com]`**
  - **`scratch-beta.mc-remote.com`**（最新版保険 `2400` 系列、`2026-11-19-02`④）：`2400` 系列のみ（`sb-beta` / `sb` と `unity-sb`。`2321` 系列は含めない）

---

## 3. Compose 側対策・Firewall 差分の要点（`guarded` 本番有効化済み）

### Docker / Compose 側の対策差分（`compose@21` → `compose@22`）

公開 VPS 実機の RAM 余裕（`5,919 MiB` 中 `avail` 約 `2,020〜2,347 MiB`、Unity 普段メモリ 1 台約 `30〜63 MiB`）を踏まえ、両 Unity コンテナへ以下を適用し、`docker inspect` で全項目の有効化を確認済み：

- `mem_limit: "512m"` / `memswap_limit: "512m"`（`Memory=536870912`, `MemorySwap=536870912`: swap 抑止＋当該コンテナ単体 OOM 封じ込め）
- `cpus: 0.5`（`NanoCpus=500000000`）
- `pids_limit: 256`（`PidsLimit=256`）
- `ulimits.nofile`: `soft: 1024, hard: 1024`（ソケット FD 上限封じ込め）
- `logging`: `json-file`（`max-size: "10m"`, `max-file: "3"`）
- `restart`: `"unless-stopped"`
- `ports` 指定時のみ `"0.0.0.0:<tcp_port>:25575/tcp"` と `edge` ネットワーク、ラベル `io.mc-remote.unity-sandbox-tcp-port` を付与（`examples/unity-sandbox/compose.yaml` の単体例にも同資源制限を反映、`compose@21` 出力は無変更）。

### Firewall 差分と Netfilter DNAT の観測知見（本番有効状態）

- XServer VPS パネルのパケットフィルターおよびホスト `ufw` へ TCP `25585`・`25586` を許可済み。
- Docker 公開ポート側（`DOCKER-USER` → `MC_REMOTE_INGRESS`）については、Linux Netfilter が `nat/PREROUTING` で外部 `25585`/`25586` をコンテナ宛先ポート `25575` へ DNAT してから `filter/FORWARD`（`DOCKER-USER`）を通すため、旧 `--dports 80,443,25565,25575` ルールでは `25585`/`25586` が素通しとなり、単純な `--dport 25585` の `connlimit` も一致しなかった。
- そのため、ホスト配置用スクリプト（`/usr/local/sbin/mc-remote-docker-user`）では **`-m conntrack --ctorigdstport`** で元公開ポートを厳密識別し、`guarded`（`25585`・`25586` それぞれ 1 送信元 `/32` あたり同時 `32` 接続超過 SYN を `DROP`）・`open`（検証時の一時素通し）・`closed`（緊急遮断：内部 `app` の Scratch/Bridge・HTTPS/WSS `443` は維持したまま外部 TCP `25585`/`25586` のみ既存ESTABLISHED含め即切断）の 3 モードを切り替えられる実装とした。
- **現在の本番状態（`2026-11-21` 実機適用・確認済み）**: 公開 VPS 本番で **`sudo mc-remote-docker-user guarded`（`connlimit=32`）を有効化済み**であり、`sudo iptables -vxnL MC_REMOTE_INGRESS` 上で `ctorigdstport 25585 #conn src/32 > 32 DROP` および `ctorigdstport 25586 #conn src/32 > 32 DROP` が有効稼働していることを実機確認した（PATH 配置済みの短いコマンドと `ssh -t` 手順を private ops へ整理済み）。

---

## 4. 外からの `hello` と `/healthz` 応答

公開網越しに外部ホスト名・ポートへ接続し、未認証拒否とペアリング承認後 `hello` の双方を確認した（認証情報・ペアコード・トークン・`pairing_id`・`session`・`player`・送信元アドレスはすべて破棄／非記録）：

| 宛先 | HTTPS `/healthz` | 未認証 TCP `hello` | 認証後 TCP `hello` |
| --- | --- | --- | --- |
| `unity-sb-lts.mc-remote.com:25585` | HTTP 200: `version="2321.2.0"`, `protocol="23.3.0"`, `tcpPort=25575` | `protocol: "23.3.0"` → `error.data.reason = "auth_required"` | `protocol: "23.3.0"`, `mc_version: "1.21.11"`, `server: {"name": "mc-remote-unity-sandbox", "version": "2321.2.0"}`, `world_constants: {"y_sea": 62}` |
| `unity-sb.mc-remote.com:25586` | HTTP 200: `version="2400.0.0rc1"`, `protocol="24.0.0"`, `tcpPort=25575` | `protocol: "23.3.0"` → `protocol_mismatch` (`server="24.0.0"`) / `protocol: "24.0.0"` → `auth_required` | `protocol: "24.0.0"`, `mc_version: "1.21.11"`, `server: {"name": "mc-remote-unity-sandbox", "version": "2400.0.0rc1"}`, `world_constants: {"y_sea": 62}` |

---

## 5. 見張り方法と開通後観測（送信元アドレス非記載・数のみ）

- **見張り方法**: 公開 VPS 上に IP 非出力の監視スクリプト（`/usr/local/sbin/unity-sandbox-watch`、private ops 正本にも控えを収容）と root cron 定義（`/etc/cron.d/mc-remote-unity-watch`）を用意し、**1 分周期の自動記録（`--record`、10 MB×2 世代ローテーション）**＋ **6 行の画面上書きコンパクト監視表（`--interval 2`）**＋ **期間集計サマリー（`--summary`）** を運用できるようにした（`--json` 指定時のみ従来 JSON 出力）。
  - ホストメモリ（`avail_mib` / `swap_used_mib`）、主要コンテナ（Unity 2 台・Minecraft・Caddy+Bridge）の `CPU%` / `MemUsage` / `PIDs` / `RestartCount` / `OOMKilled` / 状態、両 `/healthz` の `/ws/sync` 接続数 `connections` と `seq`、および **ローカル TCP `hello` 死活応答（ミリ秒・FD 詰まり検知）** を収集する。
  - `--with-sudo` / root 実行時はコンテナ network namespace の `ss -tan` と `iptables -vxnL MC_REMOTE_INGRESS` を集計し、TCP 状態別ソケット総数、ユニーク送信元**件数**、同一送信元別最大同時接続**数**、DROP パケット数のみを出力する（送信元 IP アドレスはメモリ上で集計後に即破棄し、一切出力・保存しない）。
  - 注意点の確認：`/healthz` の `connections` は `/ws/sync` WebSocket 接続数のみを数え、未認証 TCP ソケット数は含まないため、外部 TCP 接続数はコンテナ netns 側とローカル TCP `hello` 死活の双方で監視する方式を採った。
- **開通直後の単発状態（`2026-11-20T18:38:34Z` 観測、`materials/result.json`）**:
  - `unity-sandbox-lts`: `running=true`, `restart_count=0`, `oom_killed=false`, `mem="56.31MiB / 512MiB"`, `pids=17`, `/healthz connections=1`, `seq=0`
  - `unity-sandbox-latest`: `running=true`, `restart_count=0`, `oom_killed=false`, `mem="45.97MiB / 512MiB"`, `pids=17`, `/healthz connections=1`, `seq=0`
  - `minecraft`: `running=true`, `restart_count=0`, `cpu=2.05%`, `mem="2.931GiB / 5.78GiB"`, ホスト `avail_mib=2225`, `swap_used_mib=40`
- **継続監視 43 サンプル集計（`2026-11-21 03:55:52 JST .. 04:37:01 JST`、`--summary` 実測）**:
  - **異常件数 0 件**（再起動 `0`、OOM `false`、ローカル TCP `hello` 失敗 `0`）
  - `unity-sandbox-lts`（`25585`）: 最大メモリ `62.6 MiB`、最大 CPU `0.01%`、最大 PID `17`、`hello` 失敗 `0`（最大応答 `6.0 ms`）、WS `1`
  - `unity-sandbox-latest`（`25586`）: 最大メモリ `55.1 MiB`、最大 CPU `0.09%`、最大 PID `15`、`hello` 失敗 `0`（最大応答 `2.8 ms`）、WS `1`
  - `minecraft`（`25565`）: 最大メモリ `3215.4 MiB`、最大 CPU `28.44%`、最大 PID `133`、再起動 `0`
  - ホスト: 最小空き RAM `2034 MiB`、最大 Swap `41 MiB`

---

## 6. 後続・未実施の境界

- **完了済み境界（§3 との統一）**: `guarded`（`-m conntrack --ctorigdstport` による `25585`・`25586` 各ポート `connlimit 32`）の**本番有効化**、および 1 分周期 IP 非保存記録＋コンパクト表監視（43 サンプル異常なし確認）までは **既に実施完了**。
- **休憩後の実施・追補予定**: 通常のマイクラリモコン操作確認、ログ操作確認、および **human owner による手動自己攻撃テスト 4 項目**（未認証無言 TCP 大量保持、`auth.pairBegin` 連打、改行なし巨大 TCP 行、`/ws/sync` 巨大フレーム。テスト時のみ一時的に `open` にし終了直後 `guarded` へ戻す運用）は、**休憩後に時間を置いて実施**する。実測完了後、**件数およびコンテナ・機械への影響のみ（送信元 IP アドレスは一切書かない）** を追補として返却する。
- **対策版イメージへの差替え**: 上限対策を入れた候補イメージへの差替えは、coordinator による digest 照合・案内後に実施する。

---

## 7. 実運用を通じた運用設計上の課題認識（human owner フィードバック）

今回の配備と監視の整理を通じて、human owner から通常運用に向けた重要な課題認識が示された（初期整理メモを Stack の `docs/server-management-overview_ja.md` へ保存済み）：

- 現在のケータリング方式（`mcrctl`）は理想は高いものの、リリース検証の厳密さまで同じ体系に抱えた結果、非常に複雑なシステムになっており、運用者自身が格闘していて生徒や学校の先生へガイドできる段階に至っていない（現状では「通常方式」で各コンポーネントを入れて運用するほうがまだできそうな感覚がある）。
- 目指す方向としては、「作り上げられたレンタルサーバー」のようなブラックボックスにはせず、**内部の仕組みをオープンで見通しの良いまま保ちつつ、LLM の支援を前提に初心者や学校の先生でも迷わず間違いが起きない単純な運用** へ段階的に整理していく（今回はまず `docs/` に課題認識と全体解説を置き、一般化が十分進んだ段階で private ops 側へも展開する。将来的な通常運用・Minecraft 本体の継続監視の整備も含む）。
