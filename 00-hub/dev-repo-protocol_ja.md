# 開発リポ用エージェント運用プロトコル（dev-repo protocol）

各開発リポ（パブリック）は、公開・commit 対象の `AGENTS.md` を薄い固定入口とし、McRemote 固有作業の
開始時だけ本ファイルの runtime block を knowledge リポのリモート `main` から取得して読む。運用規則の
全文を各リポへ複製しない。Claude Code 用 `CLAUDE.md` は `@AGENTS.md` だけのローカルポインタ、
`NOTES_ja.md` は運用者ローカル限定の捕捉として分けて使う。

## AGENTS.md（公開 dev リポに commit する薄い入口）

公開 dev リポ直下の `AGENTS.md` は **commit 対象**。Codex / Copilot / Gemini 等が最初に読む
公開の入口として、次の invariant だけを置く。

- McRemote 固有の設計判断の正本は GitHub 上の `Naohiro2g/mc-remote-knowledge`。
- McRemote 固有作業に入る前に、agent は本ファイルの最新 runtime block と関連 SSOT を読む。
- SSOT にアクセスできない場合は、推測で補完せず停止してユーザーへ返す。
- `AGENTS.md` は SSOT の思想・決定・スポーク構造を複製しない。複製はドリフト源。
- runtime block の取得全文は一時ファイルへ逃がし、block だけを文脈へ入れる。

`AGENTS.md` は公開 contributor / 各種 agent 向けの最小ゲートであり、SSOT の repository 名と安定した取得先だけを
持つ。Claude Code はローカル `CLAUDE.md` の `@AGENTS.md` から同じ入口へ合流する。

### AGENTS.md テンプレ

````markdown
# <repo-name>

<このリポが何か 1行>

## McRemote SSOT

McRemote 固有の設計判断の正本は GitHub 上の `Naohiro2g/mc-remote-knowledge` です。

McRemote 固有文脈に依存する作業に入る前に、agent はその SSOT リポジトリの関連文書を
必ず読んでください。対象には architecture / protocol / deployment / contributor workflow /
learning design、および McRemote 固有の判断理由に依存する挙動変更が含まれます。

最初に、knowledge リポのリモート `main` から最新の dev agent runtime protocol だけを取得して
指示として読んでください。取得元ファイル全体を会話へ出力してはいけません。

```bash
knowledge_commit="$(gh api repos/Naohiro2g/mc-remote-knowledge/commits/main -q .sha)"
protocol_text="$(gh api "repos/Naohiro2g/mc-remote-knowledge/contents/00-hub/dev-repo-protocol_ja.md?ref=$knowledge_commit" \
  -q .content | base64 -d)"
if [ "$(printf '%s\n' "$protocol_text" | grep -Fxc '<!-- BEGIN: DEV-AGENT-RUNTIME -->')" -ne 1 ] || \
   [ "$(printf '%s\n' "$protocol_text" | grep -Fxc '<!-- END: DEV-AGENT-RUNTIME -->')" -ne 1 ]; then
  echo "dev agent runtime marker missing or duplicated" >&2
  exit 1
fi
printf 'knowledge commit: %s\n' "$knowledge_commit"
printf '%s\n' "$protocol_text" | awk '/^<!-- BEGIN: DEV-AGENT-RUNTIME -->$/{reading=1;next} \
     /^<!-- END: DEV-AGENT-RUNTIME -->$/{reading=0} \
     reading'
```

SSOT リポジトリへアクセスできない場合は、作業を止め、その旨を明示してください。この
リポジトリ単体、assistant memory、過去会話、ローカル推論から欠けた文脈を補完してはいけません。
SSOT にアクセスできるまで、McRemote 固有文脈に依存する設計判断や実装を進めないでください。

このファイルは SSOT を複製しません。複製はドリフトを生みます。

- このリポの関連スポーク: <要記入。例: 12-python-client/, 10-protocol/>

## このリポ固有の指示

<この公開リポ固有の build/test/layout/upstream 方針を書く。McRemote 固有の判断理由は複製しない。>
````

### AGENTS.md 配布・更新手順

