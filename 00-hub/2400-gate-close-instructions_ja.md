# `2400`横断release gate closeの依頼（default branchへ入れることと、handoff-materialsの分類）

> `2400`横断release gate（`00-hub/release-gate-notes_ja.md`の2026-11-19の節）は、2026-12-01に`2400-set-2`を、McRemote、Python、
> tooling、Scratch、Unityの`v2400.0.0`（Latest）とPyPI.orgへ出し、公開VPSを最新版とLTSの2つの組へ替え、ホームページを同期した。
> どのfileも凍結値と同じであること、GHCRのdigest、PyPI.orgのfile、Unityのtagと、Java、TypeScript、C#のtagを、coordinatorが照合済み
> （同じ節の「12月1日の公開（2026-12-01）」）。gateを閉じる前に、出した版をdefault branchへ入れることと、`2400`の間に作った
> `handoff-materials`の分類を頼む依頼です。参照するknowledge commitは、この依頼が入ったmainのcommitです。各担当は、自分の節と
> 「共通」を読んでください。

## 共通

### 出した版をdefault branchへ入れる

- 目的：公開したtagのcommitが、default branchの祖先になるようにする。`2321.1.0`と`2321.2.0`は、そうなっている。今は、どのrepoの
  `v2400.0.0`も、default branchに入っていない（coordinatorがGitHubのAPIで見た。下の各節）
- merge commitで入れる。squashやrebaseでmergeしない（tagのcommitが、default branchの祖先にならなくなる）
- 衝突を解くcommitは、releaseのbranchの上に足してよい。tagとtagの指すcommitは動かさない
- この依頼で担当がすることは、案を作って返すところまで。PRのmergeと、置き換わったPRを閉じるのは、返却をcoordinatorが照合した後に、
  human ownerが行う（これまでのPRと同じ）
- 返却：mergeするPRと順、閉じるPRとその理由（どのPRに含まれたか）、衝突の有無と解き方、mergeした後のdefault branchの版の表記、
  CIのrun

### handoff-materialsを分ける

- 分類：自repoの`2400`の`handoff-materials`（2026-11-10からのdirectory。`2321.1`のcloseの分類で返したものは除く）を、次の3つに分ける
  - ① knowledgeのevidenceへ移す：後から同じ観測を再現しにくいもの（実機での確認、公開の時の照合、人間の確認など）
  - ② 自repoで持ち続ける：後続で使うもの。何に使うかと、捨ててよくなる条件を書く
  - ③ 捨てる：knowledgeか公開物に同じ内容があるもの、一時的なもの
- 守ること：knowledgeへ全文が移ったことをcoordinatorが確かめるまで、①の元を消さない。token、attach code、pair code、private
  address、ホスト名、player名とUUID、private設定は①に入れない。この依頼では分類を返すだけで、消さない
- 返却：directoryごとに①②③と理由、①はfile一覧（bytes、SHA-256）と収容先の案、②は使い道と捨ててよくなる条件。knowledgeの
  commitは実際に読んだSHAを書く
- 下の一覧はcoordinatorの手元のcloneから取ったもので、古いかもしれない。足りないdirectoryがあれば足して返す
- 自repoの`NOTES_ja.md`に、横断する発見が残っていれば、一緒に返す

## McRemote

1. default branch：`v2400.0.0`（`551014fc307167f598fe2c21975c318e0c4f7b76`）は、mainに無いcommitが2つ（rc1の`d93f521`と最後の
   `551014f`）で、mainにはtagに無いcommitが1つある。案は、PR #23（`release/2400.0.0`、draft）をmergeし、PR #22
   （`release/2400.0.0rc1`）は#23に含まれたとして閉じる。違う案があれば、理由と一緒に返す
   - 手元の`main`でcommitしていないfile（McRemoteの返却では14）は、この作業に混ぜない
