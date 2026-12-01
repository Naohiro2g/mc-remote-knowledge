# McRemote credential file mode修正の返却

- 作成日：2026-11-11（JST）
- knowledge contract path：`00-hub/mcremote-credential-file-mode-instructions_ja.md`
- knowledge contract commit（実際に読んだSHA）：`562b5c008c7a4e391f04a79ed4496bbd44670896`
- 実読：同commitのdev agent runtime、hub INDEX、上記依頼、platform-design §9.4〜9.7。
- PR：[#16](https://github.com/Naohiro2g/McRemote/pull/16)（open、未merge）。branch `fix/credential-file-modes`、head `cade9aa734e92e12c7b5f3fe2d5f87069a269928`。
- CI：[run 43012721267](https://github.com/Naohiro2g/McRemote/actions/runs/43012721267)、同head、全7 jobs成功。
- 依頼§6の「mergeはhuman ownerが判断する」に従い、PRのまま返す。稼働環境のfile、release版、tag/Releaseは変更していない。

## 1. 作る・開くfileとdirectory

保存pathは実環境の値ではなく設定からの型で示す。snapshot/authorityとも同じhelperを通す。

| pathの型 | 専用/共有・作る主体 | POSIXの修正後 |
|---|---|---|
| `<auth.credential_store_path>.sqlite` | snapshot専用DB。McRemoteがCREATE_NEWし、SQLiteで初期化/更新 | 生成時から0600、既存fileもopenのたびに0600へ補正/読戻し |
| `<auth.revocation_authority_path>-sqlite/authority.sqlite` | authority専用DB。McRemoteがCREATE_NEWし、SQLiteで初期化/更新 | 同上 |
| 両DBに付く`-wal`、`-shm`、`-journal` | DB専用sidecar。SQLiteが作る | 先にDBを0600にする。存在するものをopen前後とBEGIN IMMEDIATE後に0600へ補正/読戻し |
| 保存のために新しく作るdirectory（必要な未作成の中間directoryも含む） | McRemoteが作成する保存用directory | 生成時0700、直後に0700へ合わせて読戻す |
| 既に存在するdirectory・共有親・volume root | 作成/管理主体をMcRemoteが推測しない | modeを変更しない。再帰chmodなし |
| 旧file backendのJSON/authority file | 現行productionのSQLiteとは別。SSOTにより既存の旧fileを読まず/消さず残す | 今回は開かず、chmodしない |

SQLite版のsnapshot更新・reset/retireはDB内のtransactionであり、JSON temporary fileのrename置換ではない。DB/WAL単位と既存のdurable commit/domain整合は維持している。

## 2. 修正前に落ちたtest

先に`SqliteCredentialFileModesTest`と子JVMのprobeを追加し、修正前の実credential backendで実行した。初稿7 test中5 FAIL。新規は002/022でdirectoryが広く、既存caseは077/022/002のどれでも、意図的に広げたDBが補正されず落ちた。期待した権限差が理由であり、compileやdriver不足による失敗ではない。

抜粋：

```text
umask=002 / newCredentialBundleIsOwnerOnly
new snapshot directory: expected=rwx------ actual=rwxrwxr-x

umask=002 / existingCredentialBundleIsRestrictedAtStartupAndReopen
DB or sidecar: expected=rw------- actual=rw-rw-r--

7 tests completed, 5 failed
```

元logは[red-gradle.log](red-gradle.log)、詳細は[red-results.xml](red-results.xml)。後から補正失敗・readback・symlinkの3 testを加え、現在はmode関連10 test。

## 3. 手段と理由

`CredentialFilePermissions`を追加した。

1. POSIXでは生成時のFileAttributeとしてfile0600/directory0700を指定する。必要なowner bitも直後に合わせ、modeを読戻す。作った瞬間にgroup/otherへ開かないようにする。
2. 既存directoryは変更せず、今回作ったdirectoryだけを0700にする。CREATE競合で先に作られていたものも既存扱いにする。
3. `SqliteCredentialDatabase.open`で、SQLiteへ渡す前にDBと既存sidecarを補正する。SQLiteのconfigure後とwrite transactionのBEGIN後にも補正/読戻しを行い、読み書きのactionを動かす。
4. SQLiteは元DBのmodeをsidecarの生成に使うため、先に元DBを0600にする。実backendでWAL/SHMが開いている間にも0600を確認した。SQLite 3.49.1の[Unix VFS実装](https://github.com/sqlite/sqlite/blob/version-3.49.1/src/os_unix.c)でも、journal/WAL/SHMのmode継承を確認した。
5. 補正失敗を`file.restrict-permissions`の診断へ載せ、既存の認証停止/credential_store_unavailableの経路へ返す。POSIXを提供するのに適用を拒否するproviderも、無視せずIOExceptionにする。

既存のread-only故障注入testは、DBの0400を0600へ補正できる新仕様に合わせ、POSIXでは書込み不可の既存directoryへ置き換えた。既存directoryを変更しないことと、authorityへ書けないとき失効成功を返さず認証を停止する確認を維持した。WindowsのDOS read-only故障注入はそのまま。

選ばなかった手段：

- processのumaskを077へ変更する：同じJVMのほかのpluginへ影響し、既存fileも直らない。
- DBだけ、またはopen後だけのchmod：既存sidecarを取り残し、生成時のmodeも任せてしまう。
- 親を再帰chmodする：共有directory/volume rootを変えるので依頼の範囲外。

## 4. ローカルとCI

localの最終head相当で：

- Temurin 21.0.13+9：`./gradlew build`、416 tests、failure/error/skipはいずれも0。
- Temurin 25.0.5+8：credential backend/lifecycle/service/diagnosticsとmode関連、63 tests、failure/error/skipはいずれも0。test launcherを25に固定して実行した。

両方のJVMで、POSIXの次の6 scenarioを確認した。testのDB/credentialは隔離した生成データで、稼働volumeの内容は使っていない。

| umask | 新規DB/sidecarとdirectory | 広い既存の両DB/sidecarを起動時に開く | 再open/更新 | reset | DBの再作成 |
|---|---|---|---|---|---|
| 077 | PASS（file0600/new dir0700） | PASS（file0600） | PASS | PASS | PASS |
| 022 | PASS（file0600/new dir0700） | PASS（file0600） | PASS | PASS | PASS |
| 002 | PASS（file0600/new dir0700） | PASS（file0600） | PASS | PASS | PASS |

snapshot/authority両方について、接続を保持して実WAL/SHMが存在する状態を作って検証した。journalはWAL運用の通常終了後には残らないため、既存regular journalの補正はtest用の空fileでも確認した。既存directoryを0775のまま変えないこと、DBのowner-read-only bitを修復できること、symlink先を変更せず拒否することも確認した。

CIでは通常buildに加え、credential matrixにもmode testを接続した。6つのartifact ZIPを再取得してprovider SHA-256と照合し、JUnit XMLを確認した。

| OS | test JVM | mode testの結果 |
|---|---|---|
| Ubuntu 24.04 | 21、25 | 各10 tests PASS、skip 0。各umaskの6 scenarioを実行 |
| macOS 26 arm64 | 21、25 | 各10 tests PASS、skip 0。各umaskの6 scenarioを実行 |
| Windows 2025 | 21、25 | 各3 tests PASS、POSIX専用7件は対象外。native lifecycleと補正失敗/readbackのtestを実行 |

Windowsの対象外はPOSIX mode 6 scenarioとsymlink 1件。POSIXの0600をWindowsで確認済みとするものではない。従来のSQLite lifecycle・durabilityとpackaging/missing-providerのmatrixも成功。全体buildを含むCI全7 jobsはsuccess。

証拠：

- [local-test-summary.json](local-test-summary.json)、[build-java21.log](build-java21.log)、[credential-java25.log](credential-java25.log)
- [green-java21-mode-results.xml](green-java21-mode-results.xml)、[green-java25-mode-results.xml](green-java25-mode-results.xml)
- [ci-mode-results.json](ci-mode-results.json)：6 artifactのidentity、mode test数、各umaskのPASS stage
- [pr-ci-identity.json](pr-ci-identity.json)：PR/head、全7 job IDと結果、builderのtest実行log抜粋

## 5. 依頼§5への案（現在のPRで実装した扱い）

| 条件 | 扱い | 理由 |
|---|---|---|
| owner/groupが異なる | McRemote側で追加のchown/chgrpはしない。不一致だけを独立した拒否条件にせず、OSの認可下で0600への補正と読戻しが成立し、DBを開ければ継続する案 | 保存resourceのownerを暗黙に取り替えない。通常の非ownerでchmodできなければ次の失敗経路へ進む。privileged実行を含めたownerの独立検査は追加していない |
| symlink/非regular file | DB/sidecarを拒否。保存の直近の親もsymlinkなら拒否。chmodのviewはNOFOLLOW_LINKS | link先へchmodして追従しない。既存のfile型・親検査も維持する |
| POSIXで狭められない/readback不一致 | 認証をfail closed。操作ラベルと例外型で診断し、mode補正に失敗したまま継続しない | 0600にできた前提でcredentialを読み書きしない |
| Windows等でPOSIX viewが無い | native ACLモデルを従来どおり保持し、POSIX mode非対応とnative制御を維持する旨を一度INFOで出す | 既存の全OSのSQLite契約を維持し、POSIXのmodeを使えないだけでWindowsを停止しない。Windowsで新しいACL変更処理を入れたという意味ではない |

これらはcoordinatorがhuman ownerへ見せる案として返す。merge前に方針変更が必要ならこのPRへ反映する。

## 6. Stack向けの確認事項

依頼で指定された分担として、次を返す（環境のpath・owner値等は収録していない）。McRemoteの修正を始めるための前提条件にはしていない。

- 既存の共有親directory/volume rootは今回chmodしない。そこの管理主体とアクセス権をStack側で確認する。
- mountの配置と、同じvolumeを見られるほかのprocess/containerを確認する。
- このPRを採る版を稼働環境へ適用する時期と、その起動後の両DB/sidecarのmode確認は別の作業。今回は稼働fileを変更していない。

## 変更範囲と保持

変更7 fileは権限helper、SQLite backendの接続箇所、診断ラベル、関連testとCIのtest選択。wire/protocol、config key、保存schema、配布versionは変更していない。旧file backendのfileを読んだり処分したりする処理も追加していない。

このpacketは②、担当McRemote。human ownerのPRレビュー、knowledgeの着地・照合、採用版の決定に使う。必要な素材をknowledge/次の票へ移し、本票の参照が終われば用途終了。正式evidenceの配置・採番・commitはknowledge側へ返す。