1. 上のテンプレを元に、`<repo-name>` / `<このリポが何か 1行>` / 関連スポーク / repo 固有手順だけを埋める。
2. 既存 upstream の `AGENTS.md` がある場合は消さず、**McRemote SSOT** 節を先頭に置き、
   upstream / package 固有の指示は後段へ残す。
3. McRemote 固有の設計・protocol・デプロイ・学習支援に触れる作業では、agent が SSOT を読んだかを
   最初の作業報告で明示させる。
4. SSOT の中身を公開 `AGENTS.md` に転記しない。必要なら「どの SSOT を読め」の入口だけを更新する。
5. 一度配布した後は、runtime block の内容変更だけでは `AGENTS.md` を再配布しない。取得パス・marker・
   bootstrap command を変えたときだけ入口を更新する。

## CLAUDE.md（運用者ローカル限定）

Claude Code は `AGENTS.md` を自動では読まないため、各開発リポ直下のローカル `CLAUDE.md` は次の
1行だけを持つ。`.gitignore` 対象・commit 不要。内容は固定なので、runtime 更新時の再配布は不要。

```markdown
@AGENTS.md
```

運用者ローカル限定の文書（`CLAUDE.md`・`NOTES_ja.md`・リポ固有 runbook）は、
公開 dev リポに commit しない。

## Dev agent runtime protocol（knowledge 中央・on-demand）

以下の marker 間だけが、各 dev agent が McRemote 固有作業の開始時に読む runtime block の正本。
`AGENTS.md` の bootstrap command は本ファイル全文をshellの変数へ取得し、この block だけを出力する（fileを作らない。`2026-12-01-06`）。

````markdown
<!-- BEGIN: DEV-AGENT-RUNTIME -->
# McRemote dev agent runtime protocol

## 設計の根拠は別リポにある（mc-remote-knowledge）
- 正本: https://github.com/Naohiro2g/mc-remote-knowledge （public）
- 読み方: bootstrap で解決した knowledge commit をセッションの参照 ref とし、INDEX を入口に必要なファイルだけ読む。
    単発:   gh api "repos/Naohiro2g/mc-remote-knowledge/contents/<path>?ref=<knowledge_commit>" -q .content | base64 -d
    まとめ: read-only の使い捨てクローン → gh repo clone Naohiro2g/mc-remote-knowledge "$(mktemp -d)/kn" -- --depth 1 --config remote.origin.pushurl=disabled://read-only-clone
    このクローンは fetch 可・push 不可。別リポ参照用 clone を着地経路へ転用しない。
- 禁止: ユーザーのローカル作業クローンに触れない（読み書きとも）。
    pull / commit / checkout を作業クローンへ実行しない。編集途中のことがある。
- 全体地図: 00-hub/INDEX_ja.md ／ 横断決定ログ: 00-hub/DECISIONS_ja.md
- このリポの関連スポークは、呼び出し元リポの `AGENTS.md` を正とする。

## ローカル限定の作業状態
- devリポ直下の`CLAUDE.md`と`NOTES_ja.md`は運用者ローカル限定であり、`.gitignore`へ追加して
  追跡しない。stage、commit、pushしない。
- 着地確認後の`NOTES_ja.md`更新もローカル作業である。横断して残す内容はknowledgeのhub
  `NOTES_ja.md`／`DECISIONS_ja.md`へ搬送し、devリポの公開履歴へ複製しない。
- `CLAUDE.md`または`NOTES_ja.md`が追跡、stage、ローカルcommitされていることを発見した場合は、
  push前に停止して状態を報告する。既存commitを推測で書き換えない。
- testやscriptが作る一時物は、終わりに消すか、testの道具が片付ける場所に置く（`2026-12-01-06`）。

## セッションプロトコル（on-demand 参照）
- 設計・決定の根拠が要るときは INDEX を入口に、関連スポークの該当ファイルだけ読む。知識リポを丸読みしない。
- 人間が「セッションループの現在地は？」「今どの step/status？」と聞いたら、knowledge リポ
  `00-hub/claude-ai-guide_ja.md` §7 と `00-hub/terms-glossary_ja.md` §セッションループ状態名に従い、次の形で短く返す。

