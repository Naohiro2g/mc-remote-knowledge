# tools

独立して利用できる tool / test は MIT License です。

## DECISIONS checker

```bash
python3 tools/check-decisions.py
python3 -m unittest tools/test_check_decisions.py
```

GitHub Actions（`.github/workflows/knowledge-checks.yml`）が、`main`へのpushとpull requestのたびに、この検査と`tools`のtestを走らせます。手で走らせ忘れても、pushの後に失敗として見えます。

次を検査します。

- decision ID の重複
- 新規の短縮 decision ID 参照（public epoch前の歴史行6件だけ互換入力）
- DECISIONS内の参照先不存在（`NOTES_ja.md`に登録されたcarry-forward gap・解決経緯は許容）
- `改訂→<ID>` の参照先不存在
- 改訂先から旧 decision ID への参照欠落
- 日付見出しの重複
- `起案` / `保留` が未確定 dashboard 外に残ること
- 再開 trigger のない `保留`

## NOTES再開条件の一覧

```bash
python3 tools/list-reopen-conditions.py
python3 tools/list-reopen-conditions.py --release-tied
python3 -m unittest tools/test_list_reopen_conditions.py
```

hub NOTESの「Inbox」の未着地の行（`[park]`／`[priority]`／`[candidate]`／`[future]`）と、「Archive carry-forward
gaps」の`[ ]`の行から、見出しと再開条件（「再開＝」）を抜き出して一覧にします。再開条件がrelease、component、
gateに結びついていそうな行（`bN`、`rc`、`stable`、`gate`、`tag`、`release`、公開、実装などを含む）には`*`を付け、
`--release-tied`でそれだけを出します。

gateを開くときと閉じるときに、coordinatorがこの一覧を見て、条件が来ているのに拾われていない行を探します
（`2026-09-30-09`、release運用と責務分担 §10の12）。**判定はしません**。出来事が起きたかは文面から機械的に
分からないためで、exit codeは常に0です。

## API一覧の生成

```bash
python3 tools/build-api-reference.py
python3 tools/build-api-reference.py --check
```

ホームページのAPI一覧（`30-広告宣伝/homepage/api/<protocol>/`の`index.html`と`api.json`、入口の`api/index.html`）を
生成します（`2026-09-30-05`、`2026-10-17-01`）。契約の中身
（params、応答、備考、error reason）は`10-protocol/wire-format-design_ja.md`の§4コマンド表と§7.3 error表から読み、
`10-protocol/api-reference-metadata.json`からは、載せるprotocolの版、分類、一行の用途、載せないmethodとreasonだけを読みます。
wireの表とmetadataのmethodが一致しないとき、metadataの`artifact_prefix`がprotocolの版をたたんだ値（versioning §9.3）と
違うときは失敗します。protocolが上がったら、metadataの版を変えて新しいdirectoryを作り、前のdirectoryは変えずに残します。wireの表を変えたら、このscriptを実行して生成物もcommitします。
`--check`はGitHub Actionsでも走り、生成物が古ければ失敗します。

## dev agent runtime block checker

```bash
python3 -m unittest tools/test_dev_repo_protocol.py
```

`00-hub/dev-repo-protocol_ja.md` の marker 間だけを抽出し、dev リポへ実際に渡る runtime block に
ローカル `CLAUDE.md`／`NOTES_ja.md` の非追跡境界が含まれることを検査します。marker 外の説明にだけ
規則が存在する bootstrap 欠落を防ぎます。

### `--meta`（局面の宣言候補）

```bash
python3 tools/check-decisions.py --meta
```

影響欄の領域数が 6 以上で、状態セルに `局面` の記載が無い決定を列挙します。**判定はせず候補を
出すだけ**で、exit code は常に 0 です。横断度は機械的に測れますが、重要度と時間軸は人間との
対話で決めるためです（`2026-07-25-05`）。範囲を示して編集する流れの中で「今回は影響範囲が
広い」と気づくための補助として使います。

`2026-07-25` より前の行は対象外です。過去の決定へ重みの札を貼らないという同決定の方針に
従い、遡って埋めません。FAIL にしないのは、FAIL にすると「局面＝当面」と書いて通す最短経路が
でき、同決定の却下③が警告した形骸化になるためです。

## Gemini Notebook 用ソースバンドル generator

`build-notebooklm-bundle.py` は、指定した Git commit tree の Markdown を
Gemini Notebook（旧 NotebookLM）取り込み用のソースバンドルへ束ねます。working tree
の未commitファイルは読みません。