2. 分類するもの：`2026-11-10-23211-gate-close`、`2026-11-10-polyglot-e1`、`2026-11-10-runner-image-pin`、
   `2026-11-11-credential-file-mode-fix`、`2026-11-11-credential-file-modes`、`2026-11-11-player-message-language`、
   `2026-11-12-protocol-mismatch-code`、`2026-11-14-world-out-of-bounds`、`2026-11-15-23212-candidate`、`2026-11-15-build-denied-split`、
   `2026-11-15-expected-hello`、`2026-11-19-2400-rc1-candidate`、`2026-11-25-2400-rc1-release`、`2026-11-26-23212-lts-release`、
   `2026-11-28-2400-draft-release`、`2026-11-28-2400-final-candidate`、`2026-12-01-2400-release`
   - McRemoteの人間の試験の残り（hub NOTES 2026-11-12の、ゲームの中の文の言語の行）で使うものは②にし、どれに使うかを書く

## Python client

1. default branch：`v2400.0.0`（`4548ecb7d3fb15401417e07b031909c1d35c8da1`）は、`v2321.1.0`に版とprotocolだけを変えたもので、mainに無い
   commitが2つ（rc1と最後）。mainには、`v2321.1.0`の後に入れた`2401`のもの（PR #13〜#16）を含め、tagに無いcommitが12ある。案は、
   PR #18（最後の候補、draft）をmergeし、PR #17（rc1）は#18に含まれたとして閉じる
   - 版とprotocolのfileで衝突しそう。解いた後のmainが、`2400.0.0`の上に`2401`のものが載った形になるようにし、版の表記をどうするかを
     返す（`2401`の範囲は、hub NOTES 2026-11-20の「Pythonの`2401`」の行）
2. 分類するもの：`2026-11-10-python-23211-close`、`2026-11-10-python-runner-image-pin`、`2026-11-11-python-f3-fixture-repin`、
   `2026-11-12-python-f1-e2-repin`、`2026-11-19-python-2400-rc1`、`2026-11-25-python-2400-rc1-release`、`2026-11-28-python-2400-final`、
   `2026-11-29-python-2400-draft-release`、`2026-12-01-python-2400-release`

## Scratch editor（WireScope、minecraft-remote-tooling）

1. default branch（Scratch）：`v2400.0.0`（`39afe827a9d91f652ca428ecf40f7b31b036c011`）は、`develop`に無いcommitが10ある。開いている
   PRは、#41（最後の候補、`develop`へ）、#40（rc1、draft）、#39（miniの診断、draft）。案は、#41をmergeし、#41に含まれたものを閉じる。
   どれが含まれるかを返す
2. default branch（tooling）：`v2400.0.0`は、mainに無いcommitが3つ（`v2321.2.0`の候補、rc1、最後）。開いているPRは、#13
   （`v2321.2.0`の候補、mainへ）、#14（rc1、#13のbranchへ、draft）、#15（最後の候補、mainへ、draft）。mergeするPRと順の案を返す
3. 分類するもの（scratch-editor）：`2026-11-10-f1-mismatch-fixture`、`2026-11-10-fast-performance-jar-strategy`、
   `2026-11-10-learner-error-diagnostics`、`2026-11-10-polyglot-e1-f1`、`2026-11-10-runner-image-pin-scratch-tooling`、
   `2026-11-10-scratch-23211-gate-close`、`2026-11-11-f1-e2-fixtures`、`2026-11-11-f1-matched-ids-readme`、`2026-11-12-f1-case-supplement`、
   `2026-11-12-f1-e2-ops-fixtures`、`2026-11-12-scratch-ci-trigger`、`2026-11-12-scratch-f1-e2-repin`、`2026-11-13-unity-sandbox-scratch`、
   `2026-11-15-bridge-connection-targets`、`2026-11-15-scratch-23212-candidate`、`2026-11-16-project-title-width`、
   `2026-11-16-scratch-23212-rebuild`、`2026-11-16-scratch-23213`、`2026-11-16-scratch-23213-consultation`、
   `2026-11-17-scratch-23212-expanded`、`2026-11-17-scratch-palette-controls`、`2026-11-20-scratch-2400-rc1`、
   `2026-11-25-scratch-tooling-2400-rc1-release`。2026-11-28からの最後の候補と公開のdirectoryは、coordinatorの手元に無いので足して返す。
   minecraft-remote-toolingの`2400`の`handoff-materials`も返す
   - 共有fixtureのもの（`2026-11-10-f1-mismatch-fixture`、`2026-11-11-f1-e2-fixtures`、`2026-11-12-f1-e2-ops-fixtures`など）は、
     fixtureの付け直しの票で使うなら②にする