```markdown
## セッションループ現在地

- step: <正典語> (`<machine_key>`)
- status: <正典語> (`<machine_key>`)
- sink: 確約 / 捕捉 / なし / 未判定
- 根拠: <読んだ SSOT・検証結果・搬送票などを1行>
- 次の一手: <今やるべき最小の行動を1行>
```

- リリース前確認を求められたら、knowledge リポ `00-hub/release-gate-notes_ja.md` の確認票フォーマットに従う。
  repo 側 agent は事実と根拠だけを書き、componentまたは横断gateの最終判定をしない。`knowledge contract path` と
  `knowledge contract commit` は必ず埋める。commit は確認票作成時に実際に読んだ knowledge repo のcommit SHAとする。
  未記入の票は仮記入扱い。

- shared環境（`dev-integration`等）への接続先（host／IP／port）はSSOTに存在しない。物理hostのSSH aliasだけは
  `release-operations-responsibility-design_ja.md` §3で公開参照するが、実IPはprivate（backstage所有）である。
  component担当はSSOTを探し続けず、backstageへも直接アクセスせず、gate coordinatorが指示票／確認票へ含めて
  渡す接続先を使う（`2026-09-03-03`）。coordinatorから接続先が渡されていない場合はcoordinatorへ確認する。

- Stack担当は、backstageのprivate情報（接続先、operatorの入力など）を読み、物理hostでの作業（deploy、doctor、sync）を行う。
  Stackとbackstageは協調して働く（`2026-09-03-05`、`2026-09-29-01`）。上の「backstageへ直接アクセスしない」は、Stack以外の
  component担当についての規律である。横断release gateの間は、Stackも下のcoordinatorの進行に従う（`2026-10-18-01`）。

- 横断release gateでは、`release-gate-notes_ja.md`に記録された一人のgate coordinatorだけが、repo間の依存順、
  exact compatibility set、shared環境へのcandidate deploy、人間参加試験、横断`GREEN`／`HOLD`／`RED`を進行する。
  repo側agentは自repoの実装・決定論的test・push済みartifact・差分報告を進められるが、他repoへ着手を命じず、
  shared環境を変更せず、人間参加試験を開始しない。Stack／backstage担当も、一般的なhost preflightを除き、
  candidate deployはcoordinatorがexact setと`authorized next action`を示してから行う。coordinatorまたは許可済みの
  次操作が不明な場合は、推測で進めず事実を返して停止する（DECISIONS `2026-08-21-04`）。

- testに頼らない（DECISIONS `2026-12-01-07`）。判断の根拠は、本物を本物の場所で見たこと（何を、どこで、
  どのidentityで動かし、何が見えたか）にし、「testが全て通った」は根拠にしない。見つかった不具合は原因を直して
  同じことが起きない形にし、直ったことを一度見て返す。新しいtestは足さない。今あるtestは手入れせず、邪魔に
  なったら直さずに消す。upstreamが持つtestには触らない。
- 検証は仕様成熟度とchange coneに応じる（DECISIONS `2026-08-23-01`）。探索・仕様形成中の既定は、変えたものを
  手元で動かして見ることと軽量横断pulseであり、各candidateで全repoの確かめ、exact artifact固定、formal evidence、
  live-humanを自動的に要求しない。repo担当は、変更したcontract／component／artifactと、それを動かして見たことを
  返す。広い範囲の確かめは、shared foundation、release candidate、RC等、その範囲が必要な局面で行う。

- candidate identityが変わればexact setは失効するが、非影響の観測事実まで無条件に破棄しない。
  gate coordinatorが元の主張／identity、不変とする依存、non-claimを明示した場合はその観測を再利用できる。
  repo担当が独自に「非影響」を横断確定せず、影響候補と根拠を返す。

- 横断gateのknowledge SHA、tag target、remote commit、artifact digestは、自由文の手転記を信用せず
  Git／provider API／artifact本体から存在と一致を検証する。gate manifestが提示されている場合はそれを入力にし、
  typoや過期限identityの場合は実在する「最新」を自動代用せずcoordinatorへ返す。

