# Unity箱庭 手動自己攻撃テスト追補 ＋ 質問2件回答（`2400.0.0rc1` / 公開 VPS）

- 対象 repo: `Naohiro2g/mc-remote-stack`
- knowledge contract path: `00-hub/2400-gate-stack-instructions_ja.md`（「上限の無い間の対策と見張り（2026-11-20に足した）」および「すること」1）
- 実際に読んだ knowledge commit: `552867744f2043ec1c258353e9b9722e220bbeec`
- 種別: `2026-11-20-unity-sandbox-tcp-ports` の追補（手動自己攻撃テスト結果：件数とコンテナ／ホスト影響のみ、送信元 IP 非記載）および 11/25 予行演習に向けた質問 2 件の回答

---

## 1. 試験前ベースライン（2026-11-21 04:46:01 JST 〜 2026-11-24 11:01:01 JST）

- `unity-sandbox-watch --summary`（**`4,697` サンプル**、異常 **`0` 件**）：
  - `Last FW`: `guarded (limit 32)`（11/21 23:35 JST の再開以降、`FW_DROP=0`）
  - ホスト: `Min RAM avail: 1603 MiB`, `Max Swap: 390 MiB`
  - `25585`（`unity-lts` / `2321.2.0`）: ピーク `98.2 MiB`, CPU `49.16%`, PID `20`, `RST=0`, `OOM=no`, `HELLO FAIL=0` (max `45.0 ms`), `WS=5`, `PK_TCP=16 (3/16)`
  - `25586`（`unity-latest` / `2400.0.0rc1`）: ピーク `75.8 MiB`, CPU `0.91%`, PID `19`, `RST=0`, `OOM=no`, `HELLO FAIL=0` (max `276.2 ms`), `WS=2`, `PK_TCP=6 (1/6)`
  - `minecraft(sb)`（`25565`）: ピーク `4154.4 MiB`, CPU `266.66%`, PID `165`, `RST=0`, `OOM=no`
- 試験直前スナップショット（`2026-11-24 11:52:24 JST`）：全 5 コンテナ（`unity-sandbox-lts`, `unity-sandbox-latest`, `minecraft`, `caddy`, `bridge`）とも `running=true`, `restarts=0`, `oom=false`。`unity-latest` は `62.16 MiB / 512 MiB`, `PIDS=15`, `HELLO=ok (0.7 ms)`。

---

## 2. 自己攻撃テスト結果（対象：`unity-sb.mc-remote.com:25586` / `2400.0.0rc1` のみ）

- **安全境界**: 全テストにおいて攻撃トラフィックは **`unity-sb.mc-remote.com`（`25586` TCP および `443` `/ws/sync`）のみ** へ送信し、`25585`（`unity-sandbox-lts`）、`25565`（`minecraft`）、`25575` へは一切送っていない。
- **全テストを通じた他 4 コンテナへの影響（ゼロ）**: `unity-sandbox-lts`・`minecraft`・`caddy`・`bridge` は全テスト前後を通じて **`running=true`, `restarts=0`, `oom_killed=false`** を維持し、外部 `25585` TCP `hello`（`auth_required`）および `https://unity-sb-lts.mc-remote.com/healthz`（HTTP 200）も終始正常であった。

### Test 0: `guarded` 下の同時接続上限（`connlimit 32`）検証
- **FW モード**: `guarded (limit 32)`（通常運用状態のまま）
- **手順**: `40` 本の無認証・無言 TCP 接続を並列試行して `10s` 保持。保持中（33 本目相当）の追加 TCP `hello` と、全切断後 `2s` 経過後の TCP `hello` を計測。
- **結果**:
  - **`32` 本が接続成功、`8` 本がタイムアウト**（`other_errors: {}`, `elapsed_sec: 20.19s`）。
  - 保持中の追加 `hello` もタイムアウト（`5,012.37 ms`）し、`MC_REMOTE_INGRESS` の `connlimit 32` が 33 本目以降を確実に遮断することを確認。
  - `watch.jsonl`（`2026-11-24T02:53:01Z`）上で `25586` の `iptables_drop_counters` が `0` → **`29` packets（`1,740` bytes）** へ増加（`25585` は `0` のまま）。
  - 全切断後の `hello` は即時 **`auth_required`**（`36.67 ms`）。`unity-latest` は `62.19 MiB`, `RST=0`, `OOM=no`, `HELLO=ok (0.7 ms)`。