## Unity（.NET箱庭とUnity Webアプリ、mc-remote-unity-sandbox）

1. default branch：`v2321.2.0`（`1594805a047f6023f7e8724b4d1724fdaa009bdb`）はmainに無いcommitが9、`v2400.0.0`
   （`b28bb5ae7fff03adf8987310b7db1a1b8b32cfba`）は11ある。開いているPRは、#4（`feat/ui-polish-monospace-i18n`からmainへ）と#5
   （`release/2400.0.0rc1`から#4のbranchへ、draft）。案は、#5を#4のbranchへmergeしてから、#4をmainへmergeする。2つのtagのcommitが
   どちらもmainの祖先になることを確かめて返す。違う案があれば、理由と一緒に返す
2. 分類するもの：`2026-11-13-unity-sandbox-ideas-review`、`2026-11-15-unity-first-slice-return`、`2026-11-17-unity-23212-candidate`、
   `2026-11-20-unity-2400-and-23212-candidates`、`2026-11-22-unity-2400-and-23212-limits`、`2026-11-26-unity-lts-rebuild`、
   `2026-11-28-unity-2400-final-candidate`
   - 荒らし対策（hub NOTES 2026-11-27の2行）や、repoを分けるとき（`2026-11-28-03`②）に使うものは②にし、どれに使うかを書く

## Stack（mc-remote-stack）

1. default branch：開いているPRは無い（PR #97は2026-11-30にmerge済み）
2. 分類するもの：`2026-11-10-runner-image-pin`、`2026-11-10-stack-23211-handoff-classification`、`2026-11-11-mcrctl-file-modes`、
   `2026-11-11-mcrctl-file-modes-merge-confirmation`、`2026-11-11-sandbox-file-mode-narrowing`、`2026-11-17-unity-sandbox-vps`、
   `2026-11-19-stack-ops-and-pending-report`、`2026-11-20-unity-sandbox-tcp-ports`、`2026-11-21-stack-early-return`、
   `2026-11-23-vps-server-21-stage2-return`、`2026-11-24-unity-sandbox-self-attack-addendum`、`2026-11-25-beta-rc1-and-unity-limits`、
   `2026-11-26-unity-lts-rebuild-swap`。2026-11-27からの名前の替え、最後の組の通し、12月1日の替えのdirectoryは、coordinatorの手元に
   無いので足して返す
   - Stackの中に残る旧名（hub NOTES 2026-11-28の行）や、公開VPSの一部だけを替えること（同じ日の行）で使うものは②にする

## Java、TypeScript、C#（Client Library）

1. default branch：どれも、tag `v2400.0.0`はmainのcommitを指している。することは無い
2. 分類するもの：C#は`csharp-f1-v1-52-20261112`、`csharp-phase-i-20261112`。JavaとTypeScriptは、`2400`の`handoff-materials`が
   あれば返す（無ければ「無い」と返す）

## coordinatorが閉じる前にすること

- default branchの案を照合し、human ownerにmergeとPRを閉じることを頼む。mergeの後、tagのcommitがdefault branchの祖先になったことを、
  GitHubのAPIで見る
- 各担当の①を受け取り、`14-evidence/`へ収容する
- gate notesの節を`CLOSED`にし、閉じた日と、後続へ送ったものの行き先を書く
- 台帳（`00-hub/release-train-notes_ja.md`）の`2400`の行を「公開」にする
- hub NOTESの`[priority]`と、再開の条件がこのgateに結びついた行を確かめる（`00-hub/release-operations-responsibility-design_ja.md`
  §10のstep 12）。12月1日の名前の切り替えの行、McRemoteの次のreleaseの行、`/api/scratch/`へ`2400.0.0`を入れる行は、もう済んでいる