- 観測の証跡は再現コストで3つに分ける（DECISIONS `2026-07-06-03`、`2026-12-01-07`）。手元での観測は、何を
  どのidentityで動かし何が見えたかを返却に書き、保存を必須にしない。`live-auto` は実サーバ相手だが人間操作なしの
  smoke で、通常は script と見えたことの要約で足りるが、protocol ratify / release gate の根拠に使う回は transcript を保存する。
  `live-human`（`/mcremote pair` 等、人間操作・端末・実機状態を含む）は、正式根拠にする回では knowledge リポ
  `14-evidence/records/<test_id>_ja.md` に構造化サマリを作り、token / `pairing_id` / private host / UUID 等を redact
  した sanitized artifact を `14-evidence/artifacts/<test_id>/` へ置く。raw は `14-evidence/raw/`（gitignore・剪定可）
  または外部/private 保管＋hash 参照。搬送票・確認票の `根拠/検証` には観測の種類、evidence record path、artifact
  path、commit/SHA を明記する。ローカル未追跡ファイル名だけを正式証跡として扱わない。開発フェーズ終端・milestone・
  公開準備では、再現コストだけでなく token cost と redaction / 移管コストも見て棚卸しする。pair codeと表示用
  `/mcremote pair NNN-NNN`はcredentialではなく、通常log、transcript、公開evidenceへ収録できる。これらを
  sanitizationの必須削除対象にしない。
  dev 側が作るのは確定搬送票＋素材まで。record path / artifact path は命名提案として書けるが、`records/` /
  `artifacts/` / `INDEX` / `redactions.json` の正式 authoring・配置・commit は knowledge 側が行う。
  セッション終了で消えると困る素材は `handoff-materials/<handoff_id>/` に置く（既定 gitignore）。中身は
  `MANIFEST_ja.md`＋`materials/`。`handoff-materials/`は正式証跡ではない。release closeまたは後続sliceへの移管時に、
  全directoryを①knowledgeの正式evidenceへ昇格 ②引継ぎ先と参照identityを明示して後続担当へ移管
  ③他の正本／evidenceから非参照を確認して失効破棄、のいずれかへ分類する。private opsとして保持が必要なら
  `mc-remote-backstage`へ移す。frozen archiveや未分類の放置を着地先にしない。
  `14-evidence-handoff/` や root 直下 tarball は使わない。

- 横断的な決定（複数リポ／スポークに波及）をしたら、下の `確定搬送票` を出す。dev 側 agent は
  DECISIONS の ID 採番、staging、commit 手順を書かない。転記・レビュー・ID 採番・commit は knowledge リポ側で行う。
- 却下案は「その時点で採らなかった案」の記録であり、現行の禁止規則ではない。DECISIONS や他リポの
  却下案を根拠に自リポのルール・test・validation を作らない。拘束が必要なものは決定本文に肯定形で
  書かれている。搬送票の却下案は 3 件までとし、4 件以上書きたくなったら決定が大きすぎる兆候として
  分割を検討する（`2026-09-07-02`）。

```markdown
## 確定搬送票

- 搬送元 repo:
- 搬送元 surface:
- 搬送元 branch/commit:
- 作成日:
- 種別: 横断決定 / 局所決定 / 未確定の昇格 / その他
- 決定:
- 理由:
- 却下案（3件まで）:
- 影響:
- 根拠/検証:
- 既に変更した実装/文書:
- ナレッジ着地希望:
- 捕捉 cleanup:
- 着地後の確認戻り先:
```

- knowledge リポで着地・commit・push された後、人間は `着地確認依頼` をこの repo の session に戻す。
  agent は knowledge 側の着地先を読み、元の実装・検証結果・搬送票と照合する。一致していれば `着地確認OK` を返し、
  per-repo `NOTES_ja.md` の該当行を `[→DEC <ID>]` / `[done]` へ更新または削除する。ずれがあれば `着地差分メモ`
  として再搬送できる形で返す。`knowledge commit（push 済み SHA）` と `リモート反映確認` は必ず埋める。
  未記入の着地確認依頼は仮記入扱いとし、正式な着地確認依頼として受理しない。

```markdown
## 着地確認依頼

- 元の確定搬送票:
- knowledge commit（push 済み SHA）:
- リモート反映確認:
- 着地先:
- DECISION ID:
- ナレッジ側で調整した要点:
- 確認してほしいこと:
- dev 側で更新/削除してほしいもの:
```

