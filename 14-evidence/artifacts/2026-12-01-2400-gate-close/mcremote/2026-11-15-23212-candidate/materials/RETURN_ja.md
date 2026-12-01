# McRemote 2321.2.0 候補の返却

- 実際に読んだknowledge commit：`99e582b85b8088e6e8e45f6de9a570be96f2148c`
- contract：`00-hub/23212-gate-candidate-instructions_ja.md`「McRemote」、`00-hub/mcremote-liveness-instructions_ja.md`「進め方の変更（2026-11-15）」、`10-protocol/versioning-design_ja.md` §8、`10-protocol/wire-format-design_ja.md` §6.2、決定2026-11-15-03。
- 候補branch：`release/2321.2.0`
- 候補head：`2ccf0b1aba6008c314abe6df4d19b6fffb60ff58`
- 基準main：`082df43145b4a5bfe5854a3985a82c936ed0ce76`（PR #16〜#20を含む）
- PR：https://github.com/Naohiro2g/McRemote/pull/21
- CI：https://github.com/Naohiro2g/McRemote/actions/runs/43678473697
- 作業状態：候補の作成と自動確認を完了。CI全7job、Paper両版のfull pulseと通常再起動後のpulseが成功。PR #21はhuman ownerのmerge判断待ち。
- artifact ID：`14147053531`（`mc-remote-candidate`）。ZIP 325,685 bytes、SHA-256 `fe4eeaa73fe7b8de06401e3260cb96ba39a3d6466775c2948e2f1281dbb5e646`。
- JAR：`mc-remote-2321.2.0.jar`、348,720 bytes、SHA-256 `16e927a79ea9b9ae9f1aa544cd5101eb3a6c39228ef9c0da7175853d100703f8`。
- artifact本体のZIP digest、`source-commit.txt`、`SHA256SUMS`、対応MC宣言を取得して照合済み。build-onlyで無フィルターの`:test`実行とBUILD SUCCESSFULを確認。`candidate-identity.json`と`ci-result.json`。

## 版の変更とtest

- `pluginVersion=2321.2.0`。JAR名と展開後の`plugin.yml`はGradleの値から生成する。release用の`manifest.json`は公開手順で生成するため、候補作成では生成・書き換えを行っていない。
- `ProtocolInfo.PROTOCOL=23.3.0`。major一致・server minor >= client minor・patch不問の互換判定は変更していない。
- 修正前：対象12 testsのうち4 failures、0 errors。`ProtocolInfoTest`の版のassert、`PreAuthTransportTest`の23.2.0／23.2.1のhello応答のassertは「expected 23.3.0 / actual 23.2.1」。23.3.0申告のcaseは旧serverが拒むためhello-completeに到達せず失敗。詳細は`red-results.json`と`red-gradle.log`。
- 修正後：`mise exec java@21 -- ./gradlew build --console=plain`で541 tests、0 failures／errors／skips。`green-gradle.log`、`test-summary.json`。
- 23.2.0、23.2.1、23.3.0の認証付きhello成功と23.3.0の応答、枠の返却、権限snapshotを実TCPで検証。PR #18の未対応minor拒否caseは23.3.0から23.4.0へ変更。応答全体・error code・EOFの検査は維持。
- 共有fixtureのファイルはすべて無変更。23.2.1の2本について、fixture内の版を現行serverの版と同一視するtestを、23.2.1への固定と互換判定に分けた。bytes・SHAのassertは維持。`fixture-identity.json`にLICENSE・READMEを含む12ファイルの比較結果を記録。
- `python3 -m unittest discover -s scripts -p 'test_*.py'`は49 tests成功。Paper pulseはhelloの23.3.0を検査し、ブロック数上限の拒否の期待を`block_count_limit_exceeded`へ変更。

## Paperの自動確認

| Paper | 実行Java | full pulse | 通常再起動後 | 記録 |
| --- | --- | --- | --- | --- |
| 1.21.11 #132 | Temurin 21.0.13+9 | 8 groups PASS | 4 groups PASS | `minecraft-verification-1.21.11.json` |
| 26.3 #244 | Temurin 25.0.5+8 | 8 groups PASS | 4 groups PASS | `minecraft-verification-26.3.json` |