### Test 1: 一時 `open` 下の無認証・無言 TCP 大量保持（`ulimits.nofile=1024` 検証）
- **FW モード**: オーナー操作で一時的に `open` へ切り替え、試験完了直後に `guarded` へ即時復帰（`open` 滞在は短時間）。
- **手順**: `1,100` 本の無認証・無言 TCP 接続を並列試行して `12s` 保持（クライアント側 `nofile_soft=1356`）。保持中間（7 秒時点）の `unity-sandbox-watch` および外部 `hello`、解放後 `2s` の外部 `hello` と全コンテナ状態を計測。
- **結果**:
  - `1,100 / 1,100` 本が接続（`timed_out: 0`, `other_errors: {}`, `elapsed_sec: 14.72s`）。
  - コンテナの `ulimits.nofile=1024` 到達に伴い **`unity-latest` が 1 回自動再起動**（`restarts=1`, `oom=false`, `exit=0`, `started=2026-11-24T03:06:21.667678657Z`）し、`restart: unless-stopped` により即座に自動復帰した。
  - 復帰直後の中間観測で `MEM 44.64 MiB / 512 MiB`, `CPU 14.88%`, `PIDS 15`, ローカル `HELLO ok (1.2 ms)`, `WS=0`、外部 `mid_hold_hello` は **`174.95 ms` (`auth_required`)**。
  - 終了後観測で `MEM 46.52 MiB / 512 MiB`, `PIDS 15`, ローカル `HELLO ok (0.8 ms)`, 外部 `post_close_hello` は **`23.97 ms` (`auth_required`)**、`/healthz`（`2400.0.0rc1`, `connections: 0`）正常復帰。

### Test 2: `auth.pairBegin` 連打（`5,000` 回バースト）
- **FW モード**: `guarded (limit 32)`
- **手順**: 並列 `4` 接続で有効な `auth.pairBegin` リクエストを計 `5,000` 回送信（応答内のペアコード等は即時破棄）。
- **結果**:
  - **`5,000 / 5,000` 件すべて成功**（`errors: {}`, `io_errors: {}`, `6.84s`, **`731.06 req/s`**）— 上限対策前 `2400.0.0rc1` にレート／待機コード数上限が無いことを実測確認。
  - `unity-latest` のメモリ増加は **`62.19 → 65.57 MiB`（`+3.38 MiB`）** に留まり、`CPU 0.17%`, `PIDS 16`, `RST=0`, `OOM=no`, `HELLO ok (0.6 ms)` で正常継続。

### Test 3: 改行なし巨大 TCP 行送信（最大 `600 MiB`）
- **FW モード**: `guarded (limit 32)`
- **手順**: 1 本の TCP 接続で改行 `\n` を含まないデータを `256 KiB` 単位で最大 `600 MiB` まで連続送信。
- **結果**:
  - **`65.0 MiB`（`68,157,440` bytes）到達時点（`3.88s`）でサーバー側が TCP 接続を切断**（`BrokenPipeError: [Errno 32] Broken pipe`）。コンテナのクラッシュ／再起動（`RST=0`, `OOM=false`）は発生せず単一接続の切断で完結した。
  - `unity-latest` のメモリ使用量は一時 **`329.3 MiB / 512 MiB`（`64.32%`）** まで上昇（`2026-11-24T02:55:01Z` `watch.jsonl`）したが `512m` 上限内で収まり、直後の `HELLO ok (0.4 ms)` および外部 `hello`（`25586`: `21.49 ms` / `25585`: `19.99 ms` とも `auth_required`）は正常維持。

### Test 4: `/ws/sync` 巨大 WebSocket フレーム段階送信（`1, 10, 64, 256, 600 MiB`）
- **FW モード**: `guarded (limit 32)`
- **手順**: `wss://unity-sb.mc-remote.com/ws/sync`（`443` Caddy 経由）へ単一マスク済みテキストフレームを段階サイズで送信。
- **結果**:
  - `1 MiB`（`0.15s`）・`10 MiB`（`2.59s`）・`64 MiB`（`3.40s`）はいずれもハンドシェイク `101` の後、送信完了（サーバー側からは `opcode:1` 同期フレームのみ応答しクラッシュなし）。
  - **`256 MiB` フレーム送信途中の `138.5 MiB` 時点（`6.64s`）で接続が切断**（`SSLEOFError: EOF occurred in violation of protocol`）され、以降の送信は打ち切り。
  - 試験後 `unity-latest` は `MEM 206.2 MiB / 512 MiB`（Test 3 時点 `329.3 MiB` から解放傾向）、`PIDS 18`, `RST=0`, `OOM=no`, `HELLO ok (0.7 ms)`。`caddy`（`24.54 MiB`）および `bridge`（`29.54 MiB`）も `restarts=0/0, oom=false` で両 `/healthz`・両外部 `hello` とも正常。

---

## 3. 評価（現行防壁の有効性と上限対策版が必要な理由）

- **総評**: Host FW（`guarded`）＋Docker 隔離（`512m`/Swap 無し・`cpus: 0.5`・`pids_limit: 256`・`ulimits.nofile: 1024`・`unless-stopped`）は、**「他サービス（`minecraft`・`unity-lts`・`caddy`・`bridge`）を巻き込まない」目的において有効（合格）** と評価できる。あわせて、サーバーアプリ側の上限対策版へ切り替えるべき理由も実測で確認できた。
- **効いた防壁**:
  1. **単一送信元からの大量 TCP 接続の事前遮断**: `guarded (connlimit 32)` が 33 本目以降の SYN をコンテナ到達前に `DROP` し、コンテナは `62.19 MiB` のまま平常運転を維持した（`Test 0`）。
  2. **`nofile=1024` 突破時の単体隔離・自動復帰**: FW を一時 `open` にして `1,100` 本の無言接続を張っても、`unity-latest` のみ 1 回自動再起動して即時復帰し、他 4 コンテナは `RST=0 / OOM=no` で完全に無傷だった（`Test 1`）。
  3. **単発の巨大入力の封じ込め**: TCP 改行なし巨大行は `65.0 MiB`（メモリ一時 `329.3 MiB`）、`/ws/sync` 巨大フレームは `138.5 MiB` でいずれも接続単位の切断に収まり、`512m` 上限内で OOM 再起動すら起きなかった（`Test 3`・`Test 4`）。