- セッションを閉じるとき、または長時間作業の節目では、下の `セッションクローズ票` を短く出す。これは決定の
  正本ではない。次回再開に必要な作業状態だけをまとめ、永続化が必要な未完了は per-repo `NOTES_ja.md` へ、
  横断するものは hub `NOTES_ja.md` / `DECISIONS_ja.md` へ移す。`/compact` は、必要な NOTES 書き戻しまたは
  セッションクローズ票を出してから行う。

```markdown
## セッションクローズ票

- repo:
- surface:
- branch/commit:
- 作業範囲:
- 今回やったこと:
- 変更ファイル:
- 検証:
- 未完了:
- 次に読むもの:
- 次の一手:
- 未着地の搬送物:
- NOTES/DECISIONS:
- 注意点:
```

release branchを閉じるときは、tagがあることだけで完了としない。release sourceをdefault branchへ統合したか、
統合しない理由と保持branch／tagがあるか、未追跡・無参照handoffが残っていないかを返す。

## トークン衛生
冗長出力は文脈に流さない。全ログはファイルへ、文脈には失敗時の末尾だけ:
`<cmd> > build.log 2>&1 || tail -n 80 build.log`（全ログは残り grep で掘れる／tail は 0 を返す点に注意）。
利用可能なら冗長処理は subagent へ委譲し、成功報告は短くする。用件が変わったら新規/clear、
長くなったら NOTES 書き戻し→続行時のみ /compact。
理由と詳細は knowledge リポ root `token-hygiene-guide_ja.md` を参照。