- 両方とも上記CI生成JARをそのまま使用。JARのSHA・source commit・Paper JARのSHA・Javaの実測版・対応MC宣言を各記録に収録。稼働環境を使わず、新しい一時環境と合成credential／worldで実施した。
- full：認証付きhello（23.3.0・対応MC・dimension・権限）、catalog、構造化ブロックの読み書き、32,768ブロック編集、notificationとflush、32,769ブロックの`block_count_limit_exceeded`、看板のset/get/updateと色・文字修飾、entityのhandle／pose／remove、events.poll、particle、chat。
- restart：通常stop後に同じデータで再起動し、同じcredentialで認証付きhello・catalog・構造化ブロックの読み書きを再確認。両起動のplugin enable／disable、Paper ready、認証enforcement ONも確認。
- `paper-auto-runner.py`が実施したrunner。`paper-auto.log`はPASS summary、各JSONにはsanitized transcriptを含む。tokenとUUIDが残っていないことを機械確認済み。
- 人間の操作は行っていない。画面上の描画・言語、live playerのevent callback、看板のwax操作と目視の色、負荷／MSPT、実worldの移行はこの確認の主張に含めない。

## 2321.1.0から変わったもの（Release本文の材料）

本文はhuman ownerが作成する。比較元は公開tag `v2321.1.0`（`5b78ded96d1ad6d45160b67c5f8a13e14adb3fc8`）。候補まで47 files、1,212 additions／114 deletions。

1. POSIX環境のcredential用SQLiteファイルとWAL／SHM等をownerのみの0600にする。新しく作る親ディレクトリは0700。既存ディレクトリのmode・所有者は変えない。modeを確立できないときはcredentialを利用可能にしない。Windows等の非POSIX環境はnative access controlを維持してlogへ記録する（PR #16）。
2. ゲーム内のMcRemoteのメッセージを、応答時のplayer localeに合わせて日本語／英語へ切り替える。日本語以外は英語。ペアリング、HUDの案内と状態表示、管理操作等が対象。ユーザーのチャット内容や看板の文は翻訳しない（PR #17）。
3. `protocol_mismatch`と`expected_hello`のerror codeを`-32600`から`-32000`へ変更。message／reasonと、エラー応答を送ってからcloseする順序は維持（PR #18）。
4. `setBlock`、`setBlocks`、`getBlock`、`getBlocks`、`setSign`、`updateSignLine`は、実ワールドの高さとworld borderの外を`out_of_bounds`で拒む。`getHeight`はworld borderだけを見る。dataにboundsと最初の違反点を返す。従来の固定した相対座標の上限は実ワールドの境界判定へ置き換え（PR #19、#20）。
5. 既存の`build_denied`を、建築範囲は`build_range_exceeded`、1操作の対象ブロック数は`block_count_limit_exceeded`に分ける。前者はbounds・violating、後者はlimit・requestedをdataに返す。元の権限・上限判定の意味と順序は維持（PR #20）。
6. これらを表すprotocolは23.3.0。旧clientの23.2.1も接続できる。配布物の先頭は決定に従い2321を維持する（PR #21）。
7. 開発・CI：GitHub Actions runnerのOSを固定（PR #14）、polyglot E1のMcRemote inventoryを文書化（PR #15）、各変更に対応するtestとPaper pulseを更新。

config key・既定値・権限名・保存データschema・共有fixtureは追加変更していない。credentialファイルのmodeが変わる。HUDの操作キー・描画仕様はこの候補では変わらない。

## livenessの扱い

- BAN経路の直し（追加の依頼1〜5）は、2321.2.0公開後に別PRとして2321.2.1で出す。
- socketごとのkeepalive（6〜10）は、さらに別PRとして2321.3へ入れる。
- merge順はBAN → 2321.2.1公開 → keepalive。両方とも未実装で、分離が必要な既存のまとめPRはない。

## 未検証の境界と返却後

- ゲーム画面でのメッセージ、既存Python／Scratchアプリを使う人間参加試験と横断判定はcoordinatorの進行に従う。
- 実環境へのdeploy、既存volumeの権限修正結果、WANの断線回収は今回の自動確認の対象外。
- mergeはhuman ownerが判断。tag、Release、公開workflowは実行していない。
- 正式evidenceへの昇格先の案：`14-evidence/artifacts/2026-11-15-mcremote-23212-candidate/`。正式record／artifactの配置はknowledge担当が行う。
- 捕捉cleanup：このpacketは候補JARと検証のknowledgeへの移管・照合が済むまで保持。release closeの分類で整理する。
- 着地後の確認戻り先：McRemote担当session。
