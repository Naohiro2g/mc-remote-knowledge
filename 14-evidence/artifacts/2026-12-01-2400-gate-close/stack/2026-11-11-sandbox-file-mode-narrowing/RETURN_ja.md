# 稼働箱庭のfile mode縮小・Stack返却

- knowledge contract path: `00-hub/sandbox-file-mode-narrowing-instructions_ja.md`
- knowledge contract commit: `562b5c008c7a4e391f04a79ed4496bbd44670896`
- 種別: private opsの実施結果／live-auto。正式evidenceのauthoringはknowledge側。
- 結果: 対象10項目のmodeを縮小済み。生成2fileとcredential専用4fileを0600、credential専用4directoryを0700。

## 1. 対象一覧

実path、host、uid/gidの値は返却へ含めない。reader/writerは、生成2fileがhost operatorのmcrctl／Docker Compose、credential側がMcRemoteを実行するJava process。全対象でownerと実行user、groupと実行groupの一致を変更前に確認した。

| pathの役割 | owner/実行user | group/実行group | 変更前 | 変更直後 | 時間経過後 |
| --- | --- | --- | --- | --- | --- |
| 生成Compose | 一致 | 一致 | 0644 | 0600 | 0600 |
| 生成render manifest | 一致 | 一致 | 0644 | 0600 | 0600 |
| credential専用ルート | 一致 | 一致 | 0775 | 0700 | 0700 |
| authority DB専用directory | 一致 | 一致 | 0775 | 0700 | 0700 |
| authority DB | 一致 | 一致 | 0664 | 0600 | 0600 |
| 旧authority専用directory | 一致 | 一致 | 0775 | 0700 | 0700 |
| 旧authority manifest | 一致 | 一致 | 0664 | 0600 | 0600 |
| snapshot専用directory | 一致 | 一致 | 0775 | 0700 | 0700 |
| 旧snapshot | 一致 | 一致 | 0664 | 0600 | 0600 |
| snapshot DB | 一致 | 一致 | 0664 | 0600 | 0600 |

旧snapshotと旧authority manifestは、現行SQLiteに交換する前のcredential専用fileとして、内容を読まずにmodeだけを縮小した。現行snapshot DBとauthority DBも個別に変更した。

## 2. 生成2fileの手段と理由

再生成せず、開いたfile descriptorのmodeだけを0600へ変更した。目的がmodeの整合だけであり、再render／publishやcontainer再作成を伴わせる必要がないため。変更前後でbytesのSHA-256、inode、size、mtime、owner/groupの不変を確認した。

credential側も明示allowlistのみにchmod。Javaと同じ実行user/groupで型・所有者・symlink・fileのhardlink数を検査し、descriptorを開いた後にinodeと所有者を照合して変更した。変更直後のstatでmode以外のowner/group/inode/size/mtime不変を確認。credential本文を読む、DBを直接開いて問い合わせる、共有親へ再帰chmodする操作はしていない。

## 3. 動作確認

- 変更前の通常doctor: PASS。
- 変更直後のstat: 全対象が期待mode。
- 初回変更後doctor: 2026-11-11T12:32:59.660752+00:00（変更完了から 10310.090 秒）、exit 0。
- 最終doctor: 2026-11-11T12:59:03.349056+00:00（変更完了から 11873.779 秒、約3時間18分）、exit 0。
- 通常doctorでruntime healthy、lock/render current、network、protocol responsive / auth required、homepage、Scratch runtimeと2組のWeb構成、WireScopeを確認。認証なしhelloの接続確認であり、実機ペアリングを新たに行った主張ではない。
- 変更開始以降のcontainer logを対象にしたcredential_store_unavailable、credential backend failure、SQLite failureのpattern集計はいずれも0。
- 4サービスのcontainer ID／開始時刻／restart count不変。Minecraft healthy。deploy、restart、reloadなし。

## 4. 時間を置いたmode再読

変更完了 2026-11-11T09:41:09.570420+00:00。直後のstat、初回変更後doctorの前後、最終doctorの前後で再読した。観測時点で広いmodeへの戻りはなかった。

両DBのWAL／SHM／journal計6種類は、変更前、変更時、変更後の各観測時点で不存在。作成・削除はせず、存在する対象のみ扱った。短時間だけ現れるsidecarを連続監視したという主張はしない。現行McRemoteが再作成した際のmodeは、この操作で恒久保証されず、McRemote修正版の適用後確認が別途必要。

## 5. 変えなかったもの

- 共有の親directoryとvolume root: 指定範囲外。mode／owner／group／inodeの不変を照合。
- runtime config: 既存0600であり対象外。本文は読まない。
- 不存在のWAL／SHM／journal: fileを新規作成しない。
- owner不一致を理由に保留した対象: なし。全対象で一致。
- 他の生成物、他plugin、processのumask、artifact／版／image: 今回の対象外。

## 6. 記録と引継ぎ

実path・host・実行user値を伴う手順、対象一覧、metadata、実行script、doctor出力はprivate opsへ保存した。private ops正本にも実施記録を保存済み。commit `9f6b897c6b6c92bddc1109c3d759c42dc47e3614`、リモートmain一致を確認した。公開返却はこのrole表と匿名化したresult.json、ダミー手順の4 test PASS logのみ。credential/configの本文や生logを含めない。

検証は対象限定の手順test 4件（sidecarを含む明示対象のみ変更、missing sidecarを作らない、symlink拒否、hardlink拒否）と、稼働containerのdummy descriptor操作、通常doctor、metadata/log観測。Stack実装の変更はなく、全pytest／Ruffの再実行対象ではない。McRemote実装の修正・release・適用は今回行っていない。

coordinatorへ: 本結果を依頼票とhub NOTESへ反映し、McRemote修正版の適用後確認を後続票で扱ってください。正式record／artifact／INDEXの配置はknowledge側で行う。

## セッションクローズ票

- repo: mc-remote-stack（運用作業）
- surface: Codex
- branch/commit: Stack source変更なし。private ops記録commit `9f6b897c6b6c92bddc1109c3d759c42dc47e3614`（リモート反映確認済み）。
- 作業範囲: 依頼票に明示された現行file/directoryのmodeのみ。
- 今回やったこと: owner/group/reader確認、mode縮小、直後と時間経過後の照合、doctor/log確認、private記録、匿名化返却。
- 検証: 上記live-auto、4手順test PASS。
- 未完了: この依頼の操作・検証は完了。McRemote修正版の適用後確認はcoordinatorの別票。
- 次に読むもの: 本返却、McRemote担当の返却、coordinatorの後続票。
- 次の一手: knowledge側で本結果を取り込む。
- 未着地の搬送物: 本directoryの素材。
- NOTES/DECISIONS: local NOTESへ記録。hubへの反映はcoordinator。
- 注意点: sidecar再作成時の恒久保証を主張しない。