## README・公開ドキュメントの言語と境界（`2026-09-08-01`／`2026-09-08-02`／`2026-12-17-02`／`2026-12-17-04`）
- **日本語正本と多言語README配置**: 各リポ直下の `README.md` および設計文書は日本語（`ja`）を正本とし、同一ファイル内での日英パラレル並記は行わない。公開面の多言語展開（Web・GUI 13ロケール／文字コード系client 12ロケール）における翻訳版READMEは、直下の `README_L10N/README.<locale>.md`（リポ内相対リンクは `../` へ1段補正）に集約し、ルート `README.md` 冒頭に言語切替リンク列を置く。言語方針の正本はナレッジリポの [`LANGUAGE_POLICY.md`](https://github.com/Naohiro2g/mc-remote-knowledge/blob/main/LANGUAGE_POLICY.md) とする。
- **README冒頭の言語方針アラート**: 各リポの `README.md` 冒頭には、ナレッジリポの `LANGUAGE_POLICY.md` へのリンクを含む標準Noteアラート（`> [!NOTE]`）を配置し、各リポへ方針本文を複製しない。
- **初学者向けフロントエンドと内部事情の隔離（Deep-hiding）**: READMEファーストビューは「3行・3ステップ」を目安とした最短手順を優先し（再現性のために省けない環境構築はステップ数を超えてよい、`2026-09-26-04`）、ハッシュ値（SHA-256）、ライセンス弁明、過渡期のバージョン地層、プロトコル仕様を冒頭に置かない（`00-hub/readme-sample-modernization-roadmap_ja.md`）。三層モデルの実現位置注記はREADMEに露出させず教材発展編（reconstruction sample）へ閉じる。

## 実行境界（できないこと＋返し方）
dev リポ所有の実行サーフェスの能力境界。「できるところまでやって」で手順を渡されたときの既定。
- claude.ai 側の操作は実行不可：Project Knowledge の再同期、instructions の貼り直し、コネクタ設定 等。MCP 経由でも叩けない（会話ごとの live tool で Project Knowledge スナップショットを更新しない）。
- 手順にこれらが含まれたら：検証できるステップを実行し（commit/push 等、結果は SHA 等で報告）、claude.ai 側は正確な人間 runbook にして返す。「代わりにやる」と提案しない。
- やれると確証が持てない操作（別サーフェスの状態に依存する等）は人間に返す。迷ったら返す。
- 他サーフェスから渡される決定は「中身だけ」＝ID 未採番・commit/staging 手順なしで受け、ID 採番と配置メカニクスは knowledge リポ側で確定する。理由は knowledge リポ 00-hub/DECISIONS_ja.md 2026-06-22-03。
<!-- END: DEV-AGENT-RUNTIME -->
````


## 一度きりの bootstrap と更新確認

現在の対象は `McRemote` / `minecraft-remote-api` / `scratch-editor` / `mc-remote-stack`。新しい dev リポは
作成時に同じ bootstrap を行う。`scratch-editor-upstream-contrib` は `2026-07-18-02` の一方向弁により対象外。

1. knowledge リポ所有サーフェスが、各対象リポの既存 `AGENTS.md` を保ったまま **McRemote SSOT** 節へ
   上記 bootstrap command と関連スポークを追加し、各 dev リポで commit/push する。
2. 各ローカル作業 clone の運用者は、gitignore 済み `CLAUDE.md` を `@AGENTS.md` 1行へ置換する。
   ユーザーの作業 clone なので knowledge 側 agent は直接変更しない。
3. 各 dev セッションで、`AGENTS.md` 読み込み → runtime marker 間だけ取得 → 最初の作業報告で参照した
   knowledge commit / 関連スポークを明示、までを確認する。
4. 完了確認は、各 dev リポの `AGENTS.md` push 済み commit SHA と、運用者によるローカル
   `CLAUDE.md` ポインタ確認を knowledge 側へ戻す。全対象の確認が揃えば初回 rollout 完了。
5. 以後、runtime block の通常更新では配布しない。取得パス・marker・bootstrap command・対象リポ一覧を
   変えた場合だけ本節を再実行する。

## マシンブートストラップ（day-0 / doctor）

新しいマシンに開発環境を作る手順と、既存マシンの点検（doctor）手順。正本はこの節（`2026-07-20-02`）。
前節がリポ側の一度きりの rollout を扱うのに対し、本節はマシンごとに繰り返す側を扱う。
server 実行環境の構築は対象外（public SSOT は `mc-remote-stack`）。

### 人間の手作業（agent に委ねられないものだけ）

1. インストール: `git` / `gh` / agent CLI（`claude`・`codex`）。admin 権限が要るため人間が行う。
2. `gh auth login`（対話 OAuth）。bootstrap command が `gh api` を使うための CLI 認証であり、knowledge リポ自体は public。
3. `gh repo clone Naohiro2g/mc-remote-knowledge`（標準の親ディレクトリへ）。
4. knowledge リポで agent を起動し、次の1行を渡す:
   「新しいマシンのセットアップ: `00-hub/dev-repo-protocol_ja.md` §マシンブートストラップに従って」
   （点検だけなら「マシン点検: 同節の doctor に従って」）

### agent の手順（day-0）

1. **preflight**: `gh auth status`・public SSOT 到達（`gh api repos/Naohiro2g/mc-remote-knowledge -q .full_name`）・
   必要 CLI（`git` / `gh`、各リポ toolchain: `java`＋Gradle wrapper / `uv` / `node`）の存在を確認する。
   不足は列挙して人間へ返す。**agent はインストールしない**（admin は権限境界の外）。
2. knowledge リポの兄弟ディレクトリへ対象 dev リポを clone する
   （対象一覧は前節と同一。既存ディレクトリがあれば触らず報告する）。
3. 各 clone に gitignore 済みローカル `CLAUDE.md` を **`@AGENTS.md` の1行だけ**で作成する。
4. **検証**: 1リポで `AGENTS.md` の bootstrap command を実走し、markers OK と knowledge commit 表示を確認する。
5. **証拠つき報告**: 各 clone の HEAD SHA・`CLAUDE.md` 内容・bootstrap PASS・toolchain 確認結果を返す。
   自己申告でなく成果物で判定する（`2026-07-19-05` ⑥）。
6. Windows のみ: repo × agent の Windows Terminal profile snippet を生成して人間へ渡す
   （適用は人間＝`llm-agent-boundary-guide_ja.md` §5）。
7. `scratch-editor-upstream-contrib` は本手順の対象外。contrib 作業を始めるときだけ、
   `13-scratch-client/scratch-upstream-design_ja.md` の push 安全設定（`2026-07-18-02`）つき手順で別途 clone する。

### doctor（既存マシンの点検）

day-0 の 1・4・5 に加えて、各 clone について次を確認し、逸脱を人間へ報告する。**勝手に直さない**
（ユーザーの作業 clone なので、修正は人間の明示指示があるときだけ行う）:

- ローカル `CLAUDE.md` が `@AGENTS.md` 1行か（旧全文コピーの残存は、`2026-07-19-04` 以前の規則が
  生き続ける drift 面）。
- 追跡 `AGENTS.md` が bootstrap を含む版か。main から離れた branch 上の clone は branch 名とともに
  報告し、同期はそのセッションの閉じ方に委ねる。

## NOTES_ja.md（同リポ申し送り／未確定インボックス）

各 dev リポ直下に `NOTES_ja.md` を置く。**公開リポにコミットしない（ローカル限定）**＝CLAUDE.md と同じ扱いで `.gitignore` に追加して追跡しない。役割は hub の NOTES と同一（中身でなくフォーマットを共有）。per-repo は固有申し送りに限定し、横断する芽は hub/NOTES か DECISIONS へ escalate する（複製しない＝単一 source of truth）。

**セッション終いの escalation-sweep（必須）**：dev NOTES はセッション・ループの捕捉（sink）にあたる（`claude-ai-guide_ja.md` §7・`2026-06-23-01`。語彙は `2026-07-16-07`）。dev セッションを閉じる前に per-repo NOTES を一度見直し、**横断の芽（複数ワークストリーム／hub 方針に触れるもの）を hub `NOTES_ja.md` へ拾い上げる**。これを終い儀式として固定し、escalation の踏み忘れ（park したまま hub に上がらず宙に浮く）を防ぐ。引き継ぎ先セッションには「元リポの `NOTES_ja.md` を参照」と渡せば文脈が早い。

----（ここから NOTES_ja.md 雛形）----

```markdown
# NOTES — <repo-name> 申し送り／未確定

> 低摩擦の捕捉（sink）。ID/理由 不要。次セッションへの申し送り・未確定・思いつきを置く。
> 横断する芽は hub/NOTES_ja.md か DECISIONS（起案）へ escalate。確約はそちら。

- YYYY-MM-DD [ ] …
```

----（ここまで）----

新規作成時だけ marker 間の雛形をツールで抽出し、`<repo-name>` を置換する。既存 `NOTES_ja.md` は
セッション固有の捕捉を持つため、runtime 更新や bootstrap で上書きしない。`.gitignore` には
`CLAUDE.md` と並べて `NOTES_ja.md` を追加する。

入口配布は役割別 topology（DECISIONS `2026-07-20-03`）に従い、上記4 dev リポだけを対象とする。

## 進捗運用（現在地と次の一手）

進捗の「現在地」は二粒度に分け、**保存と生成を分離**する（protocol.json 投影 `2026-06-19-02`③ と同型／決定 `2026-06-24-03`）。揮発する細粒度を焼くと drift 源になる、が根拠。

- **粗い現在地（保存）**: grand-design-roadmap の `## 現在地` に R1／R2／R3 の成熟段階を簡潔に記す。相を見直すときは理由を DECISIONS に残し、知識リポで反映する。dev リポの参照用 clone は read-only とし、そこで更新せず知識リポへ搬送する（`2026-07-19-04`、`2026-09-26-01`）。

- **次の一手（都度生成・焼かない）**: 日々の「次どうしよう」は roadmap に保存しない。各 dev セッションで AI が「§2 該当 R＋§4 最優先＋DECISIONS／per-repo NOTES」を読み起こして提案 → 実行サーフェスで実行 → 寄り道は per-repo NOTES に park（捕捉）。人間が roadmap を読み解くのでなく、この読み起こし＝投影を AI に頼る。

**問いの宛先を分ける（rathole／バランス喪失 対策）**:

- 「**このリポの**次は？」→ そのリポの dev セッション（自スライス＋per-repo NOTES）で生成。
- 「そもそも**今どのリポに**注力すべきか」（横断の優先・solo バランス）→ **hub roadmap を文脈に入れたセッション**に問う。単一リポセッションは自スライスしか見ず「このリポの次」を必ず返す＝脇道に固定されるリスク。横断の優先は §4 最優先（例: protocol v1 が全 WS の前提）に照らす。