無修飾の「バンドル」は配備バンドル（deployment bundle）を指します。本 generator の
出力は `Gemini Notebook 用ソースバンドル` と修飾して呼びます（`2026-07-25-04`）。
script 名と test 名は `2026-07-23-05` で固めた生成経路の参照を動かさないため変更しません。

```bash
# 全体を dist/notebooklm/ へ生成
python3 tools/build-notebooklm-bundle.py

# 小さいスコープを一時出力へ生成
python3 tools/build-notebooklm-bundle.py 00-hub 10-protocol --out .scratch/notebooklm-check

# tag / commitを投影元として固定
python3 tools/build-notebooklm-bundle.py --source-ref notebooklm/2026-07-23

# 生成器の回帰・再現性検査
python3 -m unittest tools/test_build_notebooklm_bundle.py
```

出力は `00-current-state-capsule.md` と、トップ階層単位の連結Markdownです。
現在地カプセルは次のpublic正本セクションを原文のまま投影します。

- `00-hub/grand-design-roadmap_ja.md` の `## 現在地`
- 同文書の `## 4. 現在の横断優先`

指定見出しの欠落・重複・空、存在しないsource ref、未知のMarkdownが出力先に
残る場合は生成を停止します。同じcommitと引数からは同じbytesを生成します。

通常の文書更新では、ソースバンドルを生成・追跡しません。`dist/` は使い捨て生成物でありGit管理しません。
根拠は`2026-07-01-07`、現在のpublic投影経路は`2026-07-23-05`、Notebookへ入れる手順は`2026-12-05-02`です。

### Gemini Notebookへ入れる

Gemini Notebookのソースは、Googleドライブのフォルダーの中のGoogleドキュメントです。更新では、同じfileIdのまま
上書きするので、Notebookのソースも、Notebookの答えの中のソースへのリンクも切れません（`2026-12-05-02`）。
`sync-notebooklm-gdrive.py`が、生成からGoogleドキュメントへの流し込みまでを1回で行います。

```bash
# HEADから生成して流し込む（--source-refでcommitやtagを指定できる）
uv run tools/sync-notebooklm-gdrive.py

# 生成済みのdist/notebooklm/を流し込むだけ
uv run tools/sync-notebooklm-gdrive.py --no-build

# フォルダーの中を見るだけ
uv run tools/sync-notebooklm-gdrive.py --list
```

1. 生成は、`build-notebooklm-bundle.py --max-bytes 900000`で分けて行います。Googleドキュメント1つの上限
   （約102万文字）に収めるためです。
2. 流し込みは、フォルダーの中の同じ名前のGoogleドキュメントを上書きし、無ければ作ります。Googleドキュメント
   以外のfileには触れません。同じ名前のGoogleドキュメントが2つあると止まります。
3. Gemini Notebookのソースの見出しの下に「クリックして Google ドライブと同期」が出たら、押します。
   分ける数が増えて新しく作ったGoogleドキュメントは、scriptが名前を出すので、Notebookのソースに足します。
   生成に無くなったGoogleドキュメントは、scriptが名前を出して触れずに残すので、手で外します。
4. tagは任意です。作り直すことがあるので、毎回は打ちません。打つときは、Notebookで中身を確かめた後に、
   scriptが最後に出すcommitへannotated tag `notebooklm/YYYY-MM-DD[-NN]`を打ち、tagをpushします。
   生成物にはtagの名前が入らず、同じcommitからは同じbytesができるので、後からtagを打っても中身は変わりません。
   tagが無いときは、カプセルの頭に出るcommitで、どのcommitから作ったかが分かります。

最初の準備（human ownerの手元）：認証のfileとフォルダーのIDは、Gitの外の`~/.config/mc-remote-notebooklm/`
（directoryは`0700`、fileは`0600`）に置き、このrepoには書きません。

- `client_secret.json`：Google CloudのOAuthクライアント（デスクトップアプリ）の秘密
- `config.json`：`{"folder_id": "<FOLDER_ID>"}`。フォルダーのIDは、`--folder-id`、環境変数
  `NOTEBOOKLM_GDRIVE_FOLDER_ID`、`config.json`の順に探します
- `token.json`：最初の実行で、ブラウザで認可すると作られます
- `manifest.json`：流し込んだGoogleドキュメントの控えです。scriptが書きます