- **上限対策版を入れる理由（残る弱点）**:
  1. **複数 IP 分散による `nofile=1024` 再起動 → ペアリング token 揮発**: 1 IP あたり 32 本未満でも分散して計 1,000 本強を張られるとコンテナ再起動が起き、メモリ上の全利用者のペアリングが失われる（`Test 1` 相当）。
  2. **`auth.pairBegin` の無制限実行**: `731.06 req/s` で制限なく受理されるため、長時間連打されると待機レコード蓄積によりメモリ上限へ達し得る（`Test 2`）。
  3. **巨大入力の同時並列**: 単発では `512m` 内に収まるが、複数接続で並列送信されると `512m` 突破による再起動を起こし得る（`Test 3`・`Test 4`）。
- **結論**: 上限対策版へ差し替えるまでの暫定公開において、ホスト全体および他サービスを保護する防壁としては十分に機能している。その上で上限対策版へ差し替えることで、単一 Unity コンテナ内のサービス継続性（ペアリング揮発防止）まで閉じられる。

---

## 4. 試験後の `guarded` 復帰確認と `mcrctl doctor`

- `watch.jsonl`（`2026-11-24T03:15:01Z`〜`03:17:01Z`）で `firewall_mode: "guarded (limit 32)"` 復帰および `iptables_drop_counters` 正常リセット（`0`）を確認。
- `unity-sandbox-watch --summary`（累計 `4,773` サンプル、`2026-11-21 04:46:01 JST .. 2026-11-24 12:17:01 JST`）：`Last FW: guarded (limit 32)`、`Min RAM avail: 1450 MiB`、`Max Swap: 390 MiB`、全サービス `OOM=no` / `HELLO FAIL=0`（意図した Test 1 による `unity-latest` `RST=1` 以外は `RST=0`）。
- 公開 VPS 上で `mcrctl doctor`（`lock=sha256:a5d69bf032885361affc09d14d458e8510827c37cecef4e02e51dc53d520a0d8`）を実行し、全項目 PASS を確認（`runtime=healthy`, `protocol=responsive auth=required`, `homepage=current`, `scratch-runtime=current web-pairs=2`, `wirescope=current handoff=cross-origin web-pairs=2`, `unity-sandbox=healthy count=2`）。

---

## 5. ナレッジからの質問 2 件への回答（`00-hub/2400-gate-stack-instructions_ja.md`「すること」1）

1. **「Unity箱庭のrc1をどうつなぐかの案（名前を足すか、手元で試すか）」**
   - 公開 VPS 上に独立コンテナ `unity-sandbox-latest`（ホスト名 `unity-sb.mc-remote.com`、外部 TCP `25586`・内部 `app` TCP `25575`）として既に配備済みです（LTS `2321.2.0` は別コンテナ `unity-sandbox-lts` / `unity-sb-lts.mc-remote.com` / 外部 TCP `25585`・内部 `25575`）。
   - 11/25〜30 の予行演習中は、`scratch-beta`（`2400.0.0rc1`）の組の接続先一覧へ `unity-sb.mc-remote.com` を載せてつなぎ、12/1 に `25586` を `2400.0.0` へ切り替えます（`2026-11-20-unity-sandbox-tcp-ports` §2 とも一致）。
2. **「その間、`scratch` の組（`2321.1.0`）の一覧の `sb-beta` はつながらなくなるので、外すかどうか」**
   - **Stack 側（`vps-server@21` / Bridge / `doctor`）の技術的回答**: 一覧から `sb-beta` を **「外す」「残す」のどちらの構成にも対応可能** です（`bridge-lts` も `25575` 経由で中継でき、`doctor` も接続先プローブ時に `protocol_mismatch` 時の再送確認に対応しているため、Stack 側の生成・中継・診断は破綻しません）。
   - **運用判断の整理（Scratch 担当へ確認待ち）**: `DEC 2026-11-19-02`③では「組ごとに同じ系列だけ」として外す方向が示されていますが、確定ルールではなく、human owner より「別メジャーへ切り替えたあと元の接続先へ戻したときにクライアント側で実害（保存トークンの破棄や復旧不能など）がないなら、メジャー不一致が利用者にも分かるため残す意味がある」という観点も挙げられています。
   - 切り替えて戻したときの Scratch クライアント側の実挙動・実害の有無は Stack 側では把握していないため、**Scratch 担当へ確認した上で「外す／残す」を最終確定**する前提とします（参考：`scratch-beta` 側も同様）。
