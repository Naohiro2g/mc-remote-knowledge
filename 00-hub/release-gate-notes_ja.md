# Release gate notes — public baseline

> 新public正本世代の単一template／状態集約。旧世代のrelease固有履歴はcarryしない。

release判定は、実装repo側が事実と根拠を記入し、単一のgate coordinatorがknowledge側で
contractと照合します。shared環境へのcandidate deployと人間参加試験は、coordinatorがexact setと
許可済みの次操作を示した後に行います。責務と正準進行は
[release運用と責務分担](release-operations-responsibility-design_ja.md)を参照します。
秘密実値、private inventory、未sanitized raw logはここへ貼りません。

## 確認票

```markdown
## Release gate 確認票

- 対象 repo:
- 対象 branch/commit:
- release / channel:
- gate coordinator:
- human release owner:
- current phase:
- contract maturity / required tier:
- knowledge contract path:
- knowledge contract commit:
- gate manifest identity:
- change cone:
- reused observation / rationale:
- exact compatibility set / freeze status:
- target deployment / profile / lock:
- authorized next action:
- observation: local / live-auto / live-human（何を、どこで、どのidentityで動かし、何が見えたか。testが通ったことは根拠にしない。`2026-12-01-07`）
- 実行した command / 手順:
- 結果:
- evidence record / artifact:
- 未検証の境界:
- security / compatibility / rollback の確認:
- 判定を求める事項:
```

`live-human` や高い再現コストを持つ検証は `14-evidence/` の sanitized record を参照します。private evidence は `mc-remote-backstage`、秘密を含む raw は Git 外です（`2026-07-06-03` / `2026-07-21-04`）。

repo担当は自repoの事実と根拠を返し、他repoの着手、shared環境へのdeploy、人間参加試験、横断判定を
開始しません。candidate identityが変わった場合は旧exact setを失効させ、gate coordinatorへ戻します。
ただし旧setの観測事実まで自動的に破棄せず、`2026-08-23-01`のchange coneと観測の再利用条件で再評価します。
仕様形成中はTier 0〜2を既定とし、人間参加・全回帰・capacity／soakをrelease候補より前へ自動的に持ち込みません。

## 単独更新の記録書式

単独更新のrelease gate（release運用と責務分担 §15、`2026-09-27-05`）は、次の1件で記録します。

```markdown
## YYYY-MM-DD 単独更新 <component> <version>

- 基準set:
- 差し替え: <component> <旧版> → <新版>
- change cone:
- 実施した確認:
- 再利用したPASSと理由:
- non-claim:
- coordinator判定／human release owner承認:
```

## 2026-09-27 単独更新 minecraft-remote-api 2301.0.0b7.post3

- 基準set: b7.post2（2026-09-07）
- 差し替え: minecraft-remote-api `2301.0.0b7.post2` → `2301.0.0b7.post3`
- change cone: docs／metadata（README、`requires-python`、classifiers、CI、release workflow）。Python担当の報告ではコードはpost2と同一（coordinator未照合）
- 公開identity: tag `v2301.0.0b7.post3`（annotated、`1ea043b`）、Release「minecraft-remote-api 2301.0.0b7.post3」（prerelease）。wheel SHA-256 `76e56f9eacbddcdee0c7a5558d7a941f2c735f48c93866de955a3ad03b55fc62`、sdist SHA-256 `c883b2764698a0035cc0fe3f4bec0a381af29ed9f3639da5265277209e8dec0b`。coordinatorがRelease assetとTestPyPIのdigest一致を照合済み（2026-09-28）
- 実施した確認: pytest 253/253（CI 3.10〜3.13）。TestPyPIからexact-pinで入れたpost3で、sb-betaへのhello.pyとpairingが成功（human、報告ベース）。詳細は`14-evidence/records/2026-09-28-python-testpypi-soak-gates_ja.md`
- 再利用したPASSと理由: McRemote、Scratch、WireScopeはpost2のまま。post2からの変更はREADME、docs、PUBLISHING、pyprojectのmetadata、CI、release workflowだけで、wire、protocol、共有fixture、他componentが読む形、認証まわりに触れていない（Python担当の報告）
- non-claim: PyPI.orgへの公開はしない。mature判定はしない。Windowsでは検証していない
- coordinator判定／human release owner承認: human ownerがpost2のsetへの組み入れを判定（2026-09-26、`2026-09-27-01`）。coordinatorはchange coneが閉じていることを確認し、単独更新gateを通過とする（2026-09-28）。**CLOSED**

## 2026-11-19 `2400`横断release gate（CLOSED）

- gate coordinator: knowledge担当session（Claude Code）。人間による明示handoffなしに他担当へ移さない
- human release owner: プロジェクトオーナー
- current phase: **CLOSED**（2026-12-01、human ownerの判断）。2026-11-19に開き、2026-11-25に`2400-set-1`を凍結してrc1をpre-releaseで出し、
  2026-11-29に`2400-set-2`を凍結した。2026-12-01の0時に、McRemote、Python、tooling、Scratch、Unity箱庭の`2400.0.0`をLatestと
  PyPI.orgへ出し、公開VPSを最新版とLTSの2つの組へ替え、ホームページを同期した（下の「12月1日の公開（2026-12-01）」）。閉じた時の
  ことは、下の「gate close（2026-12-01）」
- 位置づけ: protocolのmajorを`24`へ進める区切り（`2026-11-05-01`）。中身は`2321.2`のために作ったもので、版を付け直す
  （`2026-11-19-01`）。同じ時に、`2321`の系列をLTSの名前で出す（`2026-11-19-02`、上の`2321.2`の節）
- 日付: 12月1日0時（JST）。デプロイとホームページの改訂まで3時間以内。延期するかは11月27日に決め、延期なら12月5日
- contract: helloの`protocol`は`24.0.0`。中身は`23.3.0`と同じで、壊す変更は入れない。互換はmajorの一致なので、`2321`のclientと
  serverとはつながらない（`10-protocol/versioning-design_ja.md` §8.2）
- 範囲（`2026-11-19-01`）:
  | component | 入れるもの |
  | --- | --- |
  | McRemote | `2321.2.0`の候補（`2ccf0b1`）に、版、`protocol` `24.0.0`、helloの`server`（`2026-11-14-03`②） |
  | Python | `v2321.1.0`に、版と`protocol` `24.0.0`。その後mainに入ったもの（PR #13〜#16）と、版が合わないときの例外の文は`2401`（2026-11-20、下の「返却の照合（2026-11-20）」） |
  | Scratch | `develop`（`8895313`）に、版、`protocol` `24.0.0`、`2321.2-set-1`の人間の試験の直し |
  | minecraft-remote-tooling | `2321.2`の候補（`37a4e79`）に、版 |
  | Unity箱庭 | LTSの`2321.2.0`（Unity WebのIMEと、座標の見え方の鏡像を直し、最初のカメラを北に向けたもの。見え方は2026-11-20、`2026-11-20-01`）と同じsourceに、版と`protocol` `24.0.0` |
  | Java、TypeScript、C# | sourceとtestを`24.0.0`と`2400.0.0`に揃え、GitHubのtagまで。package registryには出さない。12月1日の公開を止める条件にしない |
- 範囲の外: サウンドの拡張（完成度を上げてから。今の仕様の作例を先に増やす）、helloの`world_constants`のkey（`2401`以降）、
  McRemoteのBANで拒む経路の直しとkeepalive、Unity箱庭のブロックの追加（12月12日）、long-lived credential（1月）
- 票: 候補は`00-hub/2400-gate-candidate-instructions_ja.md`、Stackは`00-hub/2400-gate-stack-instructions_ja.md`、rc1のpre-releaseと
  McRemote `2321.2.0`の公開は`00-hub/2400-gate-rc1-release-instructions_ja.md`
- 公開VPSのUnity箱庭（2026-11-20、`2026-11-20-03`、`2026-11-20-04`）: TCPを外へ開ける。`unity-sb-lts`は`25585`、`unity-sb`は`25586`。
  12月1日までは`25585`にLTSの`2321.2.0`、`25586`にrc1を置く。imageはcoordinatorがGHCRのdigestを照合してから動かす。serverに
  接続とpairingの上限が無いと分かった上で、2026-11-20に今の候補を動かし、docker側の対策と見張りを用意して開ける。数日のうちに、
  上限の対策を入れた版へ替える。2026-11-24：対策版が返り、照合した（下の「Unity箱庭の上限の対策版の照合（2026-11-24）」）。
  2026-11-26：LTSの`candidate-1594805`は、Unity Webが真っ黒になる。作り直す（下の「Stackの返却の照合（2026-11-26）」）。
  同じ日に作り直した`candidate-1594805-2`を照合し、凍結のLTSを替えた。Stackが`unity-sb-lts`をこれに替えた（下の「Stackの
  `unity-sb-lts`の差し替えの照合（2026-11-26）」）
- GAMEsの引っ越し（2026-11-21、`2026-11-21-01`）: `sb-retro`は、30日借りる2つ目の有料GAMEs（実験サーバー、2026-11-21にhuman ownerが契約した）へすぐ移す。11/25に、
  これまでの`sb`をworldごと今のGAMEsへ移してMcRemote `2321.2.0`（LTS）にし、`sb`と`sb-lts`がそこを指す。同じ日に、公開VPSの
  `sb-beta`をrc1にする。12/1に、`sb`は公開VPSの`2400.0.0`を指す。GAMEsの作業はhuman owner。LTSは3月と9月に出し、2つまで
  （`2026-11-21-03`）。呼び方は、最新版、LTS、最新版候補（`2026-11-21-02`）
  - 2026-11-21：human ownerが`sb-retro`を2つ目のGAMEsへ移し、DNSも切り替えた。空いた今のGAMEsに`2321.2.0`のJARを入れて
    起動し直し、`sb-lts`の名前でつながった（worldは`sb-retro`のもの）。11/25までは、McRemoteの人間の試験の残りに使う（下の
    `2321.2`の節の「人間の試験（McRemote、2026-11-17〜）」）
  - 11/25に移すのは、worldとLuckPermsのDB。McRemoteのcredentialは移さないので、`sb-lts`では利用者がペアリングし直す
    （human owner 2026-11-21）
  - Paperとplugin：GAMEsも公開VPSも、最新版に合わせる（human owner 2026-11-21。2026-11-07にStackへ伝えた方針「基本的には
    最新版に追従し、問題がないか確認する」と同じ）。公開VPSは、11/25にrc1を置くときにその時の最新版にし、12/1は11/25〜30に
    試した組のまま出す。2026-11-21の最新は、Paper 26.3 #257（2026-11-20）、Geyser 2.12.1-b1306（2026-11-20、`cb04ea8`）、
    LuckPerms 5.5.91（coordinatorが配布元のAPIで見た）。公開VPSの`sb`は、Paper #244、Geyser b1305、LuckPerms 5.5.91
  - LuckPermsは、公式のページ（luckperms.net）から取る（human owner 2026-11-21「91。これからは公式ページから取る。」）。
    luckperms.netの版は、`master`にcommitが入るたびに進む。Modrinthは、作者が時々しか更新しない（2026-11-21は5.5.71。作者
    2026-08-05「it gets updated occasionally」、LuckPermsのissue #4200）
  - Geyser／Floodgateは、公式のページ（geysermc.org/download）から取る。buildは頻繁に出るが、ページが見やすく、同じURLで
    最新のbuildを取れる（human owner 2026-11-21）
  - ViaVersion／ViaBackwardsは、これまでと同じくdev build（`-SNAPSHOT`）を使う（human owner 2026-11-21「Via*は、SNAPSHOTを
    使ってきた。これからも使う。Paperチーム関係者なので、ペースがあっていて、信頼感がある。早めに上げないと「だいたいなんでも
    つながる」が損なわれる。」）。HangarのSnapshotの版から取る（human owner 2026-11-22）。Hangarへは、`master`への
    pushごとにGitHub Actionsが自動で上げている（両方のrepoの`publish.yml`。Modrinthへも同時に上がる）。版の名前の`+`の
    後ろは、そのworkflowの実行の番号で、JARの名前とserverのlogには出ない。2026-11-21の最新は、ViaVersion
    `5.12.3-SNAPSHOT+1119`（2026-11-07）、ViaBackwards `5.12.3-SNAPSHOT+669`（2026-11-10）。公開VPSの`sb`は、正式版の5.12.2
  - AdvancedPortalsは、2026-11-21に出た2.8.1にする（human owner 2026-11-21「久々だな。入れましょう。」）。2.8.0（2026-05-27）
    からのバグの直し。BukkitDev（dev.bukkit.org）のfilesのページから取る（human owner 2026-11-22）。GitHubのReleaseには
    JARが付いていない。JARは`-spigot.jar`の方を使う。`-legacy-spigot.jar`は、Minecraft 1.13未満用（human owner 2026-11-22）
  - DiscordSRVは、SpigotMCのページから取る（human owner 2026-11-22。JARは、そのページから`download.discordsrv.com`の
    1.30.5へつながる）
  - これまでは、まとめて確かめやすいのでModrinthを見ていた。これからは、上の取り先をブラウザのブックマークでまとめて開く
    （human owner 2026-11-22）
  - Stackの指示票には、pluginごとにホームページとダウンロードページのURLを書き、JARはページの注意書きを読んで選んでもらう
    （human owner 2026-11-22「ファイル名レベルでやっていると、変更や注意書きがあったときには対応できないね。」）。一般向けの
    解説にも、両方のURLを書く（NOTESの「ホームページの次のページ（`/server/`、おすすめプラグイン）」）
  - ViaVersion：公開の箱庭では、`block-versions`にJava版の1.20.5〜1.21.4を入れる（`2026-11-21-04`。GAMEsのlogの警告から）
  - 2026-11-22（human owner）：`sb-lts`と`sb-retro`で、LuckPermsを5.5.91に上げ、ViaVersionの`block-versions`を入れた。どちらも
    起動のlogからViaVersionの警告が消えた。`sb-lts`は、DirectionHUDとOtterLibを外し、AdvancedPortalsを2.8.1にした（plugin一覧は
    下の`2321.2`の節の「人間の試験（McRemote、2026-11-17〜）」）。`sb-lts`のDiscordSRVは、Discordのchannelの設定ができるまで
    無効にしている。`sb-retro`は、Paper 26.3-214（`e65c076`）とMcRemote `1.21.8-1.4.0`で、DirectionHUD、OtterLib、DiscordSRV
    1.30.5が入っている。McRemote `1.21.8-1.4.0`にはMcRemoteのHUDが無いので、DirectionHUDを入れている（human owner 2026-11-22
    「RetroはオリジナルHUDがないので入れています。あと一週間なので、このまま。」）
  - 統合版：どちらの箱庭にも、iPhoneとAndroidの26.62、WindowsとAndroidの26.66でつながった（human owner 2026-11-22）。26.66
    （2026-11-18に出た）のprotocolは2225で、26.60〜26.65と同じ（Mojangの`bedrock-protocol-docs`のv1.26.66）。Geyserは
    protocolの番号でclientを受け付けるので（`GameProtocol`）、READMEの対応版の一覧（2026-11-22は26.65まで）に無くてもつながる
- 予行演習: `2400.0.0rc1`をpre-release（GitHub、PyPI、GHCRの候補のtag）で出し、11月中に`sb-beta`、`scratch-beta`、
  `wirescope-beta`で動かす。人間の試験もそこで行う。最後の候補は、最後のrcと同じsourceで版だけを変える
- 日程:
  | 日 | すること |
  | --- | --- |
  | 11/24まで | rc1の返却 |
  | 11/25 | 照合して凍結、pre-release、`-beta`。McRemote `2321.2.0`を出し、`sb`をLTSとして有料GAMEsへ。公開VPSのUnity箱庭を上限の対策版へ |
  | 11/26〜27 | 人間の試験。11/27に延期するかを決める |
  | 11/28〜29 | 最後の候補、検証機での通し、Releaseの下書き、ホームページのPR |
  | 11/30 | 最終のgo |
  | 12/1 0:00〜3:00 | 公開と、最新版とLTSの名前 |
- 出した後: Unity担当が、PR #4（LTS）と#5（rc1）の中身を`main`へ入れる（Bevy担当の相談の返却、2026-11-28。`main`の`d3539c3`
  には、上限の対策、座標の直し、IMEの直しが入っていない）。Stackがcredentialのfileのmodeを`sb`と`sb-lts`で確かめる。coordinatorが、wire §7.3の表、Protocol Inventory、
  API一覧（`api/23.3.0/`と`api/24.0.0/`）、ホームページ、`/api/scratch/`を直す。F1のcase（tooling）と、Scratch以外のclientの表示を頼む。
  Java、TypeScript、C#は、`2400.0.0`のMcRemoteへつないで確かめてから、tag `v2400.0.0`を打つ（C#は作例の文を直した後。下の
  「最後の候補の照合（2026-11-28〜）」）
- 公開のときに確かめること: Chromeが、GitHubのActionsのartifactのZIPのダウンロードを止めた（上の`2321.2`の節の「ScratchとUnity
  箱庭の人間の試験（2026-11-18〜19）」）。Releaseの下書きで、配布物のダウンロードを確かめる。Unity Webアプリは、12月1日に
  最後の候補へ入れ替えた後、human ownerが`unity-app`と`unity-app-lts`をブラウザで1回開く（下の「名前の替え（2026-11-28）」の
  Stackの第3報）

### 返却の照合（2026-11-20）

- Python：候補`agent/python-2400-rc1@d0aae0092ee44400b44b56087ec7f9eb49ef8dac`、draft PR #17（差分を見るためのもの）。返却
  `handoff-materials/2026-11-19-python-2400-rc1/materials/result_ja.md`（6,503 bytes、
  `9306f02f86eb3dae8e2339dfb4675dece0c2cf33134a34cdf6722e3278d62f85`。knowledge `4187bee`を読んだ）
  - coordinatorがGitHubのAPIで照合した：tag `v2321.1.0`は`09bbda421645235b2433a6c205d528be15a49f34`を指し、候補はその上の
    1 commit。CI `44486884399`（`workflow_dispatch`、Python 3.10〜3.13のtestとbuild-candidateの5 jobとも成功、runnerは
    `ubuntu-24.04`、head_shaは候補）、artifact `14510823109`（383,829 bytes、
    `sha256:5625636a3055b213446a14b8e8853cec3ef53f2701549e0b370311384388678f`、期限2027-02-17）。artifactを取り直して計り、
    wheel `minecraft_remote_api-2400.0.0rc1-py3-none-any.whl`（196,455 bytes、
    `1e54fa253a397ffd4cfef6ba623260386b2414d3543dcbbc1246e1061bf71dc2`）、sdist `minecraft_remote_api-2400.0.0rc1.tar.gz`
    （190,594 bytes、`1ab6f8c5e43bf1eb50d172572462156141ee0f79877f1b0e921c2e838955e426`）、`manifest.json`（674 bytes、
    `4a2c86b5d798ac507044b8a14b249cdff12618f7506e13abb28c3c5f8a37804f`）は返却の表と一致した。wheelのmetadataの版は
    `2400.0.0rc1`、`PROTOCOL`は`24.0.0`
  - 差分：版、lock、READMEとstarterの導入例（既定の接続先は`sb`のまま）、helloで`24.0.0`を申告してmajorの一致で判定する
    こと（合わないときは次の要求を送る前に接続を閉じる）、CIとreleaseのrunnerを`ubuntu-24.04`に固定、test。判定を外すと
    拒否の3 caseが落ちることを担当が見た。全788件が通った。共有fixtureのidentityの検査は`23.2.1`のまま（fixtureのfileは
    変えていない）
  - 版が合わないときの例外（担当がMcRemote `2ccf0b1`の応答を模して確かめた）：表示はどちらの向きも
    `[protocol_mismatch] protocol_mismatch`で、双方の版は`data`にだけ入る。Python `2321.1.0`から`2400`のserverへは
    `data.server` `24.0.0`、`data.client_requires` `23.2.1`。Python `2400.0.0rc1`から`2321.2`のserverへは`23.3.0`と`24.0.0`。
    実機では、11/25からの予行演習で確かめる（`sb-beta`がrc1、`sb`が有料GAMEsの`2321.2.0`の間。`2026-11-21-01`）
  - 決定（2026-11-20）：`2400`のPythonは、この候補のまま（`v2321.1.0`に版とprotocolだけ）にする。`v2321.1.0`の後にmainへ
    入ったもの（PR #13〜#16。一覧は返却の`post-release-main-changes.txt`）と、版が合わないときの例外の文は、つなぎ直しを
    人が試してから、12月12日の`2401`で出す。human ownerがcoordinatorの案を採り、「版が合わないときの例外も。」と足した。
    hub NOTESの2026-11-20の行
  - 公開の手順の案（返却の「公開手順の案」）は、凍結のときに公開の手順の票で決める。TestPyPIを使うかと、PyPI.orgの承認の
    時刻が残っている
- McRemote：候補`release/2400.0.0rc1@d93f5212d189650cd1c7c7fb2aa14c8a73934fc1`、PR #22（`main`へ、open）。返却
  `handoff-materials/2026-11-19-2400-rc1-candidate/materials/RETURN_ja.md`（16,502 bytes、
  `302c4d4abf0c7b25c2651db457f64989c62e4a4129fa23e1f52599132d3a2536`。knowledge `4187bee`を読んだ。票のMcRemoteの節は、その後
  変えていない）。最初の返却はhuman ownerが見直しを頼み、2026-11-20に出し直された
  - coordinatorがGitHubのAPIで照合した：候補は凍結した`2ccf0b1`の上の1 commitで、差分は9 file（`+121 / −26`）。`2ccf0b1`は
    PR #21で`main`の`5fca9f21e2fd2cd1579a350dcba74c85a199e610`になった（treeは同じ）。CI `44524127846`（`workflow_dispatch`、
    3 OS × Java 21／25の6 jobと`ubuntu-24.04`の`build-only`の7 jobとも成功、head_shaは候補）、artifact `14529373048`
    （326,813 bytes、`sha256:ba190fb2f0ec9be9d0e3d2d7590ee6dd086e93081b27511bf36b83e42ef5dc1d`、期限2027-02-17）。artifactを
    取り直して計り、`mc-remote-2400.0.0rc1.jar`（349,793 bytes、
    `9583b7e9db16e3062cfb8ea5be1c7b5330e1df92eaeea1dd7b2fdb77a75d457a`）と`minecraft-targets.json`（`1.21.11`と`26.3`、
    `8e830732decd6bcde13f91eb6c071d062ba6993342a7edb52e6ea543b9e0c361`）は返却と一致した。`source-commit.txt`は候補の全桁、
    `plugin.yml`の版は`2400.0.0rc1`、`PROTOCOL`は`24.0.0`
  - 差分：版、`protocol` `24.0.0`、helloの`server`（`{"name": "McRemote", "version": "2400.0.0rc1"}`。版は`plugin.yml`から
    読む）、Paperの自動の確認に`23.3.0`を断るcase、test。testを先に直して落ちること（16件）と、断る処理を外すと落ちること
    （2件）を担当が見た。Java 21と25で546件、scriptのtest 49件が通った。共有fixtureのfileは変えていない
  - Paperの自動の確認：1.21.11 #132と26.3 #244で、通常の9項目と再起動の後の4項目がPASS。CIのJARで行った。記録は
    `mc-remote-verification-1.21.11.json`（63,255 bytes、`aa4d4807dff3d90295363edcd592a6dfc3ac0cd1ce86fb47a6cb1115e868fb2e`）と
    `mc-remote-verification-26.3.json`（63,234 bytes、`979c71adeda625a687fd7040cb11d1e39a359f0d99fe3cf8d6a82df9327337dd`）。
    `23.3.0`を申告したときの応答は、code `-32000`、`protocol_mismatch`、`data.server` `24.0.0`、`data.client_requires`
    `23.3.0`で、wire §7.3と同じ
  - helloの`world_constants`の`y_sea`は、試験の平地のworldで`-64`だった（10月のrc1の記録でも同じ）。`2026-07-30-02`の
    通常世代表の値（`62`）と違う。`2401`でkeyを足すときに決める（hub NOTESの2026-10-23の行）
  - 公開の手順（2026-11-20に決めた）：`2321.2.0`は、`2ccf0b1`に`v2321.2.0`のtagを打ってCIにbuildさせ、JARが凍結の
    `16e927a79ea9b9ae9f1aa544cd5101eb3a6c39228ef9c0da7175853d100703f8`と全桁合えば、それを出す（`v2321.1.0`と同じ形）。
    合わなければ、凍結した5つのfileを下書きに付け、`release.yml`を止めて出す。tagのbuildは11/28〜29の準備で行う。凍結の
    ときの検証の記録は、中身を変えずに`mc-remote-verification-*.json`の名前で付ける。human ownerが返却の基本の経路を採った。
    12月1日の順（`v2321.2.0`、次に`v2400.0.0`、最後にLatestが`v2400.0.0`であることを確かめる）は返却の案のまま
- Scratchとtooling：Scratchの候補`agent/scratch-2400-rc1@0ae8af418d095bac734f37bfca35804810ec1cae`、PR #40（`develop`へ、open）。
  toolingの候補`agent/tooling-2400-rc1@541e7b3bd3a5653d4a5d2c48f464805782bad9fb`、PR #14（`37a4e79`の上の1 commit、open）。返却
  `handoff-materials/2026-11-20-scratch-2400-rc1/materials/RETURN_ja.md`（9,862 bytes、
  `b16f6c82484505faa6fc89c92595140511870a7ab7a20b35f5a74d4a0895764b`。knowledge `a3d82a1`を読んだ。票のScratchの節は、その後
  変えていない）。同じ場所に、知らせ方の対応表`NOTIFICATIONS_ja.md`（4,785 bytes、
  `470fdd9c5f4345f1e0437b3cb565e16e265b6cdacd5da78d6fd505125a9b96a2`）と、人間の試験の案`HUMAN_CHECK_ja.md`（2,385 bytes、
  `e3ebe00b2f498cf7ae1420318014bb124d0f6f91ec8d0930c0901b629321f44e`）
  - coordinatorがGitHubのAPIで照合した：Scratchの候補は`develop`の`8895313`の上の7 commitで、搬送票の`671f5b3`を含む。差分は
    24 file（`+1024 / −322`）。PRのCI `44650267324`（10 jobとも成功）と配布物のrun `44650257207`（`workflow_dispatch`、成功）は、
    runnerが`ubuntu-24.04`、head_shaが候補。toolingはCI `44621700308`（成功）、artifact `14578100932`
    （`sha256:c85de11b1fde25378dce4f6dfa055348f5e1749ba4fe5c3be72e4452ca523eaf`）。toolingの差分は、WireScopeのpackageの版
    （`2400.0.0-rc.1`。npmの書き方で、`10-protocol/versioning-design_ja.md` §10.13のとおり）だけ
  - artifact `14590773440`（1,385,397,752 bytes、`sha256:76ff9210e5c2ef099ad2e7e594af087114dca5c4fe758284dcf6de579ed0edb5`、
    期限2027-02-18）をcoordinatorが取り直して計った。13 fileのbytesとSHA-256は、返却の表とCIの`candidate-manifest.json`
    （2,676 bytes、`94a0e2bed7fa8c5a52632c3ba9e5dc8ca6d6ef834b8edb9d2484db1710adc7c3`。返却の写しと同じ）に一致した。Scratch OCIの
    indexは`sha256:a24be219c79d8fa5273bc0a82df0ec94fcc3da3a2114e5577cde5a3f5d7780a9`、Bridgeは
    `sha256:d8b7024475c5d1f6a855e1d8be84c2fec7136d6e992cb8464091ebc63a548aa9`。labelの版はどちらも`v2400.0.0rc1`、revisionは
    Scratchが候補、Bridgeが`541e7b3`。WireScopeのmanifestも`541e7b3`を指す。LANの3つのZIPのsidecarは、`source_commit`が候補、
    `working_tree_dirty`がfalse
  - ブロック一覧：`blocks.json`（88,687 bytes、`759573b6c8d8657c812428dccc3f4397644db4ea944c2723c9934ea07ab93dcb`）は`release`
    `2400.0.0`、`protocol` `24.0.0`、`sourceCommit`が候補の全桁、53 block。`agent/scratch-2400-block-reference@7a4a6db`の同じfileと
    同じbytes。「Unity」の絞り込みは、Unity箱庭の`be17313`と照合した。積み直した`2400`の候補とは、まだ照合していない
  - 直し1〜4と知らせ方：reasonごとの文は`NOTIFICATIONS_ja.md`にあり、`2026-11-20-02`の分け方（miniだけ、上部にも）になって
    いる。未接続の上部の案内は未接続の間の最初のcommandだけ出ること、`zero_direction`ではminiに入力の直し方を出して接続の案内を
    出さないことを、担当がtestで確かめた。`23.3.0`のserverを断るtestは、判定を外すと落ちることを担当が見た
  - 6（前の版の設定の読み替え）：担当は、既にあるtest（`mc-remote/local/launcher.test.mjs`の`first launch opens setup, and saved
    settings open setup followed by the editor with McRemote`）を挙げた。読み替えを外すと落ちることを見るよう、2026-11-20に
    頼んだ（候補のcodeは変えない）
  - 5（`.local`とIPv6）：担当の手元に実機が無く、再現していない。担当の人間の試験の案の6に入っている。Unity箱庭の返却も待つ
  - 実serverでの切断、イベントの取りこぼし、3つのOSの実機は、人間の試験で見る
- Unity箱庭：LTSの候補`feat/ui-polish-monospace-i18n@f7d0f9a8f706d69bdc3791aedfc8b4d80c27f725`、PR #4（`main`へ、open）。rc1の候補
  `release/2400.0.0rc1@1dc3cbd4e7d8bea2611d5257f19e18c365de0f95`、draft PR #5（PR #4のbranchへ）。返却
  `handoff-materials/2026-11-20-unity-2400-and-23212-candidates/materials/RETURN_ja.md`（43,523 bytes、
  `54ee89c2c1afccafb250b02316a1b048ac5627355a0f737b7b4a3e6c8524df52`。knowledge `cafd3b1`を読んだ）。同じ場所に、人間の試験の案
  `HUMAN_TEST_ja.md`（5,543 bytes、`01ffe48c348e9787cb8d83cf40fdddfe1b37a132df25173b63433359c536c8ee`）と、北を向いた画面の画像
  `north_camera_preview.png`（294,391 bytes、`6674f32f2c6393a17edc49dadd548e5614e0a74df42ae25e7f3b8d203aaf5e0f`）
  - coordinatorがGitHubのAPIで照合した：`f7d0f9a`は`be17313`の上の4 commit（13 file、`+1059 / −100`）で、Unity WebのIMEのchatと
    16mの照準のHUD、草の質感と照準のblockの縁取り、鏡像の直しと北を向く最初のカメラ、Dockerfileの版の渡し方（数字の部分を
    `/p:VersionPrefix`、元の文字列を`/p:InformationalVersion`へ渡し、`+<commit>`を付けない）。`1dc3cbd`は`f7d0f9a`の上の1 commitで、
    6 file（`+29 / −29`）は版、helloの`protocol` `24.0.0`、testの期待値だけ。CIは無く、testは担当の手元で行った（.NETの26件、
    Unityのbatchmodeの検証）
  - GHCR：coordinatorがloginせずにRegistry APIで取り、返却と一致した
    | | `candidate-f7d0f9a`（`2321.2.0`） | `candidate-1dc3cbd`（`2400.0.0rc1`） |
    | --- | --- | --- |
    | index | `sha256:b11d435f2cd327d66d1af0a424d130970044eeeb55cb2838ff5ad763e008bfc0` | `sha256:563f55f456eab1aae90cb522b23e34ed7b0d79b4f9c29b8c9b43bb279ecf67a0` |
    | linux/amd64のmanifest | `sha256:13b5b2029ad09d155dece71c3da9de1d85dc46db92cbf620e239848e1ec12e0e` | `sha256:3cec41519df2c5ec4585fa4997c7a9e01e1bf40fdbb4f920138fdc68972c358e` |
    | config | `sha256:78cd65de58f96f2a1c8f00c7fc51fdee412f43c42132d1da425feae91d00815b` | `sha256:15bfcd5be39fb1e99eb7c399b19bd9ac9bb630a9dabc2de892aca81254df9d47` |
  - imageの中：labelは7つで、`revision`はそれぞれのcommitの全桁、`version`は`2321.2.0`と`2400.0.0rc1`、`licenses`は`MIT`。configの
    `User`は`1654`。layerの下の9つは2つのimageで同じ。coordinatorがlayerを取って中を見た：`/app`と`/app/wwwroot`の
    `THIRD-PARTY-NOTICES.txt`は8,661 bytes、`b8473eb944d98f2b38d65353ff163f1c0fd5b21c5049df4bb68c41988f2164e0`（`be17313`と同じ）。
    serverのDLLの版の文字列と、Unity Webの`index.html`の`productVersion`は`2321.2.0`と`2400.0.0rc1`で、`+<commit>`は無い
  - 返却の実測（担当）：helloの`server.version`、`/healthz`、OCIのlabel、Unity Webの4か所が、どちらも版ちょうど。
    `UNITY_SANDBOX_VERSION`が空のときも同じ。rc1へ`23.3.0`を申告すると、`protocol_mismatch`（`data.server` `24.0.0`、
    `data.client_requires` `23.3.0`）で断って切る。判定を外すとtestが落ちることを担当が見た。`catalog_hash`
    （`a4dba7ad80318919f30255f454497563ce6c136e8f0947930b5cf6a94e7d1b23`）と、応える20のmethodは`be17313`と同じ。Scratchの
    「Unity」の絞り込み（上のScratchとtooling）は`be17313`と照合したもので、methodが同じなのでそのまま使える
  - 座標の見え方：北を向くと右が東、東を向くと右が南、南を向くと右が西、西を向くと右が北。最初のカメラは区画8の南から北を向く
    （yaw `-180`、pitch `8`）。4方位のyawと向きのベクトルはMcRemoteと同じ値（wire §5）。Zの反転を外すとUnityのbatchmodeの検証が
    落ちることを担当が見た。票の外で入れた3×3の区画のボタンの順、淡い緑の補助線、区画のラベルの向きは、human ownerと相談して
    決めた（返却）
  - IME：human ownerがUbuntu＋Chrome、Windows＋Chrome／Edge、macOS＋Chrome／Safari、iPadOS＋Safari／Chromeで確かめた。とても
    古いiPhoneのSafariは、WebAssemblyの機能が足りず開かない
  - Scratchの節の5（Unity Webのhostと、Bridgeがつないだhostの違い）：Unity箱庭のserverは、`pairing_id`とcodeだけで照らし、
    hostを見ない（担当のtest）。`.local`とIPv6で届かなかったのは、名前の引き方かLANのIPv6の届き方だと担当は推している。
    確かめたのは、serverがhostを見ないことまで
  - 上限（票の「外へ開けるときの上限」）：TCPの接続の数（送り元ごと、全体）、helloの前に待つ時間、`auth.pairBegin`の回数、
    承認を待つcodeの数、1行の長さに上限が無い。待つcodeの記録の一部は、pollされないと消えない。Unity Webの`/ws/sync`の受け取る
    長さにも上限が無い。足したものは無い（担当がhuman ownerと相談し、今回は棚卸しだけ）
  - 決定（2026-11-20、`2026-11-20-04`）：この2つのdigestを公開VPSで動かし、docker側の対策と見張りを用意してTCPを外へ開ける。
    数日のうちに、上限の対策を入れた版へ替える。凍結は、その版で照合する
- Stack（公開VPSのUnity箱庭のport）：PR #92（head `27eb7be644b6bb0021836546527f9ef38283e604`、2026-11-20に`main`へmerge、
  `2a0a3d0b4630ea55a563fbb07b27c8eea49d96cc`）。返却`handoff-materials/2026-11-20-unity-sandbox-tcp-ports/materials/RETURN_ja.md`
  （16,205 bytes、`48d57b13043e23b39195dede0976c146480828e9e58a109396e7c679f43639f4`。knowledge `ce1517a`を読んだ）と`result.json`
  （6,854 bytes、`924aafb06e96621beeb6e64f3aef7a3ffc46d17a3369fd850fffbddd0c1bfb97`）。2026-11-21に、coordinatorが頼んだ直しを入れた版
  - coordinatorがGitHubのAPIで照合した：9 file。Unity箱庭の2つのcontainerに、memory 512MB（swap無し）、CPU 0.5、process 256、
    開けるfile 1024、`restart: unless-stopped`、logは10MBを3つまで。外のport（`25585`、`25586`）を、中の`25575`へつなぐ。Unity箱庭の
    portが、Minecraft、80、443、Geyserのportとぶつかると拒む。CIは無く、testは担当の手元で702件
  - 動かしたdigestは、上のUnity箱庭の2つと全桁同じ（返却）。`candidate-be17313`は12月1日まで残す。どちらのcontainerも中では
    `25575`で待つので、LTSのBridge（`v2321.0.0`）の共通のportのままでつながる
  - 外からのhello（返却）：LTSは`23.3.0`、rc1は`24.0.0`で、認証の前は`auth_required`。rc1は`23.3.0`を`protocol_mismatch`で断る。
    ペアリングの後のhelloの`server.version`は`2321.2.0`と`2400.0.0rc1`、`world_constants`の`y_sea`は`62`
  - 送り元ごとの接続の数を、hostのfirewallで絞った（2026-11-21から）。中身はprivate opsにある
  - 見張り：1分ごとに記録する（送り元のaddressは残さず、数だけ）。2026-11-21 03:55〜04:37（JST）の43回で、再起動、memoryが
    足りずに落とされたこと、helloの失敗は0。Unity箱庭のmemoryは最大62.6MiBと55.1MiB
  - Scratchの接続先の一覧：今の`scratch-beta`（`2321.1.0`）は、一覧の`unity`（rc1）に断られる（human ownerが画面で見た）。
    11/25〜30は、`scratch`の組が`sb`と`unity-sb-lts`（`sb-beta`を外す）、`scratch-beta`の組が`sb-beta`と`unity-sb`（`sb`を外す）。
    12月1日からは、`scratch`が`sb`と`unity-sb`、`scratch-lts`が`sb-lts`と`unity-sb-lts`、`scratch-beta`が`2400`の系列だけ
    （`2026-11-19-02`③。Stackの票の「すること」の1の答え）
  - 残り：普通の操作の確かめ。自己攻撃は2026-11-24に済んだ（下の「Stackの返却の照合（2026-11-21〜24）」）

### 返却の照合（2026-11-21、Java、TypeScript、C#）

- 3つとも、knowledge `fd47fbe`を読んだ。票の「全componentで共通」と「Java、TypeScript、C#（Client Library）」の節は、その後
  変えていない（その後に変えたのはMcRemoteの節だけ）。3つとも、CIのartifactと配布物は無い（票のとおり、registryにもReleaseにも
  出さない）。tagはまだ打っていない。`sb-beta`のrc1へつないだ結果は、11/25の後に追補する（12月1日の公開を止める条件にしない）
- coordinatorがGitHubのAPIで照合した。3つとも、draft PR #6（open）のheadは返却の候補で、baseは今の`main`。候補は`main`の上の
  1 commit。CIのrunnerは`ubuntu-24.04`で、head_shaは候補

  | component | 候補 | base（`main`） | CI | 差分 |
  | --- | --- | --- | --- | --- |
  | Java | `agent/java-2400-candidate-20261121@1300c4e753d7878115862663227a0eb13105b78c` | `51d35027ed437924045c4dff64bf560323af6dad` | PR `44848089571`（JDK 21と25）成功 | 14 file、`+96 / −52` |
  | TypeScript | `agent/typescript-2400-candidate@7b0e94ec565e92c73957769c08fef1144c03f33a` | `0344731cc793fa87f68e4e5c1b5c7b655f233f82` | push `44847962657`、PR `44848192591`とも成功 | 8 file、`+108 / −31` |
  | C# | `agent/csharp-2400@870c2ae2e872cb288dff7fee0020e444601f4208` | `0f9f12d41376d78b92e51700b395dde50ee56de9` | push `44847684773`、PR `44847819670`とも成功 | 13 file、`+163 / −33` |

- 差分で見たもの：申告する`protocol`は3つとも`24.0.0`（前は、Javaが`23.0.0`、TypeScriptとC#が`23.2.1`）。版`2400.0.0`は、
  Javaが`build.gradle.kts`とJARの`Implementation-Version`、TypeScriptが`package.json`、C#が`csproj`。断る処理を外すと、断る
  testが落ちることを担当が見た（Java 3件、C# 3件、TypeScript 1件）。通ったtestは、Java 162件（JDK 21と25）、TypeScript 91件、
  C# 99件（担当の申告）
- 一緒に入れたもの（hub NOTES 2026-11-13の行）
  - C#：応答待ちの上限を、待っている要求の最短でなく最長にした（`2026-11-13-01`）。作例`examples/FirstBlock`（「.NETコンソール
    で始める」）と、その説明を改めた
  - TypeScript：同じことをtestで確かめた（200 msと500 msを重ね、500 msで閉じる）。keepaliveの最初のprobeまでを30秒から3分にし
    （`2026-11-13-02`）、「Linuxの既定で約12分」のコメントを直した。無応答のときは約3分10秒で切れる（担当の計算）
- helloの`server`（`2026-11-14-03`②の`{"name", "version"}`）：Javaは、`HelloResult.server()`に「name version」の文字列で入れる。
  TypeScriptは、公開の型を`string`から`{ name, version }`か`string`（省略もある）に変えた。TypeScriptの利用者から見える型の
  変更。C#は、最初の返却に`server`の扱いを書いていなかった。coordinatorが聞き、追補（2026-11-21）：候補`870c2ae`で、helloの
  応答に`server`（`{"name": "McRemote", "version": "2400.0.0rc1"}`）が入っていてもつながる。手元の模擬のTCPのserverにこの応答を
  返させ、`FirstBlock`でpairing、hello、`setBlock`、`getBlock`が通り、`SERVER_VERSION=2400.0.0rc1`と表示した。自動のtestは
  足していない。PR #6は変えていない（coordinatorがheadを見た）
- Javaのpush CI `44847917031`は、JDK 21のBuildで落ちた（Maven Centralで`com.fasterxml.jackson.core:jackson-databind:2.21.4`が
  見つからなかった）。coordinatorが2026-11-21に見ると、そのPOMはHTTP 200で取れる。同じcommitのPR CIは通った
- Javaの返却のJAR（`minecraft-remote-client-2400.0.0.jar`など3つ）は、担当の手元のbuild。CIのartifactが無いので、取り直して
  計れない。配布しないので、照合の対象にしない
- 気づいたこと：Javaは、JARの`Implementation-Version`が無いときの版を、`ClientIdentity`に`2400.0.0`と書いている。版を上げる
  ときは、`build.gradle.kts`と合わせて2か所を変える
- 残り：11/25に、coordinatorが3つの担当へ`sb-beta`の接続先を渡し、pairingを承認する人と試験の場所をhuman ownerと決める
  - 2026-11-28：coordinatorが行っていなかった。12月1日の後に、`2400.0.0`のMcRemoteへつないで確かめると改めた（下の「最後の
    候補の照合（2026-11-28〜）」）

### Stackの返却の照合（2026-11-21〜24）

- 返却は3つで、どれも`mc-remote-stack`の`handoff-materials/`の下にある。coordinatorがサイズとSHA-256を計り、返却に書かれた
  値と全桁同じだった

  | 返却 | 読んだknowledge | `materials/RETURN_ja.md` | `materials/result.json` |
  | --- | --- | --- | --- |
  | `2026-11-21-stack-early-return` | `873f3f5` | 12,259 bytes、`1354b57438688f02c4f1ca5a47504439294c2bd6b14e923b59742eb9c4a734c4` | 4,287 bytes、`54d0a53414756f9ea55ae2edf27a80fadf4394d79e9e3ba4a88199a59c6af2e9` |
  | `2026-11-23-vps-server-21-stage2-return` | `0aa39fe`（返却を作った時の`5528677`でも、票は同じ） | 7,586 bytes、`e0b0ee99f753a42912341d4bbca7448a8e2b4e4b6ab56f3184b4905ad3001b73` | 3,325 bytes、`e525734579d3a07053e9eabfadaa8270523a8a862a6569554747c6eedd302d61` |
  | `2026-11-24-unity-sandbox-self-attack-addendum` | `5528677` | 12,981 bytes、`dbab83f453518468c9134c4202f73bd25ead689e90da042d0ed763a89578a2a0` | 5,550 bytes、`4c0c152267c2c83dc04f0be07ea1e4bcbe858a1c38488187f7042d0305b1dceb` |

- Geyser：公開VPSの`sb`の`Geyser-Spigot.jar`（2.12.1-b1305）は、containerの中の2か所とも52,219,091 bytesで、公式のSHA-256と
  全桁同じだった（2026-11-21、Stackが計った）。doctorは全部PASS
- ViaVersion：今の`sb`の`block-versions`に4つを入れて起動し直し、起動のlogから警告が消えた（前後のlogは返却にある）。
  ViaVersionは正式版の5.12.2のまま
- 配布の既定：`mcrctl`が作るconfigには入れず、`examples/peripheral-plugins/`の雛形（9つのpluginのホームページとダウンロード
  ページ、`block-versions`の抜き書き）と、公開の準備の手順書に入れた（PR #93）。human ownerの指示による（human owner
  2026-11-24「examples/の雛形と手順書に入れるのは、私の指示。」）
- PR #93：coordinatorがGitHubのAPIで照合した。head `be47b2ccae51927652efdbab788cf1845673e9bb`、base
  `2a0a3d0b4630ea55a563fbb07b27c8eea49d96cc`、2026-11-22に`main`へmerge（`41d42682f1b42ba8e479c78b45a1a0fda75ca025`）。27 file、
  `+4,411 / −279`。CIは無く、testは担当の手元で733件（mergeの前のhead）
  - GAMEsのTCP 25575へは、DNSの切り替えだけではつながらなかった。VPSの中では`sb`の名前がMinecraftのcontainerを指し、Bridgeは
    外へ出られない。外の接続先を、その名前から外し、外へ出るnetworkをBridgeに足した
  - 2つの系列のWeb（`scratch-lts`、`bridge-lts`、`wirescope-lts`）を同じVPSに並べる。doctorは、外の接続先へhelloを送り、
    `auth_required`が返ることを確かめる
  - 実機にはまだ入れていない
- PR #91（private opsのガイド）：返却のcommitは`836182296a0cea44dfc6eff45374a99f85965e6c`。2026-11-24に`main`を取り込むcommit
  （`512a27ad2e5c0674856d2ce228c80b05a788b228`）を載せて、`main`へmergeされた（`2d9df8c50292a55e1b71918d6ff29d2e9116cc88`。
  coordinatorがGitHubで見た）。8 file、`+196 / −1`
- off-hostのbackup：VPSの中のServerBackupのZIPは作られているが、外へ送るsystemdの設定が10月のセットのままで止まっていた
  （`status=226/NAMESPACE`）。human ownerが対処する（2026-11-24）
- `2321.1`の片付け：human ownerがStackへ指示した（2026-11-24。hub NOTESの行）
- Unity箱庭の見張り（2026-11-21 04:46〜11-24 12:17、JST、4,773回）：意図した試験での1回のほかは、再起動、memoryが足りずに
  落とされたこと、helloの失敗は0。2026-11-21 05:31〜23:34は、human ownerの判断で外からのTCPを閉じた。その間に外から
  `25585`へ127 packet、`25586`へ1 packetが来て、捨てた。23:35から、送り元ごとに32本までで開けている
- 自己攻撃（2026-11-24。送り先は`unity-sb`の`25586`と`/ws/sync`だけ）

  | 試験 | 起きたこと |
  | --- | --- |
  | 1つの送り元から40本つなぐ | 32本までつながり、残りはhostのfirewallで捨てた |
  | firewallを一時的に開け、1,100本つなぐ | 開けるfileの上限1024に当たり、containerが1回起動し直して戻った |
  | `auth.pairBegin`を5,000回 | 全部受け付けた（毎秒731回）。memoryは3.4MiB増えた |
  | 改行の無い行をTCPで送り続ける | 65.0MiBで切られた。memoryは一時329.3MiB（上限512MiB） |
  | `/ws/sync`へ巨大なframe | 64MiBまでは受け取った。256MiBは、138.5MiBで切られた |

  - どの試験でも、ほかの4つのcontainer（`unity-sandbox-lts`、`minecraft`、`caddy`、`bridge`）は、起動し直さず、memoryで落と
    されなかった。試験の後、doctorは全部PASS
  - 残る弱いところ（Stackの評価）：送り元を分けて1,000本ほどつながれると、containerが起動し直して全員のペアリングが消える。
    `auth.pairBegin`に上限が無い。巨大な入力を並べて送られると、512MiBを越えうる。上限の対策を入れた版へ替える理由を、
    実測で裏付けた
- 11/25からの公開VPSのworld：`sb-beta`のrc1は、新しいworldで始める。pluginの設定は引き継ぐ（human owner 2026-11-24）。
  Stackの票に足した
- `scratch`の組の一覧の`sb-beta`：11/25〜30は外す（上の「返却の照合（2026-11-20）」で決めたとおり。`2026-11-19-02`③）。
  human ownerが、つながらない接続先を載せる価値を考えた（2026-11-24）。Scratch担当に聞くと、元へ戻しても壊れないが、今の画面では
  理由が伝わりきらない（hub NOTESの行）。human owner 2026-11-24「現状を見ると外したほうが良さそう。」
- 残り（Stack）：11/25のrc1のpresetと実機への適用、Paperとpluginの最新版（版、SHA-256、取ったページ、注意書き、起動のlog）、
  Bridgeの設定、doctor（`sb`、`sb-lts`、`sb-beta`）、`session-only/`のmode。12月1日のpresetとlock、検証機での通し
  （11/28〜29）、12月1日の手順と戻し方。実際のブラウザとWireScopeでの確かめ。Stackは、exact setの凍結と指示を待っている

### Unity箱庭の上限の対策版の照合（2026-11-24）

- 返却：`handoff-materials/2026-11-22-unity-2400-and-23212-limits/materials/RETURN_ja.md`（30,440 bytes、
  `929b31dc1b73f078c4f75f657c04a80c677886ec5ce147f4b953823660422fb8`）と、人間の試験の案`HUMAN_TEST_ja.md`（5,452 bytes、
  `823d630bde1c9d131ab0cefb5dd2c0a94a147ef3248a4360fc41bc4827f7b45a`）。2026-11-22に作り、knowledge `0aa39fe`を読んだ。2026-11-24に、
  `97c844b`まで票に差分が無いことを担当が確かめ、確定搬送票と一緒に渡された
- coordinatorがGitHubのAPIで照合した
  - LTS：`feat/ui-polish-monospace-i18n@1594805a047f6023f7e8724b4d1724fdaa009bdb`、PR #4（`main`へ、open）。`f7d0f9a`の上の1 commitで、
    9 file（`+1386 / −56`）。`unity/`は変えていない
  - rc1：`release/2400.0.0rc1@6ce475ef64155268037c8e13f063b7151aac6134`、draft PR #5（PR #4のbranchへ）。`1594805`の上の1 commitで、
    6 file（`+29 / −29`）は版、helloの`protocol` `24.0.0`、testの期待値だけ
  - CIは無く、testは担当の手元で行った（.NETの37件）
- GHCR：coordinatorがloginせずにRegistry APIで取り、返却と一致した

  | | `candidate-1594805`（`2321.2.0`） | `candidate-6ce475e`（`2400.0.0rc1`） |
  | --- | --- | --- |
  | index | `sha256:9bd2ec444d5cea362729bacbea4d1b8ccd6905b169a467aaa57cdb4b4d05e24a` | `sha256:e39109f0e3ff6bbc9ef2a0f4fb6048735817fa250a5226b404430ace52101097` |
  | linux/amd64のmanifest | `sha256:dc11448df2c8ee9654a7dc07cddc5286aa8829481f7d1d9bd2329f97708d7104` | `sha256:9d0016120bd2d6cbd934fbda2f2fa1051f68954f2da1a91a4e4aed1981e89490` |
  | attestation | `sha256:fc3ee31ea3b733806e01d82a3c62c30080c3364d01e86b2e57a76eb7e82ad0b4` | `sha256:55d10a650c764b2f484b1686347e4e5251223a4df22a7175292b4923c0bc701e` |
  | config | `sha256:ee8f5d54262bef5cb6cd2a093234308313fdbaf2e6b6739fae2faeacf3e63bf9` | `sha256:14c745017a472f3f8b0f5f88aae3d2e7697dbdbe661665820c68a94778d56327` |

  - labelの`revision`はそれぞれのcommitの全桁、`version`は`2321.2.0`と`2400.0.0rc1`。configの`User`は`1654`。前の
    `candidate-be17313`、`candidate-f7d0f9a`、`candidate-1dc3cbd`は、indexのdigestが変わらず残っている
- 足した上限（返却の§3。値の正本はUnity箱庭のsource、`2026-11-24-01`③）
  - TCPの接続の数：全体64本、helloの前32本、送り元ごと32本
  - helloの前：何も来ないまま30秒で切る。helloまでの期限は180秒（McRemoteと同じ）
  - `auth.pairBegin`の回数：送り元ごとに60秒で20回、全体で1秒に20回と60秒に120回。承認を待つcodeは128件まで
  - pollされないcodeの記録：期限（120秒）の60秒後に消す。全部で256件まで
  - 1行の長さと、Unity Webの`/ws/sync`の受け取る長さ：どちらも64 KiB
  - helloの後は、何も来なくても切らない。TCP keepalive（60秒、30秒、8回）で、黙って消えたclientを約5分で見つける
  - 当たったときは、応答を返さずに閉じる。`/ws/sync`はWebSocketの`1009`で閉じる。新しいreasonは足していない
- 担当の検証：10の上限を1つずつ外すと、それぞれのtestが落ちることを見た。rc1で`23.3.0`を断る判定を外すと落ちることも見た。
  2つのimageを手元で動かし、版の4か所、helloと`/healthz`、`catalog_hash`、20のmethodが前の返却と同じこと、64 KiBを1 byte
  越える行とframe、21回目の`auth.pairBegin`で切れることを確かめた
- Stackが2026-11-24の自己攻撃で見つけた弱いところ（送り元を分けた1,000本ほどの接続、`auth.pairBegin`の回数、巨大な入力）は、
  全体の接続の数、`auth.pairBegin`の回数、1行と`/ws/sync`の長さで塞がる。公開VPSで確かめるのは、替えた後
- 決定（2026-11-24、`2026-11-24-01`④）：Bridgeを通る利用者は、Unity箱庭のserverから1つの送り元に見え、送り元ごとの上限が全員の
  合計にかかる。公開VPSでは、Scratchから1つのUnity箱庭へ同時に32人まで、`auth.pairBegin`は全員で60秒に20回まで。このまま出す
  （human owner 2026-11-24「A. このまま出す」）。人間の試験の案は、1つの送り元を1人として書いてあり、Bridgeを通る大勢の利用者の
  項目は無い。hub NOTESの行
- 11/25の凍結に入れるUnity箱庭は、この2つ（`2026-11-20-04`③の「凍結は、その版で照合する」）。公開の手順の案（返却の§6）は、
  凍結のときに公開の手順の票で決める
- 次：11月25日に、Stackが公開VPSで替える（human owner 2026-11-24「上限の対策版は明日で良いです。」。Stackの票の「上限の対策版へ
  替える（2026-11-24に足した）」）。人間の試験（担当の案）は、替えた後。
  案に足すこと：Scratchで、ペアリングを始める前に30秒より長く待ったときの動き

### 凍結するexact set（2026-11-25、`2400-set-1`）

human ownerが承認した（2026-11-25「凍結、2400-set-1。」）。coordinatorがまとめた。2026-11-25に、候補のbranchの先頭が下のcommitのままであること、CIの
artifactが残っていること、GHCRのtagが下のdigestを指すことを、GitHubのAPIとloginしないRegistry APIで確かめた。配布物のbytesと
SHA-256は、coordinatorが取り直して計ったもの（上の「返却の照合（2026-11-20）」と「Unity箱庭の上限の対策版の照合（2026-11-24）」）。
protocolは`24.0.0`。同じ時に、LTSのUnity箱庭`2321.2.0`を凍結する。LTSのMcRemote `2321.2.0`は`2321.2-set-1`のまま

- McRemote：`release/2400.0.0rc1@d93f5212d189650cd1c7c7fb2aa14c8a73934fc1`（PR #22、`main`へ、open）。CI `44524127846`、artifact
  `14529373048`（`sha256:ba190fb2f0ec9be9d0e3d2d7590ee6dd086e93081b27511bf36b83e42ef5dc1d`、期限2027-02-17）。
  `mc-remote-2400.0.0rc1.jar` 349,793 bytes `9583b7e9db16e3062cfb8ea5be1c7b5330e1df92eaeea1dd7b2fdb77a75d457a`、`minecraft-targets.json`
  （`1.21.11`と`26.3`）`8e830732decd6bcde13f91eb6c071d062ba6993342a7edb52e6ea543b9e0c361`
- Python：`agent/python-2400-rc1@d0aae0092ee44400b44b56087ec7f9eb49ef8dac`（draft PR #17）。CI `44486884399`、artifact `14510823109`
  （`sha256:5625636a3055b213446a14b8e8853cec3ef53f2701549e0b370311384388678f`、期限2027-02-17）。wheel
  `minecraft_remote_api-2400.0.0rc1-py3-none-any.whl` 196,455 bytes `1e54fa253a397ffd4cfef6ba623260386b2414d3543dcbbc1246e1061bf71dc2`、
  sdist `minecraft_remote_api-2400.0.0rc1.tar.gz` 190,594 bytes `1ab6f8c5e43bf1eb50d172572462156141ee0f79877f1b0e921c2e838955e426`、
  `manifest.json` 674 bytes `4a2c86b5d798ac507044b8a14b249cdff12618f7506e13abb28c3c5f8a37804f`
- Scratch：`agent/scratch-2400-rc1@0ae8af418d095bac734f37bfca35804810ec1cae`（draft PR #40、`develop`へ）。run `44650257207`、artifact
  `14590773440`（`sha256:76ff9210e5c2ef099ad2e7e594af087114dca5c4fe758284dcf6de579ed0edb5`、期限2027-02-18）
  - LANのZIP：Windows 264,584,655 bytes `d49e1bac359d43caa1d2cbd8e31e47dc54cede0923ec7dee25d24821a30f12ea`、macOS 268,936,322 bytes
    `8b1f272835f0e5297fa14e048e8c80f1d60c1267ba1af44d3e5ace227a592834`、Linux 274,192,377 bytes
    `35a576583fc0c61729ec044336d4167f8d448b56339db2031417a0e1baad130b`
  - Scratch OCI index `sha256:a24be219c79d8fa5273bc0a82df0ec94fcc3da3a2114e5577cde5a3f5d7780a9`（`scratch.oci.tar` 330,516,480 bytes
    `cf4b693005d284616fc00a6b37d4d977662b5635e8f231f37ac13bd5c9676172`）、`scratch-gui.tar.gz` 141,185,544 bytes
    `04879de729e04ce13d4ef90d139c49b67ffc14977c35dc60f096739ecd867529`、`contracts.tar.gz` 2,641 bytes
    `ea16b791383b510de93cce8f43c072b5a9c856df7d23217f825af5cda392eb25`（`2321.2-set-1`と同じbytes）
  - candidate manifest 2,676 bytes `94a0e2bed7fa8c5a52632c3ba9e5dc8ca6d6ef834b8edb9d2484db1710adc7c3`。ブロック一覧の`blocks.json`
    88,687 bytes `759573b6c8d8657c812428dccc3f4397644db4ea944c2723c9934ea07ab93dcb`
- tooling：`agent/tooling-2400-rc1@541e7b3bd3a5653d4a5d2c48f464805782bad9fb`（draft PR #14）。CI `44621700308`、artifact `14578100932`
  （`sha256:c85de11b1fde25378dce4f6dfa055348f5e1749ba4fe5c3be72e4452ca523eaf`、期限2027-02-17）。Bridgeのindex
  `sha256:d8b7024475c5d1f6a855e1d8be84c2fec7136d6e992cb8464091ebc63a548aa9`（Scratchのartifactの`bridge.oci.tar` 114,625,024 bytes
  `dcc7360e9362859a9f0a42a6ef2d1e66f021c1ffef04958f65e01d16d64e7161`）、WireScope ZIP 85,269 bytes
  `09a62fc044ccd933614dc6a2cdf5c53b368202d450abd3d66680468b06268a1c`（`2321.2-set-1`と同じbytes）、manifest 2,339 bytes
  `6a2de3d3f4cf9024ffd6d1316347c07a2471eef822262da931ae2314b8709603`
- Unity箱庭（rc1）：`ghcr.io/naohiro2g/mc-remote-unity-sandbox@sha256:e39109f0e3ff6bbc9ef2a0f4fb6048735817fa250a5226b404430ace52101097`
  （tag `candidate-6ce475e`、`release/2400.0.0rc1@6ce475ef64155268037c8e13f063b7151aac6134`、draft PR #5）。linux/amd64のmanifest
  `sha256:9d0016120bd2d6cbd934fbda2f2fa1051f68954f2da1a91a4e4aed1981e89490`、config
  `sha256:14c745017a472f3f8b0f5f88aae3d2e7697dbdbe661665820c68a94778d56327`
- Unity箱庭（LTS `2321.2.0`）：`ghcr.io/naohiro2g/mc-remote-unity-sandbox@sha256:9bd2ec444d5cea362729bacbea4d1b8ccd6905b169a467aaa57cdb4b4d05e24a`
  （tag `candidate-1594805`、`feat/ui-polish-monospace-i18n@1594805a047f6023f7e8724b4d1724fdaa009bdb`、PR #4、`main`へ、open）。
  linux/amd64のmanifest `sha256:dc11448df2c8ee9654a7dc07cddc5286aa8829481f7d1d9bd2329f97708d7104`、config
  `sha256:ee8f5d54262bef5cb6cd2a093234308313fdbaf2e6b6739fae2faeacf3e63bf9`。公開のときは、同じdigestに`v2321.2.0`のtagを足す
  （`2026-11-17-02`）。`2321.2-set-1`の`candidate-be17313`に替わる。2026-11-26：Unity Webが真っ黒になる。作り直したimageへ、
  human ownerの承認で替える（下の「Stackの返却の照合（2026-11-26）」）
  - 2026-11-26に替えた（human owner 2026-11-26「2400-set-1のLTSのUnity箱庭を、candidate-1594805からcandidate-1594805-2…へ
    替えてよい」）：`ghcr.io/naohiro2g/mc-remote-unity-sandbox@sha256:0737c28a1753847d8d1c4218a26561af083886def4457c2e3cd64d84f3c76828`
    （tag `candidate-1594805-2`、同じcommit `1594805a047f6023f7e8724b4d1724fdaa009bdb`）。linux/amd64のmanifest
    `sha256:a47041c28ddb32b20b57e2e4ad453b0eff41c8073dfcfc19d1786b2fa77a5b47`、config
    `sha256:a45ff5582a8d345f4be014c44903561f1fb27b557226287bd19268cdcc4c5e17`。12月1日には、このdigestに`v2321.2.0`のtagを足す。
    照合は下の「McRemote `2321.2.0`と、LTSのUnity箱庭の作り直しの照合（2026-11-26）」
- 範囲の外（12月1日の公開を止める条件にしない）：Java `1300c4e753d7878115862663227a0eb13105b78c`、TypeScript
  `7b0e94ec565e92c73957769c08fef1144c03f33a`、C# `870c2ae2e872cb288dff7fee0020e444601f4208`（上の「返却の照合（2026-11-21、Java、
  TypeScript、C#）」）
- Paper：McRemoteの自動の確認は、1.21.11 #132と26.3 #244で通った。`sb-beta`には、rc1を置くときの最新版を入れる（human owner
  2026-11-21）
- Scratchの6（前の版の設定の読み替え）：2026-11-21に返っていた。担当が候補から取り出した写しで、読み替えだけを外すと、
  そのtestが「settings.jsonを読み取れません: 接続先一覧と既定の接続先を指定してください。」で落ちた（終了コード1）。外さない写しでは
  通った。返却`RETURN_ja.md`は書き足されて10,451 bytes、`616eed0b2d2ed7388663a3a58cf766d275bb42adddac2544d13508ddc4b696d3`。比較の
  log `LEGACY_SETTINGS_ITEM6.log`（2,123 bytes、`8343f5fe10190eaf84cc32c42b527aa2e4c5735ce506b5122968effe88eee7c5`）と、一時の差分
  `LEGACY_SETTINGS_ITEM6.patch`（489 bytes、`97995c110fc9b481dc8c1c864f6b0d04542ff4d31df1c839ee7de533e979f3e6`）。候補のcodeは
  変わっていない
- 公開の依頼：`00-hub/2400-gate-rc1-release-instructions_ja.md`（2026-11-25）。human ownerが決めた（2026-11-25）：11月25日〜30日の
  McRemoteのLatestは`v2321.2.0`（McRemoteの担当の案）。rcの間は既定のbranchを動かさず、tagだけを打つ。Release本文は、rc1は
  出した後にcoordinatorが見て、`v2321.2.0`は案を先に返してhuman ownerが見る
- 人間の試験の票：`00-hub/2400-gate-live-test-instructions_ja.md`（2026-11-25）。`-beta`の組で、11/26〜27に行う

### pre-releaseの照合（2026-11-25）

`00-hub/2400-gate-rc1-release-instructions_ja.md`による。5つとも、knowledge `cb1441f`を読んだ。coordinatorがGitHubのAPIと、loginしない
Registry APIで照合した。5つとも、annotated tag `v2400.0.0rc1`が凍結したcommitを指し、`prerelease=true`、`draft=false`で、Latestは
動いていない。既定のbranchは動かず、PRは開いたまま。assetのbytesとSHA-256（GitHubのdigestと、取り直して計った値）とOCIのindex
digestは、`2400-set-1`と全桁同じ。本文には、票の共通の項目（最新版候補、protocol `24.0.0`、`23.x`とつながらないこと、`-beta`、
feedbackの入口）が入っている

- McRemote：tag object `68d7c3c95e70de0e44e53b6fcd2802611a3fa4d7`。tagのCI `45600673395`（7 job）、`release.yml`のdry run
  `45607332882`と公開`45607855766`は成功。assetは5つ（JAR、`minecraft-targets.json`、検証の記録2つ、`manifest.json`）。
  `manifest.json`（schema v2）1,761 bytes `fa168391b4d38814b9f21240ee6a22f763497f32e85449c2f132ca319f7819b4`は、`release_tag`、
  `source_commit`、JARのbytesとSHA-256、1.21.11 #132と26.3 #244のPASSを持つ。Latestは`v2321.1.0`のまま（`v2321.2.0`はまだ）。
  返却`handoff-materials/2026-11-25-2400-rc1-release/materials/RETURN_ja.md`（4,099 bytes）
- Python：tag object `cc67fa907cf69a846a1820d78435c180e3bef2fe`。run `45606692264`。`manifest.json` 684 bytes
  `6f8b9e748fbc8704ac8d9d4fb330f388a0a4772e9f98dd1de16f19e7f68c2a63`は、候補のものと`release_tag`だけが違う。TestPyPIの2つの
  fileは同じbytesで、yankなし。human ownerがPyPI.orgのjobを承認し、
  [2400.0.0rc1](https://pypi.org/project/minecraft-remote-api/2400.0.0rc1/)のwheelとsdistが同じbytesで、yankなし。版を指定しない
  取得は`2321.1.0`のまま。返却`handoff-materials/2026-11-25-python-2400-rc1-release/materials/release-result_ja.md`（4,868 bytes）
- tooling：tag object `dacd860be79884db9de5d93eb19175555858001a`。assetは3つ。GHCRの`mc-remote-bridge:v2400.0.0rc1`は
  `sha256:d8b7024475c5d1f6a855e1d8be84c2fec7136d6e992cb8464091ebc63a548aa9`
- Scratch：tag object `f859adf147386e58969317e9ea2aa7c86f8702db`。assetは8つ。GHCRの`mc-remote-scratch:v2400.0.0rc1`は
  `sha256:a24be219c79d8fa5273bc0a82df0ec94fcc3da3a2114e5577cde5a3f5d7780a9`。image workflowは公開の間だけ止め、作り直しのrunは
  無い（返却。今は`active`）。`manifest.json`（schema v2）2,105 bytes
  `6a5cb5956768a00162e786c8a0670547cbf57cb77a1e906a8d4841d912fa497a`は、`source_commit`、OCI 2つのdigest、ほかのfileのbytesと
  SHA-256を持つ。`scratch-gui.tar.gz`はassetにあり、manifestには無い（`v2321.1.0`と同じ形）。返却
  `handoff-materials/2026-11-25-scratch-tooling-2400-rc1-release/materials/RETURN_ja.md`（5,552 bytes）
- Unity箱庭：tag object `74111498b630a7fc7e7d5f28bd0852792f433a0b`。assetは無い（票のとおり）。GHCRの`v2400.0.0rc1`は
  `candidate-6ce475e`と同じ`sha256:e39109f0e3ff6bbc9ef2a0f4fb6048735817fa250a5226b404430ace52101097`。`candidate-1594805`は
  変わっていない。Releaseの題を、ほかに合わせて「mc-remote-unity-sandbox 2400.0.0rc1」にする（human owner 2026-11-25）
- 次：Stackが`-beta`の組をrc1にする（Stackの票の「11月25日のrc1の値（2026-11-25に足した）」）

### Stackの返却の照合（2026-11-26）

- 返却：`mc-remote-stack`の`handoff-materials/2026-11-25-beta-rc1-and-unity-limits/`。読んだknowledgeは`776c796`。coordinatorが
  サイズとSHA-256を計り、`SHA256SUMS`と全桁同じだった
  - `materials/RETURN_ja.md`：16,859 bytes、`f00494b430feb1db7ae6fa91d95a57d0f6fd135a95298cf04bc50fa4060acc61`
  - `materials/result.json`：7,844 bytes、`a1162f0b73c75f7fed1cdab5ef5e4ea1d745b4d5129b23e4e8af6f51a0f45c8f`
  - 2026-11-26に、1,100本の試験、見張りのscript、`sb-lts`のmodeを足して作り直された。前の版（16,549 bytes、
    `75078b35cc9ade37691d52c1834bc26c439f820881f3c78eeda3101283ef2b6c`）からの差は、この3つ
- PR #95：coordinatorがGitHubのAPIで見た。open、head `6c84f1ec3d6fdaf83ad9417578227bcbce85d82f`、base
  `d3bf22ade00a09d5bba12b15468c2568baa44392`。`public-web-paper@19`で、`-beta`の組をrc1にする。CIは無く、testは担当の手元で736件
- `-beta`の組：動かしたものの7つ（McRemoteのJAR、Scratch、Bridge、WireScopeの2つ、Unity箱庭の2つ）は、Stackの票の
  「11月25日のrc1の値（2026-11-25に足した）」と「上限の対策版へ替える（2026-11-24に足した）」の値と全桁同じ。`sb-beta`は新しい
  world。前のworldのvolumeは、戻すときのため残している
- `sb`：DNSでGAMEsへ切り替えた。公開VPSでは、Minecraftのcontainerの名前から`sb`を外し、`bridge-lts`が外へ出られるようにした。
  外からのhelloは、`sb`と`sb-lts`が`23.3.0`で`auth_required`。`sb-beta`は`24.0.0`で`auth_required`、`23.3.0`で`protocol_mismatch`
- doctor：`public-beta-2400-20261125`で、替えた直後と自己攻撃の後のどちらも、10行すべてPASS
- Paperとplugin：Paper 26.3 #262と9つのpluginを、票の取り先から入れた（版、SHA-256、取ったページは返却の§4）。起動のlogの
  errorは0。warningは、新しいworldでのMcRemoteのcredentialの初期化、版の宣言の差、確かめの通信だけ。ViaVersionは
  `5.12.4-SNAPSHOT+1136`、ViaBackwardsは`5.12.3-SNAPSHOT+675`で、番号は1つずれるが組として動く（返却）。`block-versions`の警告は0
- McRemoteのcredentialのfileのmode（`sb-beta`、`2026-11-11-03`）：directoryは`700`、fileは`600`
- Unity箱庭の上限の対策版：外からのhelloは、`unity-sb-lts`が`2321.2.0`と`23.3.0`、`unity-sb`が`2400.0.0rc1`と`24.0.0`。
  2026-11-24の5つの自己攻撃を、もう一度行った（送り先は`unity-sb`の`25586`と`/ws/sync`だけ）

  | 試験 | 2026-11-24（対策の前） | 2026-11-26（対策版） |
  | --- | --- | --- |
  | 1つの送り元から40本つなぐ | 32本までつながり、残りはhostのfirewallで捨てた | 同じ |
  | firewallを一時的に開け、1,100本つなぐ | containerが1回起動し直した | 32本だけつながり、残りの1,068本はserverがすぐに閉じた。containerは起動し直さず、memoryは67 MiB |
  | `auth.pairBegin`を続けて送る | 5,000回とも受け付けた | 60秒で20回まで。その後は応答なしで切れた |
  | 改行の無い行をTCPで送り続ける | 65.0MiBで切られた | 80 KiBを送ったところで切られた |
  | `/ws/sync`へ巨大なframe | 64MiBまで受け取った | 64 KiBまで受け取り、1 byte越えると`1009`で閉じた |

  - どの試験でも、ほかの7つのcontainerは起動し直さず、memoryで落とされなかった
  - 見張りのscript（`unity-sandbox-watch`）は、新しいprojectへ向けて入れ、動いている
- Webの接続先の一覧の表示名：今は、`scratch`の組が「安定版」（`sb`）と「Unity箱庭（LTS）」（`unity-sb-lts`）、`scratch-beta`の組が
  「公開ベータ」（`sb-beta`）と「Unity箱庭（最新版）」（`unity-sb`）。12月1日から、`scratch`と`scratch-beta`の組を「マイクラ箱庭
  サーバー」と「Unity箱庭サーバー」、`scratch-lts`の組を「マイクラ箱庭サーバー（LTS）」と「Unity箱庭サーバー（LTS）」にする
  （human owner 2026-11-26）。一覧は接続先を選ぶところなので、`2026-11-25-01`①に合わせて「サーバー」を付ける。11月30日までは
  変えない。Stackの票に足した
- **LTSのUnity箱庭の画面が真っ黒になる**（返却の§2-3）：`unity-sb-lts`（`candidate-1594805`）のUnity Webが、ロゴの後で真っ黒に
  なる。imageの中の`WebGL.data`だけが、`candidate-f7d0f9a`より1,666 bytes小さい。`unity-sb`（`candidate-6ce475e`）は見える。
  coordinatorはdigestとlabelを照合しただけで、このimageのUnity Webを開いて確かめた者はいなかった
  - ペアリングはUnity Webのchatで承認するので、今の`unity-sb-lts`には新しくペアリングできない。`candidate-f7d0f9a`へは戻さない
    （human owner 2026-11-26）。公開は12月1日で、まだ案内していない。戻すと上限の対策も外れる。rc1の人間の試験で`unity-sb-lts`を
    使うのは20だけで、TCPで断られることを見るので、画面は要らない
  - Unity担当が、版を`2321.2.0`のまま作り直す。期限は11月27日（human owner 2026-11-26）。候補の票の「LTSの作り直し
    （2026-11-26に足した）」。返ったら照合し、`2400-set-1`のLTSのUnity箱庭だけを、human ownerの承認で替える。人間の試験の票に
    25を足した
- `sb-lts`のcredentialのfileのmode（`2026-11-11-03`）：確かめられない。有料GAMEsにはSFTPが無く、管理パネルのfile managerにも
  `session-only/`が出ない（返却の§5、human owner）。`sb-beta`のMcRemoteは同じcodeで（版、protocol、helloの`server`だけが違う）、
  `700`と`600`を測った。GAMEsのfile systemで同じかは、直には分からない。McRemoteは、fileを`0600`にできないか読み戻しが合わない
  ときは認証を止め（`2026-11-11-03`⑤）、POSIXのmodeが使えない環境ではINFOを一度出す（⑥）。`sb-lts`では、11月25日の引っ越しの
  後にペアリングが通った。起動のlog（McRemote `v2321.2.0`）に⑥のINFOは無く、credentialのbackendは`sqlite-wal-full`、healthは
  `HEALTHY`だった（human owner 2026-11-26）。McRemoteがfileを`0600`にして読み戻せたことになる。directoryの`0700`は、作るときに
  指定している（①）が、直には見ていない
- 実際のブラウザでのScratchとWireScopeは、人間の試験で見る
- 次：Unity担当がLTSを作り直す。Stackは、検証機での通し（11/28〜29）と、12月1日の手順

### McRemote `2321.2.0`と、LTSのUnity箱庭の作り直しの照合（2026-11-26）

- McRemote `v2321.2.0`（`00-hub/2400-gate-rc1-release-instructions_ja.md`の「`v2321.2.0`（LTS）」。人間の試験の8〜11の後に、
  human ownerが知らせた）
  - 返却：McRemoteの`handoff-materials/2026-11-26-23212-lts-release/`。`materials/RETURN_ja.md` 4,253 bytes
    `8268f44cb10a87cd534f3b241b93a9f697fc0b2e46179f8b82d2c4b8c0db5a37`、`materials/public-assets-verification.json` 2,654 bytes
    `38ee0faa85cd5ec9d5fc946d20b1a25725ccff49bfe93083a3bda92f18248eb4`。読んだknowledgeは、票が`cb1441f`、試験の済みが`31c5ed9`
  - coordinatorがGitHubのAPIで照合した：annotated tag（object `8dad5fb62acbfc070bb3cfd79afba1ad6c447bad`）は
    `2ccf0b1aba6008c314abe6df4d19b6fffb60ff58`を指す。Release「McRemote 2321.2.0 (Minecraft 1.21.11, 26.3)」は、prerelease
    でもdraftでもなく、2026-11-25T21:05:45Z（JSTは11/26 6:05）に出た。Latestは`v2321.2.0`。`main`は`5fca9f2`のまま
  - 経路：tagのCI（run `45699684849`、7 jobとも成功）のJARが凍結値と全桁同じだったので、`release.yml`で出した（dry runは
    `45700536115`、公開は`45701142549`、どちらも成功）
  - assetの5つは、coordinatorが取り直して計り、凍結値と全桁同じ：`mc-remote-2321.2.0.jar` 348,720 bytes
    `16e927a79ea9b9ae9f1aa544cd5101eb3a6c39228ef9c0da7175853d100703f8`、`minecraft-targets.json` 126 bytes
    `8e830732decd6bcde13f91eb6c071d062ba6993342a7edb52e6ea543b9e0c361`、`mc-remote-verification-1.21.11.json` 62,489 bytes
    `0bdb54863290c01245d1e26e79917d73e637c0f327cf2efa8748484446bb2923`、`mc-remote-verification-26.3.json` 62,468 bytes
    `2cde971c76fb6a850082a4715499d2be06ec0207d3ba397d2a20cbeac7c321da`。`manifest.json` 1,755 bytes
    `8fde706918d8d638f6674eabe36d7e5797759a265b2ed61aeded2384e4e24977`は、`release_tag`、`source_commit`、JARのbytesとSHA-256、
    2つの検証の記録を持つ
  - 本文：LTS（`2321`の系列、protocol `23.3.0`）であること、`2321.1.0`からの変更の6つ、feedbackの入口。時期で変わる言い方は
    無い。human ownerが見た（human owner 2026-11-26「McRemoteのRelease本文　見ました。オッケーです。」）。票は「案を先に返し、
    見てから出す」だったが、見たのは出した後
- LTSのUnity箱庭の作り直し（候補の票の「LTSの作り直し（2026-11-26に足した）」）
  - 返却：Unity箱庭の`handoff-materials/2026-11-26-unity-lts-rebuild/`。`materials/RETURN_ja.md` 17,046 bytes
    `f1f453dc9129f29a95da436b654bf5276589a9ac30a42d381db0f8ab121576d6`、`materials/prepush_verify_webgl.md` 10,033 bytes
    `9fcf5f6563a34dce22658ee7ace7aaada2ba5e6340577fd83fe4648a86997d32`。読んだknowledgeは`e70a3ae`
  - 原因（返却）：branchを替えた直後のbatchmodeのbuildで、`unity/Library/`の古いcacheが残り、`WebGL.data`の中から
    `LocalSandboxDemo`のscriptが落ちた。buildは成功で終わった。当時の確かめは`/healthz`、HTTPの200、版までで、browserで開いて
    いなかった
  - 作り直し：新しいcommitは無く、姿勢の直しも入れていない。`unity/Builds/WebGL`と、`unity/Library/`の中（`PackageCache`の
    ほか）を消してから作った
  - coordinatorがloginせずにGHCRで照合し、返却と一致した：index
    `sha256:0737c28a1753847d8d1c4218a26561af083886def4457c2e3cd64d84f3c76828`、linux/amd64のmanifest
    `sha256:a47041c28ddb32b20b57e2e4ad453b0eff41c8073dfcfc19d1786b2fa77a5b47`、attestation
    `sha256:8cbcbfe77dc036146fb4516fc6a02052d416d4671353c820c04d342bd8231923`、config
    `sha256:a45ff5582a8d345f4be014c44903561f1fb27b557226287bd19268cdcc4c5e17`。configの`User`は`1654`。labelの`revision`は
    `1594805`の全桁、`version`は`2321.2.0`、`licenses`は`MIT`。前のtag（`candidate-1594805`、`candidate-6ce475e`、`v2400.0.0rc1`、
    `candidate-f7d0f9a`、`candidate-1dc3cbd`、`candidate-be17313`）は、どれも前と同じdigestを指している
  - coordinatorがlayerから取り出して計った`/app/wwwroot/Build/`：`WebGL.data` 14,208,678 bytes
    `1040cd821ec5a6afc5ca518bbaefe0030e18749e64a372da52fae812ac39fc84`、`WebGL.wasm` 17,257,995 bytes
    `2e2dbe830e8e52b1d7785423e9070315c65d64a87c287ed9de4da9628e35a0f8`（`f7d0f9a`と同じ）。返却と同じ。返却によると、
    `WebGL.data`の中の6つのfileは、`f7d0f9a`と全バイト同じ
  - 担当の確かめ（返却）：.NETのtest 37件、`/healthz`とhello（`2321.2.0`、`23.3.0`）、上限（64 KiBを1 byte越える行とframe、
    21回目の`auth.pairBegin`）。pushの前の2段の確かめ（(a) `WebGL.data`の中に場面のscriptがそろっているか、(b) 通常の窓と
    シークレットウィンドウで開き、描画とペアリングを見る）は、古い`candidate-1594805`で落ち、`candidate-1594805-2`と、作り
    直していない`candidate-6ce475e`で通った
  - 凍結：`2400-set-1`のLTSのUnity箱庭を`candidate-1594805-2`へ替えた（human owner 2026-11-26。上の「凍結するexact set
    （2026-11-25、`2400-set-1`）」）。公開VPSの`unity-sb-lts`は、Stackが替える（Stackの票の「12月1日の一覧の表示名と、LTSの
    Unity箱庭（2026-11-26に足した）」）
  - pushの前の2段の確かめは、次から毎回通す。12月1日の`2400.0.0`の最後のimageも（human owner 2026-11-26「pushの前の2段の確かめ
    追加。」）。候補の票に足し、repoの手順にすることはhub NOTESの行
- 次：Stackが`unity-sb-lts`を替え、human ownerが人間の試験の25で開く

### Stackの`unity-sb-lts`の差し替えの照合（2026-11-26）

- 票：Stackの票の「12月1日の一覧の表示名と、LTSのUnity箱庭（2026-11-26に足した）」
- 返却：Stackの`handoff-materials/2026-11-26-unity-lts-rebuild-swap/`。`materials/RETURN_ja.md` 5,837 bytes
  `b5254e153121c7ad75e24201989b726de0fef9663ef1ab738c3093751573625e`、`materials/result.json` 2,759 bytes
  `d417ff0003c0d53dd7ebd393c1e661f836f79bf98f95e8f485b05669065ac526`。`SHA256SUMS`の3つは合う。読んだknowledgeは`ab004a7`
- 替え方（返却）：オンラインが0人なのを見てから、`sandboxes.toml`の`lts`だけを替えた。planの差分は`unity-sandbox-lts`の`image`と
  lockのlabelだけで、`scratch.json`と`scratch-lts.json`は変わらない。lockは`sha256:442dec691bee39f8d5af87fd00609dc29236dd6bb2101943f7bab30ec8edcd00`
  （前の返却のlockと同じ）から`sha256:e5b6c504047e9f78c61ff18b177d9017325034bf081397a653aa30aa2e5bfc61`へ
- 動かしたdigest（返却）：`unity-sb-lts`（`25585`）は
  `ghcr.io/naohiro2g/mc-remote-unity-sandbox@sha256:0737c28a1753847d8d1c4218a26561af083886def4457c2e3cd64d84f3c76828`で、票と同じ。
  再起動とOOMは無い。`unity-sb`（`25586`）は`sha256:e39109f0e3ff6bbc9ef2a0f4fb6048735817fa250a5226b404430ace52101097`のまま
- 外からのhello（返却）：認証の前は`auth_required`。ペアリングした後のhelloは、`protocol` `23.3.0`、`server`
  `mc-remote-unity-sandbox` `2321.2.0`
- coordinatorが外から取り直した：`https://unity-sb-lts.mc-remote.com/Build/WebGL.data` 14,208,678 bytes
  `1040cd821ec5a6afc5ca518bbaefe0030e18749e64a372da52fae812ac39fc84`で、票の値と、layerから取り出した値と同じ。`WebGL.wasm`、
  `WebGL.framework.js`、`WebGL.loader.js`、`/`のbytesとSHA-256も返却と同じ。`/healthz`は`2321.2.0`、`23.3.0`。`unity-sb`の
  `/healthz`は`2400.0.0rc1`、`24.0.0`のまま
- doctor（返却）：10行ともOK。lockの行は替えた後の`e5b6c504…`
- 変えていないもの（返却）：Webの接続先の表示名は11月30日まで今のまま。前のUnity箱庭のimageは6つとも残っている（戻すときの
  `candidate-1594805`と`candidate-f7d0f9a`を含む）。公開VPSのMcRemoteの`session-only`は`0700`と`0600`のまま
- browserで開いた結果（返却の§5）：ロゴの後に場面とHUDが出て、自動同期（`v2321.2.0`、`接続中 (stream-1)`、地域135件の
  snapshotを受信）が動いた。実施票の25は通った、とある
- 人間の試験の25：human ownerが開き、ペアリングと建築ができた（human owner 2026-11-26「開いて、ペアリング、建築を確認しました」。
  画面は`v2321.2.0`、`接続中 (stream-1)`、置いたブロックの列が見える）。25は済み
- 次：検証機での通し（11/28〜29）も、このimageで行う

### Scratchのブロック一覧と、API一覧（2026-11-26）

- 契機：human ownerが「Scratchブロック一覧は更新するよね？」と聞いた。gateの冒頭の「出した後」には`/api/scratch/`と
  API一覧（`api/23.3.0/`と`api/24.0.0/`）を書いていたが、12月1日のホームページの案と、Stackの票の「coordinatorがすること」に
  入っていなかった（coordinatorの漏れ）。McRemote `2321.2.0`が出た後も、`api/23.3.0/`を作っていなかった。元になるwire §7.3の
  表にも、「McRemoteのreleaseに入った後に移す」とした3つのreasonが、まだ入っていなかった
- coordinatorがGitHubのAPIで見た：Scratchのrc1のtag `v2400.0.0rc1`（`0ae8af4`）の`mc-remote/block-reference/site/`に、
  `2400.0.0`の一覧が無い。入口の`site/blocks.json`は`release` `2321.2.0`、`protocol` `23.2.1`、`sourceCommit` `f9e6625`の全桁
  （88,687 bytes `40c018b78dba77acfaeacbb59e4bc32a5d90ae96b074d1843753e34abde9af1f`）。`2400.0.0`の一覧は、tagより3 commit先の
  `agent/scratch-2400-block-reference@7a4a6db`にあり、`site/2400.0.0/blocks.json`は上の「返却の照合（2026-11-20）」で見たものと
  同じbytes（`759573b6…`）で、`sourceCommit`は`0ae8af4`の全桁。その枝でも、入口は`2321.2.0`のまま。`site/2321.2.0/`もある
  （Scratchの`2321.2.0`は出していない）
- human ownerの判断（2026-11-26「1〜3、それで進めてください」）
  1. Scratchの最後の候補（`2400.0.0`）のcommitに、`site/2400.0.0/`と、`2400.0.0`にした入口を入れてもらう（候補の票の
     「最後の候補のブロック一覧（2026-11-26に足した）」）
  2. 12月1日に、`api/scratch/2400.0.0/`と入口を取り込む。`2321.2.0/`は取り込まない。rc1の間、入口は`2321.1.0`のまま
  3. API一覧の`api/23.3.0/`を今作り、`api/24.0.0/`は12月1日に入れる
- 3でしたこと
  - wire §7.3の表へ、`out_of_bounds`、`build_range_exceeded`、`block_count_limit_exceeded`を移した（導入は`23.3.0`）。
    `build_denied`の行は残し、McRemoteが`2321.2.0`から返さないことを書いた。`protocol_mismatch`と`expected_hello`のcodeの
    移行を、済んだ形に直した。§5の`build_denied`（看板のwrite、落雷、`world.getNearbyEntities`、`world.playSound`の順序）と、
    §7.3の`unloaded_chunk`の説明に、`23.3.0`からのreasonを書き足した。§10のb1の到達点は当時の記録なので変えていない
  - `23.3.0`は版の先頭が`2321`のまま（`2026-11-15-03`②）で、「版が`2321`で始まる公開releaseはこのAPI」と言えない。
    `tools/build-api-reference.py`に、metadataの`applies_to`（当たるreleaseを文で書く）を足した。足したtest 2つが、直す前に
    `artifact_prefix`のKeyErrorで落ちることを見た。直した後、test 10件が通り、`--check`もOK。HEADのwireとmetadataから作り直した
    `api/23.2.1/`の2 fileは、今のfileと同じbytes
  - `10-protocol/api-reference-metadata.json`を`23.3.0`にし、`api/23.3.0/`を作った（32 method、40 reason）。入口の`api/`は
    `23.3.0`へ送る
  - 版の台帳（`00-hub/release-train-notes_ja.md`）の`2321.2`を「公開（McRemote）」、2026-11-26にした
- 残り：「出した後」のうち、Protocol Inventory、F1のcase（tooling）、Scratch以外のclientの表示の依頼
- ホームページの同期（2026-11-26）：11月25〜26日の分（`fd7368e`）と`api/23.3.0/`（`fdfafaf`）を、human ownerが同期した。
  coordinatorが`https://mc-remote.com/`から取り直した`/`、`/releases/`、`/api/`、`/api/23.3.0/`、`/api/23.3.0/api.json`、
  `/api/23.2.1/`は、どれもHTTP 200で、repoと同じbytes

### 人間の試験（2026-11-26〜27）

- 実施票`00-hub/2400-gate-live-test-instructions_ja.md`。human ownerが`-beta`の組と手元のLinux、Windows、macOSで行い、coordinatorが
  番号ごとにその場で案内した。記録は`14-evidence/records/2026-11-27-2400-rc1-live-human_ja.md`（報告ベース）
- 0〜25のうち、14、15、20の3つは一部だけできた。ほかはできた。LANのZIPのSHA-256は、3台とも凍結した値と一致した。25は2026-11-26に済んでいた
  （上の「Stackの`unity-sb-lts`の差し替えの照合（2026-11-26）」）
- 判断が要ったもの4つ（記録の「見つかったこと」の1〜3）
  - 14：送信が途切れた後、最初の操作は「結果を確認できません」で読める。その後の操作は、通知もtimeoutも無く終わらない。停止ボタン
    で止まり、serverが戻ればペアリングし直してつながる
  - 20：版が合わないとき、miniは版を揃える案内を出すが、「接続する」が実行中のまま残る。次の操作で案内が替わり、版の案内が消える
  - 15：前にUnity Webを開いたブラウザでは、最初のカメラが北を向かない位置から歩行で始まり落ちる。新しいブラウザでは票のとおり
  - 22：macOSでiTerm2から起動すると、LANの別の機械へ届かない。ダブルクリックか「ターミナル」で起動し、「このまま開く」を
    済ませれば届く
- coordinatorの推し：延期しない。4つとも停止ボタンかREADMEどおりの起動で戻れ、14と20はserverが落ちる、版が違うという場面。
  `2321`で同じだったかと、15が初期位置の`R`で戻るかは見ていない
- human ownerの判断（2026-11-27）：「12月1日リリースを維持。」
- 見つかったことの行き先（hub NOTES）：14と20は「Minecraftサーバーの再起動の後、Scratchが「接続」の表示のまま…」の行の⑬⑭。
  15とUnity箱庭の細部、macOSのiTerm2、Scratchの設定ページとminiの細部、Chromeの分割表示、wire §6.2のhelloの例は、それぞれ
  2026-11-27の行。Pythonの文は「Pythonの`2401`」の行、世界の保存で位置と向きを戻す案は「お楽しみ要素を計画して出す」の行
- 試験の片付け：手元のUnity箱庭のcontainerはhuman ownerが止める（`--rm`）。macOSの「デベロッパツール」は、human ownerが試験の前の
  状態（「ターミナル」がオフ、iTermは無し）へ戻す

### 名前の替え（2026-11-28）

- claude.aiの確定搬送票3枚から、`2026-11-28-01`（箱庭、参加アプリ、クライアントの3層の呼び方）、`2026-11-28-02`（公開の名前）、
  `2026-11-28-03`（repo）を決めた。「Unity箱庭」を.NET箱庭とUnity Webアプリに分けて呼び、`dotnet-sb`（`25586`）、`dotnet-sb-lts`
  （`25585`）、`unity-app`、`unity-app-lts`でデビューする。旧名の`unity-sb`と`unity-sb-lts`はCNAMEで残す。portとcontainerは変えない
- 判断の期限（11月27日）の後の変更。目標は12月1日のまま、延期なら12月5日（`2026-11-28-02`②）
- 頼んだこと（返事は11月29日中）：Stackは`00-hub/2400-gate-stack-instructions_ja.md`の「12月1日の名前の替え（2026-11-28に足した）」。
  Unity、Scratch、Pythonは`00-hub/2400-gate-candidate-instructions_ja.md`の「名前の替えの確認（2026-11-28に足した。Unity、Scratch、
  Python）」
- 分かれ目（coordinatorの見立て）：imageの中に残る旧名の文字（hub NOTESの行）。最新版の`2400.0.0`は、最後の候補でもともとWebGLと
  imageを作り直すので、その中で替えられれば、最新版のために延期は要らない。LTSの`2321.2.0`（`candidate-1594805-2`）は、替えるなら
  作り直しと照合のし直しになる。2026-11-26に、真っ黒になった版を作り直したばかり。Unity担当の返事を見て、LTSを旧名の文字のまま
  出すか、作り直すか、延期するかを、human ownerが決める
- ホームページ：はじめる（1）と（2）、LTSの説明、版の表の文を、新しい名前で書いて見せる。API一覧の`api/23.3.0/`の「Unity箱庭の
  `2321.2.0`も同じです」（`10-protocol/api-reference-metadata.json`）は、12月1日に`api/24.0.0/`と一緒に直す
- Unityの返却（2026-11-28。Antigravity CLI。knowledge `72f003c`を読んだ。会話に貼られた返却で、fileは無い）：見たのは公開VPSの
  2つのimage。coordinatorがloginなしでGHCRに聞き、`candidate-1594805-2`が
  `sha256:0737c28a1753847d8d1c4218a26561af083886def4457c2e3cd64d84f3c76828`を、`candidate-6ce475e`が
  `sha256:e39109f0e3ff6bbc9ef2a0f4fb6048735817fa250a5226b404430ace52101097`を指したままであることを確かめた。2つのcommitの差は、
  版とhelloの`protocol`だけ
  - 1：Unity Webアプリは、`?ws=`が無ければ、開いたhostの`/ws/sync`へつなぐ。serverは`/ws/sync`のOriginもHostも見ていない。
    新しい名前は、Caddyで通すだけで動く
  - 2：画面に出る旧名は、タブの題「Unity Web Player | Minecraft Remote Unity Sandbox」（productNameから`index.html`に入る）と、
    chatの歓迎文「ようこそ、Unity箱庭へ！ (v…)」「Welcome to Unity Sandbox! (v…)」（WebGLの中）の2か所だけ。`unity-sb`の文字は
    無い。画面に出ないもの：helloの`server.name`、imageのlabel、`index.html`の隠れたfooter
  - 3：最新版の最後の候補で替えるなら、増える手間は5〜10分。LTSを作り直すなら、Unityだけで30〜60分と、照合のし直しとStackの
    差し替え
  - 4：UnityのLANのセットはまだ無い（`2401`以降）
  - 画面に出ない名前の棚卸しと案は、hub NOTESの「参加アプリと箱庭の内部の名前」へ置いた
- 判断（human owner 2026-11-28「1，2，3　オススメでオッケー。」）：`2026-11-28-04`。最新版は最後の候補で2か所を替え、LTSは
  作り直さない。Unityの側に延期の理由は無い。12月1日か12月5日かは、Stack、Scratch、Pythonの返事がそろってから決める。
  Unityへの票は`00-hub/2400-gate-candidate-instructions_ja.md`の「最後の候補で替える旧名の文字（2026-11-28に足した）」
- Scratchの返却（2026-11-28。knowledge `72f003c`を読んだ。会話に貼られた返却で、fileは無い）：見たのはrc1の`v2400.0.0rc1`
  （`0ae8af418d095bac734f37bfca35804810ec1cae`）とLTSの`v2321.1.0`（`57fb7691bb5d9a5895785b200ae78734240ebfa6`）。どちらも、前の照合
  （rc1は`2400`、LTSは`2321.1`）で記録したcommitと同じ
  - 1：`unity-sb`の文字は、どちらの版にも無い。接続先の一覧の名前と表示名は、全部runtime configから来る（LANのセットだけは、
    設定を保存する前の初めの一覧をランチャーが作る）。LTSには「Unity箱庭」も無い。rc1で固定で入っているのは、エラーの文に出す
    serverの名前（helloの`server.name`が`mc-remote-unity-sandbox`かで選ぶ）、LANのセット（設定ページ、初めの一覧の表示名、
    はじめに.htmlとZIPの中の`README_ja.md`）、ブロック一覧（最後の候補で入れる`7a4a6db`の`site/2400.0.0/`にも）
  - 2：表示名だけを替えれば、選択もペアリングのtokenもそのまま。一覧の`id`（形式v2）か`sandbox`（形式v1）を替えると、選択は
    既定の接続先へ戻り、tokenは引き継がれない。Stackの票の「12月1日の名前の替え（2026-11-28に足した）」に足した
  - 3：替えるなら、GUIとLANのセットとブロック一覧を直し、candidateのworkflowを回し直す。OCIとLANのZIP 3つは、最後の候補で
    もともと作り直す
- 判断（human owner 2026-11-28「4,5 オススメでオッケー」）：`2026-11-28-04`③④。Scratchも最後の候補で替え、3つのOSでの人間の
  試験はやり直さない。11/30の最後のgoの前に、human ownerがLinuxで最後のLANのZIPを1回開き、設定ページとはじめに.htmlの文字を
  見る。Scratchへの票は、同じ節の「Scratch」
- Pythonの返却（2026-11-28。knowledge `72f003c`を読んだ。会話に貼られた返却で、fileは無い）：見たのはrc1の`d0aae00`（前の照合で
  記録したcommitと同じ）と`main`の`70be741`。最後の候補はまだ無く、rc1と同じsourceで版だけを変えて作る
  - 1：README、starter、例外の文、同梱のWireScopeを含めて、`unity-sb`、「Unity箱庭」、`25585`、`25586`は無い
  - 今後も残るもの（3層の呼び方とずれる文、昔の名前と互換の名前）は、hub NOTESのPythonの`2401`の行と、「Pythonの古い名前と、
    互換のために残している名前」の行へ置いた
- 判断（human owner 2026-11-28「６，７オッケー」）：`2400`のPythonは、何も替えずに出す
- Stackの第1報（2026-11-28。knowledge `3455f6d`を読んだ。会話に貼られた返却で、fileは無い）：PR #96（`e62896a`、merge
  `63a6817c69a2bb5f3082bd7d65ec5fc3c41b0546`）と#95（`6c84f1e`、merge `aefd4890e268a80108b8686b5176266578241a3f`）。coordinatorが
  GitHubのAPIで、どちらもmergeされ、Stackの`main`が`aefd489`であることを確かめた。手順は`docs/dual-line-and-external-targets-guide_ja.md`
  と`docs/unity-sandbox-deployment-guide_ja.md`
  - DNS：human ownerが2026-11-28に作った。新しい4つの名前はVPSのhostへのCNAME、旧名の`unity-sb`と`unity-sb-lts`は`unity-app`と
    `unity-app-lts`へのCNAME。coordinatorも、6つの名前が同じアドレスに引けることを確かめた
  - Caddy：`unity-app`と旧名の`unity-sb`（LTSも同じ）は同じcontainerへ。`dotnet-sb`と`dotnet-sb-lts`は、ブラウザで開くと
    `unity-app`と`unity-app-lts`へ302で転送する（301にしないのは、ブラウザが覚えて、後でserverとアプリを分けるときの邪魔になる
    から）。containerの名前、公開のport、image、資源の上限は変えない。Stackは、この案を決まる前にStackの`main`へmergeした
    （公開VPSにはまだ入れていない）
  - 接続先の一覧：`scratch`と`scratch-beta`は形式v2（IDがkey）、`scratch-lts`は形式v1（hostがkey）。案は、IDも`dotnet-sb`と
    `dotnet-sb-lts`へ替える
  - doctor：Unity Webアプリ、`/ws/sync`、302の転送を見る3つを足した。testは全部通った。外からのhelloは、`dotnet-sb`と`unity-sb`の
    `25586`、`dotnet-sb-lts`と`unity-sb-lts`の`25585`のどれも`auth_required`で断られた（serverまで届いている）
  - 12月1日の手順で増える時間：約5分（DNS、Caddy、証明書を前もって用意するとき）
  - まだのもの（第2報、11月29日中）：新しい名前の証明書、公開VPSでのdoctor、検証機での12月1日の手順の通し
  - 12月1日の後へ送りたいもの：mcrctlとVPSの道具に残る`unity-sandbox`の名前
- 判断（human owner 2026-11-28「8〜11、オススメでオッケー」）：302の転送を認める。接続先の一覧のIDも`dotnet-sb`と`dotnet-sb-lts`へ
  替える（12月1日は、どの組もペアリングし直しになるので、利用者の手間は増えない）。Stackの中に残る旧名は12月1日の後に回す
  （hub NOTES）。今は延期しない。12月1日か12月5日かは、11/30の最後のgoで、Stackの第2報を見て決める。Stackへの票は
  `00-hub/2400-gate-stack-instructions_ja.md`の「第1報（2026-11-28）で決めたこと」
- 名前の替えの確認は、Stack、Unity、Scratch、Pythonの返事がそろった。残りはStackの第2報
- Stackの第2報（2026-11-28。knowledge `3455f6d`を読んだ。会話に貼られた返却で、fileは無い）：Stackの`main`は`aefd489`のまま
  （coordinatorがGitHubのAPIで見た）。手順の場所は第1報と同じ
  - 検証機での通し（`live-auto`）：`vps-server@22`、`compose@24`、`public-web-paper@19`（最新版は`2400.0.0rc1`）と、LTSの
    `public-web-paper@18`、新しい名前の`unity-sandboxes@3`、外のGAMEsの`sb-lts`。lockは
    `sha256:8b6e41b9449fe7ca35c80501da3c59a67b34e0ecc4802a62618194ea03bd9ec0`。8つのcontainerは本番と同じ形で、検証機の別のserviceと
    ぶつかるMinecraftのportだけを変えた（公開VPSでは要らない）。公開の証明書は取れないので、Caddyの設定を`caddy validate`で
    確かめ、`tls internal`を足した短い間のCaddyを通してHTTPSとWSSを確かめた。通した後、一時のcontainerとvolumeは消した

    | 工程 | 時間 |
    | --- | ---: |
    | `mcrctl resolve` | 0.93秒 |
    | `mcrctl validate` | 1.12秒 |
    | `mcrctl artifact fetch` | 6.40秒 |
    | `mcrctl render` | 1.50秒 |
    | `docker compose pull`（8つ） | 15.44秒 |
    | `docker compose up --detach --wait` | 31.13秒 |
    | 合計 | 56.52秒 |

  - 動かしたimage：coordinatorが照合した。7つはknowledgeの値と全桁同じ（Scratch `a24be219…`とBridge `d8b70244…`は`2400-set-1`、
    `scratch-lts`の`f3bcf6a6…`は`v2321.1.0`、`bridge-lts`の`305d6e38…`は`v2321.0.0`、LTSの.NET箱庭の`0737c28a…`は
    `candidate-1594805-2`、最新版の.NET箱庭の`e39109f0…`はrc1の`candidate-6ce475e`、Minecraftのruntimeの`69b73187…`）。Caddyの
    `caddy:2.11.4-alpine@sha256:98eb57d882ccd5213d1688764db10c1ca2c58a1ca3a6717a3411ad798f7a423a`は、knowledgeに値が無い。Paperは
    26.3 #262（`sb-beta`と同じ）
  - doctor：6つの名前でPASS。`unity-app`と`unity-sb`は`/healthz`の版が`2400.0.0rc1`、`unity-app-lts`と`unity-sb-lts`は`2321.2.0`で、
    どれも`GET /`が200、`/ws/sync`が101。`dotnet-sb`と`dotnet-sb-lts`は、`unity-app`と`unity-app-lts`へ302。LTSの`WebGL.data`は
    14,208,678 bytes `1040cd821ec5a6afc5ca518bbaefe0030e18749e64a372da52fae812ac39fc84`（期待した値）。Bridgeから、両方の系列の
    .NET箱庭とMinecraft（`sb-lts`はGAMEs）へのhelloは、どれも`auth_required`
  - 生成された接続先の一覧：`scratch`は形式v2で、`stable`（「マイクラ箱庭サーバー」）と`dotnet-sb`（「.NET箱庭サーバー」）。
    `scratch-lts`は形式v1で、「マイクラ箱庭サーバー（LTS）」と「.NET箱庭サーバー（LTS）」。表示名とIDは票のとおり
  - McRemoteのcredentialのfileのmodeは`700`と`600`。起動のlogにERRORは無い
  - 12月1日：前もって用意すれば、自動の配備は約1分。名前の替えで増えるのは約5分
  - 確かめられなかったこと：公開VPSでの新しい名前の証明書と、公開VPSでのdoctor（`vps-server@22`をまだ入れていないため）。
    最後の候補での通し（rc1で通した）。`sb-lts`のcredentialのmode（上の「Stackの返却の照合（2026-11-26）」と同じく、直には
    見られない）。実際のブラウザでの操作
  - ずれ：読んだのは`3455f6d`で、「第1報（2026-11-28）で決めたこと」（`aeac334`）より前。作ったものは決めたことと合っている。
    「照合した最後の候補で通す」は読んでいないので、.NET箱庭はrc1のimageで通し、照合済みの`candidate-b28bb5a`は使っていない
  - 第2報にあった、VPSのhostと検証機の名前は書かない
- 判断（human owner 2026-11-28「オッケーです」）：公開VPSへ、新しい名前の部分（`sandboxes.toml`、Caddy、証明書、302の転送）だけを
  先に入れ、公開VPSでdoctorを通す。接続先の一覧は12月1日0時からの手順で替える。検証機での通しは手順と時間の確かめとして受け入れ、
  最後の組を凍結したら、11/30の最後のgoの前に、その組で短くもう一度通す。Stackへの票は`00-hub/2400-gate-stack-instructions_ja.md`の
  「第2報（2026-11-28）で決めたこと」
- Stackの第3報（2026-11-28。会話に貼られた返却で、fileは無い。最初の版はknowledge `3455f6d`を、同じ日に出し直した「前半」の版は
  `82dac3b`を読んだ）：公開VPSの`public-beta-2400-20261125`を、`mcrctl deployment update plan`と`apply`で`vps-server@21`から`@22`
  （`compose@24`、`unity-sandboxes@3`）へ替えた。Stackの`main`は`aefd489`。human ownerの指示で、第2報で決めたことが届く前に入れた
  - 新しい名前は、最新版（`25586`）が`unity-app`、LTS（`25585`）が`unity-app-lts`。旧名の`unity-sb`と`unity-sb-lts`は同じcontainerへ
    通し、`dotnet-sb`と`dotnet-sb-lts`は302で転送する。preset（`public-web-paper@19`）、接続先の一覧（`targets.toml`）、containerの名前、
    外のport、imageのdigestは替えていない
  - 更新の計画は`sha256:8b2ad051c4e375e454cdd21f68fcd05ff7949c915e898e62954e55f9e5b24ab3`、lockは
    `sha256:e5b6c504047e9f78c61ff18b177d9017325034bf081397a653aa30aa2e5bfc61`から
    `sha256:1772ead880d99c40850793ba08c68950bf140318f5d1e995c6123a61d0146373`へ。`apply`は49.88秒
  - 止めて起動し直したもの（出し直した版）：`apply`は、止める、新しい設定を置く、起動して待つ、の順に進むので、8つのcontainer
    （Caddy、Minecraftの`sb-beta`、Scratchの2つ、Bridgeの2つ、.NET箱庭の2つ）をすべて一度止めて起動し直した。止まっていたのは
    49.88秒の間で、volumeはそのまま。image、外のport、containerの名前は替えていない。.NET箱庭のworldはserverのmemoryにあるので、
    はじめからになった（coordinatorが見た`/healthz`の`seq`は両方とも`0`）
  - 作り直した設定のfile：Scratchの2つの一覧とBridgeの接続先は差が無い（表示名とお知らせは12月1日まで今のまま）。Caddyの設定は、
    新しい名前と旧名の通し方と302だけが増えた。`compose.yaml`は、.NET箱庭の2つのcontainerのaliasとlabelだけが変わった
  - doctor（VPSの上）：全項目OK。.NET箱庭の項目は、新しい名前と旧名の4つの`/healthz`、`GET /`、`/ws/sync`、2つの302、TCPの`25585`と
    `25586`を見る（出し直した版）
  - coordinatorが外から確かめた（返却と同じ）：新しい4つの名前の証明書はLet's Encryptで、2026-11-28に出て2027-02-26まで。旧名の
    2つは2026-11-17に出たもののまま。`unity-app`と`unity-sb`は`/healthz`が`2400.0.0rc1`と`24.0.0`、`unity-app-lts`と`unity-sb-lts`は
    `2321.2.0`と`23.3.0`で、4つとも`GET /`が200、`/ws/sync`が101。`dotnet-sb`と`dotnet-sb-lts`は、pathとqueryを付けたまま
    `unity-app`と`unity-app-lts`へ302。LTSの`WebGL.data`は、両方の名前で14,208,678 bytes
    `1040cd821ec5a6afc5ca518bbaefe0030e18749e64a372da52fae812ac39fc84`。6つの名前は同じ1つのアドレスに引ける。外からのhelloは、
    返却では4つとも`auth_required`（coordinatorは試していない）
  - ずれ：12月1日に替える表示名を、どちらの版も「.NET箱庭（最新版）」「.NET箱庭（LTS）」と書いている。票の表は「.NET箱庭サーバー」と
    「.NET箱庭サーバー（LTS）」（第2報の検証機では票のとおり）
  - 見張り（`unity-sandbox-watch`）：最初の版で、Stackが見た古いlogの最後は2026-11-21 04:45（JST）。配備の場所を替えた後の記録は、
    まだ見ていない。出し直した版には書かれていない。見張りは、旧名の`unity-sb`と`unity-sb-lts`の`/healthz`を見ている。止まって
    いないことは、下の「Stackの第4報の見張りの分」で返った
  - 確かめられなかったこと：最後の候補のpresetと、12月1日の一覧の替え（12月1日の手順）。`sb-lts`のcredentialのmode。実際の
    ブラウザでの操作
- 判断（human owner 2026-11-28「１８−２０　オッケー」）：先に入れたことを受け入れる（新しい名前はまだ案内していない）。Stackは、
  止めて起動し直したcontainerを返す（出し直した版で、8つすべてと49.88秒が返った。上の「止めて起動し直したもの」）。見張りが今も記録しているかを、11/30の最後のgoの前に確かめ、止まっていたら12月1日の
  前に戻す。Unity Webアプリは、12月1日に最後の候補へ入れ替えた後、human ownerがブラウザで1回開く（上の「公開のときに確かめる
  こと」）。表示名は票の表に合わせる。Stackへの票は`00-hub/2400-gate-stack-instructions_ja.md`の「第3報（2026-11-28）で
  決めたこと」
- Stackの第4報の見張りの分（2026-11-28、knowledge `36af08c`を読んだ。会話に貼られた返却で、fileは無い）
  - 見張りは止まっていない。rootのcronで1分ごとに記録している。最後の記録は2026-11-28 21:21:01（JST）。今の記録は、
    2026-11-23 19:39:01からの7,303回で、1分ごとの数と合う。送り元の絞りは`guarded`（上限32）、memoryが足りずに止まったことは無く、
    RSTとDROPは0
  - 第3報の「古いlogの最後は2026-11-21 04:45」は、rootのcronを入れる前の、root以外で動かしたときの記録の場所だった。rootの
    cronは別の場所へ書く（上の「Unity箱庭の見張り（2026-11-21 04:46〜11-24 12:17、JST、4,773回）」の続き）
  - `vps-server@22`の後の記録：見張る5つのcontainerは動いていて、memoryで止まったことは無く、再起動は0。起動は2026-11-28
    09:13:36〜37Z。TCPの`25585`と`25586`は、どちらも`auth_required`で応える。`/healthz`は旧名の2つで、`unity-sb-lts`が`2321.2.0`と
    `23.3.0`、`unity-sb`が`2400.0.0rc1`と`24.0.0`
  - coordinatorが外から見た（2026-11-28 12:29Z）：`unity-sb`と`dotnet-sb`、`unity-sb-lts`と`dotnet-sb-lts`の`/healthz`が、それぞれ
    同じ値（版、protocol、`seq`は277と2、`connections`は4と3）
  - 12月1日の表示名は、票のとおりと返った。最後の組での短い通しは、最後の組の値を票に足してから
  - 判断の要るものは無い。11/30の最後のgoの前に確かめる見張りは、済んだ
- Stackの第4報の残り（2026-11-29、knowledge `e7a800e`を読んだ。会話に貼られた返却で、fileは無い）：最後の組`2400-set-2`で、
  検証機で短く通した。PR #97（`agent/public-web-paper-20-2400-final@982222b6af6b20e3edc0c58c256473bd10426857`、baseは`main`の
  `aefd489`、open）で`public-web-paper@20`を足した。StackにCIは無く、担当の手元でpytestとruffが通った
  - coordinatorがGitHubのAPIで照合した：PR #97が変えたのは4 file（presetのcatalogとpolicy、`public-web-paper/20/preset.toml`、
    test）。presetのScratchとBridgeのdigest、McRemoteのJARとWireScopeの2つのSHA-256は、`2400-set-2`と全桁同じ。Minecraftの
    runtime（`69b73187…`）とCaddy（`98eb57d8…`）は第2報と同じ。Paperは26.3 #262（`sb-beta`と同じ。
    `b2d24a0abe99f481b35504b119e35ac721013f59d9c670aa9a4d05814a81617b`）。McRemoteのJARとWireScopeの取り先は、Release
    `v2400.0.0`のURLなので、公開されるまで取れない。検証機では、McRemoteのCIのartifactとtoolingの下書きから同じbytesを前もって
    置き、`mcrctl artifact fetch`がSHA-256を確かめた
  - 通し：`vps-server@22`（`compose@24`、`unity-sandboxes@3`）と`public-web-paper@20`。lockは
    `sha256:92da7d12d1d7a5b4eeb007c21effe11becc35d54dc2e21d0e7406617941561d`。8つのcontainerがhealthyになった。検証機の別の
    serviceとぶつかるMinecraftのportだけを変えた（第2報と同じ）

    | 工程 | 時間 |
    | --- | ---: |
    | `mcrctl resolve` | 0.98秒 |
    | `mcrctl validate` | 1.13秒 |
    | `mcrctl artifact fetch` | 1.45秒 |
    | `mcrctl render` | 1.56秒 |
    | `docker compose pull` | 15.44秒 |
    | `docker compose up -d --wait` | 32.28秒 |
    | 合計 | 52.85秒 |

  - 動かしたもの：8つのcontainerの`RepoDigests`のうち、Scratch、Bridge、最新版の.NET箱庭（`candidate-b28bb5a`）、LTSの.NET箱庭
    （`candidate-1594805-2`）は`2400-set-2`と全桁同じ。`scratch-lts`（`f3bcf6a6…`、GHCRのtagは`v2321.1.0`）、`bridge-lts`
    （`305d6e38…`、`v2321.0.0`）、Minecraftのruntime、Caddyは第2報と全桁同じ。fileは、McRemoteのJAR（containerの中も）とWireScopeの
    2つが`2400-set-2`と、LTSのWireScopeのmanifest（`3dd668a2…`）が`v2321.0.0`と同じ
  - 起動：McRemote `2400.0.0`、認証は有効、credentialのdomainは`HEALTHY`、ERRORの行は0。`session-only`は`700`。helloは`25575`
    （McRemote `2400.0.0`）、`25585`、`25586`のどれも`auth_required`。Scratchの中のruntime configは`schema_version: 2`
  - doctor：全項目がhealthyかcurrent。.NET箱庭の項目は、新しい名前と旧名の4つの`/healthz`、`GET /`、`/ws/sync`、2つの302、TCPの
    `25585`と`25586`。外のGAMEsの`sb-lts`は`auth_required`。`unity-app`と`unity-sb`は`/healthz`が`2400.0.0`と`24.0.0`で、
    `WebGL.data`は14,208,683 bytes `42bc2371…`（最後の候補で照合した値）。`unity-app-lts`と`unity-sb-lts`は`2321.2.0`と`23.3.0`で、
    `WebGL.data`は14,208,678 bytes `1040cd82…`
  - 一覧の表示名：`scratch`と`scratch-beta`は「.NET箱庭サーバー」（`dotnet-sb`）、`scratch-lts`は「.NET箱庭サーバー（LTS）」
    （`dotnet-sb-lts`）で、「（最新版）」は無い（第3報で決めたとおり）。Minecraftの表示名は、この返却には書かれていない
  - 確かめられなかったこと：PR #97のmergeと、公開したReleaseのURLから直に取ること。公開VPSでの12月1日の替え。`sb-lts`の
    credentialのmode（上の「Stackの返却の照合（2026-11-26）」と同じく、直には見られない）。実際のブラウザでの操作（12月1日に
    human ownerが開く）
  - 返却にあった検証機の名前とnetworkのinterfaceの名前は書かない
- 判断（human owner 2026-11-29「29,30オッケーです。」）：12月1日の公開VPSでも、0時の前に、McRemoteのJARとWireScopeの2つを、
  McRemoteのCIのartifact `15261958808`と、toolingのartifact `15263542240`か下書きから取って置いておく（検証機と同じ）。0時に、
  componentの公開を待たずに替えられるため（GHCRへ先に`v2400.0.0`を入れたのと同じ理由。下の「toolingとScratchの最後の候補」の
  判断）。公開の後、ReleaseのURLのfileが同じbytesかを、coordinatorが照合する。PR #97は、11/30のgoの後、12月1日0時の前に
  human ownerがmergeする（12月5日に延ばしても同じPR）。Stackへの票は`00-hub/2400-gate-stack-instructions_ja.md`の
  「第4報（2026-11-29）で決めたこと」

### 最後の候補の照合（2026-11-28〜）

- Python：候補`agent/python-2400-final@4548ecb7d3fb15401417e07b031909c1d35c8da1`、draft PR #18（差分を見るためのもの）。返却
  `handoff-materials/2026-11-28-python-2400-final/materials/result_ja.md`（5,157 bytes、
  `890b2d22d4fca1714acadf333c968d1d1c5e3807c28cb6c0c837c438cb5ae581`。knowledge `3455f6d`を読んだ）
  - coordinatorがGitHubのAPIで照合した：候補は`v2400.0.0rc1`（tag object `cc67fa907cf69a846a1820d78435c180e3bef2fe`、
    `d0aae00`を指す）の上の1 commitで、変えたのは7 fileの版の表記だけ（`2400.0.0rc1`を`2400.0.0`に。`README.md`、
    `docs/python-api-reference_ja.md`、`pyproject.toml`、`starter/README_ja.md`、`tests/test_b8.py`、`tests/test_b9.py`、`uv.lock`）。
    CI `46100915686`（`workflow_dispatch`、Python 3.10〜3.13のtestとbuild-candidateの5 jobとも成功、runnerは`ubuntu-24.04`、
    head_shaは候補）、artifact `15244524705`（383,937 bytes、
    `sha256:78aadedb25438804fc02fd3c2fc33a06f1061f82fb26dbe7d2c89a08e74bc6b0`、期限2027-02-26）。artifactを取り直して計り、返却と
    一致した

    | file | bytes | SHA-256 |
    | --- | ---: | --- |
    | `minecraft_remote_api-2400.0.0-py3-none-any.whl` | 196,387 | `37be1235c606be6c779b480ff28e9e4bca91eb37e1cdfc326774b1a472680ee1` |
    | `minecraft_remote_api-2400.0.0.tar.gz` | 190,582 | `c86f0285220409c77edd820f4936c8b4bf4fdb861ab6d480b6ab57fab75ef1c9` |
    | `manifest.json` | 668 | `c2d782b79161f56f8a9647aa82c29f2e6753bdb9460ba6befc7e8bf4fb6052ef` |

  - 取り直したものの中：wheelの`METADATA`とsdistの`PKG-INFO`は`Version: 2400.0.0`、`mc_remote/minecraft.py`の`PROTOCOL`は
    `24.0.0`。`manifest.json`の`source_commit`は候補、`release_tag`は`null`、同梱のWireScopeは`6447f6e`（tooling `v2321.0.0`）
  - 担当の検証：788 passed。`23.x`の相手を断るtestは、断る処理を外すと落ちることを見た
  - 公開の手順の案：凍結の後、候補に`v2400.0.0`のannotated tagを打ち、Releaseを下書き（pre-releaseにしない）で作る。
    12月1日0時に、Latestとして公開し、`pypi`のenvironmentを承認して、PyPIのfileのSHA-256を確かめる
  - 名前の替え：`2026-11-28-04`のとおり、替えたものは無い
- Unity：候補`release/2400.0.0rc1@b28bb5ae7fff03adf8987310b7db1a1b8b32cfba`、draft PR #5。返却は会話に貼られた確定搬送票（2026-11-28、
  Antigravity CLI、knowledge `3455f6d`を読んだ。fileは無い）
  - coordinatorがGitHubのAPIで照合した：rc1の`6ce475e`の上の1 commitで、変えたのは7 file。版（`2400.0.0rc1`を`2400.0.0`に。
    `Dockerfile`、`VERSION`、`WorldConstants.cs`、serverのtest、`LocalSandboxDemo.cs`、`ProjectSettings.asset`の`bundleVersion`）と、
    `2026-11-28-04`①の文字（`ProjectSettings.asset`のproductName、`DemoLocalization.cs`の日英の歓迎文）だけ
  - coordinatorがloginなしでGHCRに聞いた：`candidate-b28bb5a`のindexは
    `sha256:a34a1b3ff435f6d15ffdda89be3f8ce0022395258e7fabb218b07db1e4500465`、linux/amd64のmanifestは
    `sha256:262918798fe4f73d57905475868831017e9bb4f581dbbd46b954b8b6a8177a17`、configは
    `sha256:37740cbbca3526689f8cbd926ce49f31bb711723aae2a1d8cb32060a9051e5a7`。labelの`revision`は候補の全桁、`version`は`2400.0.0`、
    `licenses`は`MIT`。configの`User`は`1654`。`candidate-6ce475e`と`candidate-1594805-2`は、凍結したdigestを指したまま
  - coordinatorがimageの`/app/wwwroot`の層を取って見た：`index.html`の`<title>`は「Unity Web Player | Minecraft Remote Unity Web App」で、
    「Unity Sandbox」は無い。`WebGL.data`には「ようこそ、.NET箱庭へ！」と「Welcome to the .NET Sandbox!」が1つずつあり、旧名の歓迎文と
    `unity-sb`は無い

    | file | bytes | SHA-256 |
    | --- | ---: | --- |
    | `index.html` | 6,895 | `0779c1bcfa783e26866f33991185e73f4b123e774ade94e00c270be9752c3223` |
    | `Build/WebGL.data` | 14,208,683 | `42bc2371effd9680d969bdce77fa74728f09a6c41ceafbf414e41fd316596da5` |
    | `Build/WebGL.framework.js` | 304,123 | `1571e31206005f6fff58b3d611601e08e1c3cf598da02cd2c4c56eab65a1b090` |
    | `Build/WebGL.loader.js` | 27,914 | `a5c2afe2e132e564ee8e8d0fc7a90f4378562a2cfc7fbdce0df35cda970bdff4` |
    | `Build/WebGL.wasm` | 17,257,995 | `ae272e54ea5cc5c1b2085054fa9b8f4d06e55cbb0d5e58bea2d32e42e77d9d54` |

  - 担当の検証：`dotnet test` 37/37。pushの前の2段の確かめ（(a)はbuildの直後とimageから取り出した後、(b)は通常の窓とシークレット
    ウィンドウ、日本語と英語の4通り）が通り、タブの題と歓迎文を目で見た。非rootで、`/healthz`、hello（`24.0.0`、`2400.0.0`、
    `server.name`は`mc-remote-unity-sandbox`のまま）、`23.3.0`を断ること、上限、loginなしのpull
  - productNameを替えて変わったもの（票の確かめてほしいことの2）：Unityがbrowserに置くcacheの名前
    （`UnityCache_Code2Create_Minecraft Remote Unity Web App`）と、WebGLでは使わないPlayerPrefsの場所。buildのfileの名前と
    `localStorage`のkeyは変わらない。票は「変わるなら、pushの前に知らせる」としていたが、担当はpushの後の返却で知らせた。
    coordinatorの見立て：cacheはoriginごとなので、新しい名前（`unity-app`）では元から空。旧名の`unity-sb`で開いた人が、1回だけ
    buildを取り直す（古いcacheはbrowserに残る）。受け入れてよい。human ownerが受け入れた（2026-11-28「キャッシュの件はオッケー。
    そのimageで。」）
  - Stackの検証機での通し（11/28〜29）には、このdigestを使える
- Java、TypeScript、C#（範囲の外。2026-11-28の確認票。3つとも、knowledge `aeac334`を読んだ。会話に貼られた返却で、fileは無い）
  - coordinatorがGitHubのAPIで照合した：3つとも、PR #6はhuman ownerが2026-11-24に`main`へmergeした。merge commitの1つ目の親は
    11/21の照合のbase、2つ目の親は照合した候補で、treeは候補と全桁同じ。`main`のpush CIは`ubuntu-24.04`で成功。tagもReleaseも0件

    | component | `main`（merge commit） | tree | 候補 | CI |
    | --- | --- | --- | --- | --- |
    | Java | `0a9ec3fff96220c9984f302353a9bf1271b9b4f8`（04:28:32Z） | `efcd7bfde404c060cdb9b630fd741101c2ea791b` | `1300c4e` | push `45326648158`（JDK 21と25） |
    | TypeScript | `a886515784e504184e3e7c562249dcb038fd9b7e`（04:35:12Z） | `132f3e78677f730edee68ac2b5860d5ed10d305d` | `7b0e94e` | push `45327419589` |
    | C# | `7ce6bb25838fdce78abc1c31ea2b972558ac98b7`（04:31:43Z） | `13cfefabac7724ee25f7f8ff540fc0296ae88d9c` | `870c2ae` | push `45327017146` |

  - 担当の検証：手元で、TypeScriptは93件（91がpass、2つのtodoはF1-OP-06とF1-OP-11）、C#は99件が通った。Javaは、旧名
    （`unity-sb`、「Unity箱庭」、「Unity Sandbox」）が無いことを見た。C#は、`examples/FirstBlock/README_ja.md`に「McRemoteまたは
    Unity箱庭」が2か所あると返した
  - `sb-beta`のrc1へつなぐ確かめは、まだ。上の「返却の照合（2026-11-21、Java、TypeScript、C#）」の「残り」を、coordinatorが
    行っていなかった
  - 判断（human owner 2026-11-28「オッケーです」）：tagは`main`のmerge commitに打つ（C#は作例を直したcommit）。実機の確かめは
    12月1日の後に`2400.0.0`のMcRemoteで行い、通ってからtagを打つ。C#は作例の2か所を「.NET箱庭」にし、TypeScriptは旧名を
    探して返す。C#の手元の`handoff-materials/`は、gateを閉じるときに分類する。票は`00-hub/2400-gate-candidate-instructions_ja.md`の
    「tagと実機の確かめ（2026-11-28に足した）」
- McRemote（2026-11-28の確認票。knowledge `aeac334`を読んだ。会話に貼られた返却で、fileは無い）：最後の候補はまだ無い
  - coordinatorがGitHubのAPIで見た：`v2400.0.0rc1`（tag object `68d7c3c95e70de0e44e53b6fcd2802611a3fa4d7`）は`d93f521`を、
    `v2321.2.0`（`8dad5fb62acbfc070bb3cfd79afba1ad6c447bad`）は`2ccf0b1`を指す。PR #22はopen。`main`は`5fca9f2`で、Latestは
    `v2321.2.0`。`v2400.0.0`のtagも、`2400.0.0`のbranchも無い
  - 返却によると、担当の手元の`main`は`082df43`（PR #20のmerge）で、commitしていない変更がある
  - 判断（human owner 2026-11-28「オッケーです」）：すぐに作る。`d93f521`の上に、版だけを変える1 commitを`release/2400.0.0`に
    置く。手元の`main`の変更は入れず、消さない。票は`00-hub/2400-gate-candidate-instructions_ja.md`の「最後の候補（2026-11-28に
    足した）」
- tooling（2026-11-28、Scratch担当の知らせ。会話に貼られた。fileは無い）：最後の候補はまだ無い。票のtoolingの節に、最後の候補を
  足していなかった（coordinatorの漏れ）
  - coordinatorがGitHubのAPIで見た：`v2400.0.0rc1`は`541e7b3`を指す。rc1の差分は、`packages/live/package.json`と
    `package-lock.json`の版（`2400.0.0-rc.1`）の2行だけ。PR #14はdraftでopen、`main`は`62f95f4`（11/17）。`2400.0.0`のbranchと
    tagは無い
  - coordinatorがloginなしでGHCRに聞いた：`mc-remote-bridge:v2400.0.0rc1`のlabelは、`version`が`v2400.0.0rc1`、`revision`が
    `541e7b3`の全桁。`v2321.0.0`では、`version`が`sha-6447f6e8cbfbeeb9d229990b5c4f6e82a5875666`で、`rc`の文字が無かった
  - Scratchの`agent/scratch-2400-final@db0fcc4`（rc1の上の2 commit、11/28）は、`tooling-lock.json`を変えていない。toolingは
    `541e7b3`のまま
  - 判断（human owner 2026-11-28「２１−２３　オッケー」）：toolingも、`541e7b3`の上に版だけを変える1 commitで最後の候補を作る。
    toolingが先に作り、Scratchがその値で`tooling-lock.json`を替えて、最後の候補を作る。返却は2つ一緒でよい。旧名は替えず、
    場所を返す。票は`00-hub/2400-gate-candidate-instructions_ja.md`のtoolingの「最後の候補（2026-11-28に足した）」
- McRemoteの最後の候補：`release/2400.0.0@551014fc307167f598fe2c21975c318e0c4f7b76`、draft PR #23。返却
  `handoff-materials/2026-11-28-2400-final-candidate/materials/RETURN_ja.md`（14,923 bytes、
  `fda044dbe29299aebb7f1b512bda08c080b39998807a2a03b584e3f1a4d34176`。knowledge `82dac3b`を読んだ）
  - coordinatorがGitHubのAPIで照合した：`d93f521`の上の1 commitで、変えたのは3 file（`+4 / −4`）の版の表記だけ（`2400.0.0rc1`を
    `2400.0.0`に。`gradle.properties`の`pluginVersion`、`ProtocolInfoTest.java`、`PreAuthTransportTest.java`の2か所）。CI
    `46143736615`（`workflow_dispatch`、head_shaは候補）は7 jobとも成功。credentialのjobはubuntu-24.04、windows-2025-vs2026、
    macos-26のJava 21と25、`build-only`は`ubuntu-24.04`。`v2400.0.0`のtagとReleaseは無く、`v2400.0.0rc1`、`v2321.2.0`、`main`
    （`5fca9f2`）は動いていない
  - artifact `15261958808`（326,798 bytes、`sha256:7fac0e97eebf1ab42102c74e3999cb3b92129dbf9ebca32d6f0df7b255cd6c4f`、
    期限2027-02-26）をcoordinatorが取り直して計り、返却と一致した。`source-commit.txt`は候補、JARの`plugin.yml`の`version`は
    `2400.0.0`。JARの中に、旧名（`unity-sb`、「Unity箱庭」、「Unity Sandbox」）と`rc1`の文字は無い。検証の記録の2つは、担当の
    手元のfileを計った

    | file | bytes | SHA-256 |
    | --- | ---: | --- |
    | `mc-remote-2400.0.0.jar` | 349,791 | `edd4ea797660af21873e89bc6d69a2281f839c5796c837d1eb01b3111e52b9fc` |
    | `minecraft-targets.json` | 126 | `8e830732decd6bcde13f91eb6c071d062ba6993342a7edb52e6ea543b9e0c361` |
    | `mc-remote-verification-1.21.11.json` | 63,249 | `bbbad89163c0a055a8232a27b605fe4598badc0846ef1b3327567f3c75fa56eb` |
    | `mc-remote-verification-26.3.json` | 63,228 | `0fbd9aac59c44a0aac55b00ba07266822e873deaef5c19f72d625b1ad5418b93` |

  - 担当の検証：Java 21と25で546 tests、SQLiteのprobe 2つ、scriptsのPython 49 tests。`23.x`を断る処理を外すと、17件のうち
    6件が落ちた。Paper 1.21.11 #132と26.3 #244で、CIのJARの自動の確認（full 9、通常の再起動4のassertion）が通った。helloは
    `24.0.0`と`{"name":"McRemote","version":"2400.0.0"}`、`23.3.0`は`protocol_mismatch`で断る
  - 旧名：repo、JAR、Release本文の案のどれにも無い
  - 手元の`main`（`082df43`）のcommitしていない14 fileは、候補に入れず、触っていない。変えたもの2つ（`README.md`、
    `docs/recommended-plugins_ja.md`）と、まだGitに無いもの12（`server-starter/`の一式、`docs/paper-server-guide_ja.md`、
    `mise.toml`、`.gitattributes`、`scripts/test_server_starter.py`）。knowledgeには記録が無い（hub NOTESの「Paper＋プラグイン
    LANパッケージ」（2026-10-13）に関わるものかは、確かめていない）
  - 公開の手順の案：凍結の後、候補にannotated tag `v2400.0.0`を打ち、tagのCIのJARが凍結値と全桁で合うかを見る。合えば、Releaseを
    下書き（pre-releaseにしない）で作って検証の記録2つを付け、`release.yml`をdry runで通す。12月1日0時にLatestとして公開し、
    `release.yml`がJAR、`minecraft-targets.json`、`manifest.json`を付ける。合わなければ、凍結した5つのfileを下書きに付け、
    `release.yml`を止めて出す（rc1と同じ形）
  - 判断（human owner 2026-11-28「24，25もオッケーです。」）：最後の組のMcRemoteを、`551014f`と上のJARにする。照合が済んだcomponentから凍結し、tagと
    Releaseの下書きを先に作ってよい。今はMcRemoteとPython（`4548ecb`）。tagのbuildが凍結値と合うかを、11/30の最後のgoより前に
    知るため。Unityのtagは、票のとおり12月1日。toolingとScratchは、照合が済んだら同じにする。Stackの最後の組の通しで問題が
    見つかったら、打ったtagを作り直す
- C#とTypeScriptの返却（2026-11-28、会話に貼られた。fileは無い）
  - C#（knowledge `82dac3b`を読んだ）：`main`の`0476136d25232cb986581799122bf536bf0558ab`（親は`7ce6bb2`）。変えたのは
    `examples/FirstBlock/README_ja.md`の2行で、「McRemoteまたはUnity箱庭」が「McRemoteまたは.NET箱庭」になった。coordinatorが
    GitHubのAPIで差分を見た。push CI `46137392412`（`build-and-test`、`ubuntu-24.04`）は成功。tagは無い。12月1日の後の実機の
    確かめが通ったら、このcommitにtagを打つ
  - TypeScript（読んだknowledgeのcommitは書かれていない）：追跡している37 fileに、旧名は無い。直しのcommitは無く、`main`は
    `a886515`のまま（coordinatorが見た。tagとReleaseは無い）。tagは`a886515`に打つ
- toolingとScratchの最後の候補（2026-11-28〜29。2つとも、knowledge `36af08c`を読んだ。会話に貼られた1つの返却で、fileは無い）
  - tooling：`agent/tooling-2400-final@1a6bc1a12baff31dd4ac944dad93c8018da763a8`、draft PR #15（`main`へ）。coordinatorがGitHubの
    APIで照合した：`541e7b3`の上の1 commitで、変えたのは`packages/live/package.json`と`package-lock.json`の版（`2400.0.0-rc.1`を
    `2400.0.0`に）だけ。candidate CI `46145513113`（`workflow_dispatch`）とPRのCI `46146068668`は、`ubuntu-24.04`で成功し、
    head_shaは候補。artifact `15263542240`（114,136,878 bytes、
    `sha256:cdb4f5ba598336a9a692ed55192ceebd5d90cb760c26ab9b37fb330fd3dc28d5`、期限2027-02-26）をcoordinatorが取り直して計り、
    4つのfileは返却と一致した

    | file | bytes | SHA-256 |
    | --- | ---: | --- |
    | `wirescope-app.zip` | 85,269 | `09a62fc044ccd933614dc6a2cdf5c53b368202d450abd3d66680468b06268a1c` |
    | `wirescope-app.manifest.json` | 2,339 | `105f61b4d2c8bcac382228541c7067bcd901969574e133212ad65cd4ef537091` |
    | `bridge.oci.tar` | 114,626,048 | `1264bee4ca4c000ba27498e0d6bb804898e495169246d1756790d283967faafa` |
    | `candidate-manifest.json` | 972 | `20c18f5ee94435eef1126061ba36b12170d20b9c3bf016813ace7987b77cc9e0` |

  - 取り直したものの中：WireScopeのZIPはrc1と同じbytesで、版の文字はZIPに入らない。manifestの`source.commit`は候補。Bridgeの
    indexは`sha256:b3aa637036fdb7b95a313d653b77fddd32248e17a5422bc9dba316c8fccdb9c0`（linux/amd64とarm64）。labelの`version`は
    `v2400.0.0`、`revision`は候補、userは`node`。tarの中のjsonのblobに、`rc1`、`rc.1`、`-rc`の文字は無い
  - toolingの担当の検証：402 tests（protocol 215、bridge 42、live 145）。旧名は4か所。「Unity箱庭」が`packages/bridge/README.md`の
    接続先の設定の例、`packages/bridge/test/connection-targets.test.ts`、`schemas/fixtures/connection-targets-v1.json`に、
    `mc-remote-unity-sandbox`が`packages/live/test/server-diagnostics.test.ts`にある。どれも配布物の画面には出ない
  - toolingの公開の手順の案：凍結の後、`1a6bc1a`にannotated tag `v2400.0.0`を打ち、Releaseを下書き（pre-releaseにしない）で作って
    WireScopeのZIPとmanifestなどを付ける。GHCRの`mc-remote-bridge`へ凍結したindexを入れ、`v2400.0.0`のtagを付ける。12月1日0時に
    Latestとして公開する
  - Scratch：`agent/scratch-2400-final@39afe827a9d91f652ca428ecf40f7b31b036c011`、PR #41（`develop`へ）。coordinatorがGitHubのAPIで
    照合した：rc1の`0ae8af4`の上の3 commit（`7d797d3`は版、旧名の文字、ブロック一覧の生成元。`db0fcc4`は`site/`。`39afe82`は
    `tooling-lock.json`だけ）。差分の81 file（`site/2400.0.0/images/`の55を含む）は、票の範囲（版、文字、`site/`、
    `tooling-lock.json`）に入る。`tooling-lock.json`は、toolingの候補のcommit、run、artifactのIDとdigest、Bridgeのdigest、4つのfileを
    全桁で指す。candidate CI `46149067784`と、pushとPRのCI（`46149068104`、`46149073202`、10 jobずつ）は`ubuntu-24.04`で成功し、
    head_shaは候補
  - artifact `15265196017`（1,385,551,745 bytes、`sha256:b56f1e6fa7a54bf9eb358cefbe70d084cef38181c872d6f2ea14fbd54a082221`、
    期限2027-02-26）をcoordinatorが取り直して計り、13 fileは返却と`candidate-manifest.json`（2,664 bytes、
    `c39dde6dd6d678fd55a1e4ffe0a3684b0bd9b45d3add3c47c46f54222845f144`）に一致した。`bridge.oci.tar`とWireScopeの2つは、toolingの
    ものと同じbytes。LANの3つのZIPのsidecarは、`source_commit`が候補、`working_tree_dirty`がfalse

    | file | bytes | SHA-256 |
    | --- | ---: | --- |
    | `scratch.oci.tar` | 330,517,504 | `1d927de8b4c818ae2c78ed4aae1dc11ad39407022dc2d963479f5e4900db6977` |
    | `scratch-gui.tar.gz` | 141,184,071 | `a0333bc42c1d33a3e808f33b48d8df6454014adbc2a2cd5e147b50c605c18265` |
    | `contracts.tar.gz` | 2,641 | `ea16b791383b510de93cce8f43c072b5a9c856df7d23217f825af5cda392eb25` |
    | `mc-remote-scratch-LAN-2400.0.0-windows-x64.zip` | 264,611,929 | `0adbd469b25ff86f2ac52e8ded2b57b250dff8be814af30b667fd71801b927d0` |
    | `mc-remote-scratch-LAN-2400.0.0-macos-arm64.zip` | 268,963,590 | `634f8b00602f693dd19ec3dfedfa22e6d02ed73bbed19222970f278dcd31a2b0` |
    | `mc-remote-scratch-LAN-2400.0.0-linux-x64.zip` | 274,219,646 | `77ed387d82cf2eb31ea95feeeb6d258880452345b7991c637733cd72a573d947` |

  - 取り直したものの中：Scratch OCIのindexは`sha256:6efa2f782cd6e074aaad78890fc0a4d5a8cf6c8d844d04169749e2c39d17ab39`（linux/amd64と
    arm64）。labelの`version`は`v2400.0.0`、`revision`は候補、userは`101`。`rc`の文字は無い。LinuxのLANのZIPの中の文字に、旧名は
    無い。一覧の表示名は「Minecraft」と「.NET箱庭」、設定ページの冒頭は「Minecraftサーバー」と「.NET箱庭サーバー」、portの案内と
    `README_ja.md`は「MinecraftのMcRemote」と「.NET箱庭」で、`2026-11-28-05`のとおりMinecraftの側とそろう。GUIのエラーの文の
    serverの名前は「.NET箱庭」「.NETはこにわ」「.NET sandbox」
  - ブロック一覧（coordinatorがGitHubのAPIで取った）：`site/2400.0.0/blocks.json`と入口の`site/blocks.json`は同じbytes（88,681 bytes、
    `0f4ee8e0922821e857d3ab072bd93f01cb6db4e52e165eed3f0281a50362a2c9`）。`release` `2400.0.0`、`protocol` `24.0.0`、`sourceCommit`は
    `7d797d3`の全桁、53 block。見える文字は「.NET箱庭」で、「Unity箱庭」と「ユニティ」は`index.html`の検索の語にだけ残る。
    `7d797d3`の後の2 commitは`site/`と`tooling-lock.json`だけで、ブロックの定義は変わっていない
  - Scratchの担当の検証：GUIのunit test（590 passed、1 skipped）、`local:test`、`local:lint`、scratch-vmのMcRemoteのtest
  - Scratchの公開の手順の案：凍結の後、candidateのartifactのIDとdigestを設定し、`39afe82`にtag `v2400.0.0`を打って、Releaseを
    下書き（pre-releaseにしない）で作る。12月1日0時に公開すると、imageのworkflowが動いてfileを付ける
  - coordinatorがloginなしでGHCRに聞いた（2026-11-29）：`mc-remote-scratch`と`mc-remote-bridge`の版のtagは`v2400.0.0rc1`までで、
    `v2400.0.0`と`latest`は無い
  - 判断（human owner 2026-11-29「進めて」）：toolingの`1a6bc1a`とScratchの`39afe82`を凍結する。上の25のとおり、tagとReleaseの
    下書きを作ってよい。凍結したBridgeとScratch OCIのindexを、いまGHCRへ`v2400.0.0`のtagで入れる（作り直さない）。Stackが11/30の
    前の通しで12月1日と同じ取り先を使え、12月1日0時にcomponentの公開を待たずに替えられるため。Scratchは、12月1日にReleaseを
    公開したときimageのworkflowが作り直さず、digestが凍結値のままであることを示す。toolingの旧名の4か所は、12月1日には替えない
    （hub NOTESの行）。最後の組は、下の「凍結する最後の組（2026-11-29、`2400-set-2`）」
- human ownerのLinuxでの確かめ（2026-11-29、`2026-11-28-04`④。Scratchの票の「確かめてほしいこと」の3）：coordinatorがartifact
  `15265196017`から取り出したLinuxのZIP（274,219,646 bytes、凍結値と一致）を、human ownerが手元のLinuxで展開して起動した
  - `はじめに.html`：「Unity」は0件、「.NET」は3件（「最初の接続」の初期の一覧、見出し「Minecraftと.NET箱庭を同じPCで使い分ける」、
    portの文）
  - 設定ページ（`mc-remote Scratch 2400.0.0`）：「Unity」は0件。冒頭は「Minecraftサーバーの場合は…。.NET箱庭サーバーの場合は…」、
    一覧は「Minecraft」（127.0.0.1、25575、既定）と「.NET箱庭」（127.0.0.1、25585）、portの案内は「MinecraftのMcRemoteは通常25575、
    .NET箱庭は通常25585です。」
  - 端末：Bridgeは`ws://127.0.0.1:8602`、Scratchは`http://127.0.0.1:8601/editor/?extension=mcremote`、設定ページは
    `http://127.0.0.1:8601/`と出た
  - Scratch：設定の「接続先」のメニューに、「Minecraft」（127.0.0.1:25575）と「.NET箱庭」（127.0.0.1:25585）が並ぶ。WireScope miniは、
    設定先を「Minecraft - minecraft」（表示名と`id`）と出す
  - 気づき（human owner 2026-11-29）は、hub NOTESの「Scratch LANのセットの設定ページと案内の直し」の行。凍結の後なので、`2400.0.0`
    には入れない（coordinatorの案）
- tagとReleaseの下書き（2026-11-29。Python、tooling、Scratchは、knowledge `6222d55`を読んだ。会話に貼られた返却で、fileは無い）：
  coordinatorがGitHubのAPIとloginしないRegistry APIで照合した。tagは3つともannotatedで、凍結したcommitを指す。下書きは
  `draft=true`、`prerelease=false`。付けたfileのbytesとSHA-256は、GitHubのAPIで照合した。3つの本文に、旧名と`rc`の文字は無い

  | component | tag object | 指すcommit | 下書きのRelease ID | 付けたfile |
  | --- | --- | --- | --- | ---: |
  | Python | `f45b74f1a8a1d9a5375d1a71b09d210f23aeae7a` | `4548ecb` | `461689858` | 3 |
  | tooling | `3bda10d4b85bb0afd3d419984c4cc9e45cdaf8c2` | `1a6bc1a` | `461748656` | 3 |
  | Scratch | `6d03ce7fe401f46d2d8e6e2ba9d651965e2f0bff` | `39afe82` | `461748774` | 8 |

  - GHCR：`mc-remote-scratch:v2400.0.0`は`sha256:6efa2f782cd6e074aaad78890fc0a4d5a8cf6c8d844d04169749e2c39d17ab39`、
    `mc-remote-bridge:v2400.0.0`は`sha256:b3aa637036fdb7b95a313d653b77fddd32248e17a5422bc9dba316c8fccdb9c0`で、凍結値と同じ。
    `v2400.0.0rc1`の2つは、前のdigestのまま。coordinatorがStackへ知らせる文を書き、human ownerが渡した（2026-11-29）
  - Python：tagのpushで動くbuildは無い（`ci.yml`にtagのtriggerが無い。返却）。wheelとsdistは凍結値と同じ。`manifest.json`
    （675 bytes、`eb860b0071ac850473cadf09bed9483d4e3b4aeddc18626cf2bf3eb79c1d6d11`）は、凍結した候補のもの（668 bytes）と
    `release_tag`だけが違う（`null`が`"v2400.0.0"`に。coordinatorが取り直して比べた。rc1と同じ）。TestPyPIとPyPIに`2400.0.0`は
    無い（返却）。12月1日0時にLatestとして公開すると`release.yml`が動き、PyPIへ出すjobは`pypi`のenvironmentの承認を待つ
  - tooling：付けた3つ（`wirescope-app.zip`、`wirescope-app.manifest.json`、`bridge.oci.tar`）は凍結値と同じ。toolingでは、
    Releaseの公開で動いたrunが今まで無い（coordinatorが見た）
  - Scratch：付けた8つのうち7つは凍結値と同じ。`manifest.json`（schema v2、2,093 bytes、
    `23b6fd231efe09c2cfe8e6d9fa6c038879c8910d4e3895b745aa848d3184eb04`）は、`release_tag`が`v2400.0.0`、`source_commit`が`39afe82`の
    全桁で、OCIの2つのdigestと6つのfileの値は凍結値と同じ。`scratch-gui.tar.gz`はassetにあり、manifestには無い（rc1と同じ形）
  - Scratchの12月1日0時の手順（返却）：imageのworkflow（`312664341`、`mc-remote-images.yml`。今は`active`）を止め、toolingと
    Scratchの下書きをLatestとして公開し、imageのrunが無いことを見てから戻す。rc1、`2321.1.0`、`2321.0.0`と同じ。Releaseの公開で
    ほかに動くのは「GitHub Actions Debug Info」だけ
  - McRemote（確認票の形の返却。会話に貼られた。knowledge `37beb61`を読んだ。fileは無い）：tag `v2400.0.0`（tag object
    `e8229273b78aa60122c57bbf9dccf398b8bf3e2a`）は`551014f`を指す。tagのpushのCI `46164505161`は7 jobとも成功し、artifact
    `15270344733`の`mc-remote-2400.0.0.jar`は349,791 bytes `edd4ea797660af21873e89bc6d69a2281f839c5796c837d1eb01b3111e52b9fc`で、
    凍結値と同じ（coordinatorが取り直して計った）。`source-commit.txt`は`551014f`の全桁。下書き（Release ID `462037029`、
    `draft=true`、`prerelease=false`）には検証の記録の2つが付き、bytesとSHA-256は凍結値と同じ。本文に旧名と`rc`の文字は無い。
    `release.yml`のdry run `46219291791`（`workflow_dispatch`、`main`の`5fca9f2`、`promote`のjobは`ubuntu-24.04`）は成功。
    `release.yml`は`main`と`551014f`で同じblob（`239e9b26c241cb6e89f18a65cefc03cf5abd10c6`）なので、12月1日の`release:published`でも
    同じworkflowが動く。Latestは`v2321.2.0`のまま。12月1日0時にLatestとして公開すると、`release.yml`がtagのCIのartifactから
    JAR、`minecraft-targets.json`、`manifest.json`を付け、assetは5つになる（rc1、`2321.1.0`と同じ）

### 凍結する最後の組（2026-11-29、`2400-set-2`）

human ownerが承認した（2026-11-28「24，25もオッケーです。」、2026-11-29「進めて」）。coordinatorがまとめた。2026-11-29に、候補の
branchの先頭が下のcommitのままであること、GHCRの候補のtagが下のdigestを指すことを、GitHubのAPIとloginしないRegistry APIで
確かめた。配布物のbytesとSHA-256は、coordinatorが取り直して計ったもの（上の「最後の候補の照合（2026-11-28〜）」）。protocolは
`24.0.0`。どれも、`2400-set-1`と同じsourceで、版と、`2026-11-28-04`の文字だけを変えた

- McRemote：`release/2400.0.0@551014fc307167f598fe2c21975c318e0c4f7b76`（draft PR #23）。CI `46143736615`、artifact `15261958808`。
  `mc-remote-2400.0.0.jar` 349,791 bytes `edd4ea797660af21873e89bc6d69a2281f839c5796c837d1eb01b3111e52b9fc`
- Python：`agent/python-2400-final@4548ecb7d3fb15401417e07b031909c1d35c8da1`（draft PR #18）。CI `46100915686`、artifact
  `15244524705`。wheel 196,387 bytes `37be1235c606be6c779b480ff28e9e4bca91eb37e1cdfc326774b1a472680ee1`、sdist 190,582 bytes
  `c86f0285220409c77edd820f4936c8b4bf4fdb861ab6d480b6ab57fab75ef1c9`、`manifest.json` 668 bytes
  `c2d782b79161f56f8a9647aa82c29f2e6753bdb9460ba6befc7e8bf4fb6052ef`
- Scratch：`agent/scratch-2400-final@39afe827a9d91f652ca428ecf40f7b31b036c011`（PR #41）。CI `46149067784`、artifact `15265196017`。
  Scratch OCIのindex `sha256:6efa2f782cd6e074aaad78890fc0a4d5a8cf6c8d844d04169749e2c39d17ab39`。LANの3つのZIPとほかのfileは上の表
- tooling：`agent/tooling-2400-final@1a6bc1a12baff31dd4ac944dad93c8018da763a8`（draft PR #15）。CI `46145513113`、artifact
  `15263542240`。Bridgeのindex `sha256:b3aa637036fdb7b95a313d653b77fddd32248e17a5422bc9dba316c8fccdb9c0`、`wirescope-app.zip`
  85,269 bytes `09a62fc044ccd933614dc6a2cdf5c53b368202d450abd3d66680468b06268a1c`、`wirescope-app.manifest.json` 2,339 bytes
  `105f61b4d2c8bcac382228541c7067bcd901969574e133212ad65cd4ef537091`
- .NET箱庭とUnity Webアプリ（最新版）：`release/2400.0.0rc1@b28bb5ae7fff03adf8987310b7db1a1b8b32cfba`（draft PR #5）。GHCRの
  `candidate-b28bb5a`、index `sha256:a34a1b3ff435f6d15ffdda89be3f8ce0022395258e7fabb218b07db1e4500465`。`v2400.0.0`のtagは12月1日に足す
- LTS（前のまま）：McRemote `v2321.2.0`（出した）。.NET箱庭とUnity Webアプリの`2321.2.0`は、GHCRの`candidate-1594805-2`、index
  `sha256:0737c28a1753847d8d1c4218a26561af083886def4457c2e3cd64d84f3c76828`。`v2321.2.0`のtagは12月1日に足す
- Java、TypeScript、C#：範囲の外。tagは12月1日の後の実機の確かめの後

### 最後のgo（2026-11-30）

human ownerが、12月1日に出すと確定した（2026-11-30「12月1日リリースを確定します」。`2026-11-19-01`の「延期なら12月5日」は
使わない）。goの前にそろったもの：

- 最後の組`2400-set-2`（上の節）。McRemote、Python、tooling、Scratchは、tag `v2400.0.0`とReleaseの下書きを作り、coordinatorが
  照合した（上の「最後の候補の照合（2026-11-28〜）」の「tagとReleaseの下書き」）。GHCRの`mc-remote-scratch`と`mc-remote-bridge`の
  `v2400.0.0`は凍結値を指す
- Stackの、最後の組での検証機の通しとdoctor（上の「名前の替え（2026-11-28）」の「Stackの第4報の残り」）。見張りは止まっていない
- human ownerが、ScratchのLANのZIPをLinuxで開いた（上の「human ownerのLinuxでの確かめ」）

12月1日0時（JST）からすること。デプロイとホームページの改訂まで、3時間以内に終える（`2026-11-19-01`）：

| だれ | すること |
| --- | --- |
| human owner | 0時の前に、StackのPR #97をmergeする。Pythonの`pypi`のenvironmentを承認する。Stackが替えた後、`unity-app`と`unity-app-lts`をブラウザで1回ずつ開く |
| McRemote | 下書きをLatestとして公開する。`release.yml`が、tagのCIのartifactからJAR、`minecraft-targets.json`、`manifest.json`を付ける |
| Python | 下書きをLatestとして公開する。`release.yml`がTestPyPIとPyPIへ出す |
| Scratch（toolingと一緒） | imageのworkflowを止め、toolingとScratchの下書きをLatestとして公開し、imageのrunが無いことを見てから戻す |
| Unity | GHCRの`mc-remote-unity-sandbox`へ、作り直さずに`v2400.0.0`（`candidate-b28bb5a`のdigest）と`v2321.2.0`（`candidate-1594805-2`のdigest）のtagを足す。Gitのtagと、assetの無いReleaseはrc1と同じ形で、Latestは`v2400.0.0` |
| Stack | 0時の前に、McRemoteのJARとWireScopeの2つを公開VPSに置く。公開VPSを最後の組へ替え、接続先の一覧の名前と表示名を替える |
| coordinator | 公開されたものを照合する。ホームページ、`api/24.0.0/`、`/api/scratch/2400.0.0/`を入れ、`api/23.3.0/`の1行を直す |

- Java、TypeScript、C#は、12月1日の後に`2400.0.0`のMcRemoteで実機の確かめをしてから、tagを打つ
- StackのPR #97：human ownerが2026-11-30 06:14（JST）にmergeした。Stackの`main`は、mergeのcommit
  `1f16918da894c9de29fc1af8cc5b7b1150ca20d4`（親は`aefd489`と`982222b`、treeはPRのheadと同じ
  `1da098597a65a54a576d3213d53d4d2c8555dbd4`）。coordinatorがGitHubのAPIで見た

### 12月1日の公開（2026-12-01）

12月1日0時（JST）から、各担当が公開し、Stackが公開VPSを替えた。coordinatorが照合し、0時18分にホームページとAPIの資料をpushした
（human owner 2026-11-30「照合がすべて通ったら、「プッシュして」を待たずにpushしてよいです。」）。時刻はJST。

| もの | 公開 | 照合 |
| --- | --- | --- |
| McRemote | 0:03:16、Release `462037029`。`release.yml` run `46445835140`（`promote`）が成功 | JAR `mc-remote-2400.0.0.jar`は349,791 bytes、`edd4ea797660af21873e89bc6d69a2281f839c5796c837d1eb01b3111e52b9fc`で凍結値と同じ。`manifest.json`（1,755 bytes、`bee40ef9bb26d724c291b79f947da115b300be1af25e5bf4b61554e1be864ac6`）はこのJARと2つの検証記録を指す。`minecraft-targets.json`（126 bytes、`8e830732decd6bcde13f91eb6c071d062ba6993342a7edb52e6ea543b9e0c361`）は`v2321.2.0`のものと同じ。検証記録の2つは下書きと同じ |
| Python | 0:03:17、Release `461689858`。`release.yml` run `46445840999`がTestPyPIとPyPIへ出した（human ownerが`pypi`を承認） | Releaseの3つは下書きと同じ。PyPIの最新は`2400.0.0`で、wheel（`37be1235c606be6c779b480ff28e9e4bca91eb37e1cdfc326774b1a472680ee1`）とsdist（`c86f0285220409c77edd820f4936c8b4bf4fdb861ab6d480b6ab57fab75ef1c9`）はReleaseのfileと同じ |
| tooling | 0:04:56、Release `461748656` | 3つは下書きと同じ。新しいrunは無い（返却） |
| Scratch | 0:04:57、Release `461748774`。imageのworkflow `312664341`を止めてから公開し、0:13に戻した | 8つは下書きと同じ。imageのrunは無く、動いたのはreleaseで起きるdebugのworkflowの2つだけ（返却） |
| Unity | 0:05:30と0:05:31、Release `463534055`（`v2321.2.0`）と`463534079`（`v2400.0.0`、Latest）。assetは無い | Gitのtagは注釈つきで、`v2400.0.0`（tag object `4774c8ffa5131ad58450a4ba806f24e6142e9914`）は`b28bb5ae7fff03adf8987310b7db1a1b8b32cfba`、`v2321.2.0`（`187f5e464b8a1b849aa8968a318e6e455d63c8fd`）は`1594805a047f6023f7e8724b4d1724fdaa009bdb`を指す。GHCRの`v2400.0.0`は`sha256:a34a1b3ff435f6d15ffdda89be3f8ce0022395258e7fabb218b07db1e4500465`、`v2321.2.0`は`sha256:0737c28a1753847d8d1c4218a26561af083886def4457c2e3cd64d84f3c76828`で、作り直していない |

- 4つのrepoとUnityのLatestは`v2400.0.0`で、どれも下書きでもpre-releaseでもない。GHCRの`mc-remote-scratch`と`mc-remote-bridge`の
  `v2400.0.0`は凍結値のまま。coordinatorは、0時の前に下書きのfileの一覧とdigestを控え、公開の後にGitHubのAPIとPyPIとGHCR（匿名）で
  比べた。McRemoteの`v2321.2.0`と`v2400.0.0rc1`のReleaseは残っている（返却）
- Stack（返却）：0:13:53から0:14:38（45.62秒）で、公開VPSを`public-web-paper@19`から`@20`へ替えた（lock
  `sha256:1772ead880d99c40850793ba08c68950bf140318f5d1e995c6123a61d0146373`から
  `sha256:7e505dc28db30690e40bd088e97c2cee8fbe8e1e8175b0ab5f181b1bf19f3c87`）。使ったStackは`1f16918`。8つのcontainerを起動し直し、
  volumeはそのまま。0時の前に、`sb`のDNSの切り替え、McRemoteのJARとWireScopeの2つ、新しいimageを置いた
  - 動いているdigestは、最後の組のとおり：Scratch `6efa2f7`、Bridge `b3aa637`、.NET箱庭とUnity Webアプリの最新版
    `candidate-b28bb5a@sha256:a34a1b3…`、LTS `candidate-1594805-2@sha256:0737c28…`、LTSのScratch `2321.1.0`
    （`sha256:f3bcf6a6e9ae939e8a8781628ad1e9b40507286da34224f91dfba711a4920c67`）、LTSのBridge `2321.0.0`
    （`sha256:305d6e38b36e195a0e158522f32f3a8c45d39da2aeec7b7e46f785c920406acf`）。VPSの中のJARは349,791 bytesで凍結値と同じ。
    WireScopeは、最新版の`wirescope-app.zip`（85,269 bytes、`09a62fc0…`）とmanifest（`105f61b4…`）、LTSのmanifest
    （`3dd668a236463809a4cdc6d19375f3e6d75eea0c8089a616d2b761d3a4a05235`）
  - doctorはすべてOK（`unity-sandbox=healthy count=2`、`lts-web=current`、`external-targets=healthy count=1`を含む）。
    15のhost名でTLSの証明書が通った
  - 外から：`unity-app`と`unity-sb`の`/healthz`は`2400.0.0`／`24.0.0`、`unity-app-lts`と`unity-sb-lts`は`2321.2.0`／`23.3.0`。
    どれも`/`は200、`/ws/sync`は101。`Build/WebGL.data`は最新版が14,208,683 bytes
    （`sha256:42bc2371effd9680d969bdce77fa74728f09a6c41ceafbf414e41fd316596da5`）、LTSが14,208,678 bytes
    （`sha256:1040cd821ec5a6afc5ca518bbaefe0030e18749e64a372da52fae812ac39fc84`）。`dotnet-sb`と`dotnet-sb-lts`は302で
    `unity-app`と`unity-app-lts`へ送る（hub NOTESの「`dotnet-sb`をブラウザで開いたとき」）。tokenの無いhelloは、`sb:25575`、
    `sb-lts:25575`、`dotnet-sb:25586`、`dotnet-sb-lts:25585`、旧名の`unity-sb:25586`と`unity-sb-lts:25585`のどれも`auth_required`
  - 接続先の一覧：`scratch`と`scratch-beta`は「マイクラ箱庭サーバー」（`stable`、`sb`）と「.NET箱庭サーバー」（`dotnet-sb`）。
    `scratch-lts`は「マイクラ箱庭サーバー（LTS）」と「.NET箱庭サーバー（LTS）」。最新版の一覧の`.NET箱庭サーバー`のportが`25575`
    なのは、VPSの中では公開の名前がcontainerを指し、containerは中で`25575`を待つため（上の2026-11-21の照合）
  - `sb`のMcRemoteは`v2400.0.0`で起動し、認証は強制、credentialのdirectoryは700、fileは600
  - Scratchの`[[notices]]`は、Stackが仮の文（「2400.0.0公開のお知らせ」）を入れた。正式な文は、human ownerが決める
- TypeScript：0時の後に、手元のMcRemote `2400.0.0`（26.3）で`examples/set-and-get-block.mjs`が通り、注釈つきのtag `v2400.0.0`
  （tag object `69ef62162dab66d398acdb3ac352a95937e9966b`）を`a886515784e504184e3e7c562249dcb038fd9b7e`に打った。Releaseは無い。
  coordinatorがGitHubのAPIで見た
- Java：公開の`sb.mc-remote.com:25575`（McRemote `2400.0.0`、26.3）で、`main`の`0a9ec3fff96220c9984f302353a9bf1271b9b4f8`から
  作ったJARのhello（protocol `24.0.0`）、ペアリング、`setBlock`と`getBlock`が通り、注釈つきのtag `v2400.0.0`（tag object
  `e4d2bf8bde53cbd1d2389b804a7d625000394c64`）をそのcommitに打った。Releaseは無い。tagのCI run `46458801912`は成功（返却。tag、
  Release、CIはcoordinatorがGitHubのAPIで見た）
- C#：公開の`sb.mc-remote.com:25575`で、`examples/FirstBlock`を2回動かし、ペアリング、hello（`24.0.0`、`2400.0.0`、26.3）、
  `setBlock`と`getBlock`、closeが通った。human ownerがゲームの画面で金のブロックを見た。注釈つきのtag `v2400.0.0`（tag object
  `0bcf25821e83a9a93c1a4901064696d6cea8b641`）を`main`の`0476136d25232cb986581799122bf536bf0558ab`に打った。Releaseは無く、NuGetにも
  出していない。tagのCI run `46462093817`は成功（返却。tag、Release、CIはcoordinatorがGitHubのAPIで見た）。.NET箱庭（`dotnet-sb:25586`）
  では試していない
- ホームページ（`351efe9`まで）：トップ、新しい`sandbox/`（箱庭とは）と`lts/`（最新版とLTS）、リリース、LAN、移行、ロードマップ、
  `api/24.0.0/`、`api/scratch/2400.0.0/`、`api/23.3.0/`の1行。Stackが、knowledgeの`1f8b8d6`から公開VPSへ同期した（Caddyの
  containerだけを作り直し、ほかの7つは止めていない）。doctorは`homepage=current`を含めてすべてOKで、外から、8つのページ、API一覧、
  ブロック一覧と、それらが読む118のfileが、どれもHTTP 200で返った（返却）
- human ownerのブラウザ（2026-12-01、画面の写し2枚）：旧名の`unity-sb`と`unity-sb-lts`（同じcontainer）で開いた。最新版の歓迎文は
  「ようこそ、.NET箱庭へ！ (v2400.0.0)」、LTSは「ようこそ、Unity箱庭へ！ (v2321.2.0)」（`2026-11-28-04`②のとおり旧名）。どちらも
  ペアリングが通り、クライアントが送った建築（軸を描くブロック。最新版は170個、LTSは126個）が、それぞれの原点（`(100, 0, 100)`と
  `(-100, 0, -100)`）に出た。続けて新しい名前の`unity-app-lts`と`unity-app`で開き（画面の写し1枚）、同じ世界（最新版は170個、LTSは
  171個）が出た。どちらも「未ペアリング」と出るのは、originが替わってviewerの記録が別になるため（旧名から移った人のペアリングの
  し直しは許容、`2026-11-28-02`③）
- gateを閉じる票（2026-12-01）：`00-hub/2400-gate-close-instructions_ja.md`。出した版をdefault branchへ入れる案と、`handoff-materials`の分類
- Scratchの`[[notices]]`は、human ownerがStackで直接入れる（human owner 2026-12-01「Stackのお知らせはこちらから直接入れます。」）
- `sb-lts`（GAMEs）のcredentialのfileのmodeは、直には見られない（上の2026-11-26の項）。12月1日の起動のlog（02:00:49、McRemote
  `v2321.2.0`）も、認証は強制、backendは`sqlite-wal-full`、healthは`HEALTHY`で、POSIXのmodeが使えないときのINFO（`2026-11-11-03`⑥）は
  無い（human owner）。McRemoteが`0600`にして読み戻せたことになるので、ほかに確かめることは無い
- 残りは、下の「gate close（2026-12-01）」で済んだ

### gate close（2026-12-01）

依頼は`00-hub/2400-gate-close-instructions_ja.md`（knowledge `10c1b71`）。どの担当も返した。human ownerが「ゲートを閉じる」と言い
（2026-12-01）、`2321.2`のgateも一緒に閉じた（human owner 2026-12-01「やっていたね　閉じてください。」）。

- default branch：human ownerがmerge commitで入れ、coordinatorがGitHubのAPIで、どのtagのcommitもdefault branchの祖先になった
  ことを見た

  | repo | 入れたもの | default branch | 祖先になったtag |
  | --- | --- | --- | --- |
  | McRemote | PR #23（#22はその中に含まれ、GitHubがmergedにした） | main `13be3d2` | `v2321.2.0`、`v2400.0.0rc1`、`v2400.0.0` |
  | Python | PR #18（#17は同じく含まれた） | main `d6d83e4` | `v2400.0.0rc1`、`v2400.0.0` |
  | scratch-editor | PR #41（#39と#40は含まれた） | develop `797160b` | `v2400.0.0rc1`、`v2400.0.0` |
  | minecraft-remote-tooling | PR #15（#13は含まれ、#14は閉じた） | main `1466faa` | `v2400.0.0rc1`、`v2400.0.0` |
  | Unity | PR #5を#4のbranchへ（`0d3ad16`）、PR #4をmainへ | main `8464a1a` | `v2321.2.0`、`v2400.0.0rc1`、`v2400.0.0` |
  | Java、TypeScript、C# | なし（`v2400.0.0`はmainのcommit） | `0a9ec3f`、`a886515`、`0476136` | `v2400.0.0` |
  | Stack | なし（開いているPRは無い） | main `1f16918` | （tagなし） |

  - Python：mainの`2401`のもの（PR #13〜#16）と5つのfileで衝突したので、Python担当が#18のbranchへmainを取り込むmerge commit
    `75e2772`（親は`4548ecb`と`70be741`）を足した。版は`2400.0.0`、protocolは`24.0.0`のまま。`v23.2.1`の共有fixtureを再生する
    testは、test側でprotocolを`23.2.1`に固定した（付け直しはhub NOTESの「共有fixtureを`24.0.0`で付け直す」）。PRのCI
    `46532108973`は5つのjobとも成功
  - Unity：CIは無い（`AGENTS.md`）。返却は手元の`dotnet test` 37/37と、pushの前の2段の確かめ。GitHubが#5と#4をstackにする案を
    出したが、使わなかった（下のPRを入れると上のbranchが自動でrebaseされ、tagのcommitが祖先にならなくなる）
- handoff-materials：①はMcRemote 23、Python 9、Scratch／tooling 22、Stack 11の65 file。coordinatorが収容した
  （`14-evidence/records/2026-12-01-2400-gate-close_ja.md`。分類の表もそこにある）。Unity、Java、TypeScript、C#は①が無い
- 返却の横断する発見の行き先：建築原点は`2026-12-01-03`、toolingの担当は`2026-12-01-04`。hub NOTESには、荒らし対策の行
  （Unity）、helloの例のkeyの行（TypeScript）、Stackの旧名の行（見張り）、`2321.1`の片付けの行（旧image）に書き足し、新しい行
  （コンソールのclientの表示、共有fixtureの付け直し、McRemoteのPaperのstarter）を足した。C#の手元の古い搬送票3件は着地させない
- 台帳：`2400.0`と`2321.2`を「公開」にした
- hub NOTES：このgateで閉じる条件が来た行を、Closedへ移した（12月1日の名前の切り替え、McRemoteの次のrelease、公開Unity箱庭へ
  進む、`dotnet-sb`をブラウザで開いたとき、公開のScratchのブロック一覧のmethodの名前）。credentialのDBの行は、modeを確かめた
  ので（上の12月1日の公開）、残りを書き直して残した。「12月1日の後」や「`2400`を出した後」を再開の条件にした行は、「棚卸しの
  2段目と、条件が来たまま動いていない行の振り分け」の行で、coordinatorが表を作ってhuman ownerに見せる
- 後続：12月5日の`2400.1.0`（`00-hub/unity-2400-1-release-instructions_ja.md`）、Bevy Webアプリの先行デプロイ
  （`00-hub/bevy-advance-deploy-instructions_ja.md`）、Originの制限（`2026-12-01-05`）

### Scratchの搬送票：操作のエラーの知らせ方（2026-11-20）

- 搬送票：`handoff-materials/2026-11-20-scratch-notifications/materials/HANDOFF_ja.md`（5,511 bytes、
  `e657ee6c8a020b87005cb66f28e297603d2250940722aaabacb70dc4575dc7dd`。knowledge `4187bee`を読んだ）。commitは
  `agent/scratch-2400-mini-diagnostics@671f5b3ce56f3374978e06e7e946f66d1216df0d`で、まだローカル。GitHubでの照合はrc1の返却で行う
- 決定：`2026-11-20-02`。`2400`の票のScratchの節の直し1〜3を、この形で行う（票の「操作のエラーの知らせ方（2026-11-20に足した）」）
- 担当の検証：GUIの45件、VMの4 fileの825 assertion。Chromiumのローカルの確認版（日本語）に模したエラーを渡し、画面で見た。
  human ownerが確認版の動きを見た（2026-11-20）。実serverでの意図した切断とイベントの取りこぼしは、まだ試していない
- 予行演習の試験の票に、miniだけに出るものと上部にも出るものの両方を入れる

## 2026-11-15 `2321.2`横断release gate（CLOSED）

- gate coordinator: knowledge担当session（Claude Code）。人間による明示handoffなしに他担当へ移さない
- human release owner: プロジェクトオーナー
- current phase: **CLOSED**（2026-12-01、human ownerの判断）。2026-11-15に開き、2026-11-18に`2321.2-set-1`を凍結した。2026-11-19に、
  この版はLTSとしてMcRemoteとUnity箱庭を出すことにした（`2026-11-19-01`、`2026-11-19-02`）。McRemote `2321.2.0`は2026-11-26に、
  Unity箱庭`2321.2.0`は2026-12-01に出した。McRemoteの人間の試験は、0〜11をすべて終えた（下の「人間の試験（McRemote、
  2026-11-17〜）」の2026-11-26）。default branchとhandoff-materialsは、`2400`のgate close（上の「gate close（2026-12-01）」）で
  一緒に扱った
- 位置づけ: 初回stableの後の2回目の機能のrelease。betaを挟まない（`2026-10-22-03`）。番号は台帳
  （`00-hub/release-train-notes_ja.md`）で予約した（`2026-11-05-02`）
- contract: protocolを`23.3.0`にする（`2026-11-15-03`）。wire「7.3 エラー設計」の`out_of_bounds`（`2026-11-14-02`、
  `2026-11-14-04`）、`build_range_exceeded`と`block_count_limit_exceeded`（`2026-11-14-05`、`2026-11-15-02`）、`expected_hello`
  （`2026-11-12-03`）、`protocol_mismatch`のcode（`2026-11-10-01`①）。共有fixtureは変えない。Unity箱庭のserverも`23.3.0`で応える（`2026-11-15-03`④）
- 範囲（human owner 2026-11-15。2026-11-17に広げた、`2026-11-17-01`）:
  | component | 入れるもの |
  | --- | --- |
  | McRemote | main `082df43145b4a5bfe5854a3985a82c936ed0ce76`（PR #16〜#20）：credentialのfileのmode（`2026-11-11-03`）、ゲーム内の文の言語（`2026-11-12-02`）、`protocol_mismatch`と`expected_hello`のcode、`out_of_bounds`、`build_denied`を分けること。加えて、helloの`protocol`を`23.3.0`にする |
  | Scratch | `develop`にmergeしたもの（PR #35の接続先ID、PR #36のpickerの改善とパレットの折りたたみ、PR #37のパレットの並びとerrorの表示など）と、`2321.2.0`のブロック一覧（`2026-10-17-04`） |
  | minecraft-remote-tooling | Bridgeの接続先ID（PR #11、`2026-11-16-01`）と、WireScopeの`server`の表示とerrorの`data`（PR #12） |
  | Unity箱庭 | 最初の公開（serverとUnity Web）。`main`（PR #2、#3）に、版を`2321.2.0`にしたもの |
- 2026-11-19に範囲を改めた（`2026-11-19-02`）：LTSとして、McRemote `2321.2.0`（`2321.2-set-1`のまま）とUnity箱庭`2321.2.0`
  （Unity WebのIMEを直して作り直すもの。2026-11-20に、座標の見え方の直しも入れると決めた：`2026-11-20-01`）だけを、
  12月1日に出す（McRemoteは11月25日に改めた、`2026-11-21-01`）。Scratchとtoolingは`v2321.2.0`を出さない
- 範囲の外: Python。McRemoteのBANで拒む経路の直しは`2321.2.1`、socketごとのkeepaliveは後の版（human owner 2026-11-15、
  `2026-11-17-01`④）。PaperのLANのセット。Unity箱庭のLANのセットは、版を決めていない。新しいreasonのF1のcase（tooling）と、
  Scratch以外のclientの表示は、このreleaseを出した後に頼む
- 人間の試験: Paper 26.3 #244だけで行う（箱庭と同じbuild、human owner 2026-11-16）。McRemoteの実施票は
  `00-hub/23212-gate-live-test-instructions_ja.md`。1.21.11はMcRemoteのPaperの自動の確認に任せる
  （human owner 2026-11-15）。見るもの：
  ゲーム内の文の言語（hub NOTESの行）、新しい3つのreasonを実際のPaperで、Python `2321.1.0`とScratch `v2321.1.0`が新しい
  reasonとcodeで止まらないこと、ペアリングと建築の回帰。ScratchとUnity箱庭の実施票は
  `00-hub/23212-gate-scratch-unity-test-instructions_ja.md`（凍結の後、2026-11-18）
- 出した後: Stackが箱庭（`sb`）とWebのScratchを上げ、McRemoteのcredentialのfileのmode（`0600`、`0700`）を確かめる。
  Scratch、Bridge、runtime config（`schema_version: 2`）は組で入れる（`2026-11-16-01`③）。Unity箱庭は、出す前から
  `unity-sb`と`unity-sb-lts`に置き、`scratch`の組の接続先の一覧に入れる（`2026-11-17-04`）。`2321.2`のBridgeへ移るときに、Unity箱庭の
  portを`25585`へ移す（`2026-11-18-01`）。Scratchのお知らせ（runtime configの`notices`）にUnity箱庭を足す（human owner 2026-11-18）。
  coordinatorが、wire §7.3の表、Protocol Inventory、API一覧（`api/23.3.0/`）、ホームページを直す
- 未決: 日付。Unity箱庭の使いすぎを抑える上限は、公開の後に決める（`2026-11-17-04`④）。
  imageの置き方とpushの時期は`2026-11-17-02`、`licenses`のlabelは`2026-11-17-03`

### 返却の照合（2026-11-15〜16）

- McRemote：候補`release/2321.2.0@2ccf0b1aba6008c314abe6df4d19b6fffb60ff58`、PR #21（`main` `082df43`から1 commit先）。返却
  `handoff-materials/2026-11-15-23212-candidate/materials/RETURN_ja.md`（8,093 bytes、
  `3c61e147f9e4d7f6162b17c337103656442a0fb8b1d3e7b9ad8f621deadba2b2`。knowledge `99e582b`を読んだ）。MANIFESTの14 fileは一致した
  - coordinatorがGitHubのAPIで照合した：PRのhead、CI `43678473697`（`workflow_dispatch`、7 jobとも成功、head_shaは候補）、artifact
    `14147053531`（325,685 bytes、`sha256:fe4eeaa73fe7b8de06401e3260cb96ba39a3d6466775c2948e2f1281dbb5e646`、期限2027-02-13）。artifactを
    取り直して計り、中の`mc-remote-2321.2.0.jar`は348,720 bytes、`16e927a79ea9b9ae9f1aa544cd5101eb3a6c39228ef9c0da7175853d100703f8`。
    `source-commit.txt`は`2ccf0b1`の全桁
  - 差分は7 file：版、helloの`protocol`を`23.3.0`へ、pulseがhelloの版を見ることと32,769個の拒否の期待を
    `block_count_limit_exceeded`へ、test。互換判定（§8.2）は変えていない。`23.3.0`の申告を断るcaseは`23.4.0`へ。共有fixtureを
    読む2本のtestは、fixtureの中の版を`23.2.1`に固定して確かめる形へ分けた（fixtureのfileは変えていない）
  - 直す前は対象の12 testのうち4つが落ちた（期待`23.3.0`、実際`23.2.1`など）。直した後はGradle 541件、Python 49件が通った
  - Paperの自動の確認：1.21.11 #132（Temurin 21.0.13+9）と26.3 #244（Temurin 25.0.5+8）で、通常の8 groupsと再起動の後の
    4 groupsがPASS。どちらもCIのJARで行った。人の操作、画面、言語は含まない
  - `2321.1.0`から変わったもの（Release本文の材料）は返却の「2321.1.0から変わったもの」の7項目。credentialのfileのmodeが変わる
- Scratch：候補`agent/scratch-2321-2-ui-only-2026-11-15@12bef132e83901ade2a482836c611aec99d8b104`、PR #36（`develop`へ）。返却
  `handoff-materials/2026-11-15-scratch-23212-candidate/materials/RETURN_ja.md`（6,022 bytes、
  `c5566235c15abf8e57b045f0815a6b0e37385f8d77f5bc98d02f31295d7dad04`。knowledge `99e582b`を読んだ）。人間の試験の手順の案は同じ場所の
  `HUMAN_TEST_ja.md`（2,437 bytes、`7bb2ed89e25aabf874d2b617c39a1fd942371a1a496c1c1d13fa6e6189fe101c`）
  - coordinatorがGitHubのAPIで照合した：PRのhead、CIのpush `43679153271`とPR `43679488795`と配布物の生成`43679488365`
    （`workflow_dispatch`）は成功でhead_shaは候補、artifact `14148405799`（1,373,565,620 bytes、
    `sha256:3545d67b9d67981859e4cc4e92fd11f23a839aafaa4f7f8a628c012275f315fc`、期限2027-02-13）。返却の表の9件は、CIが作った
    `candidate-manifest.json`と同じ。Bridge、WireScope、contractsは`2321.1`と同じbytes
  - `v2321.1.0`（`57fb769`）から3 commit、22 file（GUIとtest 8、版の表示2、CIのrunnerの指定12）。拡張の本体、wire、Bridge、
    WireScope、共有fixture、LANのランチャーは変わらない。helloの`protocol`は`23.2.1`のまま
  - developには`57fb769`の後に11 commit（runnerの指定、E1の文書、再接続など。PR #31〜#34）がある。候補は、runnerの指定だけを
    別のcommitで入れた。今回は、tagの指すcommitがdevelopの先頭と同じにならない
  - ブロック一覧：候補の`mc-remote/block-reference/site/`は`2321.1.0`のまま（`release` `2321.1.0`、`sourceCommit` `11bce31`）で、
    `site/2321.2.0/`が無い。`11bce31`から候補までにUIの変更があり、Stackの取り込みの条件（間が`site/`の生成物だけ）も通らない。
    候補の票にブロック一覧を入れていなかった（coordinatorの漏れ。hub NOTESの2026-11-10の行は「再開＝Scratch担当への次の票」だった）
- human ownerの判断（2026-11-16）：①Scratchのブロック一覧は作り直す（「Scratchのブロック一覧　作り直し。」）。coordinatorの案の
  とおり、候補の上の新しいcommitで`2321.2.0`の一覧を作り、一覧のmethodの名前も直し、そのcommitで配布物を作り直す。前の版の
  一覧は直さない。凍結はその返却の後で、McRemoteと一緒に行う。票は`00-hub/23212-gate-candidate-instructions_ja.md`の
  「Scratchの作り直し（2026-11-16）」 ②人間の試験はPaper 26.3 #244（「26.3 #244で。」）

### Scratchの作り直しの照合（2026-11-16）

- 返却`handoff-materials/2026-11-16-scratch-23212-rebuild/materials/RETURN_ja.md`（4,718 bytes、
  `e7b1d818401aa7e1ce1aa29aee3233eadfefb5888b9d89b09855455ce01ecd17`。knowledge `7a56e64`を読んだ）。人間の試験の手順の案は同じ場所の
  `HUMAN_TEST_ja.md`（7つ）
- coordinatorがGitHubのAPIで照合した：PR #36のhead `d72a033762edf4a0ba93b1a86f745b538f91e3e7`（`12bef13`から2 commit先）。
  `c453e652ecdbd614b19ba1bab7fbc90055be0df8`（生成の直し）から`d72a033`までに変わったのは`site/`の生成物だけ（`site/2321.2.0/`の62 fileと、
  一覧の`blocks.json`、`index.html`）で、Stackの取り込みの条件を満たす。一覧は`release` `2321.2.0`、`sourceCommit` `c453e65`の全桁、
  56 block。`setDimension`と`setBuildOrigin`のmethodは`build.setDimension`と`build.setOrigin`
- CI：配布物の生成`43742576261`（`workflow_dispatch`）、push `43742036895`、PR `43742041929`（2回目で成功。1回目は前からある
  `io_clock.js`の揺らぎ）。どれもhead_shaは`d72a033`
- artifact `14173277606`（1,373,718,102 bytes、`sha256:c0a62d5147087a1df8e8248e8c47b9d6c9b51ac2e8360d7ad52e4ccd9eb13c53`、期限2027-02-13）を
  coordinatorが取り直して計った。9 fileのbytesとSHA-256は、返却とCIの`candidate-manifest.json`（2,664 bytes、
  `c0fc4722e0facc936ec45a9cb92f7899a70251e8ea1bc0f40add32bfde4c3934`。返却の写しと同じ）に一致した。Scratch OCIは
  `sha256:f9c17d081a83cde900acdcc642241052e2ff800edb8cb1a1bc85c4f22ad7ea81`、Bridgeは`2321.1`と同じ
  （`sha256:305d6e38b36e195a0e158522f32f3a8c45d39da2aeec7b7e46f785c920406acf`）。toolingのcommitは`6447f6e8cbfbeeb9d229990b5c4f6e82a5875666`。
  LANの3つのZIPのsidecarは、`source_commit`が`d72a033`、`working_tree_dirty`がfalse
- 2026-11-17に範囲を広げたので、この候補は凍結しない（`2026-11-17-01`）

### 範囲を広げる（2026-11-17）

- human ownerの判断：Unity箱庭の最初の公開と、ScratchとtoolingのUnity箱庭に向けた変更を`2321.2`に入れる（`2026-11-17-01`。
  2026-11-16「…2321.2で行けそう、というか片付けたい。」、2026-11-17「Unity箱庭の最初の版は2321.2.0になる。」）
- coordinatorがGitHubのAPIで確かめた今（2026-11-17）
  - McRemote：PR #21は2026-11-15に`main`へmergeされた（`5fca9f21e2fd2cd1579a350dcba74c85a199e610`）。候補は`2ccf0b1`のまま
  - Scratch：PR #37（head `f96ec7909c232096866a33a5ede39bb6fc747ca3`、17 commit）が2026-11-16に`develop`へmergeされた
    （`b9c791d3fe7db8644421b4cbdbb4599b0476239c`）。PR #35と#36のheadはその中に入り、merge済みになった。pushのCI `43949344458`は成功。
    候補の配布物（artifact）はまだGitHubに無い
  - tooling：PR #11（head `df2491d64836215945c32f097456bf7d799c5c98`）と#12（head `891651e8a7b36e2e8892ac3c49d7b573c9a53e6a`）を、
    human ownerが2026-11-17に`main`へmergeした（`36f0d5538f99def5eed857719bc93d6c524e8f4c`、`62f95f4a72db90cdfb2e759150f8488b6a264a49`）
  - Unity箱庭：PR #3（head `03d3eade37190a090cee26cfcbccfd6b52e0bb40`）が2026-11-16に`main`へmergeされた
    （`d3539c3964c4dc9b19b969999ebde729f530fa6e`）。候補はPR #4（Unity Webの画面の改善、head `8099216d5d12b4aed8388e5de17b80b3ac6b90ce`、
    open）で、`VERSION`は`0.1.0`のまま（`00-hub/unity-sandbox-release-instructions_ja.md`の「候補の返却と照合（2026-11-17）」）
- human owner 2026-11-17：ScratchとUnity箱庭の候補はできていて、human ownerが最終の確認をする。Stackはalphaでのデプロイの
  検証を終え、最終のimageを待っている
- 返却に要るものは`00-hub/23212-gate-candidate-instructions_ja.md`の「範囲を広げた後の候補（2026-11-17）」
- Unity箱庭のimage：最終の候補を一度だけbuildし、凍結の前にGHCRへ候補のtagで公開して置く。gateはGHCRのdigestで凍結し、Stackは
  VPSでそのdigestを動かす（`2026-11-17-02`。human owner 2026-11-17「今すぐ。」「公開する。ライセンスを調べる。」「pushはUnity箱庭と私で。」）

### 人間の試験（McRemote、2026-11-17〜）

- 実施票`00-hub/23212-gate-live-test-instructions_ja.md`。human ownerの報告による
- 環境：Ubuntu 24.04、Temurin 25.0.5+8、Paper 26.3-244（`35a2d15`）。Geyser-Spigot 2.12.1-SNAPSHOT、floodgate 2.2.5-SNAPSHOT（b141）、
  ViaVersion／ViaBackwards 5.12.3-SNAPSHOT、WorldEdit 7.4.6、AdvancedPortals 2.8.0。LuckPermsなし。helloの`permissions.buildRange`は1000
- 最初の起動はMcRemote `2321.1.0`のままだった（logのplugin一覧、`/version McRemote`、helloの`23.2.1`）。JARを入れ替えて
  `2321.2.0`で起動し直した。実施票に、版を確かめる0を足した
- できたこと：0、1〜3（日本語と英語のJava版で、ペアリング成功の文と`/mcr hud status`が画面の言語だけで出る。つないだまま
  切り替えると、HUD statusと方位がそろう）、5（`/help mcr`と`/version McRemote`は製品名と構文だけ）、6（Scratch `v2321.1.0`は
  `23.2.1`で申告し、`23.3.0`の応答でつながる。WindowsのScratch `v2321.1.0`もペアリングできた）、7（相対のy 319は置け、320は
  `out_of_bounds`（`-32000`）。`data`の`bounds`と`violating`（絶対座標）は`2026-11-14-04`の形。Scratch `v2321.1.0`はerrorの後も
  次のブロックへ進む）
- 気づいたこと：前のWireScope（LANパッケージ`v2321.1.0`に入っているもの）は、同じerrorの`data`を`reason`だけで表示する。新しい
  WireScopeでは全部見える
- 統合版：Windowsの中でつながるところまでは確かめた。その後、統合版26.65が出て、Geyserがまだ対応していなかった（human owner
  2026-11-17）。2026-11-20：Geyser 2.12.1-b1305（2026-11-19、`1760ffb`、統合版26.40〜26.65）で統合版がつながった。公開VPSの
  箱庭もb1305に入れ替えた（human owner 2026-11-20）。Geyser-Spigotの公式のSHA-256は
  `590802b7811176b1ccb23d65ae09f4848f32e4262fb76f18869c1698a46b3057`（coordinatorがGeyserの公開APIで見た）。VPSに置いたJARは、
  2026-11-21にStackが計り、全桁同じだった（上の`2400`の節の「Stackの返却の照合（2026-11-21〜24）」）
- 残り：4（統合版）、8〜11
- 2026-11-21：残りは、空いた有料GAMEs（11/25から`sb-lts`。上の「2026-11-19 `2400`横断release gate」の「GAMEsの引っ越し」）で
  試す。human ownerが、GitHubから取ったJARのSHA-256を計り、凍結したもの
  （`16e927a79ea9b9ae9f1aa544cd5101eb3a6c39228ef9c0da7175853d100703f8`）と全桁同じだった。起動のlogのplugin一覧に
  `McRemote (2321.2.0)`がある
  - 環境（logから）：Java 25.0.5.1、Paper 26.3-257（`d81ca50`）、Geyser-Spigot 2.12.1-b1306（`cb04ea8`）、floodgate
    2.2.5-SNAPSHOT（b141）、ViaVersion／ViaBackwards 5.12.3-SNAPSHOT、WorldEdit 7.4.6、AdvancedPortals 2.8.0、DiscordSRV 1.30.5、
    ServerBackup 2.10.0、LuckPerms 5.5.71、DirectionHUD 1.8.4.0、OtterLib 0.4.0.1
  - DirectionHUDとOtterLibは、公開VPSの`sb`では2026-11-07に外したが、GAMEsには残っていた。McRemoteのBossBarの方位と、
    DirectionHUDの表示が両方出た。human ownerが、DirectionHUDとOtterLibを外し、LuckPermsを5.5.91に上げてから試す
  - 実施票と違うのは、Paperのbuild（実施票は#244）と、LuckPermsがあること（実施票は「入れない」）
  - 2026-11-22：human ownerが、DirectionHUDとOtterLibを外し、LuckPermsを5.5.91、AdvancedPortalsを2.8.1に上げた。logのplugin
    一覧は、AdvancedPortals 2.8.1、Geyser-Spigot 2.12.1-SNAPSHOT、LuckPerms 5.5.91、McRemote 2321.2.0、ServerBackup 2.10.0、
    ViaVersion／ViaBackwards 5.12.3-SNAPSHOT、WorldEdit 7.4.6、floodgate 2.2.5-SNAPSHOT（b141）の9つ（Paper 26.3-257）。
    統合版はつながった（上の「GAMEsの引っ越し」）。4（統合版の日本語と英語の画面）の報告はまだ
  - 2026-11-24：4ができた（統合版、Geyser経由。human ownerの画面）。日本語では、ペアリング成功の文（「ペアリング成功。リモコン側の
    接続が続行されます。」）、`/mcr hud status`、BossBarの方位が日本語だけで出る。英語では、ペアリング成功の文（「Paired. The remote
    client will continue connecting.」）、HUD status、方位（`N`）が英語だけで出る。HUD statusの`toggle-on-swap: on`は、どちらの言語でも
    英語のまま。設定の名前で、Java版でも同じなので、合否には入れない
  - 2026-11-24〜25：同じUbuntuの端末で、統合版のaccountでペアリングした後にJava版のaccountへ替えると、Pythonは
    `[permission_denied] permission_denied`、Scratch LANパッケージ`2321.2.0`（候補`05f7326`）は「エラー」で止まった。pair codeも出ず、
    tokenの期限（約2時間）が切れるまでつながらなかった。human ownerが渡したserverのlogを、coordinatorが読んで確かめた（読んだ後に消した）
    - tokenは統合版のaccountに結びついていた。そのaccountがゲームにいない間のhelloは、毎回
      `Hello rejected: permission_denied ... state=offline`だった（11/24の21:38〜23:18に17回、11/25の1:19〜1:25に7回）。統合版の
      accountのgroupは`mcr.offline`を持たない（Java版のaccountのgroupは持つ）。Java版のaccountでゲームにいても、tokenの持ち主では
      ないので関係しない。`2026-09-01-02`のとおり
    - clientは`permission_denied`ではtokenを捨てないので（`2026-08-30-03`）、ペアリングし直しに進まない。期限が切れて`token_expired`を
      受けた後、ペアリングし直してつながった。Scratchのプロセスを止めても直らなかったのは、tokenがプロセスの外に残るためと読む
    - 途中でLuckPermsのmetaを足すと、helloのpermissionの`blocks`は0から32768に変わった。拒否の理由はゲームにいないことなので、
      metaでは直らない
    - 11/24 21:20の`Hello rejected: auth_required (enforcement ON, no token)`は、ペアリングの前のhelloで、失敗ではない
    - 版の退行ではない。2026-11-09の`2321.1`の試験（LuckPermsなし）では、同じ替え方で、前のplayerとしてつながった。今回は前の
      playerに`mcr.offline`が無いので、helloで拒否された。NOTESの「同じ端末でプレイヤーを替えると」の行に足した
    - setBlockを多く送ったときの`Over 1000 commands were queued - deferring 241 to next tick`は、次のtickに回しただけで、上限での
      拒否は無い（`Connection limits`の`rejected={}`）
  - 2026-11-26：8〜11ができた（`sb-lts`。human ownerの報告で、ScratchとPythonのそれぞれのWireScopeのlogと、Pythonの例外）
    - 8：`/worldborder set 400`にして、200には置け、400は`out_of_bounds`。Pythonの例外の`bounds`は、world border（size 400）と
      高さ（−64〜319）、`violating`は外れた座標
    - 9：(0,0,0)〜(31,31,31)の32,768個は置け、(32,32,32)までの35,937個は`block_count_limit_exceeded`で、1つも置かれなかった。
      WireScopeのlogの`data`は`reason`だけで、Pythonの例外にも数は出なかった。McRemoteの自動の確かめの記録（`v2321.2.0`のasset
      `mc-remote-verification-26.3.json`）では、同じJARが`data`に`limit` 32768と`requested`を返している。同じWireScopeのlogは、
      8の`out_of_bounds`でも`data`が`reason`だけで、Pythonの例外には`bounds`が出た。WireScopeが`data`を省いて見せている（上の
      「気づいたこと」の前のWireScopeと同じ）。2026-11-26にcoordinatorが一度「数は入っていない」と書き、同じ日に直した
    - 10：world borderを戻し、1000には置け、1001は`build_range_exceeded`。`bounds`は中心と`build_range` 1000
    - 11：ペアリング、チャット、setBlock、getBlock、HUDが、`2321.1.0`と同じにできた
    - Scratchは、errorの後も同じ接続で次の命令が通った。Pythonは例外でscriptが終わり、次に動かしたscriptは通った
    - 実施票の0〜11が、すべて済んだ。McRemote `2321.2.0`の公開は、human ownerがMcRemote担当へ知らせてから
      （`00-hub/2400-gate-rc1-release-instructions_ja.md`）

### Unity箱庭の候補の照合（2026-11-17）

- 返却は`mc-remote-unity-sandbox`の`handoff-materials/2026-11-17-unity-23212-candidate/materials/RETURN_ja.md`（17,332 bytes、
  `f01d601c907819fc3ad6e4f07ba7aeae45d3806efb20a7421671fd851a5a1a17`。knowledge `f72d5bf`を読んだ）。人間の試験の案は同じ場所の
  `HUMAN_TEST_ja.md`（3,661 bytes、`14568bced69354d9ecee05b53f5664747231747a710d9349334d373eb6df9485`）。coordinatorが手元のfileを計り、
  返却の値と一致した。前の返却（`8099216`、`00-hub/unity-sandbox-release-instructions_ja.md`の「候補の返却と照合（2026-11-17）」）を
  置き換える
- coordinatorがGitHubのAPIで照合した：PR #4はopen、head `6aeb74117d2bf0c1413f211126d11c761928720f`（`8099216`の上の1 commitで、版を
  `2321.2.0`にし、`THIRD-PARTY-NOTICES.txt`を足した）。そのcommitの`VERSION`は`2321.2.0`。CIは無い
- GHCR：coordinatorがloginせずにRegistry APIで取った。tagは`candidate-6aeb741`だけ
  - index `sha256:b8bf4fd17ab53bfd3009742715bc8d6512f0eedc4af2f01e9128472fabe53478`（linux/amd64とattestationの2つ）
  - linux/amd64のmanifest `sha256:5db4b811f60fde45681db9c0b7ef73a072f126bbda68adf36da5357542f922da`、config
    `sha256:8f1e5115cb6f83494579fc5a512f3e8360c7ea67b6c57a7573e4abd156dcbb46`。返却と一致した。返却の「image ID」はindexのdigest
    （Dockerのcontainerdのimage storeの表示）で、configのdigestも別に返っている
  - labelは7つ。`revision`は`6aeb741`の全桁、`version`は`2321.2.0`、`licenses`は`MIT`。base imageの名前とdigestは返却の§1.2
  - layerを取って中を見た：`/app/LICENSE`と、`/app`と`/app/wwwroot`の`THIRD-PARTY-NOTICES.txt`（4,773 bytes、
    `655771179e83d9cb34ccd716e1ca5ff8ae708d5c86c846679424100d249b6a3b`）は、GitHubの`6aeb741`のfileと同じ。Unity Webの`index.html`と
    `WebGL.data`に`2321.2.0`がある
- 前の返却の気づいたことは片付いた：`zero_direction`は`-32602`。methodは20（一覧は返却の§1.4）。playerは高さ-64.0〜320.0を受け付け、
  外れたときの`bounds.y_max`は319（置ける高さで、`2026-11-14-04`の`y_max`と同じ意味）。`/healthz`とhelloは`2321.2.0`と`23.3.0`
- 気づいたこと
  - `THIRD-PARTY-NOTICES.txt`のfontの節に、OFL 1.1の本文が無い（見出しと、Debianのpackagingの著作権の行だけ）。返却は「全文を
    同梱」と書いている
  - Unityの節が、imageに無い「bundled third-party notices」を書いている
  - configの`User`が空で、rootで動く
  - 返却は`/app/wwwroot/LICENSE`も入れたと書くが、imageに無い。Unity Webのfileは、imageでは18 file、31,934,139 bytesで、返却の
    buildの大きさ（31,933,678 bytes）と461 bytes違う
- licenseの調べ（返却の§2）：このprojectのもの（MIT）、Noto Sans Mono CJK JPのsubset（OFL 1.1）、Newtonsoft.Json 13.0.4（MIT）、
  .NET 9の実行部分（MIT）とbase imageのDebianのpackage、Unity 6000.6.8f1のWebGLの実行部分（Unityの条件で配る。OSSのlicenseではない）
- human ownerの判断（2026-11-17）：作り直す（「作り直しましょう。」）。labelは`MIT`のまま（`2026-11-17-03`）。票は
  `00-hub/23212-gate-candidate-instructions_ja.md`の「Unity箱庭の候補の作り直し（2026-11-17）」。`candidate-6aeb741`は凍結しない

### Unity箱庭の作り直しの照合（2026-11-17）

- 返却は同じ場所の`RETURN_ja.md`（14,264 bytes、`73639d4c19f86c05ce1be51b4233efee5aba4eabebabbf3a5e723766b86f24f2`。knowledge `77ecc7a`を
  読んだ）と`HUMAN_TEST_ja.md`（3,763 bytes、`770b79c2626ffbe8023c871a2a6a44810a305392ca3866d65cbb58d9518297f2`）。coordinatorが手元の
  fileを計り、返却の値と一致した
- coordinatorがGitHubのAPIで照合した：PR #4はopen、head `be17313007155227a46098e7b8c85c381a0dd3f3`（`6aeb741`の上の1 commit）。
  変わったのはDockerfile（`USER $APP_UID`）、`THIRD-PARTY-NOTICES.txt`、docsの2つで、`unity/`と`VERSION`は変わらない
- GHCR：coordinatorがloginせずにRegistry APIで取った。tagは`candidate-6aeb741`と`candidate-be17313`
  - index `sha256:eef8787de7f61f17e155742900a25013057e06a3b6c879f17d724e490b13460c`（linux/amd64とattestationの2つ）
  - linux/amd64のmanifest `sha256:81d3f07cb63f0afd358ee76652ab0e65fb5ceb96d9fe06507bdfa8776d2eca5f`、config
    `sha256:779cd8e58b03c62079afe78b6a5e7d873f37c2e71e0b2c9926c507c6f475c143`。返却と一致した
  - labelは7つで、`revision`は`be17313`の全桁、`version`は`2321.2.0`、`licenses`は`MIT`。configの`User`は`1654`
  - layerを取って中を見た：`/app`と`/app/wwwroot`の`THIRD-PARTY-NOTICES.txt`（8,661 bytes、
    `b8473eb944d98f2b38d65353ff163f1c0fd5b21c5049df4bb68c41988f2164e0`）は、GitHubの`be17313`のfileと同じ。fontの節に著作権表示と
    OFL 1.1の本文があり、Debianのpackagingの行は無い。Unityの節に、imageに無いものの記述は無い
- WebGLは`6aeb741`で作ったものを使った（返却。票は「そのcommitから、WebGLのbuildとimageのbuildを行い」）。`unity/`は変わっておらず、
  imageの中のWebGLの17 fileは、前の候補とSHA-256が全部同じ（layerのdigestの違いはdirectoryの時刻だけ）。serverのlayerは前の候補と
  同じdigest。このcommitのsourceから作ったものと同じ中身なので、認める
- 前の返却の直し：`/app/wwwroot/LICENSE`は入っていない（誤記）。461 bytesは、buildの大きさを記録した後に`index.html`へstyleを
  足すため（6,434→6,895 bytes）
- uid 1654で、`/healthz`、Unity Web、`/THIRD-PARTY-NOTICES.txt`、`/ws/sync`、TCPの`25585`のhelloが通った。.NETのtestは24（返却）
- Unity箱庭は`candidate-be17313`（index `sha256:eef8787de7f61f17e155742900a25013057e06a3b6c879f17d724e490b13460c`）を凍結の入力にする。
  gateの凍結は、Scratchとtoolingの返却を待つ
- Stackへ、公開VPSでこのdigestを動かす票を出した（`00-hub/unity-sandbox-vps-instructions_ja.md`、`2026-11-17-02`⑤）。Stackの
  PR #90（open）の続き
- `candidate-6aeb741`は、human ownerが2026-11-17に消した（OFLの本文が無いまま公開されていた）。coordinatorがloginせずに確かめた：
  tagは`candidate-be17313`だけで、前のindexのdigest（`sha256:b8bf4fd17ab53bfd3009742715bc8d6512f0eedc4af2f01e9128472fabe53478`）は404
- human ownerの判断（2026-11-17）：Unity箱庭を、`2321.2`を出すのを待たずに、`scratch`と`scratch-lts`の組の接続先の一覧に入れる。
  どちらの組も`unity-sb`と`unity-sb-lts`を選べ、既定は変えない。はじめる（1）は、利用者がUnity箱庭を自分で選ぶ。使いすぎを抑える
  上限は公開の後に決める（`2026-11-17-04`）。Stackへの票と`00-hub/sandbox-lts-names-instructions_ja.md`を改めた

### Scratchとtoolingの候補の照合（2026-11-18）

- Scratch：返却は`scratch-editor`の`handoff-materials/2026-11-17-scratch-23212-expanded/materials/RETURN_ja.md`（8,494 bytes、
  `66a16bfe6ca48489544b247fe7b7d782bddac2adf2b2af0fa8274f2444d06512`。knowledge `890945b`を読んだ）。人間の試験の案は同じ場所の
  `HUMAN_TEST_ja.md`（4,314 bytes、`11373a573cae54bfb03c375c676f121f102cb4c48e596e8af92b199e26cd8269`）。MANIFESTの13 fileは、coordinatorが
  手元で計り、一致した
  - coordinatorがGitHubのAPIで照合した：PR #38はopen（`develop`へ）、head `05f7326663627dc9429f0513a2b832e797ad47f5`。`develop`の先頭
    `b9c791d`の上の2 commitで、`f9e6625f4246529f0e894875ce20dccb21f6fc1c`（toolingの固定とUnityの分類）と、一覧の生成物だけの
    `05f7326`。CIの配布物の生成`44096287207`（`workflow_dispatch`）、push `44096115099`、PR `44096292807`は成功で、head_shaは候補
  - artifact `14334227788`（1,385,149,482 bytes、`sha256:8ce65baa9ec64c2c938ac47de3a4b03dd02292c66af18c9d8ff95bac03396b2c`）を
    coordinatorが取り直して計った。13 fileのbytesとSHA-256は、返却の表と、CIの`candidate-manifest.json`（2,664 bytes、
    `0772be11c1ae61405ef2cb5cc8d70e114439a106449edcd0372fb76c34f5be3d`。返却の写しと同じ）に一致した
  - Scratch OCIは`sha256:830710e6f743579b6dc46ab90c790c6dde1cbd9df470364f32d746c0d094955f`（linux/amd64とlinux/arm64）。labelの`version`は
    `v2321.2.0`、`revision`は`05f7326`の全桁
  - LANの3つのZIPの`data/identity.json`：版は`2321.2.0`、sourceは`05f7326`、`working_tree_dirty`はfalse。toolingの`37a4e79`、Bridgeの
    digest、WireScopeの2つのSHA-256は、下のtoolingの候補と同じ
  - 候補は`mc-remote/tooling-lock.json`で、toolingの候補（commit、CIのrun、artifact、Bridgeのdigest）を固定している。Bridge OCIと、
    WireScopeのZIPとmanifestは、toolingの候補のfileと同じbytes
  - ブロック一覧：`release` `2321.2.0`、`sourceCommit` `f9e6625`の全桁。`f9e6625`から`05f7326`までに変わったのは`site/`の生成物の
    14 fileだけで、Stackの取り込みの条件を満たす。`site/2321.2.0/blocks.json`（88,687 bytes、
    `40c018b78dba77acfaeacbb59e4bc32a5d90ae96b074d1843753e34abde9af1f`）は、最新の`site/blocks.json`と同じbytes。53 blockで、`2321.1.0`の
    56からペアリングの3ブロックを外した。`setDimension`と`setBuildOrigin`のmethodは`build.setDimension`と`build.setOrigin`。一覧の
    `protocol`は`23.2.1`（Scratchが申告する版で、`v2321.1.0`と同じ）
  - 「Unity」の絞り込みは27 block。基準はUnity箱庭の候補`be17313`のsourceで、20のmethod（Unity箱庭の返却の数と同じ）。世界は
    オーバーワールド、カタログはブロックID、イベントはチャットだけ（返却の`UNITY_CLASSIFICATION_ja.md`）
  - `v2321.1.0`から31 commit、157 file。本家への追従、package.json、推奨browserの下限は変わらない。LANのランチャーは接続先の一覧を
    読み、初めの一覧はMinecraft `25575`とUnity箱庭`25585`。「はじめに.html」は、版と、接続先を選ぶ手順が変わる。Release本文の材料は
    返却の`CHANGE_SUMMARY_ja.md`
  - 確かめていないもの（返却）：新しい配布物での人の確認、WindowsとmacOSの実機での起動、iPadとAndroid
- tooling：返却は、tooling担当の手元の`handoff-materials/2026-11-17-tooling-23212-candidate/materials/RETURN_ja.md`（4,774 bytes、
  `659881c0fe2aeac0cdd23529d0387683b841ef4343084074c271d3c9874d5d75`。knowledge `890945b`を読んだ）。MANIFESTの8 fileは一致した
  - coordinatorがGitHubのAPIで照合した：PR #13はopen、head `37a4e79f7536b4b4a5cc9eeb7a2470b1d622a726`（`main` `62f95f4`の上の
    1 commitで、候補のOCIのversionのlabelをCIで指定する入口とREADME）。CIの候補`44093466928`（`workflow_dispatch`、
    `release_version=v2321.2.0`）とPR `44093471860`は成功で、head_shaは候補
  - artifact `14333465844`（114,140,173 bytes、`sha256:9018b672b10096fe0de5b684d22295ca262a3a0a5bce3e1c797b0fbc9e955517`）を取り直して
    計った。4 fileは、返却の表と`candidate-manifest.json`（972 bytes、`25366528c8d637a8bb96d734b2b30b010b2b4da89cf0c524c7c4ba246ee99f0f`）に
    一致した：`bridge.oci.tar`（114,626,048 bytes、`6ae3201893676278939ccefb096ce74030aaa69050a8801cfc181aec3d9f3452`）、
    `wirescope-app.zip`（85,269 bytes、`09a62fc044ccd933614dc6a2cdf5c53b368202d450abd3d66680468b06268a1c`）、
    `wirescope-app.manifest.json`（2,339 bytes、`fe5f589872d2d64c83082d13b11f60ec302176e7760decde8de22e3ce59a7e99`。sourceは`37a4e79`）
  - Bridge OCIは`sha256:ae63f463f37eda03ca3442ae848aea03ea57eee9b0fdbc09b91c549370b19acb`（linux/amd64とlinux/arm64）。labelの`version`は
    `v2321.2.0`、`revision`は`37a4e79`の全桁
  - `v2321.0.0`から28 commit、34 file
  - 接続先の一覧を与えない起動（`2026-11-16-01`②）：Bridgeを環境変数だけで起動し、既定の先と`?sandbox=`で指した先の両方で、
    WebSocketからTCPへの往復が通った（返却の`legacy-env-smoke.mjs`。相手はtestの擬似のserver）。前からのtestも通った
- 公開のときに合わせること（Scratchの返却）：今の公開のworkflowには、Scratch OCIを作り直す経路がある。凍結したdigestのまま出す
  手順を、公開の票に書く（`2321.1`では、imageのworkflowを止めて出した）

### 凍結するexact set（2026-11-18、`2321.2-set-1`）

human ownerが承認した（2026-11-18「進めて」）。coordinatorがまとめた。2026-11-18に、候補のbranchの先頭が下のcommitのままであること、
CIのartifactが残っていること、GHCRのtagが下のdigestを指すことを、GitHubのAPIとloginしないRegistry APIで確かめた。protocolは
`23.3.0`。Pythonは範囲の外で、`2321.1.0`のまま

- McRemote：`release/2321.2.0@2ccf0b1aba6008c314abe6df4d19b6fffb60ff58`（PR #21で`main`へmerge済み、`5fca9f2`）。CI `43678473697`、
  artifact `14147053531`（`sha256:fe4eeaa73fe7b8de06401e3260cb96ba39a3d6466775c2948e2f1281dbb5e646`、期限2027-02-13）。
  `mc-remote-2321.2.0.jar` 348,720 bytes `16e927a79ea9b9ae9f1aa544cd5101eb3a6c39228ef9c0da7175853d100703f8`。JARを作ったjobは
  `ubuntu-24.04`（`20261111.370.1`）
- Scratch：`agent/scratch-23212-expanded-20261117@05f7326663627dc9429f0513a2b832e797ad47f5`（PR #38。human ownerが2026-11-18に
  `develop`へmerge commitで入れた：`8895313602301cf9561ab9ad9180582db1d5dad1`、treeは`05f7326`と同じ）。run `44096287207`、artifact
  `14334227788`（`sha256:8ce65baa9ec64c2c938ac47de3a4b03dd02292c66af18c9d8ff95bac03396b2c`、期限2027-02-15）。jobは`ubuntu-24.04`
  （`20261111.127.1`）
  - LANのZIP：Windows 264,511,615 bytes `1b75f50e2ccfbf3767c5ddeac014df8defeb0700c59127a6c01185dce85a2eaf`、macOS 268,863,280 bytes
    `8193e35c8e377e494ffa18dfe03f33b3036db6a90be5f1291c0c98e2118aced3`、Linux 274,119,333 bytes
    `651541f704cff1a392977d81da0cf4f6f99a006f5ac33297877d5f54b803bb20`
  - Scratch OCI index `sha256:830710e6f743579b6dc46ab90c790c6dde1cbd9df470364f32d746c0d094955f`（`scratch.oci.tar` 330,439,680 bytes
    `626015e456af2e11f671e8d7b5da9004f579d4a71c8ba040b81c30c6273c0cde`）、`scratch-gui.tar.gz` 141,146,067 bytes
    `7595eb9133f2eeb42a70beea48f02bf25867c0024fb3bbdd3c7b020cb78837f3`、`contracts.tar.gz` 2,641 bytes
    `ea16b791383b510de93cce8f43c072b5a9c856df7d23217f825af5cda392eb25`
  - candidate manifest 2,664 bytes `0772be11c1ae61405ef2cb5cc8d70e114439a106449edcd0372fb76c34f5be3d`。ブロック一覧の`sourceCommit`は
    `f9e6625`で、tagは`05f7326`を指す
- tooling：`agent/tooling-23212-candidate-20261117@37a4e79f7536b4b4a5cc9eeb7a2470b1d622a726`（PR #13、open）。CI `44093466928`、artifact
  `14333465844`（`sha256:9018b672b10096fe0de5b684d22295ca262a3a0a5bce3e1c797b0fbc9e955517`、期限2027-02-15）。jobは`ubuntu-24.04`
  （`20261111.370.1`）。Bridgeのindex `sha256:ae63f463f37eda03ca3442ae848aea03ea57eee9b0fdbc09b91c549370b19acb`（`bridge.oci.tar`
  114,626,048 bytes `6ae3201893676278939ccefb096ce74030aaa69050a8801cfc181aec3d9f3452`）、WireScope ZIP 85,269 bytes
  `09a62fc044ccd933614dc6a2cdf5c53b368202d450abd3d66680468b06268a1c`、manifest 2,339 bytes
  `fe5f589872d2d64c83082d13b11f60ec302176e7760decde8de22e3ce59a7e99`。Scratchの候補の中のものと同じ
- Unity箱庭：`ghcr.io/naohiro2g/mc-remote-unity-sandbox@sha256:eef8787de7f61f17e155742900a25013057e06a3b6c879f17d724e490b13460c`
  （tag `candidate-be17313`、labelの`revision` `be17313007155227a46098e7b8c85c381a0dd3f3`、PR #4、open）。linux/amd64のmanifest
  `sha256:81d3f07cb63f0afd358ee76652ab0e65fb5ceb96d9fe06507bdfa8776d2eca5f`、config
  `sha256:779cd8e58b03c62079afe78b6a5e7d873f37c2e71e0b2c9926c507c6f475c143`。公開のときは、同じdigestに`v2321.2.0`のtagを足す
  （`2026-11-17-02`）
- Paper 26.3は#244（human owner 2026-11-16）。McRemoteの自動の確認は、1.21.11 #132と26.3 #244で通った（「返却の照合（2026-11-15〜16）」）
- 人間の試験：McRemoteは`00-hub/23212-gate-live-test-instructions_ja.md`で続ける。ScratchとUnity箱庭は
  `00-hub/23212-gate-scratch-unity-test-instructions_ja.md`

### 公開VPSのUnity箱庭（2026-11-18）

- human owner 2026-11-18：`https://unity-sb.mc-remote.com/`は使える。`https://scratch.mc-remote.com/?extension=mcremote`から
  ペアリングできた
- coordinatorが外から確かめた（2026-11-18）
  - `unity-sb`と`unity-sb-lts`の`/healthz`は、どちらも`version` `2321.2.0`、`protocol` `23.3.0`、`tcpPort` `25575`
  - `/THIRD-PARTY-NOTICES.txt`は8,661 bytes、`b8473eb944d98f2b38d65353ff163f1c0fd5b21c5049df4bb68c41988f2164e0`（凍結したimageの中の
    ものと同じ）。Unity Webの`index.html`は6,895 bytesで、`productVersion`は`2321.2.0`
  - `scratch.mc-remote.com`のruntime config（`schema_version` 1）の接続先は、`sb`（既定）、`sb-beta`、`unity-sb`、`unity-sb-lts`の
    4つ。`scratch-beta`の一覧には入っていない（`2026-11-17-04`のとおり）。`scratch-lts.mc-remote.com`はまだ応えない
  - StackのPR #90は、2026-11-17に`main`へmergeされた（head `63b5370140fe2bce42c4279ffb5b0c91e58e0455`。`84add98`の上の1 commitで、
    同じcontainerに別名を持たせるもの。merge `0ebf1de8e874a1384c77a28ab20e1baa89b80a57`）
- Stackの返却（`00-hub/unity-sandbox-vps-instructions_ja.md`）は、`mc-remote-stack`の
  `handoff-materials/2026-11-17-unity-sandbox-vps/materials/RETURN_ja.md`（11,040 bytes、
  `9974ab558127fa13551d07a714c22bc18e946fa47e4a4357235257f5f6bad760`。knowledge `890945b`を読んだ）と、外のURLでの自動の確認の
  `result.json`（6,228 bytes、`aca43cc25d35ee24ac2f7765583bb29827a180704ca4fd1bdefa503a73ce156a`）。`SHA256SUMS`の3 fileは、coordinatorが
  手元で計って一致した
  - VPSのcontainer：`RepoDigests`とimageのIDは`sha256:eef8787de7f61f17e155742900a25013057e06a3b6c879f17d724e490b13460c`で、凍結した
    値と同じ。labelの`revision`は`be17313`の全桁、`version`は`2321.2.0`。`Config.User`は`1654`で、processのuidも1654。外へTCPの
    portを開けていない。`unity-sb`と`unity-sb-lts`は、同じcontainerのnetworkの別名
  - profileは`vps-server@19`、presetは`public-web-paper@18`のまま。ほかは今の公開の版（Scratch `2321.1.0`、Bridge `2321.0.0`、
    McRemote `2321.1.0`）
  - hello：Bridgeの`?sandbox=`で両方の名前へ、`protocol` `23.2.1`を申告して送った。認証の前は`auth_required`（`-32000`）。ペアリングの
    後は、`server`が`mc-remote-unity-sandbox` `2321.2.0`、`protocol`が`23.3.0`、`mc_version`が`1.21.11`、`permissions.buildRange`が1000。
    1つのtokenで、両方の名前に通った
  - 外のURLでの自動の確認：両方の名前の`/ws/sync`の最初のsnapshot、Bridgeを通したペアリング（Unity Webのchatで承認）、
    `world.setBlock`が両方の名前の`/ws/sync`に同じ`blockDelta`で届くこと、戻した後の`world.getBlock`。`mcrctl doctor`は全項目PASS
  - 確かめていないもの（返却）：実際のbrowserでのScratchの操作とUnity Webの表示（上のhuman ownerのペアリングが、その一部に
    当たる）、`2321.2.0`のScratchとBridgeとの結合、`scratch-lts`の組の一覧
  - 案（返却）：③uid 1654で、PR #90の構成（Caddy、network、doctor）を変えるところは無い ④今のBridge（`2321.0.0`）と同居する間は
    `25575`のまま。`2321.2`のBridgeへ移るprofileから、既定の`25585`へ戻す（Minecraftは`25575`、Unity箱庭は`25585`にそろう）
    ⑤`unity-sandboxes@1`の項目に`aliases`を持たせ、1つの項目で同じcontainerへ向ける（PR #90で入れ、VPSへ適用した）。版が
    分かれたら、2つの項目にする
- 気づいたこと：`scratch`のruntime configのお知らせ（「11月の接続先」）は、`sb`と`sb-beta`だけを挙げている
- human ownerの判断（2026-11-18）：①portは、手元のcompose、LAN、公開VPSのどれでも、Minecraftを`25575`、Unity箱庭を`25585`にする。
  公開VPSは`2321.2`のBridgeへ移るときに移す（`2026-11-18-01`、Stackの案④） ②Scratchのお知らせには、`2321.2`を出すときに
  Unity箱庭を足す（「2321.2リリースでは、Unity箱庭を足すのがいいね。」）。文はcoordinatorが案を作って見せる

### ScratchとUnity箱庭の人間の試験（2026-11-18〜19）

- 実施票`00-hub/23212-gate-scratch-unity-test-instructions_ja.md`。human ownerの報告による。記録は
  `14-evidence/records/2026-11-19-23212-scratch-unity-live-human_ja.md`
- serverの側（McRemote `2321.2.0`とUnity箱庭`be17313`）は、どの項目も決めた形で応えた。McRemoteの実施票の9と10のserverの側も、
  新しいScratchから見えた。前のclientで止まらないかは、McRemoteの実施票で見る
- Scratch `05f7326`：8、9、15、16、17で、errorの原因がminiに出なかった（`zero_direction`には、接続を確かめる案内が出た）。返却の
  `CHANGE_SUMMARY_ja.md`と違う。3は、前の版の設定を持つ機械が無く、確かめられなかった。ほかはできた
- Unity箱庭：Unity Webのchatで、日本語のIMEが使えない
- human ownerの判断（2026-11-19）：「Scratchを2321.2で直す。やり直し。」「両方作り直そう。」。同じ日に、`2400.0.0`を12月1日に
  出すと決めた（`2026-11-19-01`）。Scratchの直しは`2400`の票（`00-hub/2400-gate-candidate-instructions_ja.md`）へ移した。この版は、
  LTSとしてMcRemote `2321.2.0`（`2321.2-set-1`のまま）と、Unity WebのIMEを直したUnity箱庭`2321.2.0`を出す（`2026-11-19-02`）。
  Unity箱庭のブロックの追加は、12月12日の版へ回す
- 公開のときに確かめること：Chromeが、GitHubのActionsのartifactのZIPのダウンロードを、危険なファイルとして止めた（Ubuntu、
  Windows）。公開の配布の経路でも同じになるか

## 2026-11-06 `2321.1`横断release gate（CLOSED）

- gate coordinator: knowledge担当session（Claude Code）。人間による明示handoffなしに他担当へ移さない
- human release owner: プロジェクトオーナー
- current phase: **CLOSED**（2026-11-10、human ownerの判断）。2026-11-06に開き、2026-11-09にMcRemote、Python、Scratchの
  `2321.1.0`をLatestとPyPI.orgへ出して、箱庭を更新し、ホームページを同期した
- 位置づけ: 初回stableの後の最初の機能のrelease。betaを挟まない（`2026-10-22-03`）。番号は台帳
  （`00-hub/release-train-notes_ja.md`）で予約した（`2026-11-05-02`）
- contract: protocol `23.2.1`のまま。wire、API、共有fixtureは変えない
- 範囲（human owner 2026-11-06）:
  | component | 入れるもの |
  | --- | --- |
  | McRemote | 座標・時刻HUD（`2026-10-13-01`、`11-plugin/platform-design_ja.md` §11）のうち、protocolを変えない部分。HUDのAPIとWireScope IDを取得するAPIは入れない |
  | Scratch | パレットの頭出しの修正、pickerの検索の改善。本家への追従も一緒に出す（human owner 2026-11-07） |
  | Python | starterの接続先を`sb-beta`から`sb`へ（human owner 2026-10-22、2026-10-22の節） |
- 範囲の外（human owner 2026-11-06）: minecraft-remote-tooling、LANパッケージのランチャーと`はじめに.html`、サーバーの再起動の後の
  接続、WireScopeの観測の開始と終了、世界定数（`2400`へ）
- 箱庭: DirectionHUDを今回外す（human owner 2026-11-06。`2026-10-22-05`の「McRemoteのHUDへ取り込めるまで残す」の条件が来た）
- 人間の試験: HUDを1.21.11と26.3の両方で見る（human owner 2026-11-06）
- 未決: Stackのpresetと箱庭の更新の手順

### 返却の照合（2026-11-06〜07）

- Python: 候補`agent/python-2321-1-starter@09bbda421645235b2433a6c205d528be15a49f34`、CI 42227543303（5 jobs成功）。
  `v2321.0.0`からの差分は29 filesで、E1の返却（`ac8969f9113afd18f5878068fa8806e89c21f5df`）を含む。`mc_remote/`、`.github/`、
  `scripts/`、LICENSEは変わらない。wheel 196,026 bytes、SHA-256
  `ee80d81be4128f8e2327646f607fbc46053bec91a527eb9140f54c9dc9d6a26f`。`sb.mc-remote.com`への実際の接続は未検証。
  release本文はhuman ownerが編集する（E1の部分は外した）
- McRemote: 候補`feat/coordinate-time-hud@5b78ded96d1ad6d45160b67c5f8a13e14adb3fc8`、CI 42291740554（7 jobs成功）。JAR
  340,193 bytes、SHA-256 `cd1fff723b2b8349f45184b940cd5da1ca3cdcacc9bad988fa71cd00ea960112`。前の候補
  `b42886c51b9076a5c0510404a804b0f031dcdc5e`から、交換での切り替えを既定で有効にし（`db7f7db`）、状態の表示を`on`／`off`に
  した（`2492150`、`5b78ded`）。差分は8 filesで、wire、hello、権限、保存データは変わらない。Paperの自動の確認（1.21.11と
  26.3）は`db7f7db`のJARの結果を使う。新しいJARとの差は`CoordinateHud.class`の状態の文字列だけで、HUD関連のunit（Java 21と
  25で各48件）が確かめている。実際の画面とキーは人間の試験で見る
- Scratch: 候補`agent/palette-picker-2026-11-06@07f98ebf9be84db5ad2467cebe2c166bbe4c43f5`。PR 29でdevelop
  `11bce3193c524135931a5bf342a9edb1bfdfbbac`へmergeし、treeは候補と同じ。CI 42245524926（push）と42245536170（PR）、
  配布物の生成42245622899はsuccess。作り直すのはWeb editor、LANの3 OSのZIP、Scratch OCI。LANのランチャーは
  `v2321.0.0`と同じで、「はじめに.html」は版の表示2か所だけを変えた。`v2321.0.0`からの差は205 commits、167 filesで、
  大半は本家への追従（PR 27、28）。SVG sandbox、作品を読み込むときの定義の修復、依存の更新を含み、推奨ブラウザの
  下限がChrome／Edge 124、Firefox 125、Safari 17.4へ上がる。McRemoteの拡張のwireとAPI、Bridge、WireScope、共有
  fixtureは変わらない。pickerの確認は合成のcatalogで、実サーバーへの接続は未検証
- human ownerの判断（2026-11-07）: HUDの初版を確定した（`2026-11-07-01`、`11-plugin/platform-design_ja.md` §11）。HUDの
  解説ページは今回作らず、追って作る。McRemoteのrelease本文はhuman ownerが編集した
- human ownerの判断（2026-11-07）: Scratchは本家への追従と一緒に出す

### 凍結するexact set（2026-11-07、`2321.1-set-1`）

coordinatorがまとめた。2026-11-07に、3つの候補のbranchの先頭が下のcommitのままであること、CIのartifactが残っていること
（期限は3つとも2027-02-04）をGitHubのAPIで確かめた。配布物を作ったjobは3つとも`ubuntu-24.04`（`20261101.360.1`）で動いた

- McRemote：`feat/coordinate-time-hud@5b78ded96d1ad6d45160b67c5f8a13e14adb3fc8`。CI `42291740554`、artifact `13540651077`
  （`sha256:9dd6d88106b3415f96cd51c34064d39bbda362411390594462ab3644eb140803`）。`mc-remote-2321.1.0.jar` 340,193 bytes
  `cd1fff723b2b8349f45184b940cd5da1ca3cdcacc9bad988fa71cd00ea960112`
- Python：`agent/python-2321-1-starter@09bbda421645235b2433a6c205d528be15a49f34`。CI `42227543303`、artifact `13507135196`
  （`sha256:3c35499f479bfe0874ef7ddb4e2b04a349cf0118df3efab9a2d8dbdf42c12177`）。wheel 196,026 bytes
  `ee80d81be4128f8e2327646f607fbc46053bec91a527eb9140f54c9dc9d6a26f`、sdist 190,241 bytes
  `2d49d096eb30c8721627f8d8f878551396a8f0d298466a007ce1b71559e255d9`
- Scratch：`agent/palette-picker-2026-11-06@07f98ebf9be84db5ad2467cebe2c166bbe4c43f5`（develop `11bce31`と同じtree）。run
  `42245622899`、artifact `13518071543`（`sha256:73a6aadbc91571d12f71218f40f54d00b626d05cd148ba8c26f9ec85fe8b6833`）。LANのZIPは
  Windows 262,461,767 bytes `c077a3b3241cc784b676dc7d0ee25a8f58715c1539961ee876be2325153e0bd4`、macOS 266,813,430 bytes
  `ba8d2320bda3f60f85d94ed6f96ba6878673a70e08f773cf4b6110268ddcdb0a`、Linux 272,069,485 bytes
  `a5b8b976da9a02175b7aec67933f7ca76a52052ede11db3ba2f00ff0df8de23c`。Scratch OCI index
  `sha256:7f79830e7b625ab7d90dccbd5be949bbacd93d83686a3f4c16c9feb4a9dddb6a`（`scratch.oci.tar` 326,607,872 bytes
  `66440ff7e9cff1cdf322394e9613caef0bfe198eeec44d910e901fe8ea54b777`）、`scratch-gui.tar.gz` 139,262,746 bytes
  `0f0b2597a8694863fb264340c1b3b89685849c85ce7c32e9f4b210e645fbdff8`
- tooling：`v2321.0.0`（`6447f6e8cbfbeeb9d229990b5c4f6e82a5875666`）のまま。WireScope ZIP
  `da3da0b6cf4d05265bc0c11abaa4913208c7cfc3600b0c3e78c93a356fc431ad`、manifest
  `3dd668a236463809a4cdc6d19375f3e6d75eea0c8089a616d2b761d3a4a05235`、`bridge.oci.tar`
  `3982876466fb860dca250438d73e18e441a2a85d67d9f149f537a7a8d1a1c44c`、Bridgeのindex
  `sha256:305d6e38b36e195a0e158522f32f3a8c45d39da2aeec7b7e46f785c920406acf`。Scratchの候補の中のものと同じ
- Paper 26.3は#244（human owner 2026-11-07。箱庭も人間の試験も）：`paper-26.3-244.jar` 55,279,049 bytes
  `9601f9a26a2a52a0f2c807cf1abf691f96ee4fb287878313b601cebc2c51eabf`（PaperMCのAPIで2026-11-07に確かめた。STABLE、2026-11-06の
  build、この日の最新）。McRemote担当の見立て（2026-11-07、human ownerが貼った返却。記録のfileは無い）：#231から#244までの13
  buildの変更に、McRemoteの修正が要りそうなものは無い。いちばん広いのは#237（Moonrise）、看板のAPIは#238で変わったので、看板の
  読み書きも自動の確認に含める。HUDの表示、照準、Fでの切り替えを直接変えるものは無い。McRemoteの候補は`5b78ded`のままとし、
  26.3の自動の確認を#244でやり直す。1.21.11とunitはやり直さない
- 公開VPSの26.3のセット：Paper 26.3 #244。ほかはStackの返却の後に足す（Stack宛ての票）
- McRemoteの26.3 #244での自動の確認（2026-11-07、`handoff-materials/2026-11-07-23211-paper244/materials/handoff_ja.md`、8,622 bytes、
  `5cf1c580a1baff85c69e466bc5d52530c3dc14904b95dbcc01f7845381096db4`。knowledge `f40b003`を読んだ）：凍結したJAR（`cd1fff72…`）と
  Paper #244（`9601f9a2…`）、Temurin 25.0.5+8で、通常の8 groups、再起動の後の4 groups、両回のlifecycleと正常終了、
  `toggle_on_swap`を省いたときの補完がPASS。看板は表裏、色、装飾、1行の更新、入力エラーまでPASS（#238）。group名、結果、
  catalogの要約は#231と同じ。coordinatorは、branchの先頭が`5b78ded`のままで、使ったJARとPaperのidentityが凍結値と同じであることを
  確かめた。HUDの実際の画面とキーは人間の試験で見る
- Stackの返却（2026-11-07、`handoff-materials/2026-11-07-stack-23211-investigation/materials/RETURN_ja.md`、22,891 bytes、
  `cb2bc2b98b6af79324b2625f8b6ffbcacbe7ee6a724d0fdddea8790e9b0397f9`、追補`PLUGIN_FOLLOWUP_ja.md`。Stack `main@2b5c048`、
  knowledge `f40b003`を読んだ。公開VPSは読み取りだけ）
  - preset：新しく`public-web-paper@18`を作る案。McRemoteは公開のReleaseの`2321.1.0`のJAR、Scratch OCIは
    `sha256:7f79830e7b625ab7d90dccbd5be949bbacd93d83686a3f4c16c9feb4a9dddb6a`、Paperは26.3 #244。profile `vps-server@18`、Bridge、
    WireScope、runtime image、heap、worldは変えない
  - DirectionHUDとOtterLibを外す。OtterLibを依存にしていたのはDirectionHUDだけ
  - `hud.*`：Stackが作るconfigにも今の箱庭のconfigにもkeyが無い。配布の既定で補われるので、Stackの変更は要らない
  - 箱庭の更新：同じvolumeでの通常の更新（`deployment update`）。worldは変えない。止まるのは2〜5分の見込み（枠は10〜15分）
  - `/candidates/`：経路は今も配られていて、置く前の作業は要らない
  - Scratchのブロック一覧：凍結した`07f98eb`の`site/blocks.json`は`2321.0.0`のままで、`site/2321.1.0/`が無い。記録された
    生成元は候補の祖先でなく、2026-11-01に直した照合の条件を通らない
- human ownerの判断（2026-11-07）: ①Scratchのブロック一覧は、Scratch担当が`2321.1.0`の一覧を新しいcommitで作る。Scratchの
  凍結は、その返却を見て取り直す ②Stackは、残るpluginを全部入れて、隔離したworldの写しでPaper #244の事前の起動をする
  ③pluginはGeyserを2.12.1-b1294へ、LuckPermsを5.5.91へ上げる。ほかの7本は最新版と照合して今と同じ版（human ownerが
  Stackに伝えた方針「基本的には最新版に追従し、問題がないか確認する」）
- 人間の試験（human owner 2026-11-07）: 実施票`00-hub/23211-gate-live-test-instructions_ja.md`。候補は
  `https://mc-remote.com/candidates/2321.1.0/set-1/`に置く（`2026-10-18-07`の形。下の`2321.1-set-2`で`set-2/`に替えた）。
  Paperは1.21.11 #132（Ubuntu、Java 21）と26.3 #244（Windows、Java 25）。Scratchのタブレット（iPad、Android）は公開の後に
  公開のWeb editorで見て、問題が出たら次の版で直す
- Scratchのブロック一覧の返却（2026-11-07、`handoff-materials/2026-11-07-scratch-23211-block-list/materials/RETURN_ja.md`、
  12,634 bytes、`4f0e9010a523bf71fb01ce8ac26cabebd7d8ae17802fb24db4b6cf8bd8977ab5`。knowledge `088b734`を読んだ）
  - commit `4a08a6e798d82a35e20c988d93cbb7d5a793220c`（親は`11bce31`）。PR 30でdevelop
    `57fb7691bb5d9a5895785b200ae78734240ebfa6`へmergeし、treeは同じ（`55c68c4d1da2ce5984b6b6640ecef544a3d60244`）。差分は
    `mc-remote/block-reference/site/`の中の64 fileだけ（`site/blocks.json`、`site/index.html`、`site/2321.1.0/`の62 file）。
    CI 42328403335（push）、42328588564（PR）、42332137940（merge後）はsuccess。coordinatorがGitHubのAPIで確かめた。凍結した
    `07f98eb`は新しいcommitの祖先
  - 生成：凍結した`scratch-gui.tar.gz`（`0f0b2597…`）を展開したeditorから、`scripts/build-mcremote-block-reference.cjs`で作った。
    `release: 2321.1.0`、`sourceRef`と`sourceCommit`は`11bce3193c524135931a5bf342a9edb1bfdfbbac`。ブロックは56
  - `2321.0.0`との違い：ブロックの数、ID、順序、日本語と英語の表示、説明、入力、分類、画像（SVG 58枚）は全部同じ。変わったのは
    版と生成元の記録だけ
  - 凍結した配布物への影響：Web editor、Scratch OCI、`contracts.tar.gz`には`site/`が入らない。LANの3つのZIPは、同梱する
    sourceの`data/source/scratch-source.tar.gz`に入る。今の公開のworkflowは、tagの指すcommitと配布物の生成元が同じことを
    求めるので、`07f98eb`の配布物を新しいcommitのtagで公開することはできない
- Stackの作業の返却（2026-11-07、`handoff-materials/2026-11-07-stack-23211-work/materials/RETURN_ja.md`、13,463 bytes、
  `4daca9ee07587414245d99a1b5e34ccc96fd68a2f9106c3e7df9f53288eba603`。knowledge `088b734`を読んだ）
  - #244での事前の起動：Stackの手元の検証機で、独立したcontainerを、公開のportを開けずに動かした（公開VPSは空きのmemoryが
    足りない）。公開VPSの完成済みのbackupの写し（939,102,968 bytes、`31a5da45fa45e374303c0ecdcdbb2cc18c243f25018c586e2b81b21919c0e6f2`）
    を使い、公開の箱庭には触れていない。runtimeは`sha256:69b73187717bf509fa30937b4e4c202dddf18e523cc9668dcf31dd62851a66f0`
    （Temurin 25.0.5+8）、heap 3G／3G
  - 使ったJAR：Paper #244と凍結したMcRemoteのJARは凍結値と同じ。Geyser 2.12.1-b1294 `Geyser-Spigot.jar` 52,208,355 bytes
    `71c9ebd88fb729ff8dd881de5846a1cea04eb4ce89dc1004e67002d8a5077e4c`（公式のAPIの値と同じことをcoordinatorも確かめた）。
    LuckPerms 5.5.91 1,509,565 bytes `2a6834c51830b133ec8763703391b20240f7a3b4748746503251a45d70cf1b39`（公式のdownloadの実物を
    計測した値。公式の期待値は見つからない）。ほかの7本は今の版。全部のidentityは返却の`FILE_IDENTITIES_ja.md`
  - 結果：Paperの`Done`まで17.152秒。DiscordSRVを除く9本が有効。DiscordSRVは二重の接続を避けてtokenを空にしたので、
    有効化とDiscordへの接続は確かめていない。予期しないERROR／FATALは0件。McRemoteの`hud.enabled`と`hud.toggle_on_swap`は
    `true`で補われた。DirectionHUD、OtterLib、旧McRemoteのJARは残っていない。Geyserのping（b1293の修正の経路）と`/v1/join`
    （HTTP 200）、LuckPermsのDB（H2の写し）、ServerBackup、worldの3つのdimensionの読み込みが通った。正常な停止は1秒以内
  - preset草案とrunbookの修正：`agent/stack-23211-preparation@4872d39eb52be9fd341d0d6e69e2d966bede53d7`、PR 86（draft、
    未merge、6 file）。`public-web-paper@18`の草案と周辺pluginの入力（McRemoteのReleaseの値は空欄）、runbookの2か所
    （周辺pluginの方針、Scratchの一覧の照合の条件）。Stackにはrepoの中のCIが無く、pytest 628件とruffのpassはStackの申告
  - 公開の後の残り：presetの正式な収容、merge、箱庭の更新
- human ownerの判断（2026-11-07）: Scratchは、`57fb769`で候補の配布物を作り直し、`2321.1-set-2`として凍結し直す。tag、配布物の
  生成元、ブロック一覧の生成元をそろえ、今の公開のworkflowと2026-11-01の照合の条件をそのまま使う。人間の試験はまだ始めて
  いないので、やり直すものは無い。却下＝凍結した`07f98eb`の配布物をそのまま使い、tagだけを新しいcommitへ向ける（昇格の
  手順を別に作ることになり、tagと生成元を分ける運用が加わる）。McRemoteとPythonは`2321.1-set-1`の値のまま

### 凍結し直すexact set（2026-11-07、`2321.1-set-2`）

coordinatorがまとめた。`2321.1-set-1`から、Scratchの行だけを替える。McRemote、Python、tooling、Paperは`set-1`の値のまま。
人間の試験の候補は`https://mc-remote.com/candidates/2321.1.0/set-2/`に置き、Stackが置く（rc1と同じ）

- Scratch：develop `57fb7691bb5d9a5895785b200ae78734240ebfa6`。run `42350684690`（`workflow_dispatch`、develop）、artifact
  `13565862576`（`sha256:47a4f4601dbec0c2e8fc58d9359f69290fda4c1f4f2f58bb387e73590a172050`、期限2027-02-05）。coordinatorが
  GitHubのAPIで、runの`head_sha`、結論、artifactのdigestと期限、developの先頭が`57fb769`のままであることを確かめた。jobは
  `ubuntu-24.04`（`20261101.360.1`）で動き、`set-1`と同じ
  - LANのZIP：Windows 262,508,252 bytes `8edf5c1890df3550b3d4ffdd8d39dfbc1cbd35509531266ebd5e80103cab7ad6`、macOS
    266,859,915 bytes `d9bb5976f62ad5043130c911551f23b0f4b127a5f0a80a6465ff8cd7decb768e`、Linux 272,115,968 bytes
    `52f1f4b3eff59cec44c634c8974d5b41cfb18ee873d1348021e7e1831a2cbe42`
  - Scratch OCI index `sha256:f3bcf6a6e9ae939e8a8781628ad1e9b40507286da34224f91dfba711a4920c67`（`scratch.oci.tar`
    326,605,824 bytes `c1dc8dc79a4e7dd351af728aa5e80677ce3aa08a84f8a4583dc9b4d9d84d7e10`）
  - `set-1`と同じbytes：`scratch-gui.tar.gz`（`0f0b2597a8694863fb264340c1b3b89685849c85ce7c32e9f4b210e645fbdff8`）、
    `contracts.tar.gz`（1,908 bytes `48948ba47d55409f02a8ff8e0d44021b07859e11ffa5ca0f8598e6ef06082390`）、Bridge（index
    `sha256:305d6e38b36e195a0e158522f32f3a8c45d39da2aeec7b7e46f785c920406acf`）、WireScopeのZIPとmanifest
  - candidate manifest 2,664 bytes `19aec7258f726f11ce497783b0e3c9b97f39be4fc4d8ccd7f25cfdc084061d47`。`source.commit`、LANの
    `.artifact.json`の`source_commit`、ZIPの中の`data/identity.json`は3つのOSとも`57fb769`
- Scratchの作り直しの返却（2026-11-07、`handoff-materials/2026-11-07-scratch-23211-rebuild/materials/RETURN_ja.md`、12,161 bytes、
  `18c3a970f6e8e318b377ba0b39156eb094100c3d266478b723051c7a1bb8cf93`。knowledge `087ff84`を読んだ）
  - LAN：3つのOSとも、ZIPの中で変わったのは`data/source/scratch-source.tar.gz`（ブロック一覧の64 file）と`data/identity.json`
    だけ。editor、ランチャー、「はじめに.html」、Node、Bridge、WireScopeは`set-1`と同じbytes。同梱sourceに
    `site/2321.1.0/`の62 fileが入っている
  - OCI：Webのfileの中身は`set-1`と同じで、変わったのは入力の`SOURCE_REVISION`と`SOURCE_DATE_EPOCH`、COPY layerのfileの
    mtime、build履歴とSBOM、provenanceの記録。Scratch OCIは、同じ中身でもbuildのたびにdigestが変わる
  - 一覧のJSONの`sourceCommit`は`11bce31`のまま（`57fb769`の祖先で、間はsiteの生成物だけ。2026-11-01の条件を満たす）
  - smoke：manifestとacquisitionとLANの境界、Python archiveのtest、LinuxのZIPのsmokeはPASS。実機と人間の操作は人間の試験で見る
- 候補の配置（2026-11-07、Stack、`handoff-materials/2026-11-07-stack-23211-candidates/materials/RETURN_ja.md`、5,785 bytes、
  `779cc1d3ed9a97d07ce1760564c5d72ca55eeea23201c0e6497b0e9ba33d0c85`）：3つのartifactの外側のdigestを照合し、JAR、wheel、LANの
  LinuxとWindowsのZIP、`SHA256SUMS`を`set-2/`に置いた。手元とVPSの上の`sha256sum -c`は4件ともOK。Minecraftとconfig、
  Caddyには触れていない
- 外からの照合（2026-11-07、coordinator）：HTTPSで5 fileを取り、4件のbytesとSHA-256が凍結値と全桁で一致し、`SHA256SUMS`の
  中身も凍結値と同じ。4件とも200で、Content-Typeは`application/java-archive`と`application/zip`（`.whl`も）、`x-robots-tag:
  noindex, nofollow`、`Content-Encoding`無し（gzip等を受け入れると伝えても）、`accept-ranges: bytes`でRangeに206。
  `/candidates/`、`/candidates/2321.1.0/`、`set-2/`は404で一覧を出さない
- Stackのpreset草案：Scratch OCIを`set-2`のdigestに替えたcommit `e5571f7f3898430deafe2ac36c71d9e2f766426a`を、
  `agent/stack-23211-preparation`へpushした（pytest 628件、ruff、catalogの検査はStackの申告）。PR 86は、その前の`4872d39`の
  まま2026-11-07に`main`（`a2891cf0b2964166a3b820251fa3e9f0c7707d2a`）へmergeされていて、`e5571f7`は`main`に入っていない。
  `main`の`public-web-paper@18`の草案はScratch OCIが`set-1`のdigestのまま。草案はregistryとcatalogに載っていない

### 人間の試験（2026-11-07〜09）

- human ownerが実施票`00-hub/23211-gate-live-test-instructions_ja.md`に沿って、`set-2`の候補で行った。記録は
  `14-evidence/records/2026-11-09-23211-set-2-live-human_ja.md`（報告ベース）
- Ubuntu（Paper 1.21.11 #132、Java版26.3をViaVersion経由）：HUDの1〜5、Scratchの6〜9が、すべて実施票のとおりにできた
- Windows（Paper 26.3 #244）：統合版26.63（Geyser経由）でHUDの1、3〜5ができた。2のFは、統合版にオフハンドの交換が無いので
  効かず、commandでは切り替えられた。Java版のclientでもHUDとFが動いた。Pythonは候補のwheelで、localhostと公開の箱庭（starterの
  既定の`sb.mc-remote.com`、port 25575）へつなぎ、ペアリング、チャット、setBlock、getBlockが通った
- 見つかったこと4件はNOTESへ置いた：①HUDが接続に結びつくことの違和感（2026-11-07のHUDの原点の行に追記） ②ゲーム内の文の
  言語（2026-11-08） ③統合版との差（2026-11-09） ④同じ端末でプレイヤーを替えたときの保存したtoken（2026-11-09）
- human ownerの判断（2026-11-09）：見つかったことは、どれも`2321.1`を止める理由にしない。①は`2026-11-07-01`のとおり、②と③は
  次のリリースで調整する、④は今回の変更の外にある仕組み（`2321.0.0`での再現は見ていない）。`2321.1-set-2`を公開へ進める

### 公開（2026-11-09、`00-hub/23211-gate-release-instructions_ja.md`）

- McRemote：<https://github.com/Naohiro2g/McRemote/releases/tag/v2321.1.0>（2026-11-08T20:26:59Z、JSTで11/9 5:26）。返却
  `handoff-materials/2026-11-09-23211-release/materials/RETURN_ja.md`（7,812 bytes、
  `622bcad5a9a83235b66925397224a19b8661053024067d2dbc060b4957af3449`。knowledge `2f33718`を読んだ）
  - coordinatorがGitHubのAPIで照合した：annotated tag `v2321.1.0`（object `57fc4fec5e03835d7d53b27d67dfd773f1ba1127`）は
    `5b78ded96d1ad6d45160b67c5f8a13e14adb3fc8`を指し、`main`も同じ（`77b77c6`からfast-forward）。`prerelease=false`、`draft=false`、
    Latest。`v2321.0.0`のReleaseは残る。5つのassetを取り直して計り、返却の値と全桁で一致した。JARは凍結値
    （340,193 bytes、`cd1fff723b2b8349f45184b940cd5da1ca3cdcacc9bad988fa71cd00ea960112`）。`manifest.json`（2,063 bytes、
    `994e4a7d210ba329c9b9e538a2f636756f07cb0865b736fe96ab51432d865389`）のJARの値も同じ。公開のrun `42520172238`（`promote`、
    success）のRunner Imageは`ubuntu-24.04` `20261101.360.1`
  - 公開のworkflowは、tagのCI `42519567217`のartifactから昇格した。ZIPの外側のdigestは凍結のartifactと違うが、中のJARと宣言は
    同じbytes（McRemoteの申告と`tag-ci-comparison.json`。JARはcoordinatorも上で照合した）
  - verificationの記録：human ownerの指示（2026-11-09）で、凍結したJARとPaper 1.21.11 #132（54,846,016 bytes、
    `5ffef465eeeb5f2a3c23a24419d97c51afd7dbb4923ff42df9a3f58bba1ccfba`）、Temurin 21.0.13+9で自動の確認をやり直し（PASS）、
    `mc-remote-verification-1.21.11.json`（63,279 bytes、`45c0b5e6d7254a83d820ed7702ad3e67a1540f1d1c7a4ea1dc1aef4ce6c550e1`）を
    その記録にした。26.3は#244の記録（63,801 bytes、`9c3492739c8088d413f8d3aafad0b733d732db3a1c159363a0e5eb4d5c72b1b5`）。
    添付の記録は2つとも凍結したJARで採ったもの。`db7f7db`の記録は付け替えていない
  - 本文：human ownerの原稿に、「統合版ではFで切り替えられない」、APIと通信は`2321.0.0`と同じこと、feedbackの入口を足した
- Python：<https://github.com/Naohiro2g/minecraft-remote-api/releases/tag/v2321.1.0>（2026-11-08T20:27:02Z）。返却
  `handoff-materials/2026-11-09-python-23211-release/materials/release-result_ja.md`（6,520 bytes、
  `9722dc32c3c4f200602c1f5922b437fd2ff0de1cec0ab7352504211dc88e328d`。knowledge `2f33718`を読んだ）
  - coordinatorが照合した：annotated tag `v2321.1.0`は`09bbda421645235b2433a6c205d528be15a49f34`を指し、`main`も同じ（`fac0313`
    からfast-forward）。Latest。`v2321.0.0`のReleaseは残る。wheelとsdistを取り直して計り、凍結値と全桁で一致した。
    `manifest.json`は675 bytes、`460f1558135dbf3e8095bbc8133946641a5eff61ab5f13db3deeb8c693b7c614`で、候補のmanifestとの違いは
    `release_tag`（`null`→`v2321.1.0`）だけ。公開のrun `42520379366`の`prepare-publication`と`publish-pypi`のRunner Imageは
    `ubuntu-24.04` `20261101.360.1`
  - PyPI.org：coordinatorの照合の後、human ownerが承認した（2026-11-09）。`publish-pypi`はsuccess。PyPI.orgのJSON APIで、
    `minecraft-remote-api` 2321.1.0のwheel（196,026 bytes）とsdist（190,241 bytes）のSHA-256が凍結値と全桁で一致し、yankedでなく、
    最新版が`2321.1.0`であることを確かめた
- Scratch：<https://github.com/Naohiro2g/scratch-editor/releases/tag/v2321.1.0>（2026-11-08T22:44:58Z）。返却
  `handoff-materials/2026-11-09-scratch-23211-release/materials/RETURN_ja.md`（8,146 bytes、
  `9880e4bc6838dd044030f308c7d6312c9402115b21c201db6a665e745964b7e3`。knowledge `2f33718`を読んだ）
  - coordinatorが照合した：annotated tag `v2321.1.0`（object `1b62f8b0eddd62dad007b00f5a6979e89fd83174`）は
    `57fb7691bb5d9a5895785b200ae78734240ebfa6`を指し、`develop`も同じ（動かしていない）。`v2321.0.0`は`ffb496e`のまま。Latest。
    8つのassetのsizeとGitHubのdigestが凍結値と全桁で一致した（LANの3つのZIP、`scratch-gui.tar.gz`はGitHubのdigestで照合し、
    取り直していない。`contracts.tar.gz`、WireScopeの2つ、`manifest.json`は取り直して計った）。GHCRの
    `mc-remote-scratch:v2321.1.0`のindexは`sha256:f3bcf6a6e9ae939e8a8781628ad1e9b40507286da34224f91dfba711a4920c67`、Bridgeは
    `sha256:305d6e38b36e195a0e158522f32f3a8c45d39da2aeec7b7e46f785c920406acf`のまま（loginなしで取った）
  - `manifest.json`（2,093 bytes、`bd66f04446bdd37f221dba52df968d4d04e74886b9d6eddc59bf7e0be49171e6`）：`release_tag` `v2321.1.0`、
    `source_commit`は`57fb769`の全桁。中の8項目（Scratch OCI、Bridge OCI、WireScopeの2つ、contracts、LANの3つ）の値は凍結値と
    同じ。候補のmanifestからは公開の形式への変換で、`scratch-gui.tar.gz`は公開のmanifestに載らない（`2321.0.0`と同じ生成器）
  - 本文：coordinatorが見た案（4,763 bytes、`468f0d1e…`）から、human ownerの指示（2026-11-09）で1文だけ替えた（カテゴリ名の
    版の列挙を外した）。公開の本文がその1行の違いだけであることを照合した
  - image workflow（`312664341`）は止めて出し、activeへ戻った。`release:published`による新しいimageのrunは0件。生成run
    `42350684690`のRunner Imageは`ubuntu-24.04` `20261101.360.1`（凍結の記録のとおり）
- 3つの公開に使ったjobは、どれも`ubuntu-24.04` `20261101.360.1`で、凍結の候補を作ったjobと同じ
- Scratchのブロック一覧（2026-11-09、coordinator）：tag `v2321.1.0`の`mc-remote/block-reference/site/`を、ホームページの
  `/api/scratch/`へそのまま入れた（`8c2a69f`、64 file）。2026-11-01の条件（`sourceCommit` `11bce31`がtagの指すcommitの祖先で、
  間はsiteの生成物だけ、tagの`site/`と同じbytes）を満たす。ホームページへ出るのは、human ownerが同期してから

### 箱庭の準備（2026-11-09、Stack）

- 依頼：Stackへの票（作業1〜3。4のapplyはhuman ownerが時刻を知らせてから）。返却
  `handoff-materials/2026-11-09-stack-23211-sandbox-preparation/materials/RETURN_ja.md`（11,817 bytes、
  `d3b63ab1ae76e3043bccb50d6dde2d820068204416017e755193828b29e85a6d`。knowledge `ccc4a6c`を読んだ）。同じ場所の`SHA256SUMS`の
  19件は一致した
- preset：`deploy/23211-sandbox-preparation@7185c726c1258ec5cb348abeef95ee4d290e7b18`、PR 87（open、draftでない、未merge。
  `main` `a2891cf0b2964166a3b820251fa3e9f0c7707d2a`から）。`public-web-paper@18`をregistryとcatalogに載せた。presetのcontent
  SHA-256 `e9fe4c6f4e0be3c02d95a52f2e95904463fbd5cdd0250e13518ce7aa566a4b3e`、profile `vps-server@18`（content
  `3d659e8f49e99a7547c331692d8593845550f5cd19a40fc1b33334c89cf432b8`）。Scratchの`runtime-config`のschemaとfixtureを
  `57fb769`の分として収めた
  - coordinatorがGitHubのAPIで照合した：PRのcommitは3つ。`2ab63f8`の2つのfileは`e5571f7`とblobが同じ。PRの先頭から取った
    presetの値は票と全桁で同じ（McRemoteは公開のReleaseのURLと`cd1fff72…`、Scratch OCI `f3bcf6a6…`、Bridge `305d6e38…`、
    Paper 26.3 #244 `9601f9a2…`、runtime `69b73187…`）。`hud.*`は無い。GitHubには、この先頭のcheckの結果が無い
  - 検査（Stackの申告）：pytest 629件、ruff、catalogの`--check`、append-onlyの検査が通った
  - 公式のReleaseの収集：McRemoteのJARと`manifest.json`、verificationの記録2つ、Scratchの`manifest.json`と`contracts.tar.gz`の
    値は、上の「公開」の照合と同じ
- plan：`sha256:af582efee1b62ef8f952db83bf308caacf3dac05e9c9db7f3a5d197588041bce`（`prepared`）。`public-web-paper@17`→`@18`、
  lock `sha256:e4beef4927ecbe5ca60205d04ddfe8200bd41e74960f165fa348fea6bfd37bb3`→
  `sha256:cb5793011d7160edaf321ef1072d1affeb89d300ed8acb058ac3bbc75ab6c5c7`。同じvolumeでの更新で、world、heap、networkは続く
  - 周辺のpluginは11本→9本。DirectionHUDとOtterLibが外れ、Geyserは`71c9ebd8…`、LuckPermsは5.5.91 `2a6834c5…`へ。ほかの7本の
    SHA-256は、2026-11-07の`FILE_IDENTITIES_ja.md`と同じ（coordinatorが照合した）
  - 稼働中の4つのcontainerとsourceのfileは、planの前後で変わっていない。doctorは全項目が成功
  - McRemoteのconfig：今のconfigとseedの共通のkeyの差は`supported_mc_versions`だけ。apply後に保存した値と比べ、変わったらその
    keyだけ戻す。HUDのkeyは新しいJARが補う
  - お知らせは今の「11月の接続先」の文を続ける
- 手順：止まるのは2〜5分、枠は10〜15分の見込み（公開VPSでの実測ではない）。backupは止める前に作り、内容を確かめる。更新が
  失敗したときは自動でsourceの構成へ戻る。更新が終わった後に旧版へ戻すのは、保存したprojectを元へ戻す手作業。どちらでも
  world、session、ペアリングは巻き戻らない
- 確かめていないこと：公開VPSでの新しいセットの起動、DiscordSRVの接続、人の操作（参加、ペアリング、チャット、setBlock、
  HUDのbar）、backupの実際の復元。applyの後に確かめる

### 箱庭の更新（2026-11-09、Stack）

- human ownerがPR 87をmergeした（`ba40ccdc54b1238d3f7cf9c9fa8dac7a806dca9f`、2026-11-09 10:15 JST）。Stackが、backupの後に
  planを当て、`complete`になった（lock `sha256:cb5793011d7160edaf321ef1072d1affeb89d300ed8acb058ac3bbc75ab6c5c7`）。記録は
  `14-evidence/records/2026-11-09-stack-23211-sandbox-update_ja.md`。返却
  `handoff-materials/2026-11-09-stack-23211-sandbox-update/materials/RETURN_ja.md`（13,124 bytes、
  `b5d2ba14bf0a11b83679033279c121891b19ab34da1798febb5cd1bf83ee041a`。knowledge `c753874`を読んだ）
- backup：939,101,768 bytes、`3e83d297a1b683fd78e6b8999f3ce5e58e3577bbc493519fe846c398bb7229e3`
- 1回目のapplyは`rollback-failed`。Stack担当の手元のスクリプトが`umask 077`をmcrctlへ引き継ぎ、作り直したCaddyfileがcontainerから
  読めなかった。Stack担当が旧構成を手で戻し、同じplanを当て直した。最後の切り替えは46.5秒。1回目の正確な停止の秒数は分からない
- 機械の確認：Paper 26.3 #244、McRemote 2321.1.0とHUDの既定の補い、10本のJARのSHA-256、ERROR／FATALは0件、Geyserの
  `/v1/join`、`scratch.`と`scratch-beta.`の配信、doctor。McRemoteのconfigの今までの値は残っている
- coordinatorの照合：PR 87のmerge、素材の`SHA256SUMS`、`scratch.`と`scratch-beta.`を外から取ったindex.htmlとruntime JSON
- 人の確認（human owner）：参加、ペアリング、チャット、hello world、setBlock、getBlock、WireScope、HUDのbarの表示と切り替え。
  iPad、iPhone、Androidでは、ScratchとMinecraftの参加はできたが、1台ではペアリングできなかった（Minecraftはアプリから離れると
  切れて参加し直す。NOTES 2026-11-09の行）
- human ownerの判断（2026-11-09）：mcrctlが作るfileの権限を、手元のumaskに左右されないようにする（NOTES 2026-11-09の行。gateを
  閉じた後にStackへの票）

### ホームページ（2026-11-09）

- branch `homepage-23211`をmainへ入れ（`4d600d2`）、human ownerが同期した。新着、現在地、`/releases/`の版の表と履歴と
  「Scratchの動作環境」、`/lan/scratch/`のZIP、`/roadmap/`を`2321.1.0`にした。`/releases/`、`/roadmap/`、`/migration/`から各repoと
  Releaseへつないだ（human owner 2026-11-09。箱庭のサーバーへのリンクは付けない）。iPad、iPhone、Androidでは1台でScratchと
  マイクラを行き来してペアリングできないことを「Scratchの動作環境」に書いた
- coordinatorが`30-広告宣伝/homepage/`の全400 fileを`https://mc-remote.com/`から取り、`4d600d2`のrepoと全部同じbytesであることを
  確かめた。トップ、`/releases/`、`/roadmap/`、`/migration/`、`/lan/scratch/`、`/api/scratch/`は、末尾が`/`のURLでもそれぞれの
  `index.html`と同じ。`/api/scratch/2321.1.0/blocks.json`は`1fd136f39309fe843427ab4aaa11af8e1588a5eb51a7ecc6451d504aef1bcd2f`

### ブロック一覧の照合と片付けの案（2026-11-09、Stack）

- 依頼：Stackへの票（1はブロック一覧の照合、2は片付けの案で、どちらも読み取りと案だけ）。返却
  `handoff-materials/2026-11-09-stack-23211-close-proposal/materials/RETURN_ja.md`（11,333 bytes、
  `f07f871cfdc44ea0568b166f1b86171f930bc94a3c5fc953184ebae49b467b9e`。knowledge `73dd614`を読んだ）。同じ場所の`SHA256SUMS`の
  7件は一致した。箱庭、VPSのfile、ホームページは変えていない
- 1：`docs/scratch-api-page-intake-guide_ja.md`の手順で、条件をすべて満たした。作り直しは要らない
  - tag `v2321.1.0`（annotated `1b62f8b0eddd62dad007b00f5a6979e89fd83174`）は`57fb769`を指す。`sourceRef`と`sourceCommit`は
    `11bce31`で、その祖先。間に変わった64 fileは、どれも`site/`の中の生成物
  - 公開の`/api/scratch/`の全372 file（8c2a69fで変わった64 fileを含む）が200で、tagの`site/`と同じbytes。VPSの配信の場所の
    file集合も同じで、欠けも余りも無い
  - coordinatorの照合：返却の372 fileのSHA-256は、knowledge `30-広告宣伝/homepage/api/scratch/`とすべて同じ。tagのobjectを
    GitHubのAPIで確かめ、`/api/scratch/`と`2321.1.0/blocks.json`を外から取った
- 2：片付けの案（human ownerが決める。実行は別の票）。`2321.0.0`の旧セットを2026-12-01まで持つ判断は変えない
  - `/candidates/2321.1.0/`：`set-1/`はもう無い。`set-2/`（535,160,865 bytes）はReleaseと同じbytesの重複なので、gateを閉じた
    7日後より後に消す
  - 12/1の復帰の判断まで持ち、その後で参照を確かめ直してから消すもの：旧セットだけが使うCAS（6件、109,699,242 bytes。
    一括のpruneはしない）、`2321.0.0`のScratch image、更新の前に保存したsourceのprojectとconfig（private ops）、更新の前の
    backup（private。別の場所への転送は確かめていない）
  - 残すもの：Caddy、Bridge、runtimeのimage（今のlockでも使っている）
  - gateを閉じた7日後より後で、mcrctlの権限の票で再現に使い終えてから消すもの：1回目のapplyで失敗したtransaction（秘密を
    含む元はprivate ops）、準備用のCLIのcheckout
  - 11/7の隔離試験の検証機（2,933,305,344 bytes。containerは止まっている）：重複のdataと試験のbackupは、gateを閉じた7日後より
    後に消す。元の`2321.0.0`の唯一のcopyになるものは、12/1の判断の後まで持つ
  - Stackの限り：参照は2つのprojectを調べた範囲で、disk全体で参照が無いことは保証しない。imageの大きさは共有layerを含み、
    消して空く量ではない
- human ownerの判断（2026-11-09）：片付けは2の案のとおりにする。実行は、gateを閉じた後にStackへの票

### close分類（2026-11-10、`00-hub/23211-gate-close-instructions_ja.md`）

- 4担当ともknowledge `20295d4`を読んだ。返却：McRemote `handoff-materials/2026-11-10-23211-gate-close/`、Python
  `handoff-materials/2026-11-10-python-23211-close/`、scratch-editor `handoff-materials/2026-11-10-scratch-23211-gate-close/`、Stack
  `handoff-materials/2026-11-10-stack-23211-handoff-classification/`。どの担当も、元のfileを消していない
- ①の120 file（3,522,641 bytes）をcoordinatorがbytesとSHA-256で照合し（不一致0）、`14-evidence/artifacts/2026-11-10-23211-gate-close/`へ
  収容した（`14-evidence/records/2026-11-10-23211-gate-close_ja.md`）。秘密の定型の点検で、収容を止めるものは無かった
- 依頼の一覧に無かったdirectoryを、McRemote（`2026-11-09-hud-double-drop-research`）とScratch（`2026-11-09-scratch-picker-ux`）が
  足した。どちらも②（HUDの次の版、pickerの次の改善）
- パレットの頭出しのずれ：Scratchが原因と回帰のtestを返し、coordinatorがcommitとtestのfileがtagにあることを確かめた。NOTESの
  2026-11-01の行を閉じた
- evidenceのINDEXに、`2026-11-09-23211-set-2-live-human`と`2026-11-09-stack-23211-sandbox-update`の行が無かったので足した

### close（2026-11-10、human ownerの判断）

- **`2321.1`のgateをCLOSEDとする**。告知は出さない（human owner 2026-11-09）。台帳（`00-hub/release-train-notes_ja.md`）の
  `2321.1`の行を「公開」にした
- release sourceは既定のbranchにある：McRemoteとPythonの`main`はtagと同じcommit、Scratch `develop`はtagと同じcommit
  （「公開（2026-11-09）」）。handoff-materialsは4担当とも分類した（「close分類」）
- gateを閉じた後に出す票（hub NOTESの行）：runnerのimageの指定（全component）、mcrctlが作るfileの権限（Stack）、ゲーム内の文の
  言語（McRemote）、long-lived credentialの確認票（McRemote、Python、Stack）、Bridgeの複数の接続先の実装（Scratch）、対応版を
  広げる調査（McRemote）、片付け（Stack。gateを閉じた7日後より後から）
- 優先backlogの確認（`00-hub/release-operations-responsibility-design_ja.md` §10のstep 12）：`tools/list-reopen-conditions.py`の
  一覧を見た。`2321.1`のgateを開くときにはこの確認をしていなかった。上の票のほかは、WireScopeの観測の開始と終了をScratchの
  マルチストリームと併せて検討する行へ付け直した。public README／sample codeの再編（`[priority]`）、認証前の内部テーブルの較正、
  API一覧の残り、ホームページの次のページの4行は、human ownerが数日後に判断する。ほかの「初回stableの後」が条件の行は、
  次の版の範囲を決めるときに見る

## 2026-10-22 初回stable（2321.0.0）横断release gate（CLOSED）

- gate coordinator: knowledge担当session（Claude Code）。人間による明示handoffなしに他担当へ移さない
- human release owner: プロジェクトオーナー
- current phase: **CLOSED**（2026-11-01、human ownerの判断）。2026-10-22に開き、2026-11-01に4 repoのLatestとPyPI.orgへ出して、
  箱庭を切り替えた
- 目標日: GitHubのLatestを11月1日。McRemoteのrc2で何か出れば11月7日（`2026-10-22-01`）
- 位置づけ: 初回stable。pre-releaseの印を外し、各repoのLatestにする。PyPIでは、版を指定しない`pip install`／`uv add`で入る版が
  旧protocolの1214系から`2321.0.0`に変わる（`2026-10-22-02`）
- contract: protocol `23.2.1`のまま、artifact `2321.0.0`。APIとwireは変えない
- 範囲（`2026-10-22-01`）:
  1. McRemote：旧`b5.`／`b7.`キーの移行の処理を外す。configに旧キーが残っていたら、エラーをlogに出してPaperサーバーの起動ごと止める。
     `2321.0.0rc2`をGitHubのpre-releaseで出し、同じJARを1.21.11と26.3で確かめてから`2321.0.0`にする
  2. Python、Scratch（LANパッケージ、OCI）、minecraft-remote-tooling：rc1のsourceから版の番号だけを変える。rc1のPASS
     （`14-evidence/records/2026-10-19-rc1-candidate-3os-live-human_ja.md`、公開の照合）を使い回す
  3. Stack：`2321.0.0`のpreset。箱庭のconfigに旧キーが無いことを、切り替えの前に確かめる
  4. knowledge：ホームページ（版の表、現在地、Pythonの例）、API一覧（23.2.1は同じ）、Scratchのブロック一覧の`2321.0.0`、
     移行のページ（`2026-10-22-02`④）の入口
- 範囲の外（`2026-10-22-02`、`2026-10-22-03`）: READMEのPass C（Paperサーバーのガイドで置き換え、年内）、WindowsでのPython
  導入の2ルート（11月中）、Pythonの移行ガイドの強化、PythonとScratchの改善（`2321.1.0`）、サウンドの拡張（`2330.0.0`、12月）
- 箱庭（`2026-10-22-04`）: 11月1日に名前を切り替える。旧protocolのサーバーの`sb`を`sb-retro`へ、公開VPSの`sb-beta`を`sb`へ。
  `sb-retro`は11月末で止める。11月中は`sb`と`sb-beta`のどちらも公開VPSの同じ安定版を指す。12月から`sb`は新protocolの
  安定版、`sb-beta`は`2330.0.0`のbeta版。基本のクラスと教材は`sb`、発展のクラスは`sb-beta`もよく使う
- 人間の試験（案）: rc2のJARで、1台、PaperはどちらかでPythonとScratchから接続、ペアリング、setBlock、getBlock。旧キーを
  残したconfigで止まることはMcRemoteのtestとpulseで確かめ、人間の試験にしない
- gateを開くときのparkの確認（`2026-09-30-09`、coordinatorの案。human ownerの確認待ち）:
  | park | 案 |
  | --- | --- |
  | public README／sample codeの人間向け再編（2026-08-28） | 初回stableの条件から外す（`2026-10-22-02`①）。Paperサーバーのガイドで置き換え、年内 |
  | WindowsでのPython導入の2ルート（2026-09-28）、Windowsの生徒のPC（2026-10-17） | 11月中（`2026-10-22-02`②） |
  | ホームページの次のページ（`/server/`、おすすめプラグイン）（2026-10-17） | Pass Cの置き換えと同じ流れで年内。移行のページは別に、初回stableの公開までに入口を置く案 |
  | LANパッケージのランチャー、`はじめに.html`、Scratchの画面（2026-10-17） | `2321.1.0`へ |
  | WireScopeの観測の開始と終了、接続の状態の詳細（2026-10-19） | `2321.1.0`へ。Pythonを優先する |
  | サーバーの再起動の後の接続（2026-10-12） | `2321.1.0`の候補 |
  | 初回stable後のサウンド拡張（2026-09-30） | `2330.0.0`、12月 |
  | 初期のスポーンと建築原点（2026-10-17） | 初回stableの後のまま。飛行のAPIが要るなら`2330.0.0`以降 |
  | McRemoteの対応版を各系列の最終版へ広げる検討（2026-10-17） | 初回stableは1.21.11と26.3のまま。広げるかは初回stableの後 |
  | API一覧（2026-09-30） | `api/23.2.1/`のまま。クライアントAPI一覧へのつなぎ方は初回stableの後 |
  | テックブログの1本目（2026-10-17） | human ownerの持ち越しのまま。初回stableの後のガイドの側の進行と合わせる |
- 確認票の返却（2026-10-22、どれもknowledge `61d5fd8`を読んだ。箱庭の名前の切り替え（`2026-10-22-04`）より前の版）:
  - McRemote（`handoff-materials/2026-10-22-stable-rc2-confirmation/materials/confirmation_ja.md`、10,090 bytes、
    `26e48701dcf9486df4c40b925a1bcb77aff15fb530df11d14c2093b3e3639215`）：rc1のtagの後にmainへ入ったものは無い。rc2を実装した
    （`agent/stable-rc2-legacy-config@7960a913a11c621d85e6120ee412b696fe125457`、mainへは未統合）。旧キーを見つけたら`Server.shutdown()`で
    Paperごと止め（終了コード0）、どのキーを新しいどのキーにして旧キーを消すかをERRORで出す。値はlogに出さない。configと
    credential DBは変えない。clean buildで357 tests、CI 7 jobs（3 OS × Java 21／25）がPASS。同じCIのJARで、Paper 1.21.11 #132と
    26.3 #203のそれぞれで通常8 groups、再起動4 groups、旧キーでの停止、rc1が移行したconfig（rc1の公開JARで実際に移したもの）が
    PASS（LuckPermsなしのfallback権限）。候補：`mc-remote-2321.0.0rc2.jar` 315,871 bytes、
    `ce66abaf41a94800217a11161145b9f868333b7bfa605fd1f77b888878620e50`（CI run `39699287525`）。READMEに旧キーの対応表と直し方を
    足した。stableは同じsourceで版だけ変える（半日以内）
  - Python（`handoff-materials/2026-10-22-stable-python-confirmation/materials/confirmation_ja.md`、12,900 bytes、
    `3e7a12397773f80ed3ec7fb1e3921f6c7f5c405ae1563e8a624f9cac717bb5b7`）：rc1のtagの後のcommitは0。stableはrc1のtagから版だけ
    変える（0.5〜1人日）。作業中のREADMEの再編、旧protocolの移行ガイドの草稿、教材の作例は混ぜない。PyPIの今の既定は
    `1214.10.13`（yankされていない）。Release本文に最小の移行案内（版を指定しないと新しい版が入る、旧protocolを続けるなら
    `==1214.10.13`）と`/migration/`へのリンク、rc1のWireScopeの注意を入れる。starterは11月は`sb-beta`のまま、12月に`sb`へ
    変える案（`2026-10-22-04`の前の案）
  - Scratch／tooling（`handoff-materials/2026-10-22-stable-confirmation-scratch-tooling/materials/CONFIRMATION_ja.md`、13,825 bytes、
    `f54ee1e14f668b48abfdb4d9bd52efb7b7c4325754566715ae0df3af2b5fd92f`）：Scratchのdevelopはrc1のtagより140 commit先（本家の取り込み
    136件など）なので、stableはrc1のtagから作る。配布のscript 2か所（`build-mcremote-release-manifest.mjs`、
    `mcremote-local-artifacts.mjs`）が`bN`／`rcN`の付かない版を拒むので、受け入れる直しと回帰testが要る。`はじめに.html`に
    `/lan/scratch/`へのリンクを足す案。toolingはrc1の後の変更が無く、`v2321.0.0`も`6447f6e`を指してrc1の生成物をそのまま
    昇格する案。OCIはrc1と同じくCLIで凍結物を昇格。ブロック一覧は`site/2321.0.0/`。Scratch 1〜1.5開発日、tooling 0.25〜0.5開発日
  - Stack（human ownerが貼った返却、`main@f25b11d`）：stableのpresetは今のmainの上に作る（rc1の後は#76（rc1のpreset、TZ）と
    #77（LuckPermsの注意、文書）だけ）。26.3のためPaper JARとJava 25のimageを変え、別セットへ切り替える。名前は新しいセットの
    `routes.minecraft`とtargets.tomlの`sandbox`だけで変わる。稼働中の箱庭のconfigとseedに旧キーは無い（2026-10-22 09:20 JSTに
    VPSで確かめた）。rc2のpre-releaseでrc2と26.3のpresetを作り、新しいセットを公開portなしで先に起動して試す。stableのpresetは
    10/31に凍結値で作り、公開の後に照合してmergeする。待っているもの：rc2、26.3用のプラグインの一覧（human owner、10/28ごろ）、
    worldをリセットするか（10/31まで）。Stackの確定搬送票は`2026-10-22-05`に着地した
  - Stackの確定搬送票（2026-10-29、`handoff-materials/2026-10-29-stable-deployment-conditions/materials/KNOWLEDGE_HANDOFF_ja.md`、
    Stack `main@488475f`、knowledge `165a87f`を読んだ）：human ownerが2026-10-29にStackのsessionで決めた、11月1日の条件
    - MinecraftはPaper 26.3。buildはまだ決めない（今のbuild #227をそのまま採用の値にせず、latestへ自動で追従しない）
    - プラグインは今と同じ組みを使う。DirectionHUDを残し、AdvancedPortalsも入れる。それぞれ26.3とJava 25に合う最新版にする
      （human owner 2026-10-29の訂正：「26.3でデプロイするのだから、java25で、最新版のプラグインを使う必要がある」。票の
      「今のものをそのまま」を、coordinatorが「別の版への更新や削除はしない」と固めて書いたのを直した）。DirectionHUDは「保証がないのはDirection HUD
      だけだが、動作には問題なさそう」（human owner）という見立てで、作者の26.3対応の保証や新しい実機のPASSとは記録しない
    - AdvancedPortalsは、版（`2.8.0`、2026-05-27に公開）は変わらないが、Modrinthの対応版に26.3が入った（human owner 2026-10-29。
      coordinatorがModrinthのAPIで、Paperの26.3の版として照合）。10/17の記録の「26.2までの宣言」は、その時点のもの
    - worldはリセットせず、新しい26.3のセットへ引き継ぐ（`2026-10-22-05`の「2回ともリセットすることがある」のうち、11月1日の分）。
      12月の分は決めていない
    - 変えないもの：別セットへの切り替え、Geyser b1273と既定のconfig、signalingのHTTP、Scratch／WireScopeの二つの名前の組
    - この票は条件だけ。2026-10-28の追補の「返してほしいこと（10/29まで）」の答えは、まだ来ていない
  - McRemoteの確定搬送票（2026-10-29、`handoff-materials/2026-10-29-java-temurin-policy/materials/knowledge-handoff_ja.md`、
    16,370 bytes、`3647d06dfb0122d54ca5c4cce4264dfa6541106ed3e967ba8bc5ec855b1e7825`。McRemote
    `agent/stable-2321-candidate@525c318`、knowledge `1dfff53`を読んだ。coordinatorが最初に読んだ9,705 bytesの版の後に、
    §4（Paperのbuildの選び方、Java 25の起動のflag）が足された）：`2026-10-29-01`に着地
    - Javaの配布元はTemurin（確定事項）。パッチの追従は票の案のとおり（human owner 2026-10-29）
    - 最終確認のJava：Paper 26.3（VPSの新しいセットを含む）はTemurin `25.0.5+8`、Paper 1.21.11は`21.0.13+9`。coordinatorが
      AdoptiumのAPIで、Linux x64の最新がこの2つ（どちらも2026-10-22）であることを確かめた。McRemoteは同じ候補のJAR
      （`525c318`、`mc-remote-2321.0.0.jar` `e3f7cc2a…f68db4ab`）を使い、作り直さない
    - やり直す範囲：McRemoteの自動の確認と、Stackの新しいセットでの確認。人の確認（rc2、Windows 11、Java 25.0.2、Paper 26.3 #214）
      はやり直さない（human owner 2026-10-29「人間確認は不要」）。過去の結果は当時の環境の実績として残す
    - Paper 26.3のbuild：**#231**に決まった（human owner 2026-10-31「paperのビルド、#231で確定」）。STABLE、2026-10-30T01:53:29Z、
      `paper-26.3-231.jar` 55,258,607 bytes、`a836a016be7ac52352eb3a1efb6857bb42ee73a6c78d46e292f7e87742edb0e6`（coordinatorが
      fill.papermc.ioのAPIの値と、取得したJARのbytesとSHA-256で照合した）。票の案は、10/30の最終検証を始める時点で出ている最新のbuildを一度選び、
      その後に新しいbuildが出ても番号だけを理由に替えない（重大な修正があればcoordinatorが判断）、10/31の凍結から公開まで保つ
    - 起動のflag：今回のreleaseでは変えない（human owner 2026-10-29「今回のリリースでは起動フラグは変更しません」）。票の勧めは、
      適切なheapと`nogui`を使い、Aikar's flagsの一式を新しく足さないこと。18のflagは、McRemoteの機械（Temurin 25.0.5+8）でJVMが
      受け付けることを確かめただけで、Paperを動かした試験や性能の比較ではない
    - VPSの25.0.3はhuman ownerの報告で、配布元、full version、containerの実体は照合していない〔訂正（2026-10-31、Stackの返却）：
      公開VPSのrc1（Paper 1.21.11）はTemurin 21.0.11+10。25.0.3は、10/29の26.3の事前の試験のJava〕
  - McRemoteのTemurinでの確認のやり直し（確認票`handoff-materials/2026-10-29-stable-temurin-validation/materials/confirmation_ja.md`、
    8,634 bytes、`179f61e41dc7bf7e0b95ca715e05ee784d96fa6df3ce3e493ac0b8e1a0f5bdaa`。knowledge `d012c91`を読んだ。1.21.11は`99898e5`の
    指示で実行）：**両方PASS**（live-auto、手元のLinuxの隔離したPaper、LuckPermsなしのfallback権限）
    - JAR：`525c318`の候補をそのまま使った（再buildなし）。`mc-remote-2321.0.0.jar` `e3f7cc2a…f68db4ab`
    - Paper 1.21.11 #132（`5ffef465eeeb5f2a3c23a24419d97c51afd7dbb4923ff42df9a3f58bba1ccfba`、2026-10-29）とTemurin `21.0.13+9`、
      Paper 26.3 #231（`a836a016…2edb0e6`、2026-10-31）とTemurin `25.0.5+8`。どちらもvendorはEclipse Adoptium
    - 両方で、通常のpulse 8 groups、通常の再起動の後のpulse 4 groups、認証なしの`hello`の拒否、有効化、credentialのhealth、正常な停止
      （exit 0）。26.3の2回の起動logはERROR／FATALが0件。起動の設定は`-Xms256M -Xmx1536M -XX:ActiveProcessorCount=2`と`nogui`で、
      これまでの隔離した確認と同じ
    - coordinatorが照合した：素材の`mc-remote-verification-1.21.11.json`（63,705 bytes、
      `34dcf75c54434768463ab69e1e311029fa575044f6765b25a7c82e988e7127fe`）と`mc-remote-verification-26.3.json`（63,667 bytes、
      `00c4c675a7483793e97bb5853a13d23ac21c28afa501f5cf690e540c8c431545`）が票の値と一致。中の`source_commit`、JAR、Paperのbuildと
      SHA-256、`java -version`の出力、`result`（PASS）、pulse・再起動・lifecycleの`status`が票と合う。#132のbytesとSHA-256は
      Paperの公式のAPIと一致。tokenは`[REDACTED_TOKEN]`で、IPアドレスとUUIDの形の値は無かった
    - 確かめていないこと：VPS、LuckPermsのある構成、人のゲームの操作と表示、負荷と長時間
    - McRemoteは、README（Temurin Java 21／25、最新パッチ推奨）と`docs/java-mise_ja.md`を、候補のbranchのworking treeで直した
      （commitしていない）
    - 判断（human owner 2026-10-31）：McRemoteのtagは`525c318`のままにする。READMEと`docs/java-mise_ja.md`の更新は、11/1の公開の
      直後にmainへ入れる
  - Stackの返却（10/28の追補の4点とJava、`handoff-materials/2026-10-31-stack-return-four-items-java/materials/RETURN_ja.md`、16,091 bytes、
    `0f766ac48fc1ca15a9cef63e0f833ca4b1fbca5e1daa2a80ec5281062f2e1a26`。Stack `main@488475f`、knowledge `d012c91`を読んだ）
    - 事前の起動（10/29）：rc2、Paper 26.3 #203、Temurin 25.0.3+9で、backupから復元したworldを公開portなしで起動した。WorldEdit 7.4.2は
      互換性のエラーで、7.4.6にして起動した。b1273（既定のconfig）と当時の最新のb1276が、`/v1/join`に26.60（protocol 2225）を返した
    - 最終の確認（10/31、human ownerの「最新バージョンで最終確認してください」による）：stableの候補のJAR（`525c318`、`e3f7cc2a…f68db4ab`）、
      Paper 26.3 #231、Temurin 25.0.5+8、heap `-Xms3G -Xmx3G`（human ownerの指定）。公開portなしの専用のコピーで、通常のpulse 8 groups、
      再起動の後の4 groups、tokenなしの`hello`の拒否がPASS（live-auto）。起動は34.3秒、再起動は29.7秒。追加のGCのflagは無い
    - プラグイン（10/31、公式のmetadataと照合）：WorldEdit 7.4.6、ViaVersion 5.12.2、ViaBackwards 5.12.2、Geyser 2.12.1-b1279、LuckPerms
      5.5.88、DirectionHUD 1.8.4.0+26.2、OtterLib 0.4.0.1+26.2、AdvancedPortals 2.8.0、DiscordSRV 1.30.5、Floodgate 2.2.5-b141、
      ServerBackup 2.10.0。DirectionHUDとOtterLibは、Paper向けの最新が26.2の表記。確かめたのは起動と有効化で、HUDの画面やportalの
      人の操作は含まない。試験ではDiscordSRVだけを無効にした（二重の接続を避けるため）
    - Geyser：最新のb1279（SHA-256 `234fa467a32bbc780bd495296eb18fa0fbd7af8dab41f137ed5f7a45aabfbb90`）を採った。既定のconfigのまま
      （config-version 11、nethernet、19132、`webrtc-port: 0`、builtinのHTTP）で、`/v1/join`は26.60（2225）。`identity.pem`はbackupと
      同じhash。指示票の4のb1273からの変更は、最新版を使う判断（human owner 2026-10-29）による。端末からの参加とUDPの到達は確かめていない
    - Java：最終の確認のimageは`itzg/minecraft-server:2026.7.2-java25`（固定のdigest）のJREを公式のTemurin JRE 25.0.5+8に替えたもの。
      image IDは`sha256:df6898c45b2decc621a320f09e79dcc700cc6f8852e219a38294269525f6ac1c`（Dockerのconfig digestで、registryの参照ではない）。
      公開中のrc1はTemurin 21.0.11+10、heapはimageの既定の1G、containerのmemoryの上限は無し
    - 凍結の手順：受け取ったexact setを照合し、#231、Java、プラグイン、heapを1つの組に固定して、新しいpresetとprofileを作り、
      停止中のprojectでplanまで通す。repoの検査を含めて30〜45分の見込み
    - 11/1の順序：exact setの照合 → human ownerと停止を合わせる → 旧セットを退避 → worldを新しいvolumeへ複製 → 新しいセットを起動し、
      Java、heap、Geyser、19132、Scratchの2つの組を照合（DNSはhuman owner） → backupの確認 → 返却。停止から機械的な確認まで2〜5分の目安
    - 残り（Stack）：presetとprofileへの正式な組み込み（heap 3Gを含む）、runtime imageの正式な配布参照、`connection_targets`の(a)
      （今のrendererは、接続先の一覧と既定が全部の組で共通）。どれも上の30〜45分の外
    - coordinatorが照合した：添付の`SHA256SUMS`が全件一致。Geyser b1279のSHA-256はGeyserの公式のAPIと一致、Temurin JRE 25.0.5+8
      （61,736,206 bytes、`6fac98f0c8202efc3135a9e9e42aa61963ec42d1c5cbb40caf231e7b14a24ef6`）はAdoptiumのAPIと一致
    - 判断（human owner 2026-10-31）：起動の設定は、GCのflagを足さず、heapを3G／3Gにする（指示票の「起動のflagは変えない」を直した）。
      `connection_targets`の(a)は11/1のセットに入れる（Stackの見込み：実装と検査まで1.5〜2時間、組み込みと配信の確認まで2〜3時間）
  - Stackの返却（(a)、`handoff-materials/2026-10-31-web-pair-target-selections/materials/RETURN_ja.md`、5,230 bytes、
    `33f65e7ddb4713ed8e40e0ea1b2f615c3bd5c85b5c3855ae825344cb0545b804`。knowledge `d012c91`を読んだ）
    - 実装：`agent/web-pair-target-sets@392c29a343dc4106645d5ca557f503f307fdbebd`、PR #81。profile `vps-server@17`、renderer `compose@19`、
      入力`connection-targets@4`。共通の`[[targets]]`と`[[notices]]`に、Scratchの組ごとの`[[selections]]`（一覧のIDと順序、既定）を足す。
      Bridgeのallowlistと内部DNSの別名は、全部の組で選んだ接続先の和集合。組ごとの一覧は、組ごとの認可にはならない。既存のprofileの
      生成物は変わらない
    - 検査（unit/deterministic、exampleのドメインとtest用の配布物）：618件PASS、ruff、preset catalog、diffの検査がPASS。旧VPSの
      profile 5種類のgoldenは変わらない。PRにGitHubのCIのcheckは無く、結果はStackの手元の実行
    - human ownerがPR #81をレビューしてmergeした（2026-10-31T09:53:13Z、Stack `main@3aa77230cc0030c1f9b2d08017ee2ac82dfa7059`）
    - coordinatorが照合した：添付の`SHA256SUMS`が全件一致。PRのheadが返却のcommitと同じで、mergeのcommitの親が`488475f`と`392c29a`
      であることをGitHubのAPIで確かめた
    - 残り（Stack）：11/1のセットへの組み込み（`connection-targets@4`の入力、`vps-server@17`での生成、両方の組の一覧・順序・既定・
      WireScopeのURLの確認、適用の後のdoctor）。公開VPSにはまだ入れていない。別のhostへの経路(b)は11月の別の作業
  - McRemoteのRelease本文の案（`handoff-materials/2026-10-31-stable-release-preparation/materials/stable-release-body-draft_ja.md`、
    1,982 bytes、`82157f1f3a9ebe368f193e96681f9daf26c20e7256632fd5c24c1ef9688a26af`。knowledge `9dee688`を読んだ）
    - coordinatorが照合した：公開の依頼の「共通」と「McRemote」の項目（protocol `23.2.1`、APIと通信がrc1と同じ、「Temurin Java 21／25、
      最新パッチ推奨」、旧`b5:`／`b7:`でPaperごと止まることと直し方、移行のページ、feedbackの入口）が入っている。「rc2からは版番号のみ」は、
      `7960a91`から`525c318`の差分が`gradle.properties`の1行だけであることと合う。READMEへのリンクのanchorは`525c318`の見出し
      「旧b5／b7設定からの更新」と合う。確認した環境の表はTemurinでの確認の記録と合う。期待するmanifest（2,063 bytes、
      `62b9dad0400107798edd110869cc33dbd37dc92c8f40f736378458801a30f8b5`）のsource、JAR、宣言、verificationは凍結値と合う
    - coordinatorの照合は上のとおり。公開してよいかは、human ownerのレビューを待つ。`525c318`のREADMEのJavaの節はTemurinの前の書き方のままだが、本文がリンクする
      のは旧b5／b7の節だけで、READMEは公開の直後にmainで直す
    - human ownerがレビューし、同じfileを直接直した（2026-10-31）：2,152 bytes、
      `0ccf9df7dce03093e5cd741f0a4abf1c471ad17da4130ee26b78cb8e5fbb719a`。冒頭に2025年7月以来の安定版であること、ロードマップと移行の
      ページへのリンクを足し、確認した環境の表を「対応環境」にして箱庭（ホームページの`#quickstart`）への案内を足した。確かめた範囲の文
      （隔離環境、McRemoteのみ）は外した（「McRemoteだけで確認したものなど、読む人には意味がない」）。この本文で公開する
      （human owner 2026-10-31「リリース後に確認するので、これで良い」）
  - Stackのruntime imageの公開（Stackの確定搬送票2通、2026-10-31）
    - PR #83（Stack `main@1f9d7564b97fea8d49f229277061b152fffb123a`）でGHCRへ出すworkflowとDockerfileを入れ、run `41206620334`で
      `ghcr.io/naohiro2g/mc-remote-paper-runtime-temurin:temurin-25.0.5-8`を公開した。中の`JAVA_VERSION`が元のimageの`jdk-25.0.3+9`の
      ままだったので、PR #84（`main@8b542ee2f5665e80d30dc014dc58a6ab485c39e0`）で`jdk-25.0.5+8`に直し、run `41210840031`で出し直した。
      tagは新しいdigestを指す。前のdigest `sha256:1e164d67e49f7a16769ad7aa204ec6c05fff5360c3bf566134ea2d0a4481e3b5`は残す
    - Stackが確かめた：VPSから新しいdigestをloginなしでpullし、`JAVA_VERSION`と`java -version`（Temurin 25.0.5+8）が一致。626件PASS、
      ruff PASS。VPSのStackを更新し、今のrc1のセットのdoctorはhealthy。動いているMinecraftの環境は変えていない
    - coordinatorが照合した：GitHubのAPIでPR #83／#84のmerge commitとrunの成功とhead。GHCRからloginなしで、tagが
      `sha256:69b73187717bf509fa30937b4e4c202dddf18e523cc9668dcf31dd62851a66f0`を指すこと、amd64、`JAVA_VERSION=jdk-25.0.5+8`。
      JREのlayer（`sha256:0a3a9510dc59c47ae278b466cdd6e5f728d7665fd2265e9a783a29b183b2c6b9`）の`release`が`Temurin-25.0.5+8`、
      `25.0.5+8-LTS`、`IMAGE_TYPE="JRE"`、配布元Eclipse Adoptium。先にpushされたpullできない`mc-remote-paper-runtime`のpackageは
      human ownerが消した（GitHubのAPIで404）
    - 確かめていないこと：このimageでのPaper #231とMcRemoteの起動。10/31の最終の確認は手元で作ったimage（`sha256:df6898c4…`）で、
      Javaの版は同じ。11/1のセットを起動したときの照合で確かめる
    - 残り（Stack）：presetとprofile、lockは、McRemoteの公開のReleaseのfileを使って作る（McRemoteの公開の後）
- 凍結するexact set（2026-10-31、coordinatorがまとめた。4つのcomponentはhuman ownerが2026-10-22に凍結の対象にした候補）。
  coordinatorが2026-10-31に、候補のbranchの先頭が下のcommitのままであること、CIのartifactが残っていること（期限は2027-01）をGitHubの
  APIで確かめた
  - McRemote：`agent/stable-2321-candidate@525c31823a8efb736463aec471c2756089546391`（tagは`v2321.0.0`をこのcommitへ。human owner
    2026-10-31）。CI `39720103168`、artifact `12399974471`。`mc-remote-2321.0.0.jar` 315,868 bytes
    `e3f7cc2ab9ee9b3130f927935634e32e8ddffe7d7603b6d873973968f68db4ab`
  - Python：`agent/stable-python-2321@fac0313ea9162dc0730412c53d665e6c42a93791`。CI `39720157153`、artifact `12400618111`。wheel
    196,033 bytes `a0c88b864c26e6e1a0ab2ef2248df6851cc9a3189af93579fbd50132d8c747a0`、sdist 190,248 bytes
    `a6feaec48ac5df1611208c42e7770d87e0a7bafe66794a39b30942f94140cb88`、公開のときの`manifest.json` 675 bytes
    `229179c8274d54f06765bf2d717ae416f02742a99077acde09787ea6bd90ee4a`
  - Scratch：`agent/stable-scratch-2321@ffb496ed50d751d307f685f2ae555c94c893fae5`。run `39744827621`、artifact `12410683112`
    （`sha256:9f0a148a286c8bc3528f1b0e4f948f2d5b9d0da141ac9d393e610e3615d81a6c`）。LANのZIPはWindows
    `262f67442e9699a06afb39d2259fda7f429a1a16524539e2ba51b52ceddd9525`、macOS `8cacff36c64adf8a9a6570e76db564bc81a54d1ace180e0042dbd1836f77b92f`、
    Linux `e3361bf69036417c8f9d03db7087d00b46e680f0f0fca1360994f16cbadba581`、OCI index
    `sha256:d85e37291ef75e4d64ab7f0c52b9a496889205071d3afc51b796dbcc1161903c`、ブロック一覧のarchive
    `76eda18e7fd92ebd3366eff7c01104bca7bb8143b44c19c88db70fbac28ee708`
  - tooling：`main@6447f6e8cbfbeeb9d229990b5c4f6e82a5875666`（rc1と同じ）。rc1の生成物をそのまま使う（`wirescope-app.zip`
    `da3da0b6cf4d05265bc0c11abaa4913208c7cfc3600b0c3e78c93a356fc431ad`、`wirescope-app.manifest.json`
    `3dd668a236463809a4cdc6d19375f3e6d75eea0c8089a616d2b761d3a4a05235`、`bridge.oci.tar`
    `3982876466fb860dca250438d73e18e441a2a85d67d9f149f537a7a8d1a1c44c`、Bridgeのindex
    `sha256:305d6e38b36e195a0e158522f32f3a8c45d39da2aeec7b7e46f785c920406acf`）
  - 公開VPSの26.3のセット：Paper 26.3 #231（`a836a016be7ac52352eb3a1efb6857bb42ee73a6c78d46e292f7e87742edb0e6`）、Temurin 25.0.5+8、
    heap 3G／3G、追加のGCのflagなし、上のMcRemoteのJAR、Stackの2026-10-31の返却のプラグイン（Geyser b1279
    `234fa467a32bbc780bd495296eb18fa0fbd7af8dab41f137ed5f7a45aabfbb90`と既定のconfig）、worldは引き継ぐ、`connection_targets`の(a)。
    (a)の実装はStack `main@3aa77230cc0030c1f9b2d08017ee2ac82dfa7059`（PR #81）。runtime imageは
    `ghcr.io/naohiro2g/mc-remote-paper-runtime-temurin@sha256:69b73187717bf509fa30937b4e4c202dddf18e523cc9668dcf31dd62851a66f0`
    （tag `temurin-25.0.5-8`）。presetとprofileのcommit、lockのidentityは、Stackの組み込み（McRemoteの公開の後）の後に足す
- 公開（2026-11-01、`00-hub/stable-gate-release-instructions_ja.md`）
  - tooling：<https://github.com/Naohiro2g/minecraft-remote-tooling/releases/tag/v2321.0.0>（2026-10-31T15:05:53Z、JSTで11/1 0:05）。
    Scratch担当の返却（scratch-editor `handoff-materials/2026-10-31-stable-publication/materials/TOOLING_RETURN_ja.md`、2,750 bytes、
    `adafcb4c98b37a4775455225c0f54887448ff156381802437ecf0526ccb889be`）：公開のrunは無く、GitHubのAPIとregctlで手で出した。assetは
    候補のrun `39053886890`の生成物で、作り直していない。Bridgeは凍結したindexを同じrepoの中でcopyしてtagを足した。
    coordinatorがGitHubのAPIで照合した：annotated tag `v2321.0.0`は`6447f6e8cbfbeeb9d229990b5c4f6e82a5875666`を指し、mainも同じ
    commitのまま。`prerelease=false`、`draft=false`、Latest。rc1のtagとReleaseは残る。3つのassetを取り直して計ったbytesとSHA-256
    （`wirescope-app.zip`、`wirescope-app.manifest.json`、`bridge.oci.tar`）は凍結値と一致。GHCRの
    `ghcr.io/naohiro2g/mc-remote-bridge:v2321.0.0`はloginなしで、index `sha256:305d6e38b36e195a0e158522f32f3a8c45d39da2aeec7b7e46f785c920406acf`。
    本文にprotocol `23.2.1`、rc1と同じこと、移行のページ、feedbackの入口がある
  - Python：<https://github.com/Naohiro2g/minecraft-remote-api/releases/tag/v2321.0.0>（2026-10-31T15:10:17Z）。返却
    （`handoff-materials/2026-10-31-stable-python-release/materials/release-return_ja.md`、4,793 bytes、
    `4759bd6646e84898de3fbecbb04444274af08f321bf94e48545f78459ec47368`）。coordinatorが照合した：tagとmainは
    `fac0313ea9162dc0730412c53d665e6c42a93791`（rc1の`c301053`からfast-forward）。`prerelease=false`、`draft=false`、Latest。3つの
    assetを取り直して計ったbytesとSHA-256は凍結値と一致し、`manifest.json`の`release_tag`は`v2321.0.0`。公開のrun `41213563824`は
    PyPI.orgの承認待ちで止まり、PyPI.orgの最新は`1214.10.13`のまま
  - PyPI.org：human ownerが承認し、run `41213563824`はsuccess（2026-10-31T15:40:52Z、JSTで11/1 0:40）。coordinatorが照合した：
    PyPI.orgから取り直したwheel（196,033 bytes）とsdist（190,248 bytes）のSHA-256はGitHubのRelease assetと凍結値に一致し、yankedでない。
    simpleのindexの最新は`2321.0.0`で、版を指定しない`minecraft-remote-api`はPython 3.13で`2321.0.0`に解決する（uv、cacheなし）。
    project JSONの`info.version`は、照合の時点ではCDNのcache（`max-age=900`）で`1214.10.13`のままだった
  - 箱庭の切り替え（Stackの作業報告、2026-11-01）：Stack `main@2b5c04842e78b9767c31903e9d8328d7554ce702`（PR #85）。profile
    `vps-server@18`（content `3d659e8f49e99a7547c331692d8593845550f5cd19a40fc1b33334c89cf432b8`）、preset `public-web-paper@17`（content
    `5be1bb4323d5ec381cb3355a61eb1c3d0b09eade4428a24750b7444207616d15`）、lock identity
    `sha256:e4beef4927ecbe5ca60205d04ddfe8200bd41e74960f165fa348fea6bfd37bb3`。Paper 26.3 #231、Temurin 25.0.5+8、heap 3G／3G、McRemote
    `2321.0.0`、Geyser b1279、安定版のMOTD。TCP 25565とTCP／UDP 19132を公開し、Geyserの`/v1/join`は200で26.60
    - Stackが確かめた：切り替えの後のdoctorが全項目正常（runtime、lock、render、公開network、Java／McRemoteのport、protocolの応答、
      認証必須、homepage、Scratchの2つの組、WireScopeの2つの組）。両方のruntime JSONの一覧と、お知らせ「11月の接続先」。切り替えの前に
      旧Minecraft、Caddy data、Caddy configのvolumeを保存し、新しいセットへのcopyと照合した（`minecraft-data.tar`
      `2a4556e5574ecb293d89d91c40dde1dcfeada7c0c7b2c6cd24a8a7c43273f427`、`caddy-data.tar`
      `7570573f5725c2fe3bf44d97500f61812811ffc3c7fe91d075bdbb877e72c6b4`、`caddy-config.tar`
      `828d8d49c0f7aefc428abebb4bd941c938b990e7c51758251659c31250a38f8c`）。サーバーアイコン
      `39e93ed95fbd843bc495ff412c98db32facdaf5333eee7d791f791b6b0c7d4c0`
    - Scratchの組：`scratch`は一覧がstable → beta、既定はstable、WireScopeは`wirescope.mc-remote.com`。`scratch-beta`は一覧がbeta → stable、
      既定はbeta、WireScopeは`wirescope-beta.mc-remote.com`
    - human ownerの実機の確認：Ubuntu、macOS、iOS、iPadOS、Windowsから`sb`、`sb-beta`、`sb-retro`へ接続できた。Windowsで`sb`に参加し、
      Ubuntuの`scratch.mc-remote.com`でペアリングしてpostToChatとsetblocksが通った。`scratch-beta.mc-remote.com`でもペアリングし、
      保存とロードをした同じコードが動いた。2つのScratchでブラウザーの保存が共通に使えた
    - coordinatorが照合した：presetの中のMcRemoteのJAR、Paper #231、runtime image `69b73187…`、Scratchのindex、Bridgeのindex、
      WireScopeの2つのfileが凍結値と同じで、catalogの`content_sha256`が上と同じ。外から、`sb`と`sb-beta`（と`scratch`、`scratch-beta`、
      `wirescope`、`wirescope-beta`）は同じhostを指し、`sb`はJava版の応答が`Paper 26.3`（protocol 777）、MOTDとアイコンがある。
      Geyserの`/v1/join`は200。`wirescope`と`wirescope-beta`は200
    - `sb-retro`は、別のhostで動く旧プロトコルの26.3（human owner 2026-11-01。1.21.11ではない）。応答は`Paper 26.3`。MOTDの末尾に
      `network-compression-threshold=256`がついていたのをhuman ownerが直し、coordinatorが外から直ったことを確かめた
    - 確かめていないこと：公開のworldでの自動のpulse（公開のworldを変えないため。上の実機の確認が代わり）、切り替えの後の
      ServerBackupによるbackupの生成、外からのScratchのruntime JSONと統合版のUDPの応答
  - Scratchのブロック一覧の取り込み（Stack、2026-11-01）：knowledgeの`/api/scratch/blocks.json`はScratchの公開のReleaseのページと同じ
    （56ブロック、protocol 23.2.1）。Stackの照合の条件「`sourceCommit`がtagの指すcommitと同じ」には合わなかった（`sourceRef`と
    `sourceCommit`は`d3aa547ccfdfa00e7164d89df72cfc29cde497eb`、tagは`ffb496ed50d751d307f685f2ae555c94c893fae5`）
    - 理由：一覧は`d3aa547`から作り、後のcommit（`8783cc4`）で入れたので、同じcommitにはならない。coordinatorが確かめた：`d3aa547`は
      `ffb496e`の祖先で、間に変わったのは`mc-remote/block-reference/site/`と`packages/scratch-vm/test/unit/extension_mcremote.js`だけ。
      knowledgeの`/api/scratch/`は`ffb496e`の`site/`と同じbytes（2026-10-31に`diff -r`）。rc1も同じ形（`09c59cb`とtagの`ec79b3b`）
    - 判断（human owner 2026-11-01）：作り直さない（作り直すと凍結したtagの`site/`と食い違う）。Stackの照合の条件を、「`sourceCommit`が
      tagの指すcommitの祖先で、間にブロックの定義の変更がなく、取り込むfileがtagの`site/`と同じbytes」に直す
  - ホームページ：branch `homepage-stable-2321`（sb-retroを26.3に直した分を含む）をmainへ入れ（`460d5fc4db71d2917c108ddb36a007f9d3d23fa5`）、
    human ownerが同期した。coordinatorが`30-広告宣伝/homepage/`の全338 fileを`https://mc-remote.com/`から取り、`7313afa`のrepoと全部
    同じbytesであることを確かめた（2026-11-01）
  - McRemote：<https://github.com/Naohiro2g/McRemote/releases/tag/v2321.0.0>（2026-10-31T15:27:29Z）。返却
    （`handoff-materials/2026-10-31-stable-release-preparation/materials/stable-publication-report_ja.md`、3,605 bytes、
    `ce83da7b75a92dbd87826ef539eece8edee721070f5fdab515d6d5c3643e8796`）。coordinatorが照合した：annotated tagは
    `525c31823a8efb736463aec471c2756089546391`を指す。mainは`7960a91`から`525c318`へfast-forwardし、その上の
    `331a32644a6b6ee7044a1e4473e5a01c57e040fa`（`README.md`と`docs/java-mise_ja.md`だけ）。`prerelease=false`、`draft=false`、Latestで、
    `v1.21.8-1.4.0`はLatestでなくなった。5つのassetを取り直して計ったbytesとSHA-256は凍結値と一致。`manifest.json`は公開の前の期待する
    manifest（`62b9dad0400107798edd110869cc33dbd37dc92c8f40f736378458801a30f8b5`）と同じbytes。本文はhuman ownerが直した本文と
    末尾の改行のほかは同じ
  - Scratch：<https://github.com/Naohiro2g/scratch-editor/releases/tag/v2321.0.0>（2026-10-31T15:32:16Z、toolingの照合の後）。返却
    （scratch-editor `handoff-materials/2026-10-31-stable-publication/materials/SCRATCH_RETURN_ja.md`、4,733 bytes、
    `b063e1e02f31bbd85b49607e6c442dbd8bf435a83e8b0c5e2060cd45c2156d71`）：公開のrunは無く、GitHubのAPIとregctlで手で出した。
    `release:published`で作り直さないように、image workflow（`312664341`）を止めて出し、後で戻した。coordinatorが照合した：annotated
    tagは`ffb496ed50d751d307f685f2ae555c94c893fae5`を指し、`develop`は`bee41dc9629ee3225c19ef1d6be1299b6b4bf7d1`のまま。
    `prerelease=false`、`draft=false`、Latest。8つのassetを取り直して計ったbytesとSHA-256は凍結値と一致し、`manifest.json`は凍結した
    `manifest.stable-draft.json`と同じ値。`ghcr.io/naohiro2g/mc-remote-scratch:v2321.0.0`はloginなしで、index
    `sha256:d85e37291ef75e4d64ab7f0c52b9a496889205071d3afc51b796dbcc1161903c`（amd64とarm64）。workflowは`active`に戻っている。本文に
    protocol 23.2.1、rc1と同じこと、`scratch.`と`wirescope.`の名前、移行のページ、`sb-retro`がある
- close分類（2026-11-01、`00-hub/stable-gate-close-instructions_ja.md`、4担当ともknowledge `867adb7`を読んだ）：McRemote
  `handoff-materials/2026-11-01-stable-gate-close/`、Python `handoff-materials/2026-11-01-stable-python-close/`、scratch-editor
  `handoff-materials/2026-11-01-stable-gate-close-scratch-tooling/`、Stack（human ownerが貼った返却と、写しの
  `handoff-materials/2026-11-01-stable-gate-close/`）。①の52 fileをcoordinatorがbytesとSHA-256で照合して
  `14-evidence/artifacts/2026-11-01-stable-gate-close/`へ収容した（`14-evidence/records/2026-11-01-stable-gate-close_ja.md`）。Temurinでの確認、
  26.3のセットの最終の確認、切り替えた後の人の確認は別のrecord（`2026-10-29-mcremote-stable-temurin-runtime`、
  `2026-10-31-stack-paper231-temurin25-heap3g`、`2026-11-01-stable-public-live-human`）。human ownerが4つのrecordを確かめた（2026-11-01）
  - Stackの返却票`2026-10-31-stack-return-four-items-java/materials/RETURN_ja.md`は、上の16,091 bytesの版の後、10/31 18:35に
    (a)の状況の2段落を足して16,291 bytes（`2a39747f5617c4258bae1e92605bc4834fe6a1630b8b4ab28e14eeb63592bed2`）になった。coordinatorが前の版と比べ、
    観測は変わっていないことを確かめた。収容したのは後の版
  - Stackの最初の写しは、プラグインの版、APIのメソッド名、公開の出典のURLのホストまで伏せていた。coordinatorが指摘し、直した写しを収容した
  - Scratch：配布対応の5 fileを`develop`へ入れた（`b1f3ab883a8124b7b3e5a9c46e6f7cc41e3a310b`、`bee41dc`から1 commit）。coordinatorが
    GitHubのcompareで変わったのがこの5 fileだけで、`d3aa547`と同じ中身であること、CI run `41241123827`のsuccessを確かめた
  - Stack：ServerBackupは、切り替えの後のarchive（2026-11-01 04:30:48 JST、938,714,728 bytes）を作った。ブロック一覧は直した条件で
    照合し、作り直しは要らない
  - 旧セット（rc1のproject、退避したvolume、cutoverのarchive）：Stackは2026-12-01まで持つ案を返した。human ownerの判断（2026-11-01）
    「旧セットはもう要らないので削除」。消すのはStack
- close（2026-11-01、human ownerの判断）：**初回stableのgateをCLOSEDとする**。後続へ送ったもの（hub NOTESの行）：
  - 統合版のsignalingのHTTPS（2026-10-24のpark。入力はStack `2026-10-27-bedrock-https-review`）
  - WireScopeの観測の開始と終了（2026-10-19のpark。入力はPython `2026-10-23-wirescope-python-development`、Scratch
    `2026-10-27-scratch-wirescope-lifecycle`）
  - 座標・時刻HUD（2026-10-13のpark。入力はMcRemoteのHUDの3つのdirectory）
  - Scratchのパレットの頭出しのずれ、Bridgeの複数の接続先（`2026-10-24-06`）の実装、公開VPSの負荷試験と残りのMOTDとアイコン（どれも
    2026-11-01の行）
- 整理（2026-11-01、4担当ともknowledge `6c680ff`のremoteから自分の①を取り、bytesとSHA-256の一致を確かめてから整理した）：
  - McRemote（`materials/cleanup-result_ja.md`、`cleanup-receipt.json`）：①の元23 file、③36 file、①の写し23 fileを消した（82 file）。
    ②の4 directory（31 file）は残した。30 fileは分類の時と同じで、`2026-10-29-java-temurin-policy/MANIFEST_ja.md`だけ、消したpacketへの
    参照を収容先へ書き換えた
  - Python（`materials/cleanup-result_ja.md`、`cleanup-verification.json`）：①の元5 file、③35 file、①の写し7 fileを消した（47 file、
    1,742,540 bytes）。②の`2026-10-23-wirescope-python-development`（6 file）は変えていない
  - Scratch／tooling（`materials/CLEANUP_RESULT_ja.md`、`CLEANUP_RESULT.json`）：①の元11 file、③127 file、①の写し15 fileを消した。
    パレットの実測の4 fileは②として元の場所に残した。②の3 directory（13 file）は変えていない
  - Stack（human ownerが貼った報告）：2026-11-01 14:57:22 JSTに、①の元の2 directory（22 file、121,114 bytes）と③の6 directory（35 file、
    109,128 bytes）を消した。②の2 directoryと、収容した写しの7 fileは残した
  - 旧セット（Stackの報告）：2026-11-01 14:56:58〜14:56:59 JSTに、止めてあったrc1のCompose project（2,472,719 bytes。参照する
    containerが無いことを確かめた）、その専用のvolume 3つ、cutoverのarchive（1,229,255,439 bytes。projectとvolume 3つのtarを含む）を
    消した。消した後、安定版の4つのcontainerと専用のvolume 3つが動いていることを確かめた。rc1の通常のServerBackupのoutboxは、
    cutoverのarchiveとは別の物として残っている
  - rc1の通常のServerBackupのoutbox：human ownerの判断（2026-11-01）「削除」。Stackの報告：2026-11-01 22:46:44 JSTに6 file
    （3,301,977,258 bytes。10/31 20:30と11/1 00:30のbackupの、それぞれ`.zip`、`.zip.age`、`.zip.age.transfer.json`）を消した。消す前に、
    安定版のoutboxが別の場所にあり、rc1の側のどのfileともdeviceとinodeが違うことを確かめた。消した後も安定版は4つのcontainerで動き、
    volume 3つとbackupのoutbox（5 file、4,694,012,918 bytes）が残っている。切り替えの後のarchive（04:30:48 JST）は、938,714,728 bytes、
    更新の時刻、inodeが消す前と同じ。coordinatorは報告の合計の数を確かめた。VPSは見ていない
  - coordinatorが確かめた：McRemote、Python、Scratchの台帳で、残したfileのbytesとSHA-256が手元のfileと一致し（31、6、13 file）、
    消したpathは手元に無い（82、47、153 file）。各担当がremoteから取ったhashは収容したfileと一致する。Stackの手元は報告どおりで、
    写しの7 fileは収容したものと同じbytes。VPSの旧セットの削除はStackの報告で、coordinatorはVPSを見ていない
  - 各担当のclose packetは、整理の台帳として②に残っている。捨ててよくなる条件は各packetにある
- 判断（2026-10-22、human owner）：McRemoteのrc2の公開、Scratch／toolingの最小限の配布対応（配布のscript 2か所、`はじめに.html`の
  リンク、toolingはrc1の生成物）、Pythonの版の番号だけの候補（starterは変えない）を了承。`sb-beta`は12月以降も公開VPS
  （`2026-10-22-04`）。DirectionHUDは取り込めるまで残す（`2026-10-22-05`）。WebのScratchとWireScopeも11月1日から`-beta`なしの
  名前で安定版を出し、11月中は`-beta`の名前でも同じ安定版を出す。リンクは`-beta`なしにそろえる（`2026-10-22-06`）。`scratch.`と`wirescope.`は、今の箱庭（rc1のセット）に先に名前を足して通し、11月1日まではリンクしない
  （human owner 2026-10-22「先に動かす案で進めて」）。着手依頼は`00-hub/stable-gate-work-instructions_ja.md`
- ホームページの組み替えの公開（2026-10-22）：human ownerが同期し、coordinatorがトップ、`styles.css`、`/roadmap/`、`/releases/`、
  `/migration/`、`/lan/scratch/`、`lan.css`、`/thoughts/why-coding.html`、`/api/`、`/api/23.2.1/`、`/api/23.2.0/`の11 fileを外から取って、
  repo（`abf8130`）と同じbytesと確かめた。`scratch.mc-remote.com`と`wirescope.mc-remote.com`のDNSは、すでに`-beta`と同じ先を
  向いている（human owner。coordinatorも名前の解決が同じことを確かめた）。HTTPSはまだつながらない（TLSの接続で失敗）。Stackが
  名前を足すまでの状態
- McRemoteのrc2の公開（2026-10-22、返却`handoff-materials/2026-10-22-rc2-publication-stable-candidate/materials/work-report_ja.md`、
  7,567 bytes。knowledge `b388712`と`abf8130`を読んだ）。coordinatorがGitHubから取り直して照合した：
  - mainは`192a777`から`7960a913a11c621d85e6120ee412b696fe125457`へfast-forward。annotated tag `v2321.0.0rc2`も同じcommitを指す。
    Release ID `420311190`、`prerelease=true`、`draft=false`、Latestは`v1.21.8-1.4.0`のまま。CI `39719769373`、Releaseのdry run
    `39723170103`、公開`39723317773`はどれもsuccessで、headが`7960a91`
  - 5 assetを取り直し、返却の値とbytesが一致：`mc-remote-2321.0.0rc2.jar` 315,871 bytes
    `ce66abaf41a94800217a11161145b9f868333b7bfa605fd1f77b888878620e50`（着手依頼の凍結値と同じ）、`manifest.json` 1,988 bytes
    `f5c60a852921e25c1cfb00d4a4f5df76afa0e8de701ae61e8c1f397993c524b6`、`minecraft-targets.json` 126 bytes
    `8e830732decd6bcde13f91eb6c071d062ba6993342a7edb52e6ea543b9e0c361`、`mc-remote-verification-1.21.11.json` 62,784 bytes
    `96cb1262c0c422a06c39e2af5e3aea4659c47ab74ec7ac12fcfe76a984a3c5cd`、`mc-remote-verification-26.3.json` 62,766 bytes
    `f31d7ddff902c8951242d0a95fa1e24a6a5083235de2e8603a788a16b2a50501`
  - Release本文：旧`b5:`／`b7:`が残るとPaperごと止まること、直し方、READMEの対応表へのリンク（`7960a91`の固定）、protocol
    `23.2.1`、feedbackの入口がある
  - stableの候補（公開していない）：`agent/stable-2321-candidate@525c31823a8efb736463aec471c2756089546391`。rc2からの差分は
    `gradle.properties`の`pluginVersion`の1行だけ（compare APIで確かめた）。CI `39720103168` success。`mc-remote-2321.0.0.jar`
    315,868 bytes `e3f7cc2ab9ee9b3130f927935634e32e8ddffe7d7603b6d873973968f68db4ab`（返却の素材のJARで計算が一致）。JARの中は
    `plugin.yml`の版だけがrc2と違う（McRemoteの比較）
  - Webの名前：McRemoteの追跡fileとJARに、`sb`／`scratch`／`wirescope`の名前（`-beta`の有無とも）の埋め込みとリンクは0件。
    変える箇所は無い
- Stackの`scratch.`と`wirescope.`の追加（2026-10-22、human ownerの完了の報告。適用の記録はbackstageの#32、#33（coordinatorは読んでいない）。mc-remote-stackの実装は
  #78、merge `bb98746b901b5b188548dddce333f75039da1ebc`、`public-routes@3`の`[[web_pairs]]`、`compose@17`／`vps-server@15`）。
  coordinatorが外から確かめた：
  - 4つの名前（`scratch`、`scratch-beta`、`wirescope`、`wirescope-beta`）のどれもHTTPS 200、Let's Encryptの証明書で検証が通り、
    SANは各自の名前
  - `scratch.`と`scratch-beta`のトップは同じbytes、`wirescope.`と`wirescope-beta`のトップも同じbytes。WireScopeのheader
    （CSP、`no-store`、`nosniff`、`no-referrer`）は二つの名前で同じ
  - `/mc-remote-runtime-config.json`の`wirescope_url`は、`scratch.`では`https://wirescope.mc-remote.com/`、`scratch-beta`では
    `https://wirescope-beta.mc-remote.com/`。組は混ざっていない。`bridge_url`（`bridge-beta`）、`default_sandbox`（`sb-beta`）、
    お知らせの文（「公開ベータ」「rc1版」）は二つの名前で同じ
  - 人の操作（human owner 2026-10-22）：二つの名前で、拡張の読み込み、接続とペアリング、代表の操作、WireScopeを操作した。
    getBlocksも動いた。WireScopeのlogでは、`[-2,100,-2,8,100,8]`（x、zが各11）は`work_limit_exceeded`、`[-2,100,-2,5,100,5]`と
    `[-6,100,-6,2,100,2]`（各8、各9）はblockの値を返した。各軸10以下の契約（`2026-08-19-03`）どおり
- Pythonのstableの候補（2026-10-22、返却`handoff-materials/2026-10-22-stable-python-candidate/materials/candidate_ja.md`、
  11,608 bytes、`7d2a868ce7949b7cbb3b160c4158aa7c1de62cc548f2cca33019c9a46f561142`。knowledge `abf8130`を読んだ）。coordinatorが
  GitHubから取り直して照合した：
  - source：`agent/stable-python-2321@fac0313ea9162dc0730412c53d665e6c42a93791`。rc1のtag `c301053`から1 commit、12 file。
    差分の行は、`2321.0.0rc1`を`2321.0.0`へ替えたことだけ（compare APIの差分で、版を伏せると前後が一致）。mainはrc1のtagのまま
  - CI `39720157153`：test 3.10〜3.13とbuild-candidateの5 jobがsuccess、headが`fac0313`（各784 PASSは返却の値）
  - artifact（`minecraft-remote-api-dist`）を取り直し、返却の値と一致：`minecraft_remote_api-2321.0.0-py3-none-any.whl` 196,033 bytes
    `a0c88b864c26e6e1a0ab2ef2248df6851cc9a3189af93579fbd50132d8c747a0`、`minecraft_remote_api-2321.0.0.tar.gz` 190,248 bytes
    `a6feaec48ac5df1611208c42e7770d87e0a7bafe66794a39b30942f94140cb88`、`manifest.json` 668 bytes
    `47dd3820a8e75951df4a4e7d360cb7c3685921e137ebd5ee3feb1238416577b9`。wheelの`Version`は`2321.0.0`。同梱の
    `wirescope-app.zip` 83,854 bytes `da3da0b6cf4d05265bc0c11abaa4913208c7cfc3600b0c3e78c93a356fc431ad`と
    `wirescope-app.manifest.json` 2,339 bytes `3dd668a236463809a4cdc6d19375f3e6d75eea0c8089a616d2b761d3a4a05235`はrc1の組
  - 公開のときの`manifest.json`の期待値：675 bytes `229179c8274d54f06765bf2d717ae416f02742a99077acde09787ea6bd90ee4a`。候補の
    manifestに`release_tag`を`v2321.0.0`と入れたもの（coordinatorも同じjqで作って一致、違いは`release_tag`だけ）
  - Release本文の案（`stable-release-notes-draft_ja.md`）：`2026-10-22-04`どおり（11月1日に`sb`が安定版、旧protocolは`sb-retro`で
    11月末まで、11月中は`sb-beta`も同じ安定版、starterは`2321.1.0`で`sb`へ）。`==1214.10.13`、`/migration/`、uvの移行の案内
    （`docs/migrate-to-uv_ja.md`は候補のsourceにある）、rc1のWireScopeの注意、feedbackの入口
  - Webの名前：Pythonの生成物と文書に`scratch`／`wirescope`の名前は0件（WireScopeはloopbackで開く）。箱庭の`sb-beta`は
    README 1、starter 1、test 1の3か所で、`2321.1.0`で`sb`へ替える案
  - 判断（human owner 2026-10-22）：この候補を10/31の凍結の対象にする。`sb-beta`を`sb`へ替えるのは`2321.1.0`
- Scratch／toolingのstableの候補（2026-10-22、返却`scratch-editor/handoff-materials/2026-10-22-stable-work-scratch-tooling/materials/RETURN_ja.md`、
  9,733 bytes、`484fb297e93264ae765fa539ac99d830de76c5a69eafc02da57fdfb2d6d97c32`。identityは同じ場所の`IDENTITY.json`、3,501 bytes、
  `f8448ca6e8411b175339aa5b293c371abd6bc73db2ed6631c5f1813ed81a11f0`。knowledge `abf8130`を読んだ）。coordinatorがGitHubで照合した：
  - source：`agent/stable-scratch-2321@ffb496ed50d751d307f685f2ae555c94c893fae5`。rc1のtag `ec79b3b`から3 commit、71 file。ブロック
    一覧の`site/2321.0.0/`（追加）と入口（`site/index.html`、`site/blocks.json`）のほかは、`client-version.js`の版、VMのtestの版の
    期待値3か所、配布のscript 2か所の正規表現（`(?:b|rc)\d+`を省略できるようにした）とその回帰test、`USER_GUIDE_ja.md`の
    `/lan/scratch/`へのリンク1行だけ。着手依頼の範囲どおり。`site/2321.0.0/index.html`と入口の`index.html`は同じblob
  - 候補のrun `39744827621`（Build McRemote candidate）success、headは`ffb496e`。artifact `12410683112`
    （`scratch-candidate-ffb496e…`）は1,370,347,310 bytes、`sha256:9f0a148a286c8bc3528f1b0e4f948f2d5b9d0da141ac9d393e610e3615d81a6c`で
    返却と一致（API。rc1と同じく、1.3 GBのartifactはdownloadしていない。中の9 fileの値はScratch担当の照合）
  - 中の値（返却）：LANのZIP 3つ（Windows 261,870,138 bytes `262f67442e9699a06afb39d2259fda7f429a1a16524539e2ba51b52ceddd9525`、macOS
    266,221,800 bytes `8cacff36c64adf8a9a6570e76db564bc81a54d1ace180e0042dbd1836f77b92f`、Linux 271,477,855 bytes
    `e3361bf69036417c8f9d03db7087d00b46e680f0f0fca1360994f16cbadba581`）、Scratch OCI index
    `sha256:d85e37291ef75e4d64ab7f0c52b9a496889205071d3afc51b796dbcc1161903c`（両architectureでversionラベル`v2321.0.0`、revision
    `ffb496e`、createdはcommitの時刻）、ブロック一覧のarchive 247,864 bytes
    `76eda18e7fd92ebd3366eff7c01104bca7bb8143b44c19c88db70fbac28ee708`（packetの実物で計算が一致）
  - tooling：`6447f6e`のrc1の生成物をそのまま使う。WireScopeのZIPとmanifest、`bridge.oci.tar`はrc1の凍結値と同じで、Bridgeの
    index digest `sha256:305d6e38b36e195a0e158522f32f3a8c45d39da2aeec7b7e46f785c920406acf`もrc1の凍結と同じ。ファイル名とWireScopeの
    中身に`rc1`の文字は無い。Bridgeのprovenanceの2つのblobにだけ、生成時のbranch名`agent/rc1-protocol-2321`が残る
  - 一般CI `39744780763`はfailure。Build、VMを含む7 packageはsuccess。scratch-guiのintegrationで`menu-bar.test.js`の1件
    （作品の上書きの前の確認を期待する旧test、`NoSuchAlertError`）だけが落ちる。rc1でも、その基準のdevelopでも同じく落ちた
    既存の失敗で、GUIの本体とこのtestはrc1のtagから差分0
  - Webの名前：Scratch／toolingの文書と作例に`-beta`のWebの名前は0件。生成物の既定値（`sb.mc-remote.com`、Bridgeの
    `scratch.mc-remote.com`）はruntime configとBridgeの環境変数で上書きされ、作り直しは要らない。組はStackがoriginごとに決める
  - Release本文の案：Scratch（`scratch-release-notes-draft_ja.md`）とtooling（`tooling-release-notes-draft_ja.md`）
  - 判定を求める事項とcoordinatorの案：①一般CIの既知の1件は、初回stableを止めない（rc1と同じsource、同じtest）。developには
    PR #27で正しい保存と復元のtestが入っており、developから作る`2321.1.0`で置き換わる見込み ②toolingはprovenanceを書き換えず、同じBridgeのindexへ`v2321.0.0`のtagを
    足す。rc1のtagも残す ③この候補を10/31の凍結の対象にするか（human owner）
  - 判断（human owner 2026-10-22）：①②③とも案のとおり。この候補を10/31の凍結の対象にする。Stackへrc2とPaper 26.3の
    presetを依頼した（human owner）。human ownerがrc2の確認に入った
- human ownerのrc2の確認（2026-10-23、WireScopeの通信フレームと画面）
  - Scratch：rc1のLANパッケージ（Ubuntu、client `2321.0.0rc1`）から、LANの別のPCのPaper 26.3へつないだ。`hello`はprotocol
    `23.2.1`、`mc_version` `26.3`、`supported_mc_versions` `1.21.11`と`26.3`。ペアリングの後に`chat.post`、`world.setBlock`
    （`sea_lantern`）、`world.getBlock`で置いたブロックを読み返せた。WireScope miniとWireScopeでも見えた
  - `hello`の応答にはMcRemoteの版が出ないので、serverのJARがrc2であることはこのフレームからは確かめられない
  - serverの起動log（human owner）：Windows 11、Java 25.0.2、Paper `26.3-214-main@e65c076`。pluginはMcRemoteの1つだけで、
    `Enabling McRemote v2321.0.0rc2`。Resource catalogの`hash`は上の`hello`の`catalog_hash`と同じ`3eaae42e…`。権限は
    LuckPermsなしのfallback。同じ時刻に、Scratchからの`hello OK (client protocol 23.2.1, advertising 23.2.1, …)`とチャットが出た
  - Python：`minecraft-remote-api`の手元のcheckoutから`uv run --no-editable python examples/hello.py`で、同じserverへつないだ。
    `hello`（protocol `23.2.1`、応答は上と同じ）、`build.setDimension`、`build.setOrigin`、`chat.post`、`world.setBlock`
    （`gold_block`）、`world.getBlock`で`minecraft:gold_block`を読み返せた。WireScopeでも見えた。この12フレームにペアリングは無い
  - Pythonのclientは公開したrc1のwheelではない。checkoutは`v2321.0.0rc1`のtag（`c301053`）で、作業中のcommit前の変更
    （作例と`mc_remote/_wirescope_app.py`）が入った状態で動かした。`hello`の送信にはclientの版が出ない
  - coordinatorの案：この確認の対象はserverのrc2のJARで、ScratchとPythonの両方から代表の往復が通った。rc2の確認は済んだと
    してよい（human ownerの判断を待つ）
  - Python（Windows→Windows、2026-10-23）：手元のrepoを使わず、別のフォルダから`uv run hello.py`で同じserverへつないだ。
    `/mcremote pair`でペアリングし、Minecraftに「ペアリング成功 / Paired.」が出た。`hello`（protocol `23.2.1`、`mc_version`
    `26.3`）、`build.setDimension`、`build.setOrigin`、`chat.post`、`world.setBlock`（`gold_block`）、`world.setBlocks`
    （`sea_lantern`）が通り、WireScopeでも見えた。同じフォルダで`importlib.metadata`が`2321.0.0rc1`を返した（公開した
    rc1）。2回目の実行では`world.getBlock`で`minecraft:gold_block`を読み返せた。両方の実行で、`mc_constants.py`を更新しない
    （`stage=ignore`）warningが出て、接続と操作は続いた（human owner：カタログがないため）
  - 判断（human owner 2026-10-23）：rc2の確認は済んだ
- 箱庭のhostと統合版のport（2026-10-24）
  - Stackの取り違えの原因は、knowledgeの指示票の誤り（12月の`sb`も公開VPSに置く前提）だった。12月から`sb`のMinecraftは
    有料GAMEs、`sb-beta`は公開VPS（`2026-10-24-01`）。`scratch.`は`sb`が既定で`sb-beta`も選べ、`scratch-beta`はその逆
  - 統合版はどの形態でもTCPとUDPの19132（`2026-10-24-02`、`F-geyser-nethernet`）。有料GAMEsの`sb`は変更済み（human owner）
  - ホームページ：移行のページに「統合版のポート」の節と、Geyserを入れているサーバーへの案内を足した。リリース一覧の
    `sb`の行を19132にした。トップの「はじめる」の`sb-beta`の統合版のport（`25565`）と、リリース一覧の`sb-beta`の行は、
    公開VPSのGeyserを19132へ替えたことをStackの返却で確かめてから直す
  - Stackへ：12月の配置の訂正、公開VPSのGeyser（今のrc1のセットと、11月1日の26.3のセット）、`connection_targets`と
    Bridgeの許可（`scratch.`と`scratch-beta`の両方に`sb`と`sb-beta`）、12月に公開VPSのBridgeから有料GAMEsの`sb`の
    TCP 25575へつなぐこと
  - Stackの返却（2026-10-24、knowledge `2bb7a4f`を読んだ）
    - Geyser（途中経過）：PR #80（merge `488475f2b3dfeeb3252bddda2d87b4fca39fb2a6`、knowledgeがGitHubで照合）で
      `vps-server@16`（compose@18）。Minecraftの公開をUDP 25565から19132のTCPとUDPへ替え、doctorも19132を照合する。
      Java版のTCP 25565とMcRemoteのTCP 25575は変えていない。今のセットはGeyser b1265、`bedrock.port: 25565`、
      `transport: raknet`。Geyserはb1269にする（human owner「実績のあるb1269で」。Geyser-Spigotのsha256
      `6537e1fb6ef1e115172653ca42c0f9c2e38d07ca2415142bb5e0fb9aeecd1e07`は、knowledgeがdownload.geysermc.orgのAPIで照合）。
      有料GAMEsの`sb`（Paper 26.3）は、b1269でbuilt-in signalingが19132で起動した（human ownerのlog）。firewallは
      UFWとproviderのfilterが済み、Docker用filterに19132を足すのが残り。適用、doctor、外からのTCP 19132、統合版からの
      接続（human owner）を確かめてから、改めて返す。11月1日の26.3のセットも、`vps-server@16`とb1269で作る。ホーム用の
      形（`home-server`、compose@14）はまだUDP 25565で、別のPRで合わせる
    - 12月の配置：受け取った。公開VPSのMinecraftは12月も1セットで、二つのセットの案は作らない
    - Scratchの接続先：今のBridgeは内側のnetworkだけにいて、外のhostへつなげない（Stackの描画から読んだ事実）。
      Stackは、ケータリング方式の一般の形（1つのBridgeから、同じhostのMinecraftと外の複数のhostを選ぶ。`2026-07-30-03`、
      `2026-09-04-03`、`2026-07-25-02`）で作る。(a)Scratchの組ごとに`connection_targets`と既定を持たせ、11月1日の
      26.3のセットに入れる (b)接続先ごとに同じhostか外のhostかを書け、外の接続先にはBridgeの外への経路と
      `2026-09-04-03`の分離型の条件を当て、doctorで25575への到達と認証を確かめる。11月中に作り、別の外の接続先で
      仕組みを確かめておく。(a)と(b)はどちらを先にしてもよい（human owner）
    - 有料GAMEsで新protocolを動かし始めるのは12月1日（human owner）。12月1日の当日は、`sb`のDNSの切り替え、(b)の
      適用、有料GAMEsへの到達と認証の確認、ScratchからのペアリングとHelloの4つ
    - Stackの外で要るもの：`sb`のDNS（human owner／backstage）、有料GAMEsのMcRemoteのTCP 25575と認証の強制、Bridgeが
      名前ごとに外のhostへつなげるかの確認（Bridgeの担当）
  - Bridgeの確認票の返却（2026-10-24、Scratch／tooling担当、scratch-editorの
    `handoff-materials/2026-10-24-bridge-multiple-targets-confirmation/materials/HANDOFF_ja.md` 7,745 bytes
    `b9e86b1f1053e9265f959b4e492ebaf61bee0be781c904563c5b81bccac328b5`、詳細は同じpacketの`RETURN_ja.md`）
    - 読んだもの：knowledge `89202fc`、tooling `main@6447f6e8cbfbeeb9d229990b5c4f6e82a5875666`（rc1のtagと同じ）。sourceとtestの
      読解だけで、testの実行、外への接続、配備はしていない
    - Bridgeは`?sandbox=`の名前をallowlist（`BRIDGE_SANDBOX_ALLOWLIST`）で照合し、その名前をそのままhostにして、全部の接続先に
      共通のport（`BRIDGE_SANDBOX_PORT`、既定25575）へつなぐ。宛先が同じhostか外かは区別せず、内外を混ぜて3件以上も許可できる。
      名前を別のhost:portへ対応付ける表は無い（`2026-07-25-02`の`server_id → host:port`が実装に反映されていない）。同じhostの
      別port（25575と25576など）は選び分けられない。外への平文TCPを受け入れるflagや検査は無い。外のhostへの実接続のtestは無い
      （knowledgeが`config.ts`と`allowlist.ts`の該当箇所をGitHubで照合）
    - 12月の`sb`と`sb-beta`はどちらも25575なので、Bridgeのprogramは今のままで表せる（返却）
    - 担当の案：tooling `v2321.1.0`の候補で、名前→`{host, port}`の対応表とtestを足す。`?sandbox=`とJSON-RPCは変えない。
      初回stableのBridge（`v2321.0.0`、index `sha256:305d6e38b36e195a0e158522f32f3a8c45d39da2aeec7b7e46f785c920406acf`）は
      変えない。採番と着手はhuman ownerの判断待ち
    - 追加の搬送票（`TARGET_CONFIG_HANDOFF_ja.md`、同じpacket）：human ownerがScratch／tooling担当のsessionで、接続先を一か所の一覧
      （`id`、`label`、`host`、`port`）で管理する方針を了承した。`2026-10-24-06`として着地。wireの`?sandbox=`の名前は別の判断
  - Stackの返却（2026-10-24、Geyserの結果。knowledge `89202fc`を読んだ。human ownerの訂正2か所を入れた版を正とする）
    - 今のセット（rc1、presetは`public-web-paper@15`のまま）を`vps-server@16`（compose@18、Stack `488475f`、lock
      `sha256:fab36a05e301b33b8fe623790257cf76aceb53cb34cbe0d1fafebb5da6a859ee`）へ。2026-10-24 19:28 JSTにhuman ownerが
      applyし、`status=complete`。planの差は、公開（25565/udp → 19132/tcpと19132/udp）、Geyserのjar、compose@18の見出しと
      lockだけ。Geyser b1269（`2.12.0-b1269`、sha256は上の値で照合。`mcrctl artifact import-reviewed`はgit-build専用なので、
      artifact storeの`sha256/<sha>`へ直接置き、`--replace-input`で渡した）
    - Geyserの設定は`bedrock.port: 19132`、`transport: nethernet`の2行だけを変えた。signalingはHTTPS無しのbuilt-inで
      19132に起動し、STUNで公開IPv4の:19132を見つけた。Paper、プラグイン11個、doctorはOK
    - firewall（human ownerが変更、Stackが確認）：UFW、providerのfilter、Docker用filterで、TCPとUDPの19132を許可し、
      UDP 25565（と、UFWとproviderではUDP 25566）を外した。外からTCP 19132とTCP 25565がつながる
    - 統合版からの接続（human owner）：Windowsは成功（`sb-beta`、19:37 JST。最初の1回は信頼の確認の画面で時間切れ）。
      Androidは成功（21:31 JST、信頼の確認が出た）。iPadとiPhone（1.26.52、iOS 27.0.1）は失敗（Wi-Fiでもモバイル回線でも）。
      有料GAMEsの`sb`（b1269、nethernet）でも、iOSだけが失敗する
    - iOSが失敗する理由（`F-bedrock-ios-signaling-tls`）：VPSのtcpdumpで、iPhoneはUDP 19132へRakNetを送った後、TCP 19132へ
      TLSのClientHello（SNIは`sb-beta.mc-remote.com`）を送り、平文HTTPのGeyserが切っていた。human ownerは`transport: both`を
      使わないと決めた
    - Stackの直し方の候補（試していない）：Geyserの`bedrock.signaling.builtin.https`に、公に信頼される`sb`と`sb-beta`の
      名前ごとの証明書を入れる。公開VPSでは、Caddyに取らせて読み取り専用でMinecraftのcontainerへ渡す案。わかっていないこと：
      それでiOSが入れるか、証明書の読み直しに再起動が要るか、有料GAMEsで証明書を入れられるか。GeyserのGitHubにiOSやTLSの
      signalingの報告は無い（近い症状に#6820）
    - human owner／knowledgeが決めること：証明書をどこで取り、どう更新するか（形態ごと）。公開VPSでまず1回試すか、最初から
      Stackの描画に入れるか（NOTES 2026-10-24「統合版のsignalingの証明書」）
    - Stackに残ること：証明書の件、11月1日の26.3のセット（`vps-server@16`、b1269、この設定。証明書が決まっていれば最初から）、
      `home-server`（compose@14、まだUDP 25565）を別PRで19132へ
    - ホームページ：トップの`sb-beta`の統合版を`19132`（デフォルトなので省略可能）にし、信頼の確認の画面（「信頼して参加」）と、
      iPad／iPhoneが今はつながらないことを書いた。リリース一覧の`sb-beta`の行を19132にした。移行のページに、信頼の確認の
      画面の画像（human ownerのWindowsの画面）と、iPad／iPhoneのことを足した
  - Stackのレビュー（2026-10-27、`handoff-materials/2026-10-27-bedrock-https-review`。knowledge `feabc66`、Stack `488475f`を読んだ。
    公開の環境には触れず、何も試していない）：coordinatorの相談の8問への答え
    - `2026-10-27-01`に賛成。ただし、HTTPの廃止日が決まっているという意味にはしない
    - `sb-beta`は案(a)を最初に試す：統合版client → HTTPS/TCP 19132 → Caddy → 内側のHTTP/TCP 19133 → Geyser。ゲームのUDP 19132は
      Geyserが直接受ける。trusted proxyは、Geyserから見えるCaddyの実際の接続元だけにする（公式の例のloopbackを写さない）。
      TCP 19132のlistenerではHTTP/3を切る。証明書はHTTP-01が第一の候補。Caddyが更新するので、更新のたびの`geyser reload`は要らない。
      案(b)（Caddyが取った証明書をGeyserへ渡して`reload`）は、渡す範囲と`reload`までを組む必要がある
    - `nethernet/identity.pem`は、HTTPSの証明書と別の、長く持ち続ける署名用のidentity。証明書の更新で上書きしない
    - 有料GAMEsの`sb`：ファイルは置けるが、自動で更新して`reload`まで回せるかは確認できない。VPSのCaddyからHTTPで渡す形は、
      backendの平文が残っても暫定の候補に入れる（human ownerの考え。`2026-10-27-01`の補足）。UDPがGAMEsへ直接届くかは、
      GeyserのICEのcandidateで確かめる
    - Warden：独自の名前で19132を使えるかは未確認（公開の例は443）。外へ出る情報は、人数のほか、UDPのcandidate、DTLSの指紋、
      接続の結果など（NXSのwire reference）。プライバシーの文書は見つからない。運用者がCAを選べるかは未確認。Stackは`hybrid`を
      検証の対象にしなかった
    - CA：Caddyで発行元を指定し、複数のissuerを並べられる。ただし、発行できることと、各OSやMinecraftが信頼することは別
    - HTTPSは、4つの端末での参加、証明書の更新の後の新規接続、切り戻しの手順が揃わなければ、10/31の凍結に入れない。
      HTTPが戻っていれば、今の方式を暫定で使い、HTTPSはすぐ後の作業にする
    - 平文の経路（Stackの生成コードとSSOTからの読み。packetは採っていない）：統合版のsignaling（TCP 19132、HTTP）、
      Client LibraryからMcRemote（TCP 25575、TLSなしのJSON。認証のtokenも流れる。knowledgeに「TLSなし」と明記した行は無い）、
      BridgeからMcRemote（同じComposeの中、TLSなし）、LANパッケージのBridgeから別のPCのMcRemote（TLSなし）。
      同じhostの内側（CaddyからScratch、Bridge）、ブラウザから同じPCへのloopback、公開WebのTCP 80（redirectとHTTP-01）は、
      分けて扱う。NetherNetのゲームのUDPはDTLSで暗号化されている。RCONは無効、backupはFTPS
  - Stackの返却（2026-10-28、`handoff-materials/2026-10-28-geyser-b1273`。test classは`live-auto`と`live-human`）：統合版26.60への対応
    - human owner：有料GAMEsの`sb`で、iPhoneの26.60がHTTPに落ちて信頼の確認を出した後、Geyser b1269が「26.52までサポート」で
      切った。GeyserをSpigot版の2.12.1 b1273に替え、`config.yml`を退避して既定のものを作らせ、再起動したら
      参加できた。途中で`webrtc-port: 30001-30005`を書いたが、portの範囲は統合版の専用サーバー（BDS）の設定との勘違い（Geyserの`webrtc-port`は
      1つのportで、`0`なら`port`と同じ）で、configが合わ
      なかったのはそのためと見られる。古いconfigとの差は実質的に無く、今は既定の`config.yml`から変えていない（human owner
      2026-10-28の訂正）
    - Stack：`sb-beta`のGeyserを2.12.0 b1269から2.12.1 b1273へ（`minecraft-plugins`のtyped inputでSHAだけを変え、通常の
      `deployment update plan`／`apply`、`status=complete`）。JARのSHA-256 `218f57088fd7a147f670c489377da2341fc51f1867b2c36ed181f39c9f379b59`
      （公式metadata、取得物、container内で一致。coordinatorも公式metadataで照合）。plan
      `sha256:e27828a021de38fd0ebf9a0ebc9b70bab74efb7e9df2b9bb6b758f1998e39468`、source lock
      `sha256:fab36a05e301b33b8fe623790257cf76aceb53cb34cbe0d1fafebb5da6a859ee`、target lock
      `sha256:a9eb516219a82c0ee37d3306b4d52c629dac230b440fc7267eef954bb27ea403`。`vps-server@16`と`public-web-paper@15`、Paper、
      McRemote `2321.0.0rc1`は変えていない
    - 旧`config.yml`は退避し、b1273が作った既定のconfigを編集せずに使う（`config-version: 11`、`transport: nethernet`、port 19132、
      `webrtc-port: 0`、signalingは`builtin`、HTTPSの証明書の指定なし）。`identity.pem`は更新の前後で同じSHA-256。Floodgateは
      自動で検出された。doctorは全部正常。外から`/v1/join`がversion 26.60、protocol 2225で応答。pytest 598 passed、ruff OK
    - human owner：`sb-beta`にiPhoneの26.60で、信頼の確認の後に参加できた。Windowsは`sb`と`sb-beta`の両方に、信頼の確認なしで
      入った（前に信頼した端末。identityが同じことと合う）。Androidは最近つないでいないので、条件が違う。iPadは試していない
    - 言わないこと：26.60だけで直ったという因果、TLSを試してからHTTPへ落ちたかの順序、HTTPが今後も使えること
    - Stackに残ること：11月1日の26.3のセットは、b1269の指定をb1273（26.60に対応した版）と新しいconfigへ改める。
      `home-server`を19132へ（別PR）。正式なevidenceにするなら`14-evidence/records/2026-10-28-bedrock-2660-ios-b1273_ja.md`（案）
    - ホームページ：トップの`sb-beta`の統合版から、iPad／iPhoneがつながらないという行を消した。移行のページの段落を、26.60から
      つながることに置き換えた。サーバーの節に、26.60には対応したGeyserの版が要ることを書いた
- 時間割（2026-10-22、human owner了承）：10/31に、全部を出すだけの状態にする（版を`2321.0.0`にした候補の凍結、coordinatorの
  照合、ホームページ、Stackの切り替えの準備）。日付が変わったら公開し、続けて箱庭を切り替える
  | 日 | 作業 |
  | --- | --- |
  | 10/22–23 | 確認票の返却。McRemoteはrc2の実装 |
  | 10/24–26 | McRemoteが`2321.0.0rc2`をpre-releaseで出し、同じJARを1.21.11と26.3で確かめる |
  | 10/27–28 | human ownerがrc2で代表の往復を確かめる。Stackはpresetを作り、箱庭のconfigの旧キーを点検する |
  | 10/29–30 | 各担当が版の番号だけ変えたstableの候補を作る。knowledgeはホームページ（新着、`/roadmap/`、`/releases/`、`/migration/`）と公開の手順書。予備日 |
  | 10/31 | 集中日：候補を凍結し、coordinatorが全部照合する。ホームページとRelease本文を確定。Stackの切り替えの準備 |
  | 11/1 0:00 | toolingのtagとRelease → 照合 → Scratch、McRemote、PythonのRelease → 照合 → PyPIの承認 → 照合 → ホームページの同期 → 照合 |
  | 11/1 続けて | 箱庭（公開VPS）を`2321.0.0`へ切り替え、名前を切り替える（`sb`→`sb-retro`、`sb-beta`→`sb`、`2026-10-22-04`） → 外から照合 → 告知 |

  公開の後に作り直されたassetは、凍結した値とbytesが一致することを照合する。夜中に止まったら、公開済みの分はそのままに
  して止め、朝に回す。PyPIの承認はGitHubの4 repoが揃ってから（`2026-10-13-05`）。rc2で何か出れば、同じ形で11/6を集中日、
  11/7 0:00を公開にする
- ホームページ（2026-10-22、human owner了承）：ロードマップとリリースノート・互換性の表を`/roadmap/`、`/releases/`へ出し、
  旧版からの移行を一覧する`/migration/`を作る。トップのheroの下に「いまのマイクラリモコン」（現在地と、手で書く新着3件）を
  置く。「開発チームが考えていること」の位置は変えない
- 次の操作（2026-10-22）：各担当へ確認票（`00-hub/stable-gate-confirmation-instructions_ja.md`）。McRemoteは同じ票でrc2の実装に
  着手してよい

## 2026-10-17 rc1横断release gate（CLOSED）

- gate coordinator: knowledge担当session（Claude Code）。人間による明示handoffなしに他担当へ移さない
- human release owner: プロジェクトオーナー
- current phase: **OPEN**（2026-10-17、human ownerの判断「rc1ゲートを開く」）。範囲は下の叩き台をhuman ownerが確かめてから決める
- 目標日: rc1 2026-10-24まで、初回stable 11/7（`2026-10-13-06`）。厳しければ、2321への切り替えを落とさず日程をずらす（`2026-10-17-03`）
- 位置づけ: b→rcはAPIの凍結（versioning §10）で、APIはb9で凍結済み。rc1はprotocolをパッチで`23.2.1`へ上げ、artifact
  `2321.0.0rc1`、GitHubのpre-release（`2026-10-17-03`）。APIとwireの中身は変えない。
  rc1から、外部testerが会話履歴なしで開始・更新・復旧・feedbackできる入口を用意する（grand-design roadmap §3、§4）
- 基準set: b10（McRemote `v2320.0.0b10`、Scratch `v2320.0.0b10`、Python `v2320.0.0b9`、minecraft-remote-tooling `v2320.0.0b9`）
- release mode（案）: rcは短期betaでないので、§14の軽量modeを既定にしない。どこまで強めるかはchange coneで決める。コードの変更が
  小さければ、b10のPASSを`2026-08-23-01`の条件で再利用し、外部testerと同じ入口からの通しを人間試験の中心にする
- 範囲の叩き台（human owner確認待ち）:
  1. 版：McRemote、Scratch、Python、minecraft-remote-toolingを`2321.0.0rc1`にする（`2026-10-17-03`。toolingはprotocolの定義を
     持つので出し直す）。Pythonはmatureで、PyPIへ出すのは戻せない公開なので、GitHubのpre-releaseで試した後に行う（`2026-10-13-05`）
  2. 箱庭サーバー（VPSベータ）のMinecraftの版：rc1で26.3へ移す見込み（human owner 2026-10-17「rc1では、26.3へ移行することになると
     思う」）。使っているプラグインの26.3対応はhuman ownerが調査中
  3. 外部testerの入口：ホームページ（箱庭、Python、`/lan/scratch/`）、検証票、feedbackの導線（Discord、GitHub Issuesなど。未決）
  4. READMEからの導線：各repoのREADMEからホームページ（`/lan/scratch/`、`#lan`）へのリンクと、初めて読む人が通せるかの確認
     （下のpark確認のREADME／sample）
  5. LANパッケージの`はじめに.html`の文言（b10の3 OS試験の見つかったこと1）
- rc1の後の検討（範囲外）: McRemoteの対応版を1.21.11、26.1.2、26.2、26.3へ広げる。各系列の最終版の最終buildをsupportする方針。
  McRemote担当が搬送票を出す（human owner 2026-10-17、hub NOTES）
- gateを開くときのpark確認（`2026-09-30-09`、coordinatorの案。human ownerの判断待ち）:

  | park | 案 |
  | --- | --- |
  | Windowsの生徒のPC（mise、Git Bash） | rc1に入れる。McRemoteの確認票で、READMEのmiseの手順をGit Bashでのshimsの形と突き合わせてもらう。生徒のPCでの結果は届いたときに |
  | LANパッケージのランチャー、`はじめに.html`、Scratchの画面 | ①`はじめに.html`の文言をrc1に入れる（Scratchの確認票）。②③⑤は初回stableの後のまま、④は追わない |
  | LANパッケージの教材の部分の収録 | rc1の間にknowledgeが`20-教材`へ収録する |
  | 未生成chunkへの操作の制限 | 持ち越す。新しい拒否のreasonはwireの追加になり、APIの凍結の後に入れない。McRemoteの確認票で採否だけ聞く |
  | 認証前の内部テーブルの較正 | rc1の外部testerの試験は授業規模でないので持ち越す。授業相当のloadを行うときに再開 |
  | Scratchの製品noticeを一つに絞る | Scratchの確認票で聞く |
  | Scratch OCIのversionラベル | rc1でScratch担当へ着手を頼む |
  | API一覧（クライアントAPI一覧へのつなぎ方） | 持ち越す（初回stableの後） |
  | rc1のrollbackの範囲 | rc1で決める。「同じMC版の中で1つ前の公開setへ戻す」案を、Stackの今の経路でできるかStackへ聞く |
  | public README／sample codeの人間向け再編 | rc1に入れる（範囲の4）。Pass Cの確認を外部testerの入口の通しに重ねる |
  | protocol 22 Scratch block値の投影（aliasと読み上げ） | Scratchの確認票で聞く。aliasに登録する語はhuman ownerが選ぶ |

  サーバーの再起動の後の接続（2026-10-12のpark）は、再開が初回stableの後で、rc1には入れない
- 次の操作（2026-10-17）：各担当へ確認票を頼む（`00-hub/rc1-gate-confirmation-instructions_ja.md`）。2321への切り替えの変更範囲と、
  上の範囲・park確認の各項目の事実を返してもらい、着手依頼を出す。knowledge側：versioningとwireの版の記述、API一覧の`23.2.1`、
  ホームページのrc1の記述、教材の収録、feedbackの導線の案
- 進捗（2026-10-17〜18、確認票）：Stack、McRemote、Python、Scratch（tooling、10/18）が返した
  - Stack（`main@1a4f8e5`、knowledge `60ea3c6`を読んだ）：コードにprotocolの定数は無く、版はpresetのデータで持つ。rc1の変更は
    新しいpresetだけ。b10の公開VPSへの更新（10/17、b9→b10、同じvolume）は完了。**manifest v2のconsumer（`agent/b10-manifest-v2-consumer@2eaf41b`）が
    mainに入っていない**（b10の記録では「mainへはb10のcloseで入れる」）。mainのCLIではb10公開版のmanifestの`verify`がFAILし、
    mainと`2eaf41b`のmergeではpytest 543件と同じ`verify`がPASS（手元の一時worktree）。rollback：前へ進む更新は同じvolumeで動き、
    更新の前に旧order、旧lock、operator入力、backupを残しているが、`mcrctl deployment update`は後退の更新を拒否する（`update_not_forward`）。
    26.3：backupから複製した別コンテナ（公開portなし）で、Paper 26.3 #200／Temurin 25でplugin 10個が有効、startupにERRORなし、
    McRemoteのcredentialはHEALTHY、ServerBackupでZIPを作れた（live-auto、10/17）。DirectionHUD／OtterLibとAdvancedPortalsは26.2までの宣言。
    Stackの経路は別セットへの切り替え（`2026-08-25-02`、in-placeでworldを変換しない）。README：b7.post2の古い記述など
  - McRemote（`main@e2ed84d`、knowledge `2fd5cde`を読み、`60ea3c6`の依頼本文と同一と照合）：`ProtocolInfo.PROTOCOL`を変えれば
    helloと互換判定が追従し、判定のalgorithmは変えない。互換の関数はメジャー一致、server minor以上、パッチを問わない。
    `release_identity.py v2321.0.0rc1`は`McRemote 2321.0.0rc1 (Minecraft 1.21.11, 26.3)`、`mc-remote-2321.0.0rc1.jar`、`prerelease=true`を
    導出（release scriptのtest 38件PASS）。b10後のmainはREADMEの再編と`docs/recommended-plugins_ja.md`だけ。rc1の対応版は1.21.11と26.3のまま。
    見積もりは版・test・文書で半日〜1日、fixtureの受領後の照合と2版のpulseで半日〜1日。rollback：rc1で版とfixtureと文書だけを変え、
    config、SQLite schema、credentialに触れなければ、同じMC版でb10のJARへ戻せると静的に見込む（未実施。隔離サーバーでb10→rc1→b10の
    往復とrevokeの非復活を確かめる案）。未生成chunkの制限はrc1から外す案に賛成。READMEは`#lan`から最短手順へ直接来られるanchorと、
    `/lan/scratch/`への戻る1行の案。Windowsのmiseはshimsの案内が足りず、human ownerの再現できる手順が要る
  - Python（`main@49c80a0`、knowledge `60ea3c6`）：b10後の変更なし。変えるのは`PROTOCOL = "23.2.0"`、pyproject、uv.lock、共有fixtureの
    扱い、同梱WireScope（toolingの新しいreleaseから作り直す）、利用者向けの記述。toolingの固定releaseの後、1〜2開発日。
    **starterのtemplateの箱庭が`sb.mc-remote.com`（旧protocol）で、README／ホームページの`sb-beta.mc-remote.com`と食い違う**。
    PyPI：release workflowは`PYPI_PUBLISH_ENABLED=true`で、uploadは`pypi` environmentのhuman owner承認待ちになる構成。
    pytest 267件PASS（今のmain）
  - Scratch（tooling。Scratch `develop@0809eb5`＝公開b10、tooling `main@5f567f1`、knowledge `60ea3c6`を読んだ）：Scratchの`develop`にb10後の
    commitは無い。toolingの`main`はb9のtagより2 commit先（release manifest v2のschemaとfixture、宣言objectの検証の修正）。変える箇所：
    toolingの`PROTOCOL_VERSION`とcontract test、fixtureの版の記述（v22、v23.1などの履歴は改名しない）、WireScopeのZIPとmanifest、
    Bridge OCI、ScratchのVMの`PROTOCOL_VERSION`と`client-version.js`とtest（23.2.1のclientが23.2.0のserverを受け入れる回帰testを足す）、
    `mc-remote/tooling-lock.json`、LANのZIP名と版のフォルダー（`client-version.js`から作る）、b10を固定で書いたworkflowとscript、README、
    ブロック一覧。見積もりは各半日〜1日（review、CI、3 OS、外部testerを含まない）。`はじめに.html`の原稿は`mc-remote/local/USER_GUIDE_ja.md`で、
    macOSの手順は観測と違い（「このまま開く → 開く」）、rc1で直せる。製品noticeはsourceでは1 entry（公開deploymentの追加noticeは未確認）。
    OCIはcandidateが`2320.0.0b10`、公開が`v2320.0.0b10`をversion labelに渡しており、今のままでは同じdigestにならない。pickerのalias辞書と
    読み上げは未実装で、候補の置き場所の案は`packages/scratch-gui/src/lib/mcremote-block-names/aliases.<mc-version>.json`。26.3の名前の
    データはまだ無い。READMEは`README_mc-remote.md`と`mc-remote/local/README.md`の冒頭に`/lan/scratch/`を置く案。`mc-remote/local/README.md`の
    「公開済み配布物ではありません」は古い。10/24はtoolingの固定、candidate、3 OS、外部testerの入力次第で断定できない
- 決定（2026-10-18、human owner）：
  - Stackとbackstageをgate coordinatorの管轄に戻す（`2026-10-18-01`）。Stackのmanifest v2のconsumerを、rc1の作業の最初にmainへ入れる
  - 公開VPSは別セットへ切り替え、rc1で箱庭を戻すことは考えない。26.3のセットを手元かGAMEsサーバーで試し、できれば26.3へ移す。
    DirectionHUDは早めにやめる（`2026-10-18-02`）。rollbackの範囲のparkは閉じた
  - 共有fixtureの23.2.1版は新しいfile、23.2の版は履歴（`2026-10-18-03`）
  - PyPIは承認待ちのまま進め、GitHubのpre-releaseで試し終えるまで承認しない（`2026-10-18-04`）
  - 箱庭の名前：beta／rcは`sb-beta`、latestは`sb`。latestのreleaseで旧protocolのサーバーを消す（`2026-10-18-05`）。Pythonのstarterは`sb-beta`へ
  - Pass Cは生徒が行い、10/24までに済ませる（経験者になる）→ 2026-10-19に改訂：rc1では生徒の初学者を対象にしない（`2026-10-19-01`）
  - Windowsのmiseは今のREADMEの手順のまま出す。困っている生徒のPCで検証が進む見込み
  - pluginの情報は、Stackが別の搬送票で出す
  - McRemoteのREADMEは複数のページに分けたいが、まだできていない。おすすめプラグインのページ（`docs/recommended-plugins_ja.md`）がその足がかり（human owner）
- 次の操作（2026-10-18）：着手依頼（`00-hub/rc1-gate-work-instructions_ja.md`）をhuman ownerが確かめてから各担当へ回す。toolingの23.2.1から始める
- 進捗（2026-10-18）：human ownerがScratchとStackへ着手依頼を回した。knowledge側で、versioning（§9.3、§10.11.4）とwire（§1）に
  `23.2.1`を書いた。wireの§4と§7.3の表はAPI一覧の生成元なので、`23.2.0`のページを変えないよう触らない。rc1の公開のときに
  metadataを`23.2.1`へ切り替え、b8の但し書き（`protocol.note`）を外して`api/23.2.1/`を作る
- 進捗（2026-10-18、tooling）：fixtureの23.2.1版を`minecraft-remote-tooling` `agent/rc1-protocol-2321@6447f6e8cbfbeeb9d229990b5c4f6e82a5875666`
  （mainより1 commit先）に追加し、旧fileを残した（`2026-10-18-03`）。`chat-event-compat-v23.2.1.json` 32,384 bytes、
  `eead244a7340c315cb63e1e77ede0fe9cf48162c06fedbeef36d941950d5000d`、`entity-particle-v23.2.1.json` 36,483 bytes、
  `0319ff8373a96798cf5e9e421a804729fd33a0fa53e96adc12c93ed7994777ae`。CI run `39053886890` success、artifact `12109060950`
  （`sha256:5b644de44ae2f9a2fb9de09d221c2930218f6c317baffee3b5c7f817309555fa`）。coordinatorがGitHub APIで照合し、新旧のfixtureは
  版の識別子（`23.2.0`／`23.2.1`、schema名の`v23.2`／`v23.2.1`）を除いて同じ中身と確かめた。WireScopeとBridgeのidentityは
  Scratchのcandidateと一緒に返る。McRemoteとPythonはこのfixtureで着手できる
- 進捗（2026-10-18、tooling WireScope／Bridge）：同じartifact `12109060950`に、WireScopeとBridgeのcandidateも入っていた
  （`candidate-manifest.json`、source commitは`6447f6e8cbfbeeb9d229990b5c4f6e82a5875666`）。`wirescope-app.zip` 83,854 bytes、
  `da3da0b6cf4d05265bc0c11abaa4913208c7cfc3600b0c3e78c93a356fc431ad`、`wirescope-app.manifest.json` 2,339 bytes、
  `3dd668a236463809a4cdc6d19375f3e6d75eea0c8089a616d2b761d3a4a05235`、`bridge.oci.tar` 114,626,048 bytes、
  `3982876466fb860dca250438d73e18e441a2a85d67d9f149f537a7a8d1a1c44c`（OCI digest
  `sha256:305d6e38b36e195a0e158522f32f3a8c45d39da2aeec7b7e46f785c920406acf`）。coordinatorがartifactをdownloadして、bytesと
  SHA-256、OCIの`index.json`のdigestが一致すると確かめた。PythonはこのWireScopeで同梱を作り直せる。Pythonのwheel／sdistに
  入った後のidentityは、Python担当が照合して返す
- 進捗（2026-10-18、Stack）：v2のconsumer（`agent/b10-manifest-v2-consumer@2eaf41b`）をPR #71で`main@e5f33188820f875e8aa7dc504952316458d87d73`
  へmergeした。mainのCLIで、b10公開版のmanifest（McRemote b10、Scratch b10、Python b9）の`verify`が3件ともexit 0。pytest 543件と
  ruffがPASS。READMEの手直しはPR #72（`agent/rc1-readme@0c5a30d1e23b9762e23160beb13540f746810338`、review待ち）。公開中の
  `scratch-beta.mc-remote.com`の設定JSONで、製品noticeは1件（版とreleaseページへのリンク）、運用者noticeは2件、接続先は
  `sb-beta.mc-remote.com`（配信のJSONだけを見た。ブラウザでの表示は見ていない）。rc1のpresetと別セットへの切り替えは、各componentの
  tagと凍結の後。coordinatorはPR #71のmergeとmainのSHAをGitHubで確かめた
- 進捗（2026-10-18、McRemote）：candidateは`agent/rc1-pre-fixture@192a777ae1d484bcc9b58fcc7c58d6aed1a374af`（mainより2 commit先、
  knowledgeは`277fa69`を実読）。CI run `39065266196` success、artifact `12112853171`（294,255 bytes、
  `sha256:ef4bf641ac4c229a6c1ca413c0698dd4350559bdcb5f643e72cdf807b53686be`）。`mc-remote-2321.0.0rc1.jar` 315,352 bytes、
  `917c358c201aa219277b96a447fb85116e8bdb0260870a4d76a8c51219d31c37`。対応版の宣言は1.21.11と26.3。Paper 1.21.11 #132と26.3 #203の
  隔離した環境で、通常のpulse、再起動のpulse、23.2.0の認証付きhelloの受け入れがPASS。coordinatorはartifactをdownloadして、
  中のJARが票のSHA-256と同じで、`plugin.yml`の版が`2321.0.0rc1`であることを確かめた。素材は
  `McRemote/handoff-materials/2026-10-18-rc1-candidate/`。evidenceのrecordにするかは凍結の後で決める
- 判断（2026-10-18、human owner）：Stackの確認から、park「Scratchの製品noticeを一つに絞る」を閉じた。運用者noticeの「b10版を…」は、
  rc1へ切り替えるときのnoticeの確認の工程で直す。Paper 26.3は#203が出ていて間に合いそうだったので、McRemoteの試験を#203へ
  切り替えた（Stackの10/17の複製worldの試験は#200）
- 進捗（2026-10-18、Python）：candidateは`codex/rc1-python-pre-fixture@c30105349ef26413e925699143396ea05bd3e380`（mainより3 commit先、
  knowledgeは`40a91a7`を実読）。CI run `39067369316` success（Python 3.10〜3.13で各784件）、artifact `12113309553`（383,227 bytes、
  `sha256:df3baf887314934fae1285bb722c90c21e5543191522da9703a3a2a3b948b4c3`）。wheel
  `minecraft_remote_api-2321.0.0rc1-py3-none-any.whl` 196,098 bytes、`5f12dfcf4953bfaf5dcbe649d4a1ca2d3f5f4b5307b9896e79284478216944ca`、
  sdist `minecraft_remote_api-2321.0.0rc1.tar.gz` 190,285 bytes、`dc8d9f30f538c14cfa04260c92f32e8f451748b99a8e596aeb3e59b1968e5611`。
  同梱WireScopeのsourceはtooling `6447f6e`。coordinatorはartifactをdownloadして、wheelとsdistのSHA-256、wheelの中のWireScopeの
  ZIPとmanifestがtoolingのcandidateと同じこと、`Version: 2321.0.0rc1`と`PROTOCOL = "23.2.1"`を確かめた。実サーバーへの接続は
  まだ。素材は`minecraft-remote-api/handoff-materials/2026-10-18-rc1-python-candidate/`
- 進捗（2026-10-18、Scratch）：candidateは`agent/rc1-scratch-2321@ec79b3b0e364e722d6926a0932eb4bf088ddd3a1`（draft PR #26、
  developより7 commit先）。toolingはdraft PR #1（`agent/rc1-protocol-2321@6447f6e`、mainより1 commit先）。最終のCI run
  `39072595749` success（初回の`39060684619`は、ZIPのsmokeが旧`23.2.0`を送っていて失敗し、直した）、artifact `12116296168`
  （1,370,212,918 bytes、`sha256:259ca91e68616035a81deb49bb1060300138c85942597a2b11c7b7f5133d66e8`）。coordinatorはPRのhead、
  runの`head_sha`、artifactのdigestをGitHubで確かめた。ZIPなどの値は下の凍結（案）の表。26.3の名前は公式の言語データから
  1,275件、GUIの表示と検索はtestで確かめた。26.3のサーバーでの日本語名、設定画面の画像はまだ。GUI integrationの
  `menu-bar.test.js`は、基準のdevelop（run `38525476758`）でも同じく落ちる既存の失敗。ブロック一覧の`site/2321.0.0rc1/`は
  用意済み。素材は`scratch-editor/handoff-materials/2026-10-18-rc1-work-scratch/`
- **exact set凍結（`rc1-integrated-artifact-set-1`、human owner承認 2026-10-18）**: protocol `23.2.1`／artifact `2321.0.0rc1`
  - minecraft-remote-tooling: source `6447f6e8cbfbeeb9d229990b5c4f6e82a5875666`（run `39053886890`、artifact `12109060950`）
    - `wirescope-app.zip` 83,854 bytes／`da3da0b6cf4d05265bc0c11abaa4913208c7cfc3600b0c3e78c93a356fc431ad`
    - `wirescope-app.manifest.json` 2,339 bytes／`3dd668a236463809a4cdc6d19375f3e6d75eea0c8089a616d2b761d3a4a05235`
    - Bridge OCI `bridge.oci.tar` 114,626,048 bytes／`3982876466fb860dca250438d73e18e441a2a85d67d9f149f537a7a8d1a1c44c`、
      index `sha256:305d6e38b36e195a0e158522f32f3a8c45d39da2aeec7b7e46f785c920406acf`
    - shared fixture：`chat-event-compat-v23.2.1.json` 32,384 bytes／`eead244a7340c315cb63e1e77ede0fe9cf48162c06fedbeef36d941950d5000d`、
      `entity-particle-v23.2.1.json` 36,483 bytes／`0319ff8373a96798cf5e9e421a804729fd33a0fa53e96adc12c93ed7994777ae`。旧版は履歴として残る
  - Scratch: source `ec79b3b0e364e722d6926a0932eb4bf088ddd3a1`（run `39072595749`、artifact `12116296168`）
    - `mc-remote-scratch-LAN-2321.0.0rc1-windows-x64.zip` 261,848,009 bytes／`86bbaf9a278683315ffe2ebd4f19d56ba53f5501289e4cddfc22f284d8d4e209`
    - `mc-remote-scratch-LAN-2321.0.0rc1-macos-arm64.zip` 266,199,673 bytes／`bdfff47b8c1210a359ed65a8be6fca26624546e3c04add125063968acc091412`
    - `mc-remote-scratch-LAN-2321.0.0rc1-linux-x64.zip` 271,455,727 bytes／`b76b574803c58403e38438d2569917bd72ca95f039026f12ed3a294edfcfba54`
    - Scratch OCI 325,822,464 bytes／`88d81fba1aca0194c85f638cf19c66a1a2087748f32ff501bdb1dd283ea1d0c5`、index
      `sha256:75e76edb6b8a1de4fb896184b5c26bed7cb1791296f82903e6b1ec4a1a5ab840`。公開でdigestが変わっても止めない（b9と同じく差を記録）
    - `scratch-gui.tar.gz` 138,835,708 bytes／`2dafb257c511989946da021591191cc1501e0d1a9211cc559373ed7de30f19c2`、`contracts.tar.gz`
      1,908 bytes／`48948ba47d55409f02a8ff8e0d44021b07859e11ffa5ca0f8598e6ef06082390`
    - coordinatorがartifact（外側のdigestが一致）をdownloadして、上の全fileのbytesとSHA-256、`candidate-manifest.json`
      2,676 bytes／`a29b56239a060f95fe9c67f708023a14c64ac422bd108097586d544d201afbd2`、Scratch OCIの`index.json`のdigestを独立に
      計算し、票の値と一致した。3 OSのsidecarはsource commit `ec79b3b`、`working_tree_dirty:false`。同じartifactの中のWireScopeと
      Bridge OCIはtoolingの凍結値と同じ
  - McRemote: source `192a777ae1d484bcc9b58fcc7c58d6aed1a374af`（run `39065266196`、artifact `12112853171`）
    - `mc-remote-2321.0.0rc1.jar` 315,352 bytes／`917c358c201aa219277b96a447fb85116e8bdb0260870a4d76a8c51219d31c37`。対応版の宣言は
      1.21.11と26.3（`minecraft-targets.json` `8e830732decd6bcde13f91eb6c071d062ba6993342a7edb52e6ea543b9e0c361`）
  - Python: source `c30105349ef26413e925699143396ea05bd3e380`（run `39067369316`、artifact `12113309553`）
    - wheel `minecraft_remote_api-2321.0.0rc1-py3-none-any.whl` 196,098 bytes／`5f12dfcf4953bfaf5dcbe649d4a1ca2d3f5f4b5307b9896e79284478216944ca`
    - sdist `minecraft_remote_api-2321.0.0rc1.tar.gz` 190,285 bytes／`dc8d9f30f538c14cfa04260c92f32e8f451748b99a8e596aeb3e59b1968e5611`
  - Stack: `main@e5f33188820f875e8aa7dc504952316458d87d73`（v2 consumer）。README（PR #72）はrelease物ではないので凍結の外
  - 凍結の前の返却（2026-10-18）:
    - Python：着手依頼の1、3、4はcandidate `c301053`に入っていた。互換のtestは
      `tests/test_b1.py::test_rc1_client_accepts_compatible_hello_response[23.2.0]`（23.2.1を送り、23.2.0のhelloの応答を受け入れる
      unit test。模擬の接続で、実サーバーではない）。starterのtemplateの`ADRS_MCR`は`sb-beta.mc-remote.com`。READMEはStep 2から
      `https://mc-remote.com/#lan`へのリンク、Step 1は`uv add "minecraft-remote-api==2321.0.0rc1"`
    - Scratch：着手依頼の6は、`mc-remote/local/README.md`の分がcandidate `ec79b3b`に入っていて、`README_mc-remote.md`の分
      （`/lan/scratch/`の案内、APIのリンクを`https://mc-remote.com/api/`へ）は次のcommit
      `agent/rc1-scratch-2321@f20e55eb53f192eab6cdc4f0d5aae4f52b2dc8db`（PR #26のhead）。coordinatorがGitHubで、`f20e55e`は`ec79b3b`の
      1 commit先で、変えたのは`README_mc-remote.md`の1 fileだけと確かめた。candidateは作り直さない（coordinatorの判断）。作り直すと
      OCIのlabelとsidecarのsource commitが変わり、凍結値と同じにならない。tagは凍結したsource `ec79b3b`に打ち、`develop`は
      `f20e55e`までfast-forwardしてよい（tagと既定のbranchの先頭は一致しなくなる）
  - 試験と公開の順（2026-10-18、human owner）：凍結 → 候補をmc-remote.comに置く → そこから取って試験 → 判定 → リリース
    → 公開の後に照合。リリースを今までどおり最後にする。b10は先にpre-releaseを作ってそのassetで試したが、GitHub.comから
    取ることでしか確かめられないものは無いと見た。同じbytesであることは公開の後にSHA-256で照合でき、OSの確認（Windowsの
    「許可する」、macOSの「このまま開く」）はダウンロードの印とファイルの中身で決まり、取得元のサイトによらない。ブラウザの
    ダウンロードの警告はサイトの評判が効くので、GitHub.comより評判の低いmc-remote.comで通れば厳しいほうで確かめたことになる
    （human owner「GitHub.comより『怪しい』サイトなので、良いのかもしれない」）。試験で直すことが出れば、candidateを作り直す
  - 候補の置き場所（Stackに頼む、`2026-10-18-07`）:
    - 経路（2026-10-18、Stackの案Aをhuman ownerが採った）：Stackの公開VPSのCaddyfileに`/candidates/*`を固定の経路として足す。
      中身はホームページとは別のhostのディレクトリを読み取り専用でmountする。稼働中のVPSへdeployment updateが1回要る（作り直すのは
      Caddyだけの見込み）。時期はhuman ownerが決める。CDNは通らない。経路は残し、中身は消せる
    - 進捗（2026-10-18、Stack）：PR #73（`agent/rc1-candidates@c3cf1685e18c6a780c877d58a403ca32ef6162b7`）で`/candidates/*`を
      実装した。profile `vps-server@13`、renderer `compose@15`、presetは`public-web-paper@14`のまま。pytest 547件、ruff、catalogの
      確認がPASS（手元。PRにCIの結果は付いていない）。公式のCaddy 2.11.4で、Content-Type、noindex、圧縮しない、Range、一覧を
      出さないことを手元で確かめた。稼働中のVPSの更新では、Minecraftを含む4つのサービスがすべて止まる（見込みのCaddyだけより
      広い）。Stackが読んだknowledgeの`54285e1`はcoordinatorがpushの前に作り直したcommitで、GitHubに無い（正しくは`ca70a75`、
      `set-<N>/`を足したもの）。経路は`/candidates/*`の汎用の形なので、実装への影響は無いと見る。更新の前にPR #73を`main`へ
      mergeし、`main`から更新する。時期はhuman ownerが決める
    - 進捗（2026-10-18、配置）：Stackが`main@204b3c6dcf7bf9c7a44938665eec0c8a2d77dc49`（PR #73、#74をmerge）のprofile
      `vps-server@13`で公開VPSをsame-volumeで更新し、doctorは全項目OK（homepage、Scratch runtime、WireScope current）。止まったのは
      Minecraftが約35秒、HTTPSが数秒。1回目のapplyはStackの実装の漏れで`rollback-failed`になり、#74で直して、human ownerの判断で
      更新先のまま仕上げた。Stackはartifactの外側のdigestを確かめ、取り出した5 fileが凍結値と一致し、VPSの上の`sha256sum -c`も
      5件OK。置き場所に`SHA256SUMS`もある
    - 照合（2026-10-18、coordinator）：外からHTTPSで5 fileを取り、bytesとSHA-256が凍結値と全桁で一致した。`SHA256SUMS`の値も
      凍結値と同じ。ヘッダーはContent-Typeが`application/zip`（`.whl`も）と`application/java-archive`、`x-robots-tag: noindex,
      nofollow`、`Content-Encoding`無し（gzip等を受け入れると伝えても）、`accept-ranges: bytes`でRangeに206。`/candidates/`、
      `/candidates/2321.0.0rc1/`、`set-1/`は404で一覧を出さない。実施票へURLを書いた
    - 1回目のapplyの`rollback-failed`（2026-10-18、Stackの記録。貼り付けで行末が切れた箇所があり、細部はStackの記録が正本）:
      - 漏れ：#73でrenderer `compose@15`を足したとき、版の番号で処理を分けている2か所に`15`を足し忘れた。`render.py`の生成物の
        manifestの検査が`adapter_revision`を`13`と`14`しか受け付けず、更新先のdoctorも巻き戻しのrenderも
        `render_output_tampered`で失敗した。`doctor.py`は公開の確認（homepage、Scratch runtime、WireScope）を`13`のときしか
        走らせず、`compose@15`では確認を飛ばすところだった。#73のtestは空の出力へのrenderだけで、更新のtestはrenderとpublishを
        stubにしていたので見逃した
      - #74（`204b3c6`）：2か所で`compose@15`を公開VPSのrendererとして扱う（doctorは`PUBLIC_RENDERER_REVISIONS = {"13", "15"}`）。
        test 2件（もう一度のrender、doctorの通し）を足し、直す前に落ちることを確かめた。版の番号で分けている箇所を`src/`全体で
        調べ直し、残りはrenderとdoctorだけだった
      - worldとcredential：影響は無い。volumeは同じものを使い続け、Minecraftは「All dimensions are saved」を出してから止まった。
        起動の後、McRemoteはcredential domain `HEALTHY`、auth enforcement `true`。storeとauthorityのfileは更新の前から
        書き換わっていない（Stackの記録）。`rollback-failed`の約15分、動いていたのはplanで決めた更新先の設定で、ずれていたのは
        ディスクの上のproject（order、lock、operator）だけ。containerは作り直されなかった。McRemoteの`config.yml`は生成物から
        入れ直され、先頭行の版番号のほかは同じ値（McRemoteが既定のkeyを書き足すのは、どの更新でも起きる）
      - 切り替え（`2026-10-18-02`）で同じことが起きないと言える根拠：経路が違う。切り替えは別のproject、別の`generated/`、別の
        volumeで作り、`mcrctl apply`で起動する。今回落ちたのは同じ出力の上で版をまたいでrenderし直す経路で、切り替えはそこを
        通らない。旧セットは手つかずで残る。PR #75（pytest 552件 PASS）で、同じ出力への`@12 → @13 → @12 → @13`のrender（直す前の
        `06bf98f`ではVPSと同じ`render_output_tampered`で落ちることを確認）、切り替えで使うbootstrapのapplyと2回目のapply、
        `@13`でのdoctorの通しを確かめた。次のセットにcandidatesのディレクトリが無ければ、準備のrenderが`runtime_content_missing`で
        止まり、旧セットを止める前に気づける
      - Stackに残る弱点（切り替えの経路には関係しない）：same-volumeの更新は、巻き戻しも同じrenderのコードを通るので、そこに
        漏れがあれば両方とも失敗する。Stackには`rollback-failed`から戻す手順が無い（今回は`state.json`を手で書き換えた）
    - 置くもの：LANパッケージのZIP 3つ、McRemoteのJAR、Pythonのwheel。`https://mc-remote.com/candidates/2321.0.0rc1/set-1/`
      （setの番号は凍結の`rc1-integrated-artifact-set-1`。作り直して試し直すときは`set-2/`）。リリースの後に中身を消す
    - 送り方：GitHubのartifactから取り出し、手元でSHA-256を凍結値と照合してから、`rsync --partial`で送る（切れても続きから
      送れる）。VPSの上で`sha256sum -c`
    - 配り方：Content-Typeは`application/zip`等、再圧縮しない、Rangeに応える、ディレクトリの一覧を出さない、
      `X-Robots-Tag: noindex`
    - coordinatorが外からHTTPSで取り、bytesとSHA-256を凍結値と照合してから、実施票で案内する
  - 公開（試験の判定の後）:
    - 順番：toolingを先に出す（Scratchの公開物がtoolingの生成物を集めるため）
    - 各repo：作業branchを既定のbranchへfast-forwardで入れ（tooling `main`、Scratch `develop`、McRemote `main`、Python `main`）、
      tag `v2321.0.0rc1`を凍結したsourceへ打つ（Scratchは上のとおり`ec79b3b`）。fast-forwardにならない（既定のbranchが動いた）
      ときは、止めてcoordinatorへ返す
    - 4 repoとも`prerelease=true`、`draft=false`、latestにしない。tagのCIや公開workflowが作るものが凍結値と違ったら、
      公開せずに止める（OCIのdigestは上の扱い）
    - Python：PyPI.orgのjobは承認待ちで止め、試験の後にhuman ownerが承認する（`2026-10-18-04`）
    - 公開後、coordinatorがtag target、prerelease／draft、assetと`manifest.json`のidentityをGitHub APIで照合する。assetが
      試験したもの（凍結値）と同じbytesであることを、ここで確かめる
  - 試験：実施票`00-hub/rc1-gate-live-test-instructions_ja.md`（mc-remote.comに置いた候補で行う）
    - 2026-10-19：human owner「進め方が自由すぎてやりにくい」。実施票をOS別（Windows → Ubuntu → Mac）に、番号の順で
      進める形へ書き直した。Linux ZIPもUbuntuで一度起動する。MacのBは1台構成の代わりにMac → Ubuntuにし、1.21.11での
      26.3の名前はUbuntuで見る
    - Windows（2026-10-18〜19、手順1〜8済み）：Windows 11 Pro 26H2（26300.9711）、Core i3-8145U、メモリ16 GB、
      Chrome 155.0.8059.85、Java 25.0.2+10-69（Oracle OpenJDK）、Paper 26.3 build 203
      - ZIP `mc-remote-scratch-LAN-2321.0.0rc1-windows-x64.zip`をmc-remote.comからChromeで取得、261,848,009 bytes（凍結値と一致）。
        プロパティで「許可する」にチェック。Chromeのダウンロードの警告は出なかった
      - `2321.0.0rc1/`を`2320.0.0b10/`の隣に置いた（中身はどちらも`NOTICE_ja.md`、`README_ja.md`、`data`、`settings.json`、
        `start-mc-remote.cmd`、`はじめに.html`）
      - McRemote b10（起動logで`Enabling McRemote v2320.0.0b10`、`Auth enforcement: true`、credential `HEALTHY`、
        catalog blocks=1286 hash `3eaae42e9bcbd5e6ef6a2d1df702b25a878ca3157dcadc58ae29822fe5277663`）に、起動ファイルの
        ダブルクリック → 設定画面 → Scratch rc1で「接続」。WireScope miniが開き、ペアリング成功。WireScopeのhelloは送信
        `protocol 23.2.1`、client `scratch-mcremote 2321.0.0rc1`、受信`protocol 23.2.0`、`mc_version 26.3`、
        `supported_mc_versions ["1.21.11","26.3"]`。版の違いで止まらず、`chat.post`は`result:null`。「一通りうごく」（human owner）。
        rc1の初回は`settings.json`が無いので設定画面だけが開き、既定の「このPC」のまま保存して進んだ（human ownerの記憶、
        「はず」）。b10で保存した作品は一覧に残っていた
      - 同じ接続で、カタログピッカーは「取得済み — 26.3 · CACHE · 3eaae42e」。「ポプラ」で23件、`poplar log ポプラの原木`が出た
      - McRemoteをrc1に替えて起動（`Enabling McRemote v2321.0.0rc1`、`Auth enforcement: true`、credential `HEALTHY`、
        catalogはb10と同じblocks=1286、同じhash）。Scratch rc1で接続し、チャットとsetBlockが届いた。前のペアリングから2時間を
        越えていたので、ペアリングし直した（設計どおり）
      - 手順7：b10の起動で、設定画面が開いた後にScratchが表に開いた（human owner：設定が残っているときはこう開き、無いときは
        設定画面だけなので、違いが分かる）。b10の`settings.json`には、b10の試験のWindows → macOSのLAN構成の接続先が残っていて、
        「接続」はエラー。WireScope miniの「設定先」「実接続先」にその接続先が出ていて、原因がすぐ分かった。Scratchのタブが
        開いている間は、設定画面の「設定を保存する」が押せず、「いずれかのタブでScratchが既に開いています。接続先を変えるときは、
        Scratchのタブを閉じてください。」と出る。版の違いのエラーではない
      - 読み取り（coordinator）：`settings.json`は版のフォルダーごとなので、b10をLAN構成で使っていた人は、rc1の初回で接続先を
        入れ直すことになる。1台構成なら既定の「このPC」のままでよい
      - 手順7の続き：Scratchのタブを閉じ、b10の接続先を「このPC」にして接続した。WireScopeのhelloは送信`protocol 23.2.0`、
        client `scratch-mcremote 2320.0.0b10`で、まず`token_expired`（前のペアリングから時間がたっていた）。ペアリングの後の
        helloは受信`protocol 23.2.1`、`mc_version 26.3`、`supported_mc_versions ["1.21.11","26.3"]`、catalog hashは上と同じ。
        ハンドシェイクの表示は「26.3 · 23.2.1」。`chat.post`「hello from b10 to rc1」は`result:null`で、マイクラのチャットに出た。
        続けて`world.setBlocks`で`gold_block`を3段ずつ（x、zは-50〜50）積み、どれも`result:null`で、マイクラに金の塔が建った
      - human owner：「ぼんやりと操作して間違えても、脱出は容易な感じ。良い。接続の接続先／状態表示が詳細になればもっと良い。」
        （後半はb10の見つかったことの8、9と同じ向き。rcからstableにかけて、または初回stableの後の改善として扱う）
      - 手順8：human owner：普通の感覚で、古い版を削除する人は少ないと見る。旧版を残して新版を隣に入れることは図解されているので、
        理解されそう
    - Ubuntu（2026-10-19、手順1〜7済み）：Ubuntu 24.04（kernel 7.0.0-38）、Chrome 155.0.8059.84、Java 21.0.2+13-58（Oracle OpenJDK）、
      Paper 1.21.11 build 132
      - Pythonの試験用フォルダーを2つ作り、rc1は候補のwheelをURLで入れた（`[tool.uv.sources]`に候補のURL）。実施票の`uv init`
        は、uv 0.12.19では`src/<名前>/`のpackageの形を作り、階層が深くなった（human owner「階層が深いな」）。実施票を
        `uv init --no-package`（直下に置ける形）へ直した。作ったフォルダーは`src/`の下の`hello.py`のまま使う
      - McRemote b10で起動（`Enabling McRemote v2320.0.0b10`、`Auth enforcement: true`、credential `HEALTHY`、catalog
        blocks=1166 hash `6d0f8524b70e37fb8d7b34d0fdb45c2b058dcfea82920d86ca9aaabb9fcadc83`）。WARN「config
        supported_mc_versions differs from the bundled declaration; hello uses [1.21.11, 26.3]. The configured value is
        preserved.」（このサーバーの`config.yml`に前の版の値が残っている）。マイクラ1.21.11でサーバーに入った
      - 手順2（Python rc1 ↔ McRemote b10）：`uv run python src/py_rc1/hello.py`で「Minecraft pairing required.」とコマンドが
        出て、マイクラで実行すると「ペアリング成功 / Paired.」。チャットに「Hello from Python rc1」、金のブロックが置かれた。
        `CatalogProjectionWarning`：「Catalog completion was not updated (stage=ignore): mc_constants.py is not safely
        ignored; run `mcremote init` in the project root, then retry. The Minecraft connection is ready and building can
        continue. ...」。試験用のフォルダーで`mcremote init`をしていないため。接続と建築は続いた（best-effort、
        `12-python-client/python-client-guide_ja.md`のとおり）
      - 手順3：`plugins/`のb10のJARを`.bak`にし、`mc-remote-2321.0.0rc1.jar`（315,352 bytes。b10のJARも同じbytes数）を置いて
        起動。`Enabling McRemote v2321.0.0rc1`、`Auth enforcement: true`、credential `HEALTHY`、catalogはb10と同じ
        blocks=1166、同じhash。`supported_mc_versions`のWARNはrc1でも同じ文で出た
      - 手順4（Python b9 ↔ McRemote rc1）：チャットに「Hello from Python b9」、シーランタンが置かれた。ペアリングは
        要らなかった。手順2（Python rc1、McRemote b10）のペアリングが、McRemoteをrc1に替えた後も、b9のclientからも使えたと
        読める（tokenをどこに保存しているかは確かめていない）
      - 手順5（Python rc1、`wirescope=True`）：端末に「WireScope attach code: 」とコードが出て、URLもリンクも出なかった
        （human owner「Pythonでコードは発行されるが、リンクがない」）。ブラウザは裏で`http://127.0.0.1:<空いているport>/`を開いて
        いたが、真っ白だった。`hello.py`は建てるとすぐ終わり、WireScopeも一緒に止まるため。最後に`input()`を足して終わらない
        ようにすると、ページは「stationの準備ができました。Python端末に表示された接続codeを入力してください。」、codeを入れて
        接続できた。ハンドシェイクは「1.21.11 · 23.2.1」、`supported_mc_versions ["1.21.11","26.3"]`、catalog hashはサーバーと
        同じ。通信フレームはhelloの送受信の2件だけで、送信のhelloは`{"protocol":"23.2.1"}`だけ（Scratchはclientの名前と版も
        送る）。チャットとsetBlockは接続の前に終わっていて、出なかった。`CatalogProjectionWarning`は手順2と同じ。attach code、
        WireScopeの表示IDは記録しない
      - 読み取り（coordinator）：短いscriptでは、WireScopeが開く前にprocessが終わり、白いページが残るだけになる。ブラウザが
        裏で開くので、気づきにくい。端末にURLが出ない
        human owner：「うまく行ったり、真っ白だったりすると思うので、嫌な動作だね。」
      - 手順6（Linux ZIP、Scratch rc1 ↔ McRemote rc1）：`2321.0.0rc1/`を`2320.0.0b10/`の隣に置き、`start-mc-remote.sh`を
        右クリック →「プログラムとして実行」で起動。同梱のfileの更新日は1980/01/01のまま（b10の見つかったことの4と同じ。
        human owner「更新日日付はそのままだな」）。設定画面は既定の「このPC」（`127.0.0.1`、25575）で、「改造版のScratchを
        開く」は保存するまで押せず、「接続先を保存してから、改造版のScratchを開いてください。」と出る。ペアリングして接続し、
        チャット、`world.setBlocks`（整地、軸）、`world.setBlock`、`player.getPos`／`setPos`／`setDirection`がどれも返った。
        独立のWireScopeは`http://127.0.0.1:8603`で通信が見えた
      - human owner：mc-remoteのブロックへパレットの中で頭出しすると、位置が微妙に下にずれる。ブラウザの表示を拡大縮小すると
        正常に戻る（Linux、Chrome 155）
      - 手順7（1.21.11での26.3の名前）：カタログピッカーは「取得済み — 1.21.11 · CACHE · 6d0f8524」。「ポプラ」は0件で
        「検索に一致するブロックがありません。」。「原木」は18件でポプラは無い。「金」16件、「door iron」2件（語を並べた検索も効く）。
        26.3にしか無いブロックは、1.21.11のサーバーではピッカーに出ない
    - Mac（2026-10-19、手順1〜6済み。Mac → UbuntuのLAN構成、Paper 1.21.11、McRemote rc1）：Mac mini（M1、2020）、メモリ8 GB、
      macOS 26.7.1（25G241）、Chrome 155.0.8059.85（arm64）
      - 手順2：macOSのZIP（266.2 MB）をmc-remote.comからChromeで取り、展開。警告なし。「ダウンロード」フォルダーのまま
        `はじめに.html`をダブルクリックし、Chromeで開いた。human owner：`はじめに.html`の中の「版番号のフォルダーで
        はじめに.htmlを開き、start-mc-remote.commandをダブルクリックします。」は、すでに開いて読んでいる人に「開き」と言っていて
        おかしい
      - 手順3：`start-mc-remote.command`をダブルクリックすると警告（「ゴミ箱に入れる」「完了」。human owner「捨てる人はいないとは
        思う」）。「システム設定」→「プライバシーとセキュリティ」の「このまま開く」は、かなり下にあってスクロールが要る。
        もう一度の警告（「ゴミ箱に入れる」「このまま開く」「完了」）で「このまま開く」、管理者のパスワードで「ターミナル」が
        開いた。案内の順と合っていた。続けて「“ターミナル.app”から“ダウンロード”フォルダ内のファイルへのアクセス権を
        求められています」が出て、「許可」で進んだ（`HOME/mc-remote/`へ移すのを忘れ、「ダウンロード」の中で起動したため）。human owner：既定にしている
        ターミナルが開いたほうが好ましい（b10の見つかったことの3と同じ）
      - 手順4：設定画面に「mc-remote Scratch 2321.0.0rc1」と版が出る。「LAN内の別のPC」でUbuntuのホスト名を入れて保存し、
        「設定を保存しました。改造版のScratchを開けます。」。保存の後、ランチャーの画面に`McRemote bridge listening on
        ws://127.0.0.1:8602`が2回目も出た（b10の見つかったことの4と同じ）。Scratchの製品noticeは「マイクラリモコンScratch
        クライアント mc-remote Scratch 2321.0.0rc1」、「詳細はGitHub.comのリリースページへ。」、リンク「リリースページを見る」
        「ホームページ」
      - パレットの頭出しのずれはmacOSのChromeでも出て、ズームを変えると直った
      - 「ブラウザに保存した作品」には、b10で保存した作品が出る（保存先は`127.0.0.1:8601`のブラウザなので、新しく入れても
        残る）。b10の`.sb3`を読み込んで使った
      - 手順5：ペアリングして接続。WireScope（`127.0.0.1:8603`）のhelloは送信`protocol 23.2.1`、client
        `scratch-mcremote 2321.0.0rc1`、受信`protocol 23.2.1`、`mc_version 1.21.11`。チャット、`world.setBlocks`（整地、
        軸）がどれも`result:null`で、マイクラに軸が建った
      - `mc-remote-scratch-LAN/`を`HOME/mc-remote/`へ移してダブルクリックすると、警告もアクセス権の確認も出ず、設定画面が裏、
        Scratchが表に開き、ペアリングなしで接続できた
      - 手順4の続き：設定画面は自動で開いた。`はじめに.html`の中の設定画面のURLはリンクで、押すと開いているタブが表に来た
      - 手順6：human owner：新鮮な目で見るのは難しいが、ずれてはいないと思う。ホームページのほうが整理されていて分かりやすい
    - 記録：`14-evidence/records/2026-10-19-rc1-candidate-3os-live-human_ja.md`（human ownerが照合）
    - 判定（2026-10-19、human owner）：**rc1は合格**。PythonのWireScope（processが早く終わると真っ白）は注意書きで扱う。
      LANパッケージの検証では初学者クラスを対象にしない（`2026-10-19-01`）
    - 公開の依頼：`00-hub/rc1-gate-release-instructions_ja.md`（2026-10-19）。feedbackの入口のIssueテンプレートは
      `.github/ISSUE_TEMPLATE/feedback.yml`（`2026-10-18-06`）。PythonのWireScopeの直す方向はhub NOTES 2026-10-19
    - McRemoteの公開（2026-10-19、coordinatorがGitHub APIとassetのdownloadで照合）：[v2321.0.0rc1](https://github.com/Naohiro2g/McRemote/releases/tag/v2321.0.0rc1)、
      title「McRemote 2321.0.0rc1 (Minecraft 1.21.11, 26.3)」、prerelease=true、draft=false、Latestは`v1.21.8-1.4.0`のまま。annotated tagの
      target `192a777ae1d484bcc9b58fcc7c58d6aed1a374af`で、`main`の先頭と同じ。`mc-remote-2321.0.0rc1.jar` 315,352 bytes／
      `917c358c201aa219277b96a447fb85116e8bdb0260870a4d76a8c51219d31c37`（凍結値と同じ）。`manifest.json`（schema v2）1,988 bytes／
      `e49761d22c8c60ac49915d04f1c6236ca101b13bf94b257c0cbcbb4328c6a1c2`は`release_tag`、`source_commit`、JARのdigestとbytes、対応版の
      宣言（`minecraft-targets.json` `8e830732…c361`）と、1.21.11 #132／26.3 #203の検証record 2件（PASS、各JSONのdigestがassetと
      一致）を持つ。Release本文にprotocol 23.2.1、23.2.0との接続、feedbackのフォームへのリンク。素材は
      `McRemote/handoff-materials/2026-10-19-rc1-prerelease/`
    - Pythonの公開（2026-10-19、coordinatorがGitHub APIとassetのdownloadで照合）：[v2321.0.0rc1](https://github.com/Naohiro2g/minecraft-remote-api/releases/tag/v2321.0.0rc1)、
      prerelease=true、draft=false、Latestは`v1214.10.11`のまま。tag（lightweight）のtargetと`main`の先頭はともに
      `c30105349ef26413e925699143396ea05bd3e380`。wheel 196,098 bytes／`5f12dfcf…44ca`、sdist 190,285 bytes／`dc8d9f30…5611`（どちらも全桁が
      凍結値と同じ）。`manifest.json`（schema v1）684 bytes／`c0f5ed68be519e0b40cfa6c890ff6a0aeed791422ca3db75f837ead36a6b8af5`は
      `source_commit`、`bundled_wirescope_source_commit` `6447f6e`、wheelとsdistのdigestが一致。Release本文に`wirescope=True`の注意書き
      （開始の直後と最後に`input()`で待つ例）とfeedbackのフォームへのリンク。main CI `39216669184`、Release workflow `39216950884`は
      PyPI.orgのjobがhuman ownerの承認待ち（TestPyPIは成功、担当報告）。素材は
      `minecraft-remote-api/handoff-materials/2026-10-19-rc1-python-release/`
    - PyPI.org（2026-10-19）：human ownerが承認し、Release workflow `39216950884`は成功。coordinatorがPyPIのJSON APIで
      [2321.0.0rc1](https://pypi.org/project/minecraft-remote-api/2321.0.0rc1/)のwheel 196,098 bytes／`5f12dfcf…44ca`とsdist 190,285 bytes／
      `dc8d9f30…5611`がReleaseと同じで、yankなしと確かめた。版を指定しないで入るのは`1214.10.13`のまま
    - toolingの公開（2026-10-19、coordinatorがGitHub APIとGHCRで照合）：[v2321.0.0rc1](https://github.com/Naohiro2g/minecraft-remote-tooling/releases/tag/v2321.0.0rc1)、
      title「mc-remote tooling 2321.0.0rc1」、prerelease=true、draft=false、Latestなし。annotated tagのtarget
      `6447f6e8cbfbeeb9d229990b5c4f6e82a5875666`で、`main`の先頭と同じ。asset：`wirescope-app.zip` 83,854 bytes／`da3da0b6…31ad`、
      `wirescope-app.manifest.json` 2,339 bytes／`3dd668a2…5235`、`bridge.oci.tar` 114,626,048 bytes／`39828764…c44c`（GitHubが計算した
      assetのdigestが凍結値と全桁で同じ）。GHCRの`mc-remote-bridge:v2321.0.0rc1`は`sha256:305d6e38…406acf`（凍結値と同じ）
    - Scratchの公開（2026-10-19、coordinatorがGitHub APIとGHCRで照合）：[v2321.0.0rc1](https://github.com/Naohiro2g/scratch-editor/releases/tag/v2321.0.0rc1)、
      title「mc-remote Scratch 2321.0.0rc1」、prerelease=true、draft=false、Latestなし。annotated tagのtarget
      `ec79b3b0e364e722d6926a0932eb4bf088ddd3a1`、`develop`の先頭は`f20e55eb53f192eab6cdc4f0d5aae4f52b2dc8db`（依頼どおり）。3 OSのZIP、
      `scratch-gui.tar.gz`、`contracts.tar.gz`、WireScopeのZIPとmanifestは、GitHubが計算したassetのdigestとbytesが凍結値と全桁で同じ。
      `manifest.json`（schema v2）2,320 bytes／`776e0d51a8d8db14cb5ace23f2a41f9d6a56e7eacb0a51e88463bd6bf076c68c`は`source_commit`
      `ec79b3b`、全fileのbytesとdigest、Scratch OCI `sha256:75e76edb…b840`、Bridge OCI `sha256:305d6e38…406acf`を持つ。GHCRの
      `mc-remote-scratch:v2321.0.0rc1`は`sha256:75e76edb6b8a1de4fb896184b5c26bed7cb1791296f82903e6b1ec4a1a5ab840`で、**凍結したOCIと
      同じdigest**（b9、b10では違った）。担当報告：作り直さず、凍結したartifactをCLIで昇格した（新しいActionsの公開runは無い）。
      OCIのversionラベルは`v2321.0.0rc1`に揃えた。mtimeの正規化は未実装で、凍結したOCIをそのまま転送したので公開物のmtimeも同じ。
      素材は`scratch-editor/handoff-materials/2026-10-19-rc1-release-scratch-tooling/`
    - 4 repoとPyPI.orgの公開がそろい、どのassetも試験したもの（凍結値）と同じbytes（2026-10-19）
    - human ownerの判断（2026-10-19）：park「Scratch OCIのversionラベルをcandidateと公開で揃える」を閉じる。ホームページを更新する
      （箱庭のrc1への切り替えはその後なので、箱庭に関わる表記はb10のまま）。候補の置き場所の中身は消してよい。gateを閉じる
    - 次の操作：close分類と候補の削除の依頼（`00-hub/rc1-gate-close-instructions_ja.md`）を各担当へ回す。返ってきたら、gateを閉じる
      ときのparkの確認（`2026-09-30-09`）をしてcloseをhuman ownerに諮る
    - ホームページの更新（2026-10-19、human owner：Pythonの例はrc1、Scratchのブロック一覧の入口はrc1、箱庭に関わる表記はb10のまま）：
      `/lan/scratch/`をrc1（版、3 OSのZIPのリンク、フォルダーの図、feedbackのフォームへのリンク）に。トップの現在地、ロードマップの
      rc1、対応表（McRemote、Python、WireScopeはrc1。ScratchはWeb版b10とLANパッケージrc1を並べる。箱庭の2行は変えない）、リリース
      履歴、Pythonカードの`uv add "minecraft-remote-api==2321.0.0rc1"`。API一覧はmetadataを23.2.1にし、`protocol.note`を外して
      `api/23.2.1/`を生成し、`api/`の入口を23.2.1へ（`api/23.2.0/`は残す。`--check` OK）。Scratchのブロック一覧は、scratch-editorの
      tag `ec79b3b`（site tree `5405380937b577491c85c710cb828a17303ec606`）の`site/2321.0.0rc1/`を`api/scratch/2321.0.0rc1/`へ取り込み、
      入口の`api/scratch/`をそのページと同じbytesにした（Scratchのsiteは、入口を今の版のページと同じbytesで作る。tagのsiteの入口は
      b10のままだった）
    - ホームページの公開（2026-10-19）：human ownerが同期し、coordinatorがトップ、`/lan/scratch/`、`/api/`、`/api/23.2.1/`、
      `/api/23.2.0/`、`/api/scratch/`、`/api/scratch/2321.0.0rc1/`など13 fileを外から取って、repo（`61afff7`）と同じbytesと確かめた
    - close分類（2026-10-19）：McRemote、Python、Scratchがknowledge `04c56b8`を読んで返した（McRemote
      `handoff-materials/2026-10-19-rc1-close/`、Python `handoff-materials/2026-10-19-rc1-python-release/`のclose分類の節、Scratch
      `handoff-materials/2026-10-19-rc1-close-inventory/`）。①はMcRemote 9 file、Python 10 file、Scratch 15 fileで、coordinatorが
      bytesとSHA-256で照合して`14-evidence/artifacts/2026-10-19-rc1-gate-close/`へ収容した（`14-evidence/records/2026-10-19-rc1-gate-close_ja.md`）。
      Stackの返却は下
    - Stackのclose返却（2026-10-19、knowledge `04c56b8`を読んだ）：候補の置き場所は2026-10-19 18:15:48 JST（09:15:48 UTC）に、
      版のdirectory（`candidates/2321.0.0rc1/`、その下の`set-1/`）ごと消した（Stackの手順書`docs/release-candidate-downloads-guide_ja.md`
      §4どおり）。残るのはCaddyのmount元の空の`candidates/`だけ。生成されたCaddyfileの`handle_path /candidates/*`と、Caddyのcontainerの
      読み取り専用のmountは残り、18:22 JSTにnoticeの更新でcontainerを作り直した後も同じ。coordinatorが外から、5 fileと`SHA256SUMS`の
      URLが404になることを確かめた。`handoff-materials`にrc1の期間のdirectoryは無い（最新は2026-10-08）。rc1の成果はStackの公開物
      （`/candidates/*`の経路、PR #73〜#75）、knowledgeへ返した`rollback-failed`の記録、backstage #25、#28にある
    - gateを閉じるときのparkの確認（`2026-09-30-09`、2026-10-19、human owner同意。NOTESの各parkへ反映した）：
      | park | 案 |
      | --- | --- |
      | テックブログの1本目、下書きのfile名、feedbackの場所（2026-10-17） | ③はIssueのテンプレートを公開して済んだ（`2026-10-18-06`）。①②はhuman ownerの持ち越しのまま |
      | McRemoteの対応版を各系列の最終版へ広げる検討（2026-10-17） | 再開＝rc1の後で、今が時期。初回stableの対応版は1.21.11と26.3のまま（`2026-10-13-07`）にして、広げるかは初回stableの後に決める案 |
      | Windowsの生徒のPC（2026-10-17） | rc1は今のREADMEのまま出した。初学者はrc1の検証の対象にしない（`2026-10-19-01`）。生徒のPCの結果が届いたとき、または初回stableの前のWindowsの確認のときに再開 |
      | LANパッケージのランチャー、`はじめに.html`、Scratchの画面（2026-10-17） | ①はrc1に入った（macOSの手順が実際と合い、設定画面のURLはリンク。rc1の試験で確認）。rc1の試験の見つかったこと（3〜6、9）を足し、②③⑤とともに初回stableへ |
      | LANパッケージの教材の部分の収録（2026-10-13） | **まだ収録していない**。RCの間（初回stableまで）にknowledgeが`20-教材`へ収録する。gateを閉じた後の最初の作業にする案 |
      | 未生成chunkへの操作の制限（2026-10-07） | rc1から外した（McRemoteも賛成）。再開＝初回stableの後のAPI計画のとき |
      | 認証前の内部テーブルの較正（2026-10-07） | rc1は授業規模のloadをしていない。授業相当のloadを行うときのまま |
      | API一覧（2026-09-30） | `api/23.2.1/`を出した。クライアントAPI一覧へのつなぎ方は初回stableの後のまま |
      | public README／sample codeの人間向け再編（2026-08-28） | rc1ではPass Cを行わない（`2026-10-19-01`）。閉じる条件（初回stableでPass C）は、初回stableの前に見直す |
      | WindowsでのPython導入の2ルート（2026-09-28） | rc中に確認、のまま。human ownerの結果待ち |
    - Backstageの返却への対応（2026-10-19、human owner）：管理端末の`~/.local/share/mc-remote/gates/`の9件（b6／b7のcandidate setと
      artifactの入力。knowledgeのb6／b7の指示票で置かせたもので、持ち主はgate coordinator）は、照合して捨てる。coordinatorが
      `python-venv/`と`runtime/`（入れた環境と展開した中身。元のfileから作り直せる）を除く49 fileのSHA-256を取り、48件の値が
      knowledgeに全桁であった。残る1件（`b7-python-owner-artifact-set-1/artifact-manifest.json` 1,261 bytes／`4396a73ce3a1…`）も、
      中のwheel、sdist、同梱WireScopeのdigestはすべてknowledgeにある。2.5 GBを消した。`local-archive/minecraft-remote-api-pre-b7-close-20260903/`
      はPython担当へ分類を頼む。返却票のpark確認の候補6件のうち、公開VPSのrollbackの実試験（`2026-10-18-02`でrc1に求めない）と
      手元の配信の終了（止まっていて、human ownerが不要とした）の2件は閉じる（human owner 2026-10-19）。残り4件はStackへの確認
      （`00-hub/stack-b9-b10-close-instructions_ja.md`）
    - 着地の確認（2026-10-19）：McRemote、Python、Scratchが、knowledge `b531c38`の①をremoteから取って元とbytesとSHA-256が
      全件一致すると確かめ、①の元と③を整理した（McRemote `handoff-materials/2026-10-19-rc1-close/materials/landing-cleanup-confirmation_ja.md`、
      Pythonはrc1の未収容のhandoffなし、Scratch `handoff-materials/2026-10-19-rc1-close-inventory/materials/CLEANUP_RESULT.json`）。②は
      各担当の用途と捨ててよくなる条件のとおりに持つ
    - Stackのb9／b10のclose返却（2026-10-19、knowledge `d26e1bc`、backstage `e3838bc`／`ad8dfbf`を読んだ）：Stack
      `handoff-materials/2026-10-19-stack-b9-b10-close-return/materials/RETURN_ja.md`（9,380 bytes、
      `eadde43a78a0554f5bb97de695f19753e3d5a1f3c1f9bf0db146b53f5742804d`、coordinatorが手元で同じ値を確かめた）。全34件（2026-07-24〜10-08）を
      分類した。①は無い（b8のcloseの①7 fileは`14-evidence/artifacts/2026-10-05-b8-public-vps-runthrough/`と一致）。②はホームアルファの
      9件（PR #62／#63をcloseし、再整備のときに拾う。`home-offline-permission`に、knowledgeへ着地していない確定搬送票「ケータリング
      方式ではLuckPermsを必ず入れる」がある）と、`2026-10-03-dev-bedrock`の`materials/knowledge-handoff_ja.md`（標準pluginの用途を説明する
      ページの素材の確定搬送票。knowledgeに未着地）。③は24件で、coordinatorの受領の後に消す。確認4件：①JSTのlogのtimestampは未実装で、
      VPSのhostは`Asia/Tokyo`、4 containerはUTC。rc1の別セットで`TZ`を入れる案（ServerBackupの予定時刻がUTCで書かれていれば9時間
      ずれるので、先に確かめる）②予約port（25566、25576）はrc1では使わない案（切り替えは旧セットを止めて同じportで起動する）
      ③公式backstageをStackの立ち上げの仕組みへ移すのは、rc1の後（初回stableの前後）にする案④`.mcrctl`の更新snapshotは消す仕組みが
      無く溜まるが、今のprojectは484 KBで、8回のplanで合計5.8 MB（2026-10-19、VPSで計測）。旧セットの約3.1 GB／回はprojectの中の
      大きなfileのためと見られる。新しいセットの`.mcrctl`は空から始まり、切り替えの前の手当ては要らない（大きなfileをprojectに置かない）
    - Pythonの`local-archive`の分類（2026-10-19、knowledge `d26e1bc`を読んだ）：Python
      `handoff-materials/2026-10-19-pre-b7-archive-classification/materials/classification_ja.md`。8 file、77,366 bytes。①なし。②は`examples/`の
      2 file（Git履歴に無い利用者のコードと設定の原本。Python担当が持つ。値の本文は公開しない）。③は6 file（b1の作業途中のメモ2件と
      Obsidianの設定4件）。archiveは変えていない
    - 確認4件とPythonのarchiveへの判断（2026-10-19、human owner）：①rc1の別セットで`TZ`を入れる。サーバーのlogとDiscordへ送られる
      logも、時刻が9時間ずれている（human ownerの観察）②予約portは使わない③公式backstageの移行の時期は、human ownerが
      `2026-09-29-01`の中身を確かめてから決める④`.mcrctl`は手当てしない。Pythonの③の6 fileは、coordinatorが分類の表のSHA-256と
      全件一致を確かめて消した（2026-10-19 14:43 UTC）。②の`examples/`の2 fileは残した
    - 整理の確認（2026-10-20）：Stackは③の24件を2026-10-19 15:34 UTCに消した（knowledge `c74bc41`で受領を確かめた後）。
      `2026-10-03-dev-bedrock`は②の`materials/knowledge-handoff_ja.md`とMANIFESTだけを残した。残りは②の10件と返却票のdirectoryで、
      coordinatorが手元のcheckoutで同じ11件を確かめた。返却票はこの確認の後に消す。Pythonは`c74bc41`をremoteで確かめ、返却packetの
      3 fileを消した。②の`examples/`の2 fileはSHA-256が変わらず、用途と捨ててよくなる条件をlocal NOTESに書いた。公開VPS（箱庭）の
      rc1への切り替え（`2026-10-18-02`）は、human ownerがStackへ直接頼んだ
    - 箱庭のrc1への切り替え（2026-10-20、human ownerの報告）：deployは済んだ。DiscordとWireScopeの時刻は日本時間で合っている。
      Minecraftは、使っているプラグインの対応の状況から1.21.11のままにする。coordinatorが外から、`scratch-beta`の`gui.js`に
      `2321.0.0rc1`があり`2320.0.0b10`が無いことを確かめた。ホームページの箱庭のb10の表記を外した
- **rc1横断release gateを閉じた（2026-10-19、human owner）**。凍結した`rc1-integrated-artifact-set-1`を4 repoのprereleaseとPyPI.orgへ
  出し、どのassetも試験したものと同じbytes。close分類を収容した（`14-evidence/records/2026-10-19-rc1-gate-close_ja.md`）。次は
  LANパッケージの教材の収録、公開VPS（箱庭）のrc1への切り替え（`2026-10-18-02`）、初回stable
  - 公開の後（knowledge）：API一覧の`api/23.2.1/`、ホームページの版の表示と`/lan/scratch/`のZIP、ブロック一覧の`2321.0.0rc1`。
    Stack：rc1のpreset、公開VPSの別セットへの切り替え（`2026-10-18-02`）は、リリースの作業を終えてから
  - feedbackの入口（2026-10-18、human owner）：knowledgeのGitHub Issuesに一つ置く（`2026-10-18-06`）。公開の前に、knowledgeへ
    Issueのテンプレートを置き、各componentのRelease本文とホームページからそこへつなぐ

## 2026-10-07 b10横断release gate（CLOSED）

- gate coordinator: knowledge担当session（Claude Code）。人間による明示handoffなしに他担当へ移さない
- human release owner: プロジェクトオーナー
- current phase: **CLOSED**（2026-10-17、human ownerの判断）。2026-10-07に開き、2026-10-14にpre-releaseとして公開、2026-10-17にhuman ownerが合格とした
- 目標日: b10 2026-10-17、rc1 10/24まで、初回stable 11/7（`2026-10-13-06`）。b10がpre-releaseでの試験で止まればb11を挟む
  （`2026-10-13-05`）
- release mode: 軽量mode（release運用と責務分担 §14、`2026-08-28-02`）。単一JARとケータリング型簡易版のZIPは新しい配布の形
  なので、その部分は§14の但し書きにより検証を強める（b9の移管と同じ扱い）
- contract: protocol `23.2.0`のまま、artifact `2320.0.0b10`。APIは変えない
  - b10の範囲: `2026-10-07-03`（tick分割、単一JAR、名前）、`2026-10-07-04`（ケータリング型簡易版）、`2026-10-07-05`
    （`mcr.build.blocks`の既定）、`2026-10-07-06`／`-07`（対応版の一覧の作り方、helloは同梱の宣言を正とする）、
    `2026-10-07-08`（release manifest v2）
  - 前提の決定: `2026-10-07-01`（1要求32768、TPSの位置づけ）、`2026-10-07-02`（認証前の上限超過は閉じるだけ）
  - gate開閉時のpark確認: `2026-09-30-09`
- 基準set: b9（McRemote `v1.21.11-2320.0.0b9`、Python `v2320.0.0b9`、Scratch `v2320.0.0b9`、minecraft-remote-tooling
  `v2320.0.0b9`）。McRemoteはその後の`main@cff92c09c39159bb1fe7964bfbb35de9a1c0f4d5`（認証前の制限、`mcr.build.blocks`、
  1要求32768。platform-design §8.2・§8.3）から始める
- 参加component:
  - McRemote:
    - setBlocksのtick分割：既定の1要求32768を既定のtick予算のまま施工できるようにする。同じ接続の後続を追い越させず、
      id付き要求は全量の施工後に`result:null`。切断、途中の失敗、複数接続・同じplayerの進み方は実装前に整理する
      （McRemoteの検討案`setblocks-tick-slicing-proposal_ja.md`）
    - 単一JAR：Java 21／Paper 1.21.11を開発の床とし、1.21.11と26.2で同じSHA-256のJARを検証する（§4のpulse）。Paper 26.2の
      exact buildは公式Downloads Serviceから取得して確認票で固定する。初回stableの26.xを26.2か26.3かはrc1のgateを開くときに
      判断する。名前はtag `v2320.0.0b10`、JAR `mc-remote-2320.0.0b10.jar`、titleは対応版を列挙（versioning §10.12.1）
      - 2026-10-13改訂（`2026-10-13-07`）：Paper 26.3がstableになったので、対象を1.21.11と26.3にする（26.2を置き換える）。
        26.2から26.3へコードの変更が要るときは、b10を26.2で出し、26.3はb11で入れる
    - 対応版の一覧（`2026-10-07-06`）：candidateのbuild前に対応対象を宣言し、同じJARで各対象を検証し、宣言とPASSの集合が
      一致することを公開時に確かめる。その一覧からhelloの`supported_mc_versions`の配布値、release title、本文を揃える
    - `mcr.build.blocks`の既定：configのトップレベル`default_build_blocks`（配布既定32768）。LuckPermsが無いときはこの値、
      LuckPermsがあってmetaが無いときは`0`。既存configの明示値は上書きしない（platform-design §8.2）
  - Scratch（toolingのBridgeを配布入力にする）:
    - ケータリング型簡易版：標準からDocker、証明書の設定、Stackのpreset／orderを除いたもの。Scratch、Bridge、実行環境、
      ランチャーをOS別のZIP（Scratch Local版）にまとめ、1台構成とLAN構成に対応する。認証はON。
      `mc-remote-scratch-local-2320.0.0b10-{windows-x64,macos-arm64,linux-x64}.zip`をScratchのrelease `v2320.0.0b10`の
      assetとし、公開releaseの`manifest.json`（`mc-remote.release-manifest` v2、`2026-10-07-08`）へrole `scratch-local`、
      kind `https-file`、`os`、`arch`、`bytes`で載せる。サーバー側はMcRemote READMEのクイックスタートへ案内する
    - 公開するZIPと同じSHA-256でWindows 11、macOS、Linuxを検証し、構築の手順と運用で要る調整（OSの警告、firewall、接続先、
      ペアリング）を観察して記録する。Windowsは、SmartScreenの個別許可と、アプリ単位の許可が無いSmart App Controlを分けて
      観察する。署名・公証の要否はこの結果で判断する。同梱物のライセンスは`2026-08-11-01`の配布前確認を通す
  - Stack（2026-10-07からhuman ownerの直接管理を解き、担当sessionへ渡す。releaseからのdeploy手順の完成度が上がったため）:
    単一JARの名前の変更（tagとJAR名にMinecraft版を入れない）と、`mc-remote.release-manifest` v1へ足すfield（McRemoteの
    `minecraft_compatibility`、Scratchの`os`／`arch`と同じroleの複数artifact）を、Stackの収集とdeployの手順が受け入れるかを
    確かめる。受け入れないならv2へ上げるかを返す。2026-10-07の回答（`main@f9b558769375cf704e3bf55c6aa3db93bb2aa3cf`）：名前の
    変更は受け入れる（tagやJAR名から版を読まず、deployするMinecraftの版はpresetの明示値で選ぶ）。追加fieldと同じroleの重複は
    v1のparserが拒否するので、v2を提案した。b10ではv1とv2の両方を読む実装を行う（`2026-10-07-08`）
  - minecraft-remote-tooling（Scratch担当）: release manifest v2のJSON Schemaの正本を置く（`2026-10-07-08`）。下のたたき台の
    reviewが済んでから書く。producerとconsumerが固定版を使う方法（tooling-lockのcommitか、toolingのrelease）を確認票で返す
  - 不参加: Python（APIが変わらず、簡易版の案内先もMcRemote README。manifest v2へは次のreleaseで移る）
  - McRemote（2026-10-07に追加）:
    - FASTのparticleが負荷のもとで黙って描かれない件：particleのnotificationがwork不足で消費されたときだけ数える理由を1種、
      認証前と同じ集計に足す（軽く済むとの回答を受けてb10に入れた。認証前の10理由の意味は変えない）
    - 「LuckPermsの使い方」の案内：LuckPermsを入れるとmeta（`mcr.build.range`、`mcr.build.blocks`）が無いplayerは建築も
      setBlocksもできなくなる。入れた途端に何もできなくなった、を防ぐため、metaの設定手順を短い案内にまとめる。置き場所は
      McRemoteが提案する
    - release manifest v2の生成（`minecraft_compatibility`を含む、`2026-10-07-08`）
- release manifest v2の形（`2026-10-07-09`。McRemote、Scratch、Stackのreviewを突き合わせて確定）:
  - versionで分ける：`schema_version`を見て固定したv1またはv2のschemaで文書全体を検査する。知らないversionと知らない
    fieldは拒否する。v1の規則と挙動は変えない。不正なv2をv1として読み直さない
  - top-level：`schema`（`mc-remote.release-manifest`）、`schema_version`（`2`）、`release_tag`、`source_commit`、`artifacts`。
    v1の任意field `bundled_wirescope_source_commit`（小文字16進40桁）はv2でも任意で残す。`minecraft_compatibility`は下記
  - 全artifact：v1の任意field `artifact_version`（空でない文字列）を残す。ociのartifactはほかを変えない
  - https-fileのartifact：`role`（文字列。roleの語彙をschemaで列挙しない）、`kind`（`"https-file"`）、`file`（空でない文字列。
    同じReleaseのasset名。名前から`os`／`arch`を推定しない）、`sha256`（小文字16進64桁）、`bytes`（必須、0以上の整数。公開する
    fileの生のbyte数）、`os`（`windows`／`macos`／`linux`）と`arch`（`x64`／`arm64`）は任意で、付けるなら両方。片方だけ、
    `null`、空文字、別表記（`amd64`など）は拒否する
  - artifactの鍵：`(role, os, arch)`。`os`／`arch`の無い項目は`(role, なし, なし)`。ociを含む全artifactの間で鍵の重複を拒否する
    （fileやhashが違っても同じ鍵なら重複）。一つのroleの中で`os`／`arch`のある項目と無い項目を混ぜない
  - `minecraft_compatibility`：artifactsにrole `jar`があるv2で必須（producerの名前やtagから判断しない）
    - `declaration`：`path`（manifestの`source_commit`の時点のproducer repoの相対path。McRemoteは`release/minecraft-targets.json`）、
      `sha256`（そのfileの生のbyte列）、`minecraft_versions`（空でなく重複の無い文字列の配列。fileの内容と一致）。producerは
      JARに同梱した宣言とbytesが一致することも確かめる
    - 宣言fileの形（2026-10-08に追記、human owner「objectを正とする案でOK」）：rootはobjectで、`schema`
      （`mc-remote.minecraft-targets`）、`schema_version`（`1`）、`minecraft_versions`（空でなく重複の無い文字列の配列）を持つ。
      知らないfieldと裸の配列は拒否する。照合は`minecraft_versions`の値、fileの生のbytesのdigest、JARに同梱した宣言のbytesの
      一致で行う。McRemoteの提案と実装の形で、manifestと同じくversionで知らない形を検出できる
    - `verifications[]`：宣言した版ごとにちょうど1件。`minecraft_version`、`paper_build`（1以上の整数）、`server_sha256`、
      `java_version`（実測したruntimeの版の文字列をそのまま。例 `21.0.12.1+1-1-24.04.4-Ubuntu`）、`jar_sha256`（`jar`の
      sha256と一致）、`result`（`"PASS"`だけ。失敗や未実施はcandidateの記録に残し、公開manifestには載せない）、
      `record`（`{file, sha256}`。`file`は同じReleaseのassetのbasenameで、pathや外部URLを含めない。recordは`artifacts`には
      載せず、`verifications`からだけ参照する）。Paper以外のserverを足すときは、文字列に詰めず新しいfieldかversionで扱う
  - schemaで表せない検査（鍵の重複、roleの中の混在、宣言とverificationの版の集合の一致、`jar_sha256`の一致、recordと
    宣言fileのdigest照合）は、producerとconsumerの両方が文書全体の整合性検査として行う。toolingに受入と拒否の共有fixtureを
    置き、言語ごとの判定の差を確かめる
  - consumer：1件だけのrole（`scratch`、`bridge`、`jar`など）はちょうど1件と期待するkindを要求する。変種のあるroleは
    呼び出し側が`os`と`arch`を明示して1件を選び、該当0件・複数件・指定不足は拒否する。別のOSやarchへfallbackしない。使わない
    roleは選ばず取得もしないが、文書全体の検査は省かない。deployするMinecraftの版はpresetで明示し、対応集合への包含を確かめる。
    presetのPaper build、server JARのSHA、Java runtimeがverificationの構成と違う場合は「検証済み」とせず、coordinatorへ返す
    （どの観測を引き継げるかはcoordinatorが決める）
  - JSON Schema：Draft 2020-12で、toolingのroot `schemas/release-manifest-v2.schema.json`に置く。共有fixtureも同じcommitに置く。
    取得は固定のGit commit、path、bytes、SHA-256で行い、実行時に`main`やremoteを取りに行かない。schema用のlockはBridge／
    WireScopeのlock（`mc-remote/tooling-lock.json`）と分ける（Scratch案は`mc-remote/release-manifest-lock.json`）。lockの置き場所は
    各repoが決め、同じcontract commitとfileのhashを記録する
- 範囲に入れないもの: 未生成chunkの制限（hub NOTES 2026-10-07の候補）、新しいmethodやclientのjob／progress API
- gateを開くときのpark確認（`2026-09-30-09`、`tools/list-reopen-conditions.py`）: b10に結びつく2件を拾った。
  setBlocksのtick分割はMcRemoteの範囲として着手する。FASTのparticleが負荷のもとで黙って描かれない件は、b10の範囲に入れず、
  消費した件数を認証前と同じ理由別の集計に足す程度で軽く済むかをMcRemote担当に聞く（軽く済まなければ初回stableの後へ送る）。
  rc1に結びつく行（製品notice、OCIのversionラベル、API一覧、rollback、README再編、block value投影の残り、未生成chunk、
  認証前テーブルの較正）はrc1 gateで見る
- 進捗（2026-10-07）:
  - McRemote `main@ce1e08a8e749c60ba1ea5cf4f2a63462bd6ecb10`：`default_build_blocks`を実装（313 tests PASS、担当報告）。
    LuckPermsがあってmetaが無いplayerは`0`になる
  - McRemote Paper 26.2のexact build：build 132（2026-10-06、server JAR SHA-256 `5ab560a769c1ab413cb7f637dd0dc697974571f2db0a667cfbac511422e51b26`、
    APIの宣言値）。metadataの取得だけで、JARのdigest照合とpulseはまだ
  - McRemote setBlocksのtick分割：着手前の整理を受け、着手を許可した。開始前に予算がまったく無ければ副作用前の`backpressure`
    （FASTはFIFO先頭で延期）。一度施工を始めたら`backpressure`を返さず次のtickで同じ要求として続け、全量の後に`result:null`を
    1回。途中のPaper例外やworldの失効は`internal_error`で終え、自動retryしない。施工済みの部分は残し、rollbackしない。切断で
    残りを止める。予約したworkは失敗しても戻さない。1接続で途中のjobは1件、tickごとに巡回の開始位置を回す
  - McRemote単一JARの宣言：tracked `release/minecraft-targets.json`（object。対応版は`minecraft_versions`の`["1.21.11", "26.2"]`。
    形は下の「release manifest v2の形」）をbuild前に固定し、同梱resource、
    configの配布既定、title、本文をここから作る。検証素材はJARのdigestで結ぶ。既存configの`supported_mc_versions`は、hello
    では同梱の宣言を正とし、値は書き換えず、違えばwarningを出す（`2026-10-07-07`）
  - McRemote `main@bd1ce15d90dc14dc59b23441df8677bed021a897`（担当報告、unit／deterministicと隔離ローカルPaperでのlive-auto。
    live-humanは無し）：setBlocksのtick分割、単一JARと同梱の宣言、helloの宣言、particleの集計
    （`PARTICLE_NOTIFICATION_WORK_BACKPRESSURE`）、READMEの「LuckPermsを入れたときの設定」（`mcr.online`、`mcr.build.range`、
    `mcr.build.blocks`をgroup defaultへ設定する例。LuckPermsでの実地試験は未実施）。Java 325 tests、Python 21 tests PASS。
    同じJAR（282,260 bytes、SHA-256 `60ca6e17fb89ed8474e2341d710c23ab62f4ddfd366c49afc1d233f6526c3ef7`、class major 65）を
    Paper 1.21.11 build 130（Java 21）と26.2 build 132（Java 25）で、認証済みhello、宣言、catalog、block、sign、entity handle、
    events.poll、particle／chat、32768のtick分割、FASTとflush、通常再起動の後のread／writeまで確認した。宣言のSHA-256は
    `a202a11a104767c289266f4baf7692d499ed15b717dd4d5a31eca48abc17ca26`。初回の26.2のrunで、bulkの完了直後のsign setterが副作用前の
    `backpressure`を返し、runnerをそのreasonだけ有限回待つ形へ直した。初回のtargeted unitで既存のparticle self receiverの
    caseが1回だけFAIL（receiversがnull）し、再実行と全325 testsでは再現せず、原因は特定されていない。公開candidateとmanifest
    v2の生成はまだ
  - Scratch `agent/b10-scratch-local`（親`271d1ca4ba5374b8f2a370666cf7ecaaabf0d206`、未commit、担当報告）：3つのOSの試作ZIPを
    生成した（`working_tree_dirty`で公開identityではない）。Linuxで実際のランチャー、HTTP配信、固定Bridge（tooling
    `dc1ab83`のOCIから`/app`を取り出し、同梱Node 24.19.0で起動）、模擬peerとのhello往復、終了が通り、対象tests 591件が
    PASS。HTTPとWSは127.0.0.1だけで待ち受け、設定はhostとportだけでtokenを保存しない。toolingの新しいreleaseは要らない。
    同梱物のライセンスinventory 3,363件のうち、LICENSE本文が見つからない135件の分類が残る。manifestはv2の形の確定待ち。
    Windows 11とApple Silicon Macはhuman ownerの手元にあり、最終ZIPを固定してから実施票で案内する
  - minecraft-remote-tooling `agent/b10-release-manifest-v2@fb6880b192a0063241f95c44a5fa6b836f5e7394`（2026-10-08、Scratch担当、
    remoteのbranch targetと一致を確認。mainへの統合はまだ）：`schemas/release-manifest-v2.schema.json`（5,654 bytes、SHA-256
    `537684f063c5604ccb1e99a69fed51a16a73ef6e88c71ee85a410ab6f5ff5b4c`）、共有fixture `schemas/fixtures/release-manifest-v2.json`
    （66 case、受入8・拒否58、112,472 bytes、SHA-256 `757d1b7661ca1c65b071253ef95161730b1050df85c4f6be6299905823a15a26`）、
    整合性検査のreference `schemas/release-manifest-checks.mjs`、回帰用にStackのv1 schemaをbytesのまま収容。tooling 280 tests、
    owner test 67件PASS。fixtureのMinecraftの値は合成で、実機の証拠ではない
  - Scratch（未commit、担当報告）：schema用の`mc-remote/release-manifest-lock.json`で上のcommitを固定し、公開manifestをv2にした
    （OCI 2件、https-file 6件。scratch-local 3件と既存3件に`bytes`）。74 tests PASS。公開b9のmanifestをv1として読めることも
    確かめた。Bridge／WireScopeの`tooling-lock.json`は`dc1ab83`のまま。試作ZIPは旧snapshotのままで、最終ZIPは今後のcommitと
    candidateから作る。3つのOSでの検証は、McRemoteとStackのv2実装が済んでから行う（human owner 2026-10-08）
  - 2026-10-08：toolingの`fb6880b`をmainへfast-forwardで統合した（CI成功）。McRemote `main@d0c548f`（v2の生成と固定素材の
    取り込み、Python 47 tests、共有fixture 66件PASS）とStack `8e3b0b1`（作業branch。v1・v2の読み取りと選択、presetの構成が
    verificationと違えば`release_manifest_foundation_unverified`、pytest 511件PASS）が、宣言fileの形の食い違いを返した：
    toolingのreference、README、fixtureは宣言fileを裸の配列として扱い、McRemoteの実際のobjectを内容の段階で拒否する。
    knowledgeの記録がrootの形を決めておらず、進捗の欄の略記が配列のように読めたことも一因。objectを正とし、toolingの
    reference、README、fixtureを直して出し直し、McRemoteとStackが固定し直して照合する
  - 2026-10-08：toolingの修正版`main@5f567f14adaa24603e9dee3c0ec9909d428b7c4b`（reference、README、共有fixture 85件。schema本体は
    不変。coordinatorが変更4 fileのbytesとSHA-256を照合）。McRemote `main@8f76574e2185b5b502e186d15e4b553ad0912da0`とStack
    `agent/b10-manifest-v2-consumer@2eaf41bee5f11c361b0fe7bb53cdbcf966e39be7`が固定し直し、共有fixture 85件の判定が全件一致し、
    `bd1ce15`の実際のJAR、宣言、版ごとのrecordでmanifest v2の照合がPASSした（McRemote 49 tests、Stack 542 tests）。宣言fileの
    形の食い違いは解消した。どちらも`bd1ce15`の観測をそのsourceのまま使い、新しいcommitのPASSへ付け替えていない
- 次の操作（2026-10-08、human owner「その案でOK」）:
  - McRemote：最終のsourceからCIでcandidateを作り、JARのSHA-256を見る。`bd1ce15`の後の変更はrelease scriptとlockだけで
    Javaは変えていない（担当報告）。CIのJARがpulseで試したJAR（`60ca6e17fb89ed8474e2341d710c23ab62f4ddfd366c49afc1d233f6526c3ef7`）と
    同じbytesなら、両方の版のpulseを引き継ぐ。違えば新しいJARで1.21.11と26.2のpulseをやり直す。tagはまだ打たない
  - Scratch：実装をcommitし、ライセンスの残り135件を分類して、CIでcandidateを作り、3つのZIPのSHA-256を固定する。固定できたら
    coordinatorがWindows 11、macOS、Linuxの実施票を出す。日程上いちばん時間がかかるのはこの後の人の操作なので急ぐ
  - Stack：作業branchのまま置き、mainへはb10のclose（default branchへの統合の確認）で入れる
- 進捗（2026-10-09）:
  - McRemote candidate：最終source `main@8f76574e2185b5b502e186d15e4b553ad0912da0`のCI（run `37802721957`、success、artifact ID
    `11561402977`）のJARは、pulseで試したJARとbytesまで同じ（282,260 bytes、SHA-256
    `60ca6e17fb89ed8474e2341d710c23ab62f4ddfd366c49afc1d233f6526c3ef7`、ZIP entryの内容・属性・順序も一致）。宣言もbytesが同じ。
    そこで`bd1ce15`での1.21.11と26.2のpulseと通常再起動の観測を引き継いだ（新しい実行はしていない）。版ごとのrecordは、root
    の`source_commit`をcandidateの`8f76574`、`observations`を観測時の`bd1ce15`のままとし、`observation_reuse`に引き継ぎの根拠を
    書いた。manifest v2（`minecraft_compatibility`と2件のPASS）を作り、固定schema、共有fixture 85件、Pythonとtoolingの
    referenceで検証してPASS。tagとReleaseはまだ
  - Scratch candidate：`agent/b10-scratch-local@c717d0c2ed9b045b8c3bb925b0e1fcd8ee33010b`のCI（run `37808012407`、success、artifact
    ID `11563852835`、外側ZIPの`sha256:75b1df3df6d659514ee6eb3a2913a7d9bf6e062a449316c352e9a59078a89aea`）で3つのZIPを固定した
    （全て`working_tree_dirty:false`）：
    - `mc-remote-scratch-local-2320.0.0b10-windows-x64.zip` 260,361,934 bytes、`08340c801c1196c30a1227a7e495feb32131a95e4816ffbb29278557cadab9c1`
    - `mc-remote-scratch-local-2320.0.0b10-macos-arm64.zip` 264,713,598 bytes、`60d69479079eb5f7b7022547d417abc5dc31b237eb12766354885e4db53e6908`
    - `mc-remote-scratch-local-2320.0.0b10-linux-x64.zip` 269,950,028 bytes、`245d83aeab8f6a10bc3703547e0f897b3e82a8c9152c1a131378454f0debdf8b`
    手元の対象tests 687件PASS。CIでLinuxのZIPを日本語と空白を含むpathに展開し、模擬peerとの往復まで確かめた（実際の
    Minecraft、ペアリング、OSのダウンロード警告は未確認）。ライセンスは最終のCI入力130件（runtime 26、buildのみ104）を
    分類し、runtimeの26件は本文とnoticeを補った。未確定が1件：`microee 0.0.6`の原表記は「BSD」で、条項数の分かる原本文が
    見つからない（BSD-3-Clauseの標準本文を参考として収め、ライセンスを読み替えたとはしていない）
- 次の操作（2026-10-09、human owner「案A、ライセンスそのままで」）:
  - 3つのOSの人間参加試験（live-human）を、上の固定した3つのZIPとMcRemote candidateのJARで行う（実施票は
    `00-hub/b10-gate-live-test-instructions_ja.md`）。取得はGitHub Actionsの
    run `37808012407`のArtifactsから各PCのブラウザで落とし、中の該当ZIPを取り出して、SHA-256を照合してから始める。外側の
    artifactから取り出す一手間は本番と違うので、公開した後にReleaseのassetで初回の警告だけ短く見直す
  - `microee 0.0.6`は、原表記の「BSD」と参考として収めたBSD-3-Clauseの標準本文をnoticeに明記したまま出す（置き換えない）
- 初回のlive-human（2026-10-09、human owner。正式なrecordはまだ）:
  - Windows 11、Paper 1.21.11：ランチャーは警告なく起動。ペアリングのcodeが出て承認されるが、Scratchの接続が完了しない。
    serverのlogは、snapshotとauthority manifestが無いので新しいcredential domainを作り始め、途中でfail closedして
    `UNHEALTHY`。認証OFFにすると接続でき、hello worldも通った（認証ONの試験の成功には数えない）。実際に使ったJARの
    SHA-256、OSとPaperの正確な版、Smart App Controlの状態は採れていない
  - macOS（Apple Silicon）、Minecraft 1.21.11：最初にLinux用のZIPのNodeを実行して失敗（OSの取り違え）。macOS用では警告なく
    起動し、ペアリングに成功、`Hello, Minecraft!`まで通った。版やhashは採れていない
  - Windowsとmacの両方で、独立WireScopeへのリンクが出ない。Scratch担当の静的点検で、3つのZIPのどれにもWireScopeが入って
    おらず、`wirescope_url`も無いと確認（`2026-10-07-04`で中身にWireScopeを書いていなかった抜け）
  - Windowsの原因候補（McRemote担当の静的点検、`McRemote/handoff-materials/2026-10-09-b10-windows-credential-investigation/`）：
    credential storeの`forceDirectory`が`FileChannel.open(directory, READ)`でdirectoryを開いて同期する処理が、Windowsでは
    できない（directoryを開くのに要るflagをJavaが付けない）。初回起動でauthorityのdirectoryを作った直後、その親の同期で
    止まる。logとは整合するが、Windows実機のstack traceはまだ無い。この処理はsnapshotの書き込み、authorityのmanifest、
    revokeのtombstoneにも使うので、初回起動だけを通しても直らない。platform-design §9.3（directoryの同期をrevokeの確定点
    とする）と§9.4（永続化してから成功を返す）があるので、Windowsで同期を飛ばす・例外を握りつぶすのは契約違反になる
  - Windowsの原因の確定（2026-10-09、human ownerがWindows 11で診断。Microsoft Build of OpenJDK `21.0.12.1+1-LTS`、実際に使った
    JARはcandidateと同じ`60ca6e17fb89ed8474e2341d710c23ab62f4ddfd366c49afc1d233f6526c3ef7`）：`DirectoryForceProbe`
    （`14-evidence/artifacts/2026-10-09-b10-live/mcremote/DirectoryForceProbe.java`、SHA-256
    `4d9c9abda5059ac73f1b85b22a4bec0dbff9058cf74b1db01c0d783563c2302c`）が、`stage=open-directory-read`で
    `java.nio.file.AccessDeniedException`（`WindowsFileSystemProvider.newFileChannel`）になった。Windowsでは
    `FileChannel.open(directory, READ)`でdirectoryを開けず、静的点検の原因候補のとおり
- 次の操作（2026-10-09、human owner「はい」）:
  1. human owner：Windowsで診断（`00-hub/b10-gate-live-test-instructions_ja.md`の「Windowsの診断」）を実行し、原因を確かめる
  2. McRemote：Windowsでの永続化の方式の案を出す（§9.3と§9.4を満たす方法。Windows固有の永続化の手段か、§9.4が許す別の
     backend）。あわせて、失敗した操作名、例外の型、cause chainを起動logに出す（credentialの値は出さない）。案をcoordinatorが
     §9と突き合わせ、human ownerが決める。Windowsの問題はb10の範囲に入れる（認証ONは実施の条件）
  3. Scratch：独立WireScopeを同梱した新しいcandidateを作る（`2026-10-09-01`）
  4. 3つのOSの試験は、McRemoteとScratchの新しいcandidateがそろってからやり直す。初回の観測は新しいcandidateに引き継がず、
     問題を見つけた記録として残す。実施票は2段の取得、ランチャーの場所、JARの取得先、始める前に採る項目を足して直した
- Windowsの永続化の方式（2026-10-09、`2026-10-09-02`）：McRemoteの比較票（ESE、SQLite、Win32のfile API）を§9.3・§9.4と突き合わせ、
  human ownerがWindowsに限るSQLiteのbackendを選んだ（platform-design §9.4の追記）。Xerial SQLite JDBCをJARに同梱し、Windowsの
  旧fileは読まず、移行も退避もしない。CIのWindows runner（Java 21と25）で、commitの前後で子JVMを止める試験まで行い、そのあと
  Windows 11の実機で認証ONの接続、再起動、revokeを確かめる。電源を落とす試験はしない
- 進捗（2026-10-09）：Scratch `agent/b10-scratch-local@ec29372dadac9c51b2812c746e72032d48d987b6`のCI（run `37933218014`、
  artifact ID `11616819485`、外側`sha256:f747f3b537b060aacfa24bbcdbc1e42575169d7cd11b5d3219fdb6a7c0767159`）で、独立WireScopeを
  同梱した3つのZIPを作った（Windows `f9d09ee84eb8cc54324c6b9d83dc3ab9371d7592ec0535346cf527d3db931a77`、macOS
  `16e20e5b2ecbfe1a7070d18f3700739bf2d4d567920347398e7ff82d1a40edc0`、Linux
  `3717f4dd55c0996c8e35ce121f293b06ed78e1a1c1bd7e4dad8c1a297fc186fc`）。固定済みの共通WireScope（`da3da0b6…31ad`）をそのまま
  同梱し、別のloopbackのport（8603）で配信する。CIのLinuxの試験で、日本語と空白を含むpathでの起動とWireScopeの配信まで
  確かめた。3つのOSの試験は、McRemoteのWindowsの修正版がそろってから行う
- 進捗（2026-10-09）：McRemote `main@61ba5398a61c4f545b1ff780adf2dc3cad429f46`でWindowsに限るSQLiteのbackendを実装した（担当報告。
  remoteのmainの一致はcoordinatorが確認）。CI run `37943254478`（3 OS × Java 21／25、全job success）、artifact ID `11622727242`。
  JARは12,320,559 bytes、SHA-256 `9902507a3b3f92459da1dbcf9621059425de8966a50289c080aee14a0f9ed7d2`（Xerial SQLite JDBCとそのnative
  library、ライセンスを同梱。手元のfileでcoordinatorがSHA-256を照合）。宣言は不変（`a202a11a…ca26`）。旧JARのpulseは引き継がず、
  新しいJARでPaper 1.21.11 build 130（Java 21）と26.2 build 132（Java 25）のpulseと通常再起動を認証ONでやり直してPASS。
  manifest v2の検証もPASS。Windowsは既定で`credential-store/snapshot.json.sqlite`と`credential-revocations-sqlite/authority.sqlite`を
  使い、旧JSONは読まない。Windows 11の実機での確認はまだ
- 次の操作（2026-10-09）：実施票`00-hub/b10-gate-live-test-instructions_ja.md`の「使うもの」をScratch `ec29372`とMcRemote
  `61ba539`のcandidateに差し替えた。human ownerが3つのOSで試験をやり直す。Windowsでは、サーバーの通常の再起動の後に
  ペアリングし直さずに再接続できるか（認証情報が保存されているか）を確かめる。revokeは実機では行わず、CIのWindows
  runnerの結果に任せる（revokeに特有の論理はCIで確かめ、実機の環境の影響はペアリングと再起動で同じDBの書き込みと読み直しを
  通るので見える）。Minecraftサーバーのフォルダは、OneDriveなどのクラウド同期の対象に置かない（human owner 2026-10-09「同期
  対象にすべきではない」。試験のWindowsのサーバーも同期の対象ではない）。McRemote READMEのWindowsの保存先の説明に、この
  注意を1行足すようMcRemoteへ依頼する
- Windowsの実機（2026-10-10、human owner、McRemote `61ba539`）：認証ONで動作した。途中、Windowsセキュリティの「スマートアプリ
  コントロール」と「メモリ整合性」をオフからオンへ変えたとき、一度認証できなくなった。その後は両方オンでも動き、原因は分からない
  （hub NOTES 2026-10-10のpark）
- 依存の方式の見直し（2026-10-10、`2026-10-10-01`）：human ownerの指摘でPaperが同梱するSQLiteを調べ、Windows実機の比較でPaper版
  3.49.1.0もJava 21／25でロードとJNIの初期化に成功した。SQLite JDBCはPaperが提供するものを使い（Xerialの同梱をやめる）、保存の
  方式を全OSでSQLiteに揃える。旧fileのtokenは引き継がない（公開の利用者はsession tokenしか持たない）。McRemoteが再実装して新しい
  candidateを作り、b10のまま進める（b11へ送らない）
- 次の操作（2026-10-10）：
  - McRemote：`2026-10-10-01`のとおり再実装する。Paperのdriverを実際に使っていること（classの出所とengineの版）を確かめられる
    ようにし、JARに`org/sqlite`のclassやnative resourceが残らないことを確かめる。起動・停止・再初期化で同じDBへの接続が重ならない
    ことを試験する。Linux、macOS、Windowsで、fileしか無い環境での新しいdomainの初期化と、SQLiteのDBがある環境での継続を
    確かめる。CIで新しいcandidateを作り、Paper 1.21.11 build 130（Java 21）と26.2 build 132（Java 25）のpulseと通常の再起動を
    やり直し、使ったSQLiteの出所と版を返す。manifest v2を作り直す
  - 3つのOSの試験は、McRemoteの新しいcandidateがそろってから、Scratch `ec29372`と組み合わせてやり直す。Windowsは通常の起動、
    ペアリング、サーバーの再起動の後の再接続を確かめる。実機のrevokeは引き続きCIに任せる
- 進捗（2026-10-10）：McRemote `main@56af9389d1a688ed5ba88df7512b008499d75d7d`で`2026-10-10-01`を実装した（担当報告。remoteの
  mainの一致とJARのSHA-256はcoordinatorが確認）。CI run `38033919529`（全job success）、artifact ID `11663343578`。JARは
  315,352 bytes、SHA-256 `bed7508603d849d92b37ff38ee6e6bba29b65ff503ec3fb4a12f2298ce07ada1`で、`org/sqlite`のclassとnative
  resourceは0件（coordinatorも確認）。宣言は不変。両方のPaper（1.21.11 build 130とJava 21、26.2 build 132とJava 25）で、Paperの
  `sqlite-jdbc-3.49.1.0.jar`（engine 3.49.1）を使い、認証ONでpulseと通常の再起動がPASS。同じDBへの接続は、DBのpathごとの
  lockで接続を開く前からcloseまで重ならないようにした。旧candidate（Xerial 3.53.4）で作ったSQLiteのDBとsessionを、新しい
  candidateがPaperの3.49.1で続けて使えることも確かめた。manifest v2を作り直して検証しPASS。READMEにSQLiteの説明、
  再ペアリング、クラウド同期の注意を入れた。実施票のMcRemoteの欄を差し替えた。3つのOSの試験はこれとScratch `ec29372`で行う
- 3つのOSの試験（2026-10-11〜12、Scratch `ec29372`とMcRemote `56af938`、record
  `14-evidence/records/2026-10-12-b10-scratch-local-3os-live-human_ja.md`）：動作はPASS。ただし実施票はdogfoodingの視点を欠き
  （ターミナルからの起動、CIの一括artifactからの取得）、ランチャーの体験は「OSSの利用者向けには遠い」（human owner）。体験の
  目標と検証の範囲を`2026-10-12-01`で、Javaの管理を`2026-10-12-02`で決めた
- 決定（2026-10-13）：呼び名をScratch LANパッケージ、ZIPを`mc-remote-scratch-LAN-<version>-<os>-<arch>.zip`に改めた
  （`2026-10-13-02`）。置き場所（`2026-10-13-03`）と取得から更新までの設計は`13-scratch-client/scratch-lan-package-design_ja.md`。
  b10は各releaseをGitHubのpre-releaseで作って試し、通れば公開、止まればb11（`2026-10-13-05`）。release manifest v2の
  role名`scratch-local`は機械用の識別子なので、変えるかはScratch担当とtooling担当に聞く
- 次の操作（2026-10-13）：
  - Scratch：次のcandidateに、Scratch LANパッケージの設計（名前、置き場所、最上位のもの、設定画面、`はじめに.html`）、
    拡張機能のカードのPNG化、カタログピッカーの説明の見直し、Windowsのネットワークを「プライベート」にする案内を入れ、
    pre-releaseのb10として出す
  - McRemote：26.2から26.3への静的点検（コードの変更の要否）。対応版の一覧を1.21.11と26.3にしたcandidateを作り、
    同じJARで両方のpulseを通す（`2026-10-13-07`）
  - coordinator：Scratch LANパッケージの設計 §8に沿って実施票を作り直し、human ownerが3 OSでやり直す（Minecraftサーバーは
    1.21.11と26.3）
  - サーバーの再起動の後に接続の表示が残る問題（hub NOTES）：「b10はこのまま、初回stableの後に考える」は中間判断で、
    見直し中。方向は利用者の操作なしに復帰すること。体験の仕様を先に決める（human owner 2026-10-12）
- 進捗（2026-10-13、McRemote、`2026-10-13-07`）：静的点検で、26.3（STABLE build 178）のAPIに対して全main sourceのcompileが通り、
  コードの変更は要らないと判断した（`ParticleBuilder.extra(double)`と`Sound.getKey()`に削除予定の非推奨警告。将来版への対応は
  McRemoteが追う）。McRemote `main@17bcf2645c112133935bc9d993d4fdd4669ceb98`で対応版の一覧を`["1.21.11", "26.3"]`にした（remoteの
  mainの一致はcoordinatorが確認）。CI run `38347345527`（全7 job success）、artifact ID `11789398049`。JARは315,352 bytes、SHA-256
  `96ddf09f765a77811740d5c62f3787f7a87c8be6cd7247d345f6dfe9e93512a4`（coordinatorも照合）。旧`bed7508…`との差は
  `minecraft-targets.json`と`config.yml`だけ。同じJARで、Paper 1.21.11 build 130（Java 21）と26.3 STABLE build 178（Java 25）の
  pulseと通常の再起動を認証ONでやり直し、全項目PASS。manifest v2は1,761 bytes、SHA-256
  `508a34b9ea29357105e6fcc124a7ab0c0eba8ec9fa258eee52bb196222856627`でPASS。READMEにサーバーのフォルダーごとのmiseとJavaの案内を
  入れた。helloは同梱の宣言を使い、configの旧値は比較とwarningだけに使うことを実地で確かめた（hub NOTES 2026-09-28のparkを
  閉じた）。返却packetはMcRemote `handoff-materials/2026-10-13-b10-paper263/`。未検証：pre-releaseのassetからの3 OSの人間試験、
  Windows／macOSでの26.3のPaperの起動、実playerのevent callback
- 決定（2026-10-13、human owner「McRemote b10とする」）：上のcandidateをb10のMcRemoteとして採用する。`56af938`と26.2の試験は
  b10の根拠にしない。McRemoteのpre-releaseは、Scratchのcandidateがそろってから一緒に作る。箱庭サーバーの版とホームページの
  箱庭の記述は検証次第で、今は変えない
- 進捗（2026-10-13〜14、Scratch、pre-releaseを使わない試験）：`ec29372`に未commitの変更を載せた試作ZIP（どれも
  `working_tree_dirty:true`で、正式candidateではない）を、一時的なLANのページから取得してhuman ownerが試した（記録は
  scratch-editor `mc-remote/local/PREFLIGHT_3OS_ja.md`、`LAN_EXPERIENCE_DESIGN_ja.md` §15、packet
  `handoff-materials/2026-10-14-b10-quickstart-source/`）。Minecraftサーバーは26.3 build 180（試験を始めたときの最新は
  179、途中で180が出た）
  - Windows 11：起動のたびにファイルマネージャーが2回開き設定画面が開かない問題を直し、設定画面とScratchが開いた。
    ペアリング、チャット、ブラウザ保存、Scratchとランチャーとサーバーの再起動の後の再接続も通った。署名の無い
    `start-mc-remote.cmd`のダブルクリックはSmart App Controlに止められる（`2026-10-14-01`）。配信のときにZIPへ長い別名を
    付けたら、展開先のフォルダー名の長さでWindowsが警告を出した（長いパスを許すWindowsの設定でも消えない）。ZIPの通常の
    名前なら起きない見込みで、配る名前に試験用の接尾辞を付けない
  - macOS：初回は「このまま開く」と管理者の認証、2回目からダブルクリックで起動。ペアリング、チャット、再接続が通った
  - Ubuntu：`.sh`のダブルクリックはテキストエディターが開き、右クリックの「プログラムとして実行」で起動した。設定の
    保存とScratchを開く操作を分け（「流れが良くなった」、human owner）、WireScope miniを自動で開くようにした。Scratchが
    別のタブで開いている間は接続先を変えられない理由を設定画面に出す。保存済みのtokenで接続したので、ペアリング待ちの
    画面はまだ見ていない
  - 公開の配布からのダウンロードで出るOSの警告は、まだ見ていない（pre-releaseで見る）
- 決定（2026-10-14）：
  - `.sb3`のドロップ読み込み（scratch-editor packet `2026-10-13-sb3-drop-browser-save`。今の作品をブラウザに保存してから
    切り替え、失敗したら今の作品を残す）をb10に入れる（human owner「入れる」）。storage design §8
  - LANパッケージは当面、署名と公証をしない。Windowsは、展開の前にZIPのプロパティで「許可する」にチェックしてから
    ダブルクリックで起動する経路を主に案内し、ターミナルも案内する（`2026-10-14-01`）。human ownerが2026-10-14に、
    ブラウザで取得した試作ZIP（276,292,480 bytes）で、Smart App Controlをオンのまま、チェックせずに展開すると
    ダブルクリックが警告で止まり、チェックしてから展開すると問題なく起動することを確かめた。b10の実施票のWindowsはこの経路で行う。チェックは展開の前の操作なので、
    ZIPの中の`はじめに.html`では間に合わない。取得する場所（Releaseの本文、rc1までに作るホームページの取得の入口）に置く。Releaseにはプロパティの画面の画像を
    添付してよい（human owner）
  - ホームページの画像（`scratch-MC-connect.png`は旧表示「ペアリン…」、`scratch-stack.png`は「接続する」をスタックに
    入れている）は、human ownerが作り直す
- 次の操作（2026-10-14）：
  - Scratch：作業ツリーをcommitし、CIでb10のcandidateを作る。中身はScratch LANパッケージの設計、`.sb3`のドロップ読み込み、
    設定画面の改善、Windowsのブラウザの起動の修正、ライセンスの本文の短いパス、拡張機能のカードのPNG化、カタログ
    ピッカーの説明、Windowsのネットワークを「プライベート」にする案内。返すものは、source commit、CI run、ZIP 3つ
    （`mc-remote-scratch-LAN-2320.0.0b10-{windows-x64,macos-arm64,linux-x64}.zip`）のbytesとSHA-256（全桁）、manifest v2、
    ライセンスの一覧の更新。あわせて、manifestのrole名`scratch-local`を変えるか、File System Accessの書き出し
    （`2026-10-13-04`）がb10に入るか（入るなら対応するブラウザと、対応しないときの案内）
  - coordinator：Scratchのcandidateがそろったら、McRemote（`17bcf26`）とScratchにpre-release `v2320.0.0b10`の作成を頼み、
    assetのSHA-256をcandidateと照合する。実施票をLANの設計 §8で作り直す（取得はpre-releaseのReleaseのページから。
    1.21.11と26.3の両方をどこかの試験で使う）
- 進捗（2026-10-14、Scratch candidate）：`agent/b10-scratch-local@0809eb5e49e4b83c17a4e91b435d151b9d1b0655`（remoteの一致は
  coordinatorが確認）。CI run `38495047680`（success）、artifact ID `11862469927`、外側
  `sha256:6576a64d75f7eb46f2245ea5d38b336e18388131c79b0db869e693edc3a1fb23`。ZIP 3つ（すべて`working_tree_dirty:false`）：
  - `mc-remote-scratch-LAN-2320.0.0b10-windows-x64.zip` 261,590,008 bytes、`00e73b71d63859f088595257abdec7ce204a09282d79f26daa8d851e0f4af1e8`
  - `mc-remote-scratch-LAN-2320.0.0b10-macos-arm64.zip` 265,941,672 bytes、`edcc757b931d8b89fc18487ee385c20d9ecbdc398b7f34f017e2137fe26c12d2`
  - `mc-remote-scratch-LAN-2320.0.0b10-linux-x64.zip` 271,197,726 bytes、`b69e5b1118dba284604c217b0f3b06ea40b9876014166461705fdc400f647526`
  `candidate-manifest.json` 2,676 bytes、`02d82f0cfabfa7caa5120f53c19c811ad7a913132dda2a5add9ed97c67a3b923`。固定のBridgeとWireScopeは
  tooling `dc1ab834183e29f2eb03059b07e99d2b463776ee`のまま（WireScope ZIP `da3da0b6cf4d05265bc0c11abaa4913208c7cfc3600b0c3e78c93a356fc431ad`）。
  ライセンスは配布物の`data/licenses/review.json`の130件（runtime 26、buildのみ104）が正で、`microee 0.0.6`は2026-10-09の
  「案A」のまま。tests：GUI unit 535、Scratch Local Node 22とPython 11、manifest v2の共有fixture 93など、全てPASS。CIで
  LinuxのZIPの同梱Nodeの起動とBridgeの往復まで確かめた。公開用のmanifest v2はRelease作成後に公開workflowが作る
  （事前生成した版は予告値でない）。返却packetはscratch-editor `handoff-materials/2026-10-14-b10-candidate/`。
  未確認：このZIPでの3 OSの取得から接続まで、ペアリング待ちの画面、配布ZIPでの`.sb3`のドロップ
  - 公開の前に要ること（Scratch担当）：b10の公開workflowは作業branchで変えたので、`develop`を`0809eb5`へfast-forwardで
    統合する。repository variablesに固定candidateのartifact IDとdigestを入れる（`release`イベントには入力が来ないため）
  - Scratch担当の答え：manifestのrole名は`scratch-local`のまま（Scratchのproducerとstackのconsumerが実装済みで、変えるには
    両者とrelease contractの更新が要る）。File System Accessの書き出し（`2026-10-13-04`）はb10に入れず、初回stableの後の
    候補（ブラウザ保存とファイルのダウンロードのまま）
- 決定（2026-10-14、human owner）：File System Accessの書き出しはb10に入れない（rc1でも足さないので、初回stableは
  ブラウザ保存とファイルのダウンロードのまま）。role名は`scratch-local`のまま。pre-releaseを作ってよい。ScratchのRelease
  本文はhuman ownerが編集した`handoff-materials/2026-10-14-b10-candidate/materials/RELEASE_NOTES_DRAFT_ja.md`（SHA-256
  `90f8957f81ce73136a7b1cb87338985f5033ee3c944f041e1b6bb0c4c6a83f2e`）を使う。Windowsのターミナルの起動はGit Bashのほか
  PowerShellも案内する。human ownerがPowerShell 5.1と7.6.7で確かめた（2026-10-14）
- 方針（2026-10-14、human owner）：実施票（`00-hub/b10-gate-live-test-instructions_ja.md`）を作り直した。結果に分類を
  設けず、判断は結果から行う。b10の最終の試作でかなり改善したが、流れにはまだ改善の余地がある。b10は多少緩くても通す。
  ホームページからの案内と文言はrcからstableにかけて改善し、コードが変わる改善は初回stableの後にまとめて実装する
  （human owner「stable後にまとめて実装」）。これらの準備は
  ケータリングのPCにも有効な部分が多いので、併せて進める。文言はすぐにドリフトするので、意味のない説明や筋の通らない
  理屈を混ぜない
- 進捗（2026-10-14、Scratch pre-release）：<https://github.com/Naohiro2g/scratch-editor/releases/tag/v2320.0.0b10>。tagは
  `0809eb5e49e4b83c17a4e91b435d151b9d1b0655`、`develop`も同じcommitへfast-forward。`prerelease=true`、latestにしていない。本文は
  human ownerが編集した案（作成後に冒頭の重複のtitleを消した）。公開workflow run `38525643511`（success）。asset 7つのbytesと
  SHA-256をcoordinatorがGitHub APIで照合し、3つのZIPはcandidateの値と一致（返却packet scratch-editor
  `handoff-materials/2026-10-14-b10-prerelease/`）：
  - `manifest.json`（v2）2,105 bytes、`7c90c4b0041447f132a1da4bb20bdbdd259eed8a4023d79993f4976295708741`
  - `wirescope-app.zip` 83,854 bytes、`da3da0b6cf4d05265bc0c11abaa4913208c7cfc3600b0c3e78c93a356fc431ad`、
    `wirescope-app.manifest.json` 2,339 bytes、`c654f7d1f0be2773d6737e889279b2587317088717f162b082c82be9cff910d7`、
    `contracts.tar.gz` 1,908 bytes、`48948ba47d55409f02a8ff8e0d44021b07859e11ffa5ca0f8598e6ef06082390`
  - Scratch OCI `ghcr.io/naohiro2g/mc-remote-scratch:v2320.0.0b10`、`sha256:1c7bccb32444e7263841ce87add0547cf798f95df2b47971b9be78db847d3be5`。
    Bridge OCIは固定の`sha256:5828304c9bb1d60df8672f9189f503790050e09358bd375f39e4d59d190eb84f`
  - Windowsの「許可する」の画像はhuman ownerが添付する（まだ無い）。2026-10-17：本文に添付済みを確認
- 進捗（2026-10-14、McRemote pre-release）：<https://github.com/Naohiro2g/McRemote/releases/tag/v2320.0.0b10>。tag（annotated）は
  `17bcf2645c112133935bc9d993d4fdd4669ceb98`を指す。`prerelease=true`、latestは`v1.21.8-1.4.0`のまま。tagのCI run `38525157673`の
  4 fileはcandidateと同じbytesで、公開workflow run `38528358810`（success）は作り直さずに載せた。asset 5つのbytesとSHA-256を
  coordinatorがGitHub APIで照合（返却packet McRemote `handoff-materials/2026-10-14-b10-prerelease/`）：JAR 315,352 bytes、
  `96ddf09f765a77811740d5c62f3787f7a87c8be6cd7247d345f6dfe9e93512a4`。`manifest.json` 1,761 bytes、
  `508a34b9ea29357105e6fcc124a7ab0c0eba8ec9fa258eee52bb196222856627`。`minecraft-targets.json` 126 bytes、
  `8e830732decd6bcde13f91eb6c071d062ba6993342a7edb52e6ea543b9e0c361`。版ごとのrecord（1.21.11は
  `c79ca8e667f46b0df4f6703ce3173c40741e9c37427e4de7908cc396390674f9`、26.3は
  `e07fd1513f731d587302621b95234fb135fa95553ca87111829bcda3618b1754`）
- 次の操作（2026-10-14）：human ownerが実施票で3つのOSを試す。pre-releaseの解除とshared deployは、その結果の後に別に頼む
- 進捗（2026-10-14〜17、3 OS）：pre-releaseのassetで、Windows（Smart App Controlオン、「許可する」→ ダブルクリック）、macOS
  （「このまま開く」）、Ubuntu（「プログラムとして実行」）の取得、初回起動、設定画面、1台構成、ペアリング待ちの画面、
  保存・再開、LAN構成（Mac → Ubuntuの1.21.11、Windows → macOSの26.3）が通った。Paperは1.21.11 build 132と26.3 build 181、194、
  200。見つかったことは14件（`14-evidence/records/2026-10-17-b10-prerelease-3os-live-human_ja.md`）。実施票7.3の「翌日、
  ペアリングし直さずに接続できるか」はsession tokenの約2時間の失効と食い違っていた（coordinatorの誤り。翌日はペアリングし直す
  のが設計どおり）
- 決定（2026-10-17、human owner）：b10は合格（`2026-10-13-05`の「通れば」）。翌日に誘導なしで始める回は、今回の改善点を直せば
  合格の見込みとし、b10とrc1を使う中でフィードバックを得る
- 決定（2026-10-17、human owner）：pre-releaseの印は外さない。今は特殊なbootstrapの期間で、ベータの版をpre-releaseの状態で出す
  （versioning §10.9、b4〜b9も`prerelease=true`）。b10の公開は2026-10-14に作ったpre-releaseのままとする。`2026-10-13-05`の
  「印を外して公開」はこれに合わせて読む（coordinatorは前から外す前提で話していたが、human ownerは「まだ」と考えていた）
- 確認（2026-10-17、coordinatorがGitHub APIで照合）：McRemote `main`と`v2320.0.0b10`のtag targetは同じ
  `17bcf2645c112133935bc9d993d4fdd4669ceb98`、Scratch `develop`とtag targetは同じ`0809eb5e49e4b83c17a4e91b435d151b9d1b0655`。
  どちらも`prerelease=true`、`draft=false`。ScratchのRelease本文の冒頭にWindowsの「許可する」の画像がある（human ownerが添付）
- 方針（2026-10-17、human owner）：shared deployはリリースの作業を終えてから行う。VPSベータのMinecraftの版はhuman ownerが
  調査中（Paper 26.3はまだ若く、他の勧めるプラグインの対応を調べている。逆に1.21.11とJava 21の対応を外したものもある。
  DirectionHUDがその例で、McRemoteに取り込みたい動機もそこにある）。rc1、latest、その後で、サーバーの使い分けも変わる
- 次の操作（2026-10-17）：McRemoteとScratchにb10の`handoff-materials`の分類を頼む（`00-hub/b10-gate-close-instructions_ja.md`）。
  返ってきたら、gateを閉じるときのparkの確認（`2026-09-30-09`）をしてcloseをhuman ownerに諮る。その後にshared deployとrc1
- 進捗（2026-10-17、close分類）：両担当がknowledge `91e7f4e`を読んで返した（McRemote `handoff-materials/2026-10-17-b10-close/`、
  Scratch `handoff-materials/2026-10-17-b10-close-inventory/`）。①はScratch 79 file、McRemote 20 fileで、coordinatorがbytesと
  SHA-256で照合して`14-evidence/artifacts/2026-10-17-b10-gate-close/`へ収容した（`14-evidence/records/2026-10-17-b10-gate-close_ja.md`）。
  human ownerの指示で、設計とアイデアの文書は遅延削除（Scratchは該当のdirectoryを②、McRemoteは③のMarkdown 57件を保護）。
  Scratchは2026-10-12のparkへの⑥〜⑪の追記が元の票と両立すると返し、WireScope miniの層別の診断の案が未収容と返した（parkへ追記）
- gateを閉じるときのpark確認（`2026-09-30-09`、2026-10-17、human owner同意）：tick分割のparkを閉じた（b10で実装と確認）。ホームページの
  2つのルートは再開の条件が来たので2026-10-18に着手する（rc1までにLANの入口）。Smart App Controlの切り替えのparkへ、b10の試験で
  SACオンのまま認証できた観察を足した。auto modeがpushを止めたparkは、b10のclose分類の着地のpush（`6e9e14d`、evidence 99 file）が
  止まらずに通ったので閉じた
- close（2026-10-17、human ownerの判断）：**b10 gateをCLOSEDとする**。残り：shared deploy（VPSベータのMinecraftの版をhuman ownerが
  決めてから）、ホームページ（releasesの記述、LANの入口）、rc1 gateを開くこと
- Backstageのclose分類（2026-10-19受領、`2026-10-18-01`で管轄に戻したための後追い）：b10のclose依頼の宛先にBackstageが入っていなかったので、
  Backstage担当がcloseの手順に沿って後から分類した（返却票はBackstage `handoff-receipts/2026-10-18-b9-b10-close-return_ja.md`、main `e3838bc`、
  4,290 bytes、`e5c86d7ec8ddfa59b47d468c1d41f825b8b845d45357381fb1de87dfb6d85feb`。knowledge `3f80b05`を読んだ。b9とb10の分をまとめた1通）。
  ①は無い。返却票はcoordinatorがbackstageを直接読まず、human ownerが渡した要約で受けた（`2026-09-03-03`）。管理端末の
  `~/.local/share/mc-remote/`のBackstage管理外の10件、park確認の候補6件、Stackの分の分類は、rc1の節で扱う

## 2026-10-04 b9横断release gate（CLOSED）

- gate coordinator: knowledge担当session（Claude Code）。人間による明示handoffなしに他担当へ移さない
- human release owner: プロジェクトオーナー
- current phase: **CLOSED**（2026-10-06、human ownerの判断）
- 目標日: 2026-10-10 release（`2026-09-29-02`）
- release mode: 軽量mode（release運用と責務分担 §14、`2026-08-28-02`）。移管はconsumerの取得経路とrelease workflowを
  変えるので、その部分は§14の但し書きにより検証を強める
- contract: protocol `23.2.0`のまま、artifact `2320.0.0b9`（`2026-09-30-03`）。APIは変えない
  - b9の範囲: `2026-09-30-03`（API freeze、移管、PyPI登録）
  - freeze前の契約2件: `2026-10-03-01`（id付き`chat.post`の成功resultは`null`）、`2026-10-03-02`（知らないevent typeで
    `events.poll`を失敗させない）
  - 移管: `2026-09-13-02`（b8後へ送った）、`2026-09-30-04`（Java以外のconsumerで行い、Javaは初回stable後に再検証）、
    移管計画、人間向け固定文
  - PyPI: `2026-09-26-03`（機構モード soak→mature）、`2026-09-29-02`（Windowsの検証を受けてmature判定をしてから登録）、
    versioning-design §10.9の遷移ゲート①〜④
  - API一覧: `2026-09-30-05`（公開releaseだけ、knowledgeが持つ）
  - gate開閉時のpark確認: `2026-09-30-09`
- 基準set: b8（McRemote `v1.21.11-2320.0.0b8`、Python `v2320.0.0b8`、Scratch `v2320.0.0b8`）
- 参加component:
  - McRemote: 契約2件のうち`chat.post`のresult、JARのunix権限bitの固定（hub NOTES 2026-10-03）、移管後のfixtureの取得経路
  - Python client: PyPIへの登録（TestPyPIでの予行とmature判定の材料）、知らないevent typeの扱い、移管後のfixtureと
    同梱WireScopeの取得経路
  - Scratch editor（Bridge・WireScope同梱）: 移管の現ownerとして調査と実施、知らないevent typeの扱い（Scratch、WireScope）、
    WireScopeの列幅（`agent/b8-compatibility@01cdb0b`、b9で出す）、pickerのalias検索
  - 不参加: Java（`2026-09-30-04`。契約2件には自分で追従し、gateの条件にしない）。Stackはdeploymentで関わる
    （human ownerの直接管理、2026-10-01）
- 変更範囲（change cone）:
  - 移管: Protocol projection、shared fixture、WireScope、Bridgeのowner → 各consumerの取得経路、owner test、CI、
    release workflowとmanifest、Pythonの同梱WireScope、Stackの収集の入口
  - 契約2件 → McRemoteの`chat.post`、各clientのpoll、shared fixtureのcase
  - Pythonの公開チャンネル → TestPyPI／PyPIへのpublish workflow、exact-pinの手順
  - McRemoteのJARの作り方 → JARのdigest（中身は変えない）
- required tier: 確認票と移管の作業はTier 2。exact set凍結後にTier 3（移管の前後でfixtureとartifactが同じであることを
  確かめる。代表往復だけlive）
- acceptance:
  1. 移管した後のowner（`minecraft-remote-tooling`）が、b8時点のfixture 12件（移管計画の「b8時点の起点」）をbyte一致で再現する
  2. McRemote、Python、Scratchが、新しいownerと取得経路からfixtureを取ってconsumer testを通す。Scratch側に編集できる
     owner copyを残さない（hybridを選んだ場合は終了条件を先に決める）
  3. 移管の前に戻せる（rollback先はb8のScratch source `691576f`とfixture一覧）
  4. 契約2件に各componentが適合し、shared fixtureにcaseがある
  5. API freeze: wireの§4コマンド表と§7.3 error表がb8から変わらない（API一覧の`api.json`の差分で確かめる）
  6. Python: TestPyPIで予行し、遷移ゲート①〜④の材料をそろえる。mature判定とPyPI.orgへの登録はhuman ownerが決める
  7. McRemote: 手元とCIのJARのdigestが一致する
  8. 1.21.11での代表往復。live試験の開始時にhelloの`mc_version`を照合し、違えば本体を実行せずFAIL
- 再利用するPASS: b8のlive PASSは、APIを変えないので再利用する。移管と契約2件で変わる箇所だけを取り直す
- 日程（案）: 10/5に確認票の返却 → 10/6に移管のtopologyと範囲を決める → 10/6〜10/8に作業と凍結 → 10/9に実機試験 →
  10/10にrelease。移管が10/10に収まらない見込みになったら、10/6の時点で日程か範囲を相談する
- park確認（`2026-09-30-09`、`tools/list-reopen-conditions.py --release-tied`、2026-10-04）: b9 gateを開くときに再開する
  行を次のように扱う
  - McRemote JARのunix権限bit: b9に入れる（McRemoteへ依頼）
  - freeze前の契約2件: b9に入れる（確認票で聞く）
  - API一覧: 公開版ごとに残すページ、クライアントAPI一覧とのつなぎ方を、b9の公開に合わせて決める
  - public README／sample codeの再編: 各repoの残りを確認票で聞く
  - `2026-08-23-01`のrelease gate方法論の残り（gate manifest）: b9でも作らない案をhuman ownerに示す
  - protocol 22 Scratch block value投影の残り: Scratchの確認票で聞く
  - b8で非blockerにしたもの: サウンドのlearner block（command 2つとoptionsのブロック）とpost-b7のpark 2件はb8に入って公開済み
    （b8の節の凍結とsegment 3）。残るpickerのalias検索と、b7 release後の是正候補のうちb8で終わらなかったものをScratchの確認票で聞く
- 判断を求める事項: API freezeの範囲（wireだけか、Python APIとScratchのブロックも含めるか）。b9に残る学習面の作業
  （pickerのalias検索）には影響しないので、確認票の返却の後に決める
- 確認票の返却（2026-10-04。担当報告、coordinatorはhandoff-materialsの票を読んだだけで照合していない）:
  - McRemote（`main@14cd3b7`、knowledge `71814e4`、48 tests PASS）: id付き`chat.post`は送ったmessageの文字列をresultに
    返している（`2026-10-03-01`に合わない。`null`へ直す）。知らないevent typeはserverに選別がなく、successor fixtureで照合する。
    JARの権限bitは`tasks.jar`に`filePermissions { unix("0644") }`と`dirPermissions { unix("0755") }`を足す案で、umask
    002／022の手元buildとCIのdigestを比べる。共有fixture 4件（direction-lightning、entity-particle、events、sign）は
    `src/test/resources/fixtures/`へのcopyで、公開b8 sourceとbyte一致。取得元を変えるだけならbuildとruntimeは変えない。
    scratch-editorの直接記載はコメント5箇所。b8の後のmainは`14cd3b7`（smoke／player testの既定protocolを`23.2.0`へ）。
    見込みは着手後1〜2作業日、10/6に移管先が決まれば10/8にcandidateを返せる
  - Python（`main@7981031`、knowledge `71814e4`）: 知らないevent typeで`decode_event()`が失敗し、batch全体が落ち、cursorが
    進まず同じeventを取り直し続ける（`2026-10-03-02`に合わない）。省略で直す予定。`chat.post`の`null`は`None`として
    受けられる。共有fixture 6件（Protocol 4、WireScope 2）はcopyでsidecarにprovenance、同梱WireScopeはScratch
    `df34849`から作ったZIP／manifestのvendor。Bridgeは使っていない。PyPI: TestPyPIの固定triggerは動いている。PyPI.org用の
    jobは未実装。遷移ゲート①〜③はb7.post3の記録あり（③のPyPI.org側のowner／2FAは未確認）、④はWindowsが未了。
    human ownerの外部操作は、PyPI.orgの既存project `minecraft-remote-api`の権限と2FAの確認、Trusted Publisherの登録
    （`Naohiro2g`／`minecraft-remote-api`／`release.yml`／environment `pypi`）、GitHub environment `pypi`の保護設定。
    b8の後のmainは`74243d4`（README等を公開状態へ）と`7981031`（PythonクライアントAPI一覧のドラフト）。見込みは1〜2作業日
  - Java（gateの条件にしない、knowledge `06b069a`）: freeze前の契約の棚卸しは完了で、2件のほかに決めることは残っていない。
    2件へは未commitで追従済み。fixture 3件はcopyで、Scratchのpathやrepositoryが変わってもbuildとCIは切れない
  - Scratch（`develop@00c0146`、knowledge `ceba530`）: 知らないevent typeで、Scratch VMはpoll応答を拒否してpollerを止め、
    WireScopeはsnapshot全体を拒否する（`2026-10-03-02`に合わない）。`chat.post`の`null`はScratchが受けられるが、WireScopeは
    `true`なども受けてしまい、mirrorに`ChatPostResult = null`が無い。fixture 12件は公開b8とbyte一致。b7 release後の是正3件は
    すべてb8に入っていた。WireScopeの列幅`01cdb0b`はdevelopに未統合。pickerのalias検索は未実装（名前データの置き場所、
    schema、二段表示はb8で実装済み、読み上げは人間の確認が未了）。b8の後のdevelopは`16887de`（READMEにAPI一覧への
    リンク）と`00c0146`（Scratchブロック一覧のドラフト）。移管は別紙`ASSESSMENT_ja.md`で、共通TypeScript tooling monorepo、
    Bridgeは今の機能のまま共通ownerへ、fixtureは固定Git SHA、WireScopeは固定digestの生成物で取得、を推奨。見込みは契約2件と
    追加fixtureが0.5〜1作業日、monorepoへの移管が2〜4作業日で、10/10は条件付き
- Windows（2026-10-05）: クリーンなWindows 11から、Gitなしでuv、b8のRelease wheel、import、JupyterLabまで成功した
  （human ownerの報告、`14-evidence/records/2026-10-05-python-windows-entry_ja.md`）。遷移ゲート④の材料がそろった。mature判定は
  human owner
- PyPI.orgの準備（2026-10-05）: human ownerが完了を報告した（Python確認票が挙げた、既存projectの権限と2FAの確認、
  Trusted Publisherの登録、GitHub environment `pypi`の保護。coordinatorは照合していない）
- 移管の判断（human owner 2026-10-05）: 共通TypeScript tooling monorepo、Bridgeは今の機能のまま移す、fixtureは固定Git commit、
  WireScopeは固定digestの生成物で取り込む（`2026-10-05-01`）。移管先は`minecraft-remote-protocol`を`minecraft-remote-tooling`へ
  名前を変えて使う（`2026-10-05-02`、McRemote確定搬送票）。「同じ」の判定は次のとおりにする
  - fixture 12件はbyte一致。契約2件のcaseを足したfixtureは別のidentityとして記録する
  - 配布物は中身を比べる。source URLやcommitを書き込むdetached manifestとOCIのmetadataは、移管で必ずdigestが変わるので
    一致の対象から外し、ZIPの中のassetのbytesを比べる
  - 移管だけの差分と機能の差分を分ける。b9の列幅と知らないevent typeの修正はWireScopeのbytesを変えるので、移管前の同じ
    機能版を基準に比べる
- 着手の返却（2026-10-05）:
  - McRemote（knowledge `900f6f4`）: 着手項目1〜7を完了。candidate `feat/b9-contract-packaging@5cb33ebad4bf2c5e36c3433b0f70fe6070915b00`、
    `mc-remote-1.21.11-2320.0.0b9.jar` 261,016 bytes／SHA-256 `4feb90dbdba8550cd16800cc3d384e42fed16a5c5e20faa489a0381ad2cda58e`。
    commitは`b6a974a`（`chat.post`の`null`、JARの権限bit、version）→`33fb693`（README）→`344dc2b`（契約2件のfixtureの取り込み。
    移管を外すときのsource）→`5cb33eb`（fixtureの取得元を`minecraft-remote-tooling`へ）。281 tests PASS（umask 002と022のそれぞれ）。
    手元の002／022とCIのJARで、全148 entryのmode、bytes、順序とJAR全体のSHA-256が一致した（担当報告）。共有fixture 4件は
    公開b8とbyte一致
    - coordinatorの照合: remote branchの先頭が`5cb33eb`。CI run `37220994120`はこのcommitでsuccess、artifact
      `mc-remote-candidate`のJARは261,016 bytes／`4feb90db…a58e`、`source-commit.txt`は`5cb33eb`。追加のshared fixture
      `chat-event-compat-v23.2.json`（32,382 bytes／SHA-256 `670b0a86df1956c0e44c6986a0a2598caab32c7328804f9c703190e62e9dd727`、33 case）は、
      Scratchの発行元`scratch-editor@62e46fd`と移管先`minecraft-remote-tooling@98e4208`の`packages/protocol/test/fixtures/`でbytesと
      SHA-256が一致。`Naohiro2g/minecraft-remote-protocol`は`minecraft-remote-tooling`へ名前が変わっている
  - Python（knowledge `900f6f4`）: candidate `codex/b9-python-contracts-pypi@b901c88fe41b67530ff353271683ece9fd453076`。commitは
    `2f943ff`（契約2件、PyPI.org用のjob、version）→`10c0cc5`（追加fixtureの取り込みとpollのcounterの逆行検査。移管を外すときの
    source）→`fc1935b`（fixtureと同梱WireScopeの取得元を`minecraft-remote-tooling`へ）→`b901c88`（更新・戻し方の案内、starter、
    API一覧の説明）。780 tests PASS、CI（Python 3.10〜3.13）success。共有fixture 7件は公開b8とScratch `62e46fd`にbyte一致。
    同梱WireScopeは`minecraft-remote-tooling@dc1ab83`の`packages/live`から（ZIP 83,854 bytes／`da3da0b6…31ad`）。移管直前の
    Scratch `c7505c8`から作ったZIPとbyte一致（manifestはsource metadataが変わるので比較から除いた）。CI成果物はwheel 196,221 bytes／
    `e166bc9c14c425b3859f9af6c7af52900b58d1769fc077a3524a5368d05638c6`、sdist 190,627 bytes／
    `bd027b8b94ff775bfb7a3c02ada9716ad8785e5499180bb0cfb26f1da4afe479`。PyPI.orgへの公開は`PYPI_PUBLISH_ENABLED`が未設定で、
    まだ動かない。TestPyPIはb9では今までどおり自動で予行し、初回のPyPI公開の後に手動へ絞る案
    - coordinatorの照合: remote branchの先頭が`b901c88`、CI run `37233244696`はこのcommitでsuccess。artifactのwheel、sdist、
      `manifest.json`のSHA-256が上と一致し、manifestの`source_commit`は`b901c88`、`bundled_wirescope_source_commit`は`dc1ab83`。
      GitHub environment `pypi`は`protection_rules`が空、`deployment_branch_policy`が`null`（human ownerが報告した保護設定と
      合わない）
    - 注意: McRemoteは`minecraft-remote-tooling@98e4208`、Pythonは`@dc1ab83`を取得元に記録している。fixtureのbytesは同じ。
      凍結では、Scratchの返すtoolingのcommitに揃える
  - Scratch（knowledge `900f6f4`）: 着手項目1〜6を完了。Scratch `develop@7fbbf034488760d8fc7e034bf23f3e08e6e1807d`、
    `minecraft-remote-tooling` `main@dc1ab834183e29f2eb03059b07e99d2b463776ee`。Scratchのcommitは`62e46fd`（契約2件、`ChatPostResult`、
    追加fixtureの発行）→`c7505c8`（WireScopeの列幅）→`688b1b1`（client identityをb9へ）→`ea796dc`（GUIの観測の契約追従）→
    `3e5ac5f`（consumerへの切り替え、旧ownerの撤去、`mc-remote/tooling-lock.json`、CI、collector）→`7fbbf03`（GUI unitのmock指定の
    修正、製品codeは不変）。toolingはProtocol 39／Bridge 30／WireScope 144 tests PASS、ScratchはCI（unit 530、integration 127、
    Playwright 8）success。移管前のScratch `c7505c8`と移管後のtoolingで、runtime、fixture、index HTMLの44 fileとWireScope ZIP内の
    6 assetがbyte一致（担当報告）。candidate: tooling run `37220882228`（WireScope ZIP 83,854 bytes／`da3da0b6…31ad`、manifest
    2,339 bytes／`c654f7d1…10d7`、Bridge OCI index `sha256:5828304c9bb1d60df8672f9189f503790050e09358bd375f39e4d59d190eb84f`、
    linux/amd64とarm64）、Scratch run `37232396741`（`scratch-gui.tar.gz` 138,376,671 bytes／`c0d08c26…c75d`、Scratch OCI index
    `sha256:6702b112ad53b48efa2bf99fc0145fc7b23d24a1d20743018582f781f61c9e34`、`contracts.tar.gz`は公開b8と同じ1,908 bytes／
    `48948ba4…2390`）。OCIのregistryへはまだ出していない。pickerのalias検索は非blockerのまま（登録する語をhuman ownerが選ぶ）
    - coordinatorの照合: Scratch developの先頭が`7fbbf03`、toolingのmainの先頭が`dc1ab83`。3つのrun（tooling `37220882228`、
      Scratch CI `37232360354`、candidate `37232396741`）はそれぞれのcommitでsuccess。toolingの`dc1ab83`で、b8時点のfixture 12件
      （`packages/`配下）がb8 closeの一覧とbytesとSHA-256で全件一致（acceptance 1）。Scratchの`7fbbf03`の`mc-remote/`には
      `README.md`、`block-reference`、`tooling-lock.json`だけが残り、旧ownerのsourceは無い。McRemoteが記録した`98e4208`から
      `dc1ab83`の差分は`.dockerignore`の1 fileだけで、fixtureは同じ（McRemoteの取得元の記録はそのままでよい）
    - API freeze（acceptance 5）: b8 closeの`2a8c3ea`から、wireの文書は変わっていない（最後の変更は10/3の契約2件の`46033d8`）。
      `tools/build-api-reference.py --check`はOK（32 method、35 reason）
- **exact set凍結（`b9-integrated-artifact-set-1`、human owner承認 2026-10-05）**: protocol `23.2.0`／artifact `2320.0.0b9`
  - McRemote: source `5cb33ebad4bf2c5e36c3433b0f70fe6070915b00`、`mc-remote-1.21.11-2320.0.0b9.jar` 261,016 bytes／
    `4feb90dbdba8550cd16800cc3d384e42fed16a5c5e20faa489a0381ad2cda58e`（CI run `37220994120`）
  - Python: source `b901c88fe41b67530ff353271683ece9fd453076`、wheel 196,221 bytes／`e166bc9c…38c6`、sdist 190,627 bytes／
    `bd027b8b94ff775bfb7a3c02ada9716ad8785e5499180bb0cfb26f1da4afe479`（CI run `37233244696`）
  - Scratch: source `7fbbf034488760d8fc7e034bf23f3e08e6e1807d`、Scratch OCI `sha256:6702b112…9e34`、`scratch-gui.tar.gz`
    `c0d08c26…c75d`、`contracts.tar.gz` `48948ba4…2390`（run `37232396741`）
  - minecraft-remote-tooling: source `dc1ab834183e29f2eb03059b07e99d2b463776ee`、WireScope ZIP 83,854 bytes／`da3da0b6…31ad`、
    manifest 2,339 bytes／`c654f7d1…10d7`、Bridge OCI `sha256:5828304c…b84f`（run `37220882228`）
  - shared fixture: b8時点の12件（不変）と`chat-event-compat-v23.2.json` 32,382 bytes／`670b0a86…d727`（33 case）
  - 実施票: `00-hub/b9-gate-live-test-sheet_ja.md`
- PyPI.orgへの公開の設定（human owner 2026-10-05）: GitHub environment `pypi`に承認者（Required reviewer、Prevent self-reviewはOFF）
  とtagの制限、repositoryの変数`PYPI_PUBLISH_ENABLED`は`false`。coordinatorがGitHub APIで照合した（承認者`Naohiro2g`、
  `prevent_self_review: false`、deployment policyはtag `v*`、変数は`false`）。b9の公開の前に`true`にする。TestPyPIの予行は
  b9では自動のまま、以降は手動のときだけにする（Pythonの案を採用）
- 実機試験（2026-10-05、`14-evidence/records/2026-10-05-b9-dev-live_ja.md`）: segment 0〜3がすべてPASS
  - segment 0: b9のJARへ一件だけ差し替え、b8とb9のScratchから保存tokenのまま再pairingなしで`hello`が通った（human owner）
  - segment 1: live-autoのPASS行60、FAIL行0。id付き`chat.post`の応答が`result: null`
  - segment 2: Pythonの代表往復と同梱WireScopeの22 frames。Pythonのb8の保存tokenは`token_expired`で、新しくpairingして行った
  - segment 3: 移管したBridgeでのpairing、代表ブロック、独立ChromiumのWireScopeで22 frames、列幅をhuman ownerが確認
  - 未検証の境界: Bridgeは、Docker daemonが無いため凍結OCIの中のcodeをhost-nativeのNodeで動かした。containerとしての起動は
    確かめていない
- **判定: GREEN**（human owner 2026-10-05）。Bridge OCIのcontainerとしての起動は、ケータリング方式のVPSベータへのdeployで
  human ownerが確かめる。起動しなければOCIのpackagingだけを直し、他のPASSは再利用する（release運用と責務分担 §7）
- release authorization: プロジェクトオーナーの明示承認（2026-10-05）。4 repoともGitHub prerelease ON、draft OFF、Latest非対象。
  `minecraft-remote-tooling`も`v2320.0.0b9`で自分のReleaseを出す（human owner 2026-10-05。b9の公開setに入るためで、同じrepoに
  あることを理由にversionを揃えるのではない、`2026-10-05-01`）。公開の指示は次のとおり
  - 順番: toolingを先に出す。Scratchの公開物（WireScope、Bridge）はtoolingの生成物を集めるため
  - minecraft-remote-tooling（Scratch担当）: tag `v2320.0.0b9`を凍結した`dc1ab83`へ打ち、WireScope ZIP（`da3da0b6…31ad`）と
    detached manifest（`c654f7d1…10d7`）を添付し、Bridge OCI（index `sha256:5828304c…b84f`）の置き場所とdigestをRelease notesか
    manifestに記録する。registryへ出すBridge OCIのindex digestは凍結値と同じにする
  - Scratch: tag `v2320.0.0b9`を凍結した`7fbbf03`へ打つ（developの先頭と同じ）。固定workflowが添付するWireScope、Bridge、
    Scratch OCI、contractsが凍結値と一致すること
  - McRemote: `feat/b9-contract-packaging`（`5cb33eb`）をmainへ統合し、tag `v1.21.11-2320.0.0b9`。tagのCIが作るJARが`4feb90db…a58e`と
    一致してから公開する（b9で権限bitを固定したので一致するはず）
  - Python: mainを`b901c88`へfast-forwardし、tag `v2320.0.0b9`。CI成果物がwheel `e166bc9c…38c6`／sdist `bd027b8b94ff775bfb7a3c02ada9716ad8785e5499180bb0cfb26f1da4afe479`と一致してから
    公開する。tagを打つ前に、human ownerが変数`PYPI_PUBLISH_ENABLED`を`true`にする。PyPI.orgへのjobはhuman ownerの承認を待つ。
    TestPyPIへも固定triggerで出す
  - 一致しないもの（tagのCIのJAR、wheel、OCIのdigest等）が出たら、公開せずに止めてcoordinatorへ返す
  - 公開後、coordinatorがtag target、prerelease／draft、assetと`manifest.json`のidentity、PyPI.orgの版をGitHub APIとPyPIで読むだけ照合する
  - sdistのdigestの誤記（2026-10-05）: Pythonが公開前の照合で止めた。凍結setとこの指示に書いたsdistの略記`bd027b8b…e179`は
    coordinatorの書き誤りで、正しくは`bd027b8b…e479`（全桁`bd027b8b94ff775bfb7a3c02ada9716ad8785e5499180bb0cfb26f1da4afe479`、
    Pythonの返却とcoordinatorの照合の値）。上の2箇所を全桁へ直した。凍結したartifactは変わらない
  - Scratch OCIのversionラベル（2026-10-05）: Scratch担当が公開前の照合で止めた。candidateのworkflowはOCIの
    `org.opencontainers.image.version`に`2320.0.0b9`を、公開workflowはtag名から`v2320.0.0b9`を入れるので、amd64とarm64の
    configが変わり、凍結したScratch OCI（`sha256:6702b112…9e34`）と同じdigestにならない。toolingとScratchのtag、Release、registryは
    未操作。human ownerの判断で、**公開workflowでbuildし直し、ラベルの違いはpackagingの差として受け入れる**（release運用と責務分担
    §7。b8のMcRemote JARの権限bitと同じ扱い）。条件: 公開する前にScratch担当が新しいOCIと凍結したOCIを比べ、amd64とarm64の
    layerのdigestがすべて同じで、configの違いがversionラベルと生成のmetadata（作成時刻など）だけであることを確かめる。layerが
    違えば止めて返す。実機試験のPASSは再利用する。公開するScratch OCIのdigestは、照合の後に記録する
  - toolingの公開（2026-10-05、coordinatorがGitHub APIで照合）: [v2320.0.0b9](https://github.com/Naohiro2g/minecraft-remote-tooling/releases/tag/v2320.0.0b9)、
    title「mc-remote tooling 2320.0.0b9」、prerelease=true、draft=false、Latestなし。annotated tagのtarget `dc1ab834183e29f2eb03059b07e99d2b463776ee`。
    asset: `wirescope-app.zip` 83,854 bytes／`da3da0b6…31ad`、`wirescope-app.manifest.json` 2,339 bytes／`c654f7d1…10d7`、`bridge.oci.tar`
    114,628,096 bytes／`b6a6feec…b100`（OCI index `sha256:5828304c…b84f`。registryへはまだ出していない）
  - McRemoteの公開（2026-10-05、coordinatorがGitHub APIで照合）: [v1.21.11-2320.0.0b9](https://github.com/Naohiro2g/McRemote/releases/tag/v1.21.11-2320.0.0b9)、
    title「McRemote 1.21.11 / 2320.0.0b9」、prerelease=true、draft=false。annotated tagのtarget `5cb33ebad4bf2c5e36c3433b0f70fe6070915b00`で、
    mainの先頭と一致。asset: `mc-remote-1.21.11-2320.0.0b9.jar` 261,016 bytes／`4feb90db…a58e`（凍結したJARと同じ。b9で権限bitを
    固定したので、b8のような食い違いは出なかった）、`manifest.json` 387 bytes／`1b18e60c…0fd6`（`release_tag` `v1.21.11-2320.0.0b9`、
    `source_commit` `5cb33eb`、role `jar`のdigestが一致）。Latestは`v1.21.8-1.4.0`のまま
  - Pythonの公開（2026-10-05、coordinatorがGitHub APIとPyPIで照合）: [v2320.0.0b9](https://github.com/Naohiro2g/minecraft-remote-api/releases/tag/v2320.0.0b9)、
    title「minecraft-remote-api 2320.0.0b9」、prerelease=true、draft=false。tag（lightweight）のtarget `b901c88fe41b67530ff353271683ece9fd453076`。
    mainはその1つ先の`39f2ec9`（公開後の文書だけ: README、PUBLISHING、`docs/pypi-publication_ja.md`ほか）。asset: wheel 196,221 bytes／
    `e166bc9c…38c6`、sdist 190,627 bytes／`bd027b8b…e479`、`manifest.json` 681 bytes／`da9887d1…e838`（`source_commit` `b901c88`、
    `bundled_wirescope_source_commit` `dc1ab83`）。**PyPI.org**: [2320.0.0b9](https://pypi.org/project/minecraft-remote-api/2320.0.0b9/)の
    wheelとsdistのSHA-256がReleaseと一致し、yankなし。無指定の取得は`1214.10.13`のまま（versioning-design §10.4）。TestPyPIの
    2320.0.0b9も同じdigest。新しいuv環境での`uv add "minecraft-remote-api==2320.0.0b9"`とimportの成功は担当報告。Latestは
    `v1214.10.11`のまま。**b9で初めてPyPI.orgへpre-releaseを出した**（`2026-10-05-03`）
  - Scratch OCIのCOPY layer（2026-10-05）: Scratch担当が公開前のbuild（run `37266780367`、index `sha256:da7c9622…ff27`）を凍結した
    OCIと比べ（run `37267805360`）、止めた。amd64とarm64とも先頭9 layerは同じで、最後のGUIのCOPY layerだけdigestが違う。
    その1,746 entryのpath、中身のSHA、size、type、link先、mode、uid／gidはすべて同じで、違いは1,743 entryのmtimeだけ。GUI tarは
    凍結値とbytesもSHA-256も同じ。human ownerの判断で、**このmtimeの差もpackagingとして受け入れる**。判定の条件を次へ改める:
    各layerの中身（path、内容、size、type、link先、mode、所有者）が凍結したOCIと一致し、違いはmtimeとconfigの生成metadata
    （versionラベル、作成時刻、それに伴う履歴とdiff_id）だけであること。固定workflowで公開し、公開したOCIにも同じ照合をして
    返す。合わなければ公開を取り消せる状態で止めて返す。実機試験のPASSは再利用する
  - Scratchの公開（2026-10-05、coordinatorがGitHub APIとGHCRで照合）: [v2320.0.0b9](https://github.com/Naohiro2g/scratch-editor/releases/tag/v2320.0.0b9)、
    title「mc-remote Scratch 2320.0.0b9」、prerelease=true、draft=false、Latestなし。annotated tagのtarget `7fbbf034488760d8fc7e034bf23f3e08e6e1807d`
    で、developの先頭と一致。固定workflow（run `37270517123`、release event、head `7fbbf03`）がsuccess。asset: `wirescope-app.zip`
    `da3da0b6…31ad`、`wirescope-app.manifest.json` `c654f7d1…10d7`、`contracts.tar.gz` `48948ba4…2390`（いずれも凍結値）、`manifest.json`
    1,168 bytes／`cbc6af55…20da`。manifestのOCIは`scratch` `ghcr.io/naohiro2g/mc-remote-scratch@sha256:f44e7a6c1a3b041aba787eba5e052a3ae78ce4ce733732bc7213207a3b17f607`、
    `bridge` `ghcr.io/naohiro2g/mc-remote-bridge@sha256:5828304c…b84f`（凍結値）で、どちらのdigestもGHCRにある。公開したScratch OCIを
    凍結したOCIと比べた結果（run `37271363905`、success）は、amd64とarm64とも先頭9 layerが同じで、最後のCOPY layerは1,746 entryの
    中身と属性が一致し、違いは1,743 entryのmtimeだけ。configの違いは許した生成metadataだけ（担当報告）。公開したScratch OCIの
    digestは`f44e7a6c…f607`（試験した`6702b112…9e34`と中身は同じ）
- gate result（公開）: **4 repoのGitHub prereleaseとPyPI.orgの公開identityを確認した（2026-10-05）**。残りはgateのclose（各repoの
  `handoff-materials`の分類、parkの見直し、default branchへの統合の確認）
- handoff-materialsの分類（2026-10-05、knowledge `099c40b`の依頼）: 3担当が返した①を`14-evidence/artifacts/`へ収容した（記録
  `14-evidence/records/2026-10-05-b9-release_ja.md`。Scratchの151 fileは搬送元の一覧と照合して不一致0、4つのlogのpathを`~`へ置換、
  McRemoteのJARの複製2つは収容していない）。収容済みだった素材は、3担当とも全文とSHA-256が一致したと返した
  - McRemote: ①は公開の照合とclose票。②はcandidateの比較（rc1でJARの再現性を確かめた後に捨てる）。③は5件（b8のJARの権限bitの
    比較を含む。b9で固定したので用が済んだ）
  - Python: ①は公開の照合（PyPI.orgへの初公開）とclose票。②は`b9-python-work`（TestPyPIを手動へ絞る後続作業）と`b9-python-tooling`
    （次の入力更新の比較基準）。③は4件
  - Scratch: ①は移管、公開、b8から残していたもののうち用が済んだもの、b9の画面PNG。②は手元の配信のruntimeとprivate（b9とb8の
    戻し先）、Stackへの回答2件（`home-scratch-contract-reply`、`stack-wss-reply`。Stackの受領待ち）、b8のlive-humanのprivateな原画像
    （backstageへ移す対象）。③は54 file
  - human ownerの判断が要る②: Stackへの回答2件の受け取り（Stackはhuman ownerの直接管理）、privateな原画像のbackstageへの移管、
    手元の配信の終了。いずれもgateのcloseを止めない
  - Scratch②の追跡（2026-10-06、Scratch担当の追跡更新票、収容先`14-evidence/artifacts/2026-10-05-b9-release/scratch/close-followup/`）:
    Stackの受領待ちと原画像のbackstage移管待ちは解消した。Stackは回答2件の6 fileを全文とSHA-256で照合して受け取った（Scratchの元の
    pathから収容先への対応は`materials/stack-received-inventory.json`）。backstageは28件を棚卸しし、必要な17件（原画像10件、起動関連
    7件）を暗号化コピーで受け取った（管理名`scratch-private-intake-20261006`、担当報告。knowledgeは中身を見ていない）。Scratchは
    knowledgeへ収容済みの180件を照合してから元を整理した（232 file）。残る②は手元の配信のruntimeとprivate（b9、b8の戻し先、旧配信）と
    この追跡票で、ownerの終了判断と参照の終了を待つ
- default branchへの統合（2026-10-05、coordinatorが照合）: McRemote main `5cb33eb`、Python mainは`b901c88`の1つ先の`39f2ec9`（公開後の
  文書だけ）、Scratch develop `7fbbf03`、minecraft-remote-tooling main `dc1ab83`。それぞれ公開tagを含む
- gateを閉じるときのpark確認（`2026-09-30-09`、2026-10-06、human owner同意）: 契約2件と`2026-08-23-01`のrelease gate方法論の
  残り（gate manifestは作らない）を閉じた。API一覧はb9へ更新し、クライアントAPI一覧とのつなぎ方をrc1へ。README／sampleの
  Pass C、pickerのalias検索と読み上げはrc1へ、Scratch block value投影の残りは初回stable後へ回した。b9のgate中に起こした
  park（Scratch OCIを凍結と公開で揃える、製品noticeを一つに絞る）はrc1 gateを開くときに再開する
- close（2026-10-06、human ownerの判断）: **b9 gateをCLOSEDとする**。ホームページ（releases、roadmap、履歴、Pythonの導入を
  PyPIの版指定へ）、API一覧、knowledgeのREADME、grand-design roadmapをb9へ更新した。Stack／Backstage（b9のVPSベータへの
  deployとBridge OCIのcontainerとしての起動の確認を含む）はhuman ownerが扱う

- human owner（2026-10-05）: `minecraft-remote-tooling`の名前変更とpark解除はScratchに頼む。Pythonをmatureへ移す（`2026-10-05-03`。
  b9からPyPI.orgへpre-release）
- human owner（2026-10-04）: WindowsでのPythonの導入手順の確認とPyPI.orgの準備は、今日中を目標にする。契約2件のcaseを
  足したshared fixtureは、今のownerのScratchが先に出す（移管より前）
- Backstageのclose分類（2026-10-19受領、`2026-10-18-01`で管轄に戻したための後追い）：b9のclose依頼の宛先にBackstageが入っていなかったので、
  Backstage担当がcloseの手順に沿って後から分類した（返却票はBackstage `handoff-receipts/2026-10-18-b9-b10-close-return_ja.md`、main `e3838bc`、
  4,290 bytes、`e5c86d7ec8ddfa59b47d468c1d41f825b8b845d45357381fb1de87dfb6d85feb`。knowledge `3f80b05`を読んだ。b9とb10の分をまとめた1通）。
  ①は無い。返却票はcoordinatorがbackstageを直接読まず、human ownerが渡した要約で受けた（`2026-09-03-03`）。管理端末の
  `~/.local/share/mc-remote/`のBackstage管理外の10件、park確認の候補6件、Stackの分の分類は、rc1の節で扱う

## 2026-09-30 b8横断release gate（CLOSED）

- gate coordinator: knowledge担当session（Claude Code）。人間による明示handoffなしに他担当へ移さない
- human release owner: プロジェクトオーナー
- current phase: **横断接続の前**。McRemote、Python、Scratchの実装は人間確認の直前まで進んでいる（human owner申告、
  2026-09-30）。McRemoteからはサウンドの照会への回答でcandidate `feat/b8-entity-lifecycle-particle@b3b3ba8`（PR #12、
  未merge、271件PASS）を受け取った（担当報告、coordinator未照合）。Python、Scratchのidentityはまだ受け取っていない。
  次は確認票でidentityを受け取り、Tier 2の横断接続 → exact setの凍結 → live-humanへ進む
- 目標日: 2026-10-03 release（`2026-09-29-02`）
- release mode: 軽量mode（release運用と責務分担 §14、`2026-08-28-02`）。McRemoteの変更範囲に認証の既定値と
  credentialの自動初期化（`2026-09-03-01`、`2026-09-25-01`）が入るため、その部分は§14の但し書きにより検証を強める
- contract: protocol `23.2.0`／artifact `2320.0.0b8`（foldは`2026-09-23-03`）。wire §5.0.2、§5.8.3、method表、error表
  - B8 API: `2026-09-23-01`／`2026-09-30-01`／`2026-09-30-02`（サウンド）
  - resource IDの補い方: `2026-09-30-06`
  - 初回stableまでのAPI範囲とb9: `2026-09-30-03`
  - Java: `2026-09-30-04`
  - pickerの名前データ: `2026-09-30-10`
  - gate開閉時のpark確認: `2026-09-30-09`
  - MC target（b8は1.21.11だけ、26.xは26.3を対象）: `2026-09-30-07`
  - McRemoteの是正: `2026-09-03-01`／`2026-09-03-02`／`2026-09-25-01`
  - Python surface: `2026-09-28-01`（`from mc_remote import Minecraft`）／`2026-09-28-02`（`pygame-ce`をoptional extraへ）
  - live試験のMC版照合: `2026-09-28-03`
  - 日程とWindows検証: `2026-09-29-02`
  - shared fixtureのownerはScratchのまま（`2026-09-13-02`）
- knowledge contract commit: `2d0830a741997573248ee94e945c719316a0c299`（`2026-09-30-02`〜`-10`を着地したcommit）。
  gateの節と確認票依頼は`16668c5e5152d593c4b184939c9a9e723529d6e9`で加えた（wireとDECISIONSは同一）。確認票依頼に
  `2d0830a`とだけ書いたのはcoordinatorの誤りで、Pythonは参照先にgateの節が無いと返した。依頼を訂正した
- 基準set: b7.post2（McRemote `v1.21.11-2301.0.0b7.post2`、Scratch `v2301.0.0b7.post2`）＋Python `2301.0.0b7.post3`
- 参加component:
  - McRemote: entity lifecycle四method、Particle Stage 2、サウンド2 method、resource IDの無印の受け入れ、b8必須是正
    （auth三点、意味別config、READMEの設定解説）、credentialの自動初期化。MC targetは1.21.11だけ
  - Python client: B8のPython surface（entity lifecycle、ParticleSpec、サウンド）、短いimport、`pygame` extra、
    3D graphの小さいsample、同梱WireScopeの23.2.0対応
  - Scratch editor（Bridge・WireScope同梱）: B8共有fixtureの発行（サウンドとresource IDのcaseを含む）、
    `@mc-remote/protocol` 23.2.0のmirror、WireScopeのvalidator／method認識／sanitizer。learner block（カタログの
    ID一覧をリストへ入れるブロックを含む）は非blocker
  - 不参加: Java（`2026-09-30-04`により、b8にもb9にも含めず、公開releaseへ後から追従する）。Stackはdeploymentの
    準備で関わり、component releaseはしない
- 変更範囲（change cone）:
  - wire（6 methodの追加、`world.spawnParticle`のobject形、新reason `particle_data_unsupported`／`unknown_sound`／
    `no_block`）→ plugin codec、Python adapter、WireScope validator、共有fixture、代表往復
  - resource IDの無印の受け入れ（particle、entityは拒否から受け入れへ、soundは新規。`2026-09-30-06`）→ plugin、
    Python／Scratchの送り方、WireScope validatorの表示、共有fixtureのcase
  - 認証の既定値／credentialの自動初期化／configの再編 → fresh installでauth ON、両方欠落・片方欠落の自動初期化、
    b7.post2のcredential domainからのupgradeでsession tokenが続くこと、旧`b5.`／`b7.`キーの起動時の移行（新キーへ移して旧キーを消す。`2026-10-01-01`）
  - Pythonのpackaging（extra、短いimport）→ 再現性、metadata、依存解決、importと読み直しの挙動
- required tier: 横断接続まではTier 2。exact set凍結後にTier 3（変更範囲内の短いlive-auto、人間でしか判定できない
  箇所だけlive-human）
- acceptance:
  1. B8共有fixtureをMcRemote／Python／WireScopeが同じbytesで使う
  2. resource IDのfixture caseが、無印を拒否していた旧McRemote（公開済みb7のJAR）では意図どおり落ち、b8 candidateでは
     通ることを一度確かめる
  3. receiverが対象のplayerだけへ届く2-player確認（particleとサウンドを同じ回で見る）
  4. dust／blockの描画
  5. サウンド: 実際に聞こえる、定位と距離による減衰、`self`は本人にだけ聞こえる
  6. Python 3D graphの小さいsample
  7. 1.21.11での代表往復。live試験の開始時にhelloの`mc_version`を照合し、違えば本体を実行せずFAIL
  8. Windowsでの導入手順の検証（human ownerが行う）: 関心は、いちばんハードルの低い入口ルート（クリーンインストールのWindows 11から、
     Gitなしでuvだけ、Release wheelのURL、Jupyterまで）で通るか。通らなければ正準の通常ルート（Git for Windows）へ進む
  9. McRemoteの認証／credentialの強化分（上の変更範囲）
- 再利用するPASS: b7のdirection／lightning／particle Stage 1のlive PASSは、B8で意味を変えない範囲で再利用する。
  McRemoteのJARは変わるので、代表往復だけ取り直す。Python post3のsoak gate ①〜③と④（Windowsを除く）は再利用する
- 移管の準備（`2026-09-30-03`）: b8 release時点でScratchが持つprotocol packageと全共有fixtureの一覧（file、bytes、
  SHA-256、case数、protocol version）をこの欄に記録し、b9の移管の起点とrollback先にする。各consumerの取り込み方は
  確認票で返してもらう。b8の間はrepositoryの操作、sourceの移動、owner・配布の変更をしない（`2026-09-13-02`）
- 持ち越し: b7.post2欄の未検証の境界（WireScopeの横断real-browser E2E、home alpha、Stack後続gateの再判定）は、
  b8で扱うか再開条件を置くかをgate中に決める。NOTES `[priority]` b7 release後の是正候補3件（Scratch／WireScope）も、
  Scratchの確認票で状態を聞いてから扱いを決める
- exact compatibility set / freeze status: **凍結**（2026-10-03、`b8-integrated-artifact-set-1`。下の「exact setの凍結」）。source／artifact identityが
  一つでも変われば失効する
- devの接続先: 各担当は「devの通常環境」で通じる（human owner 2026-10-03）。coordinatorは接続先を票に書かない
- target deployment: 論理deployment `dev-integration`（1.21.11、ホームサーバー`home-host-2`、host-native）の通常環境で行う
  （human owner 2026-09-30）。2026-09-30時点では公開済みb7（`mc-remote-1.21.11-2301.0.0b7.jar`）が稼働している（human ownerの
  console log）。Stackの配置経路が無いので、Stack担当が一回限りの許可で読むだけの事前確認をし、exact setの凍結後に別の
  指示でJARを一件だけ差し替える。作り直しはb8の後
- gate manifest identity: 未成立。公開後は各repoのrelease `manifest.json`をread-onlyで照合する
- gateを開くときのpark確認（`2026-09-30-09`）: `tools/list-reopen-conditions.py --release-tied`の16行を見た。b8に関わる
  行（ピッカーの多言語metadata、browser検証能力、b7公開後のScratch 3件、WireScopeのpublic deploy後続、Stackの
  2026-07-23の行、Windowsの導入2ルート）は、確認票の質問と統一実施票へ入れた。iPad（Carnets）はb8の公開後に扱う
- 確認票の返却（2026-09-30。担当報告、coordinatorは実装の正しさを判定しない）:
  - McRemote: candidate `feat/b8-entity-lifecycle-particle@b3b3ba805fbf8413e22407c087b6abe4f201707b`（PR #12、未merge。
    coordinatorがGitHub APIでbranchの先頭と一致を確認）。JAR `mc-remote-1.21.11-2320.0.0b8.jar` 261,025 bytes／SHA-256
    `7ab24fa1ff6c20513e46cbf3629f1f4860365acbf3a7e191e48a4e75af1677fb`（担当が2回のclean buildで一致を確認）。unit 271件PASS。
    live-autoはローカルPaper 1.21.11で`f48a18e`（53行）と`5c4d558`（60行、サウンド含む）がPASS、`b3b3ba8`は未実施。
    b8必須是正（`4d39362`／`6f8d69d`）とcredentialの自動初期化（`e60b194`）は祖先にある。B8共有fixtureは
    `entity-particle-v23.2.json`（Scratch `0735a9c957d069f719bee9c91e8be0f9322f4920`、20,967 bytes、SHA-256
    `09c1565bf81d33c92d6282e6e20d926559168cb9d780c07d30ad2f9f5895640e`、59 case）を使用。サウンドとresource IDのcaseは未受領。
    未検証: fresh installでの認証ON既定、b7.post2からのupgradeで実tokenが続くこと、live-human
  - McRemoteの着手依頼5（2026-10-01）: 正式段階の固定trigger（`.github/workflows/release.yml`、`release: published`）と、tagからtitle・JAR名・
    pre-releaseを導出する`scripts/release_identity.py`を`main@d17712fc3caedb5e8f2ce12d4f31f0d49bc0989d`（PR #13）へ入れた。公開済み
    `v1.21.11-2301.0.0b7.post2`でのdry run（Actions run `36856681548`）がsuccessで、導出したtitleとpre-releaseは今のReleaseと一致し、
    Releaseは変えていない（coordinatorがGitHub APIでmainの先頭とrunの結果を確認）。b8のtagは、PR #12と#13の両方がmainに入った
    状態で打ち、tagのCIが成功してからReleaseを公開する
  - McRemoteの訂正（2026-10-01に`2026-10-01-01`として着地）: 旧`b5.`／`b7.`キーは、実装（`366f363`）では起動時に値を新キーへ移して旧キーを削除している。
    上の変更範囲の「読み替えと警告」と`2026-09-03-02`の状態欄「起動時にoperatorの`config.yml`を自動で書き換えない」は
    実装と合わない。McRemoteがb8の実装報告の搬送票で訂正を出す。この結果、b8で起動した後にb7.post2のJARへ戻すと、
    運用者が変えていた値が効かなくなる（hub NOTESのpark「rc1のrollbackの範囲」）
  - Python: B8の実装は`codex/b8-python-entity-particle`（HEAD `70596ed5fc96d826d5107f2033354a59cccfc2e6`）の上の未commit差分で、
    candidateは未固定。entity lifecycle四method、ParticleSpec、3D graphのsampleは実装済み。サウンド、短いimport、`pygame` extraは
    未実装。particle／entityの無印IDをclient側で拒否している（`2026-09-30-06`への修正が要る）。同梱WireScopeはScratch
    `5aaa9c5`から作り、サウンドとresource IDには未追従。10/3に間に合うとは確約できない
  - browserの操作: McRemote（Claude Code CLI）、Python（browser skillの初期化に失敗）、Stackは実browserを操作できない。
    Scratchは独立のChromiumでlocalhostの表示、DOM、click／type、screenshotを実測済み（内蔵のBrowserは接続エラー）。
    real-browserのWireScope確認は、Scratch担当と人間で行える
  - Windows: Pythonの担当agentはLinuxで、Windows実機の試験はできない。試験担当は未割当
  - README再編: McRemoteは冒頭から設定解説まで済み、capabilityの一覧（b7／b8の機能）とsmoke testのprotocolの例が残る。
    Pythonはstarter READMEの旧記述、更新・rollbackの導線、Windows、cold-readerの確認が残る
  - Stack（main `68832e0`）: b8のchange coneは無い。公開VPS（official-public-beta）はb7.post2のlock
    `sha256:8de1c89b158727a610a42dbd5222f53c6ce8cbda86f3358068d03e5eb09d1e07`のままで、PR #55〜#60の内部整理の後もdoctorは全項目OK、
    renderは不変。**dev-integration（1.21.11、ホームサーバー`home-host-2`、host-native）はStackの仕組みの外にあり**、host-nativeの
    旧runbookも削除済み。human ownerの判断（2026-09-28）で作り直す予定。このためStackの経路ではb8のcandidateを置けず、置くなら
    人の手作業でJARを差し替えることになる。稼働中deploymentのidentityを示す専用の`status`は無い（`mcrctl plan`はlockの中身と
    SHA-256を出すが、MC版・Paperのbuild・Java版は出さない。`mcrctl doctor`は認証が有効なため`mc_version`を出さない）。
    public側のWireScopeはbetaのVPSで配信済み
  - Scratch（`agent/b8-compatibility@5aaa9c59acc393cd0a0de5cb45a5e619a5e87abe`＋未commit差分）: Protocol 35/35、WireScope 137/137、
    VM 119 subtests／485 assertionsがPASS。B8共有fixtureは`0735a9c`（59 case）で、サウンドのcaseとresource種別ごとの
    無印・完全修飾・非正準形のcaseは未収録。Protocol mirrorとWireScopeは23.2.0のentity lifecycleとtyped particleに対応済みで、
    `world.playSound`／`world.playBlockSound`／`unknown_sound`は未対応。**Scratchからの観測では、B8 entityの4 method、typed particle、
    particleのFAST通知がScratch側のallowlistで落ちる**（再現済み。独立WireScopeの対応だけでは観測が完成しない）。VMは無印の
    resource IDをそのまま送るが、WireScopeのvalidatorはparticle／entityの無印を拒否する（`2026-09-30-06`への修正が要る）。
    カタログID一覧ブロック、entity／particleの9ブロック、pickerの変更は実装済みで未commit。サウンドのlearner blockは未実装
    （非blocker）。pickerは日本語名・英語名・IDの表示とAND検索ができ、公式の言語データから開発時に抽出した最小の辞書を
    GUIの版別JSONへ同梱する（言語ファイル全体は持たない。`2026-09-30-10`どおり）。b7 release後の是正候補3件とpost-b7の
    park 2件は未着手。移管の準備では、Protocolは依存なし、VM／WireScope／BridgeはProtocolをruntime importせず、testが共有
    JSONを相対pathで読む。release manifestの`contracts`はGUIのproduct／runtime config schemaとfixturesで、B8のprotocol
    fixtureは含まない。現時点ではrelease可能と返せない
  - Pythonの追記（同日）: `codex/b8-python-entity-particle@fc6c700b1588a1d052499314f47e8e7e5b06ae27`をpush（coordinatorがGitHub APIで
    branchの先頭と一致、CI run `36718297434`がこのcommitでsuccessを確認）。無印IDの受け入れ、サウンド2 method、observerの追従、
    読み直しに対応した短いimport、`pygame` extraを実装し、ローカル588件PASS、CIはPython 3.10〜3.13とbuildが成功（担当報告）。
    CI成果物は、wheel 192,394 bytes／SHA-256 `8ce5382381091a54c739b78e695b85a52a3b0485ef10dc20671b90c0049510a8`、sdist 185,422 bytes／
    SHA-256 `90242c9922750a0338139cb884823fbe17e1ead0b3c5deb317080cb4c95e64b4`。同梱WireScopeは引き続きScratch `5aaa9c5`から作っており、
    Scratchのsuccessor fixture／WireScopeの取り込みが残る。Windowsの入口手順（Python repoの`docs/windows-b8-entry_ja.md`）を用意済み
  - 全担当の返却がそろった（2026-09-30）
  - McRemoteの追記（2026-10-01、knowledge `10484ae`を読んだ）: candidate `feat/b8-entity-lifecycle-particle@17309919f6340b07abbbe16476ad1d4f762518c0`
    （coordinatorがGitHub APIでbranchの先頭と一致を確認。`b3b3ba8`からの差分は`scripts/live_auto.py`、test、fixtureだけで、plugin本体は不変）。
    JARは`b3b3ba8`と同一の261,025 bytes／`7ab24fa1…77fb`（担当がclean jarで確認）。fixture successor（`054a3af`、36,481 bytes、
    `ca636b4a…39f2`）をbytesのまま取り込み、SHA-256とcase数をtestで固定し、サウンド37件とresource ID 15件のconsumerを追加した。
    `./gradlew test` 273件PASS。**acceptance 2**: ローカルPaper 1.21.11で公開済みb7.post2のJARに一時的に戻し、無印の`flame`が
    `unknown_particle`、`cow`が`unknown_entity`で意図どおり落ち、完全修飾の`minecraft:flame`／`minecraft:cow`は成功した（担当報告）。
    rollbackの注記の裏付けとして、b8が旧キーを移して消した後のconfigでb7は既定値で起動した（この環境では値が既定値と同じで、
    挙動は変わらない）。着手依頼の1と2は、別の追記（`9010c59`時点、JARは同一）で返った。1: ローカルPaper 1.21.11でlive-autoがPASS行61で
    全PASS（無印の`block.bell.use`と`flame`の受理を含む。試験中だけ`auth.enforcement=false`にして戻した）。2: McRemoteの設定を
    置かない新しいserver directoryで、生成された`config.yml`が`auth.enforcement: true`、credentialは両方欠落から自動初期化されて
    `HEALTHY`、token無しの`hello`は`auth_required`で拒否（担当報告）。McRemote側で残る未検証は、b7からのupgradeで実tokenが続くことと
    live-human
  - Scratchの追記（2026-10-01、knowledge `4f0b46f`を読んだ）: candidate `agent/b8-compatibility@dfcb03cf97fed998268b4714feb32d03a209f549`
    （coordinatorがGitHub APIでbranchの先頭と一致、`054a3af`／`a88c540`／`acc9138`が祖先であることを確認）。
    **10/1の確認点のblocker 3点がそろった**。B8共有fixture successorは`054a3af017f1abb8cc01cf85b3bc83181e648e19`の
    `mc-remote/protocol/test/fixtures/entity-particle-v23.2.json`、36,481 bytes、SHA-256
    `ca636b4a2685ea67f24d8e7931e3d30a84e7cec872bb5c5d2eadd178cdac39f2`、111 case（既存59＋サウンド37＋resource ID 15。coordinatorが
    GitHubから取り出してbytesとSHA-256を照合）。同じcommitでProtocol mirror／WireScopeのサウンド対応、validatorの無印受け入れ、
    Scratch側の観測allowlistの修正。learner block（entity／particleの9ブロック、カタログID一覧、pickerの日英名と検索、サウンド2
    command）、post-b7のpark 2件（WireScopeの時刻列とhandshake配置、McRemoteカードの短文化）、root READMEの整理もcandidateに入った。
    test: Protocol 37、Bridge 30、WireScope 142、VM 121 subtests／514 assertions、GUI対象42＋localization 5＋観測20がPASS（担当報告）。
    candidateのローカル成果物（`dfcb03c`から生成、未公開、OCI未発行）: `scratch-image-inputs.tar.gz` 152,986,359 bytes／`e637c7e2…69e2`、
    `bridge-image-inputs.tar.gz` 38,138 bytes／`fd43f714…908f`、`wirescope-app.zip` 83,746 bytes／
    `4cb349894b71d61d7ca143d8362a5b79deb1810e1d7a9e31ad30e29bfe370a07`、`wirescope-app.manifest.json` 2,321 bytes／`65c02083…748f`、
    `contracts.tar.gz` 1,908 bytes／`48948ba4…2390`。b7 release後の是正3件は実装・検証済みだが未commitで、candidateに含まない。human ownerの判断（2026-10-01）でb8に入れる。Scratchがcommitしてcandidateを更新する（Pythonの同梱WireScopeはその新しいsourceから作る）
  - Scratchの更新（2026-10-01、knowledge `893cbfd`を読んだ）: candidate `agent/b8-compatibility@df34849d2502a498a06c5fe07a91d03e925124eb`
    （coordinatorがGitHub APIでbranchの先頭と一致を確認。`dfcb03c`からの3 commitの差分はScratch GUIとVMだけで、Protocol、WireScope、
    Bridgeは不変）。是正3件は`76f9e7d`（空pollの履歴保持）、`b407ca9`（backpressureの案内分離）、`df34849`（入力欄の編集ショートカット）。
    VM 123 subtests／524 assertions、GUI対象41 tests、WireScope 142 testsがPASS（担当報告）。fixtureは`054a3af`のまま。成果物:
    `scratch-image-inputs.tar.gz` 152,885,920 bytes／`2b3eda9a…e458`、`bridge-image-inputs.tar.gz`と`wirescope-app.zip`
    （83,746 bytes／`4cb34989…0a07`）と`contracts.tar.gz`は前のcandidateと同一、`wirescope-app.manifest.json`はsource commitが変わり
    2,321 bytes／`45d56d50…1413`。Pythonは`df34849`から同梱WireScopeを作り直す
- 凍結前の最終返却（2026-10-02。いずれもcoordinatorがGitHub APIでbranchの先頭と一致を確認）:
  - Python: `codex/b8-python-entity-particle@52d35f5304e62f465c1f47ab47c00fe9bcf62470`。CI run `36860299749`がこのcommitでsuccess。
    fixture successor（`054a3af`、111 case）をbytesのまま取り込み、Python全685件PASS（担当報告）。同梱WireScopeは`df34849`から作り直し、
    ZIP 83,746 bytes／`4cb34989…0a07`とmanifest 2,321 bytes／`45d56d50…1413`がScratchの生成物と一致。CI成果物はwheel 195,068 bytes／
    `dcedff010feac0d5df24ff85dd84b321fb819f78563c39431ac32d9d75bc0180`、sdist 188,775 bytes／
    `9d56d92b10936787e1eebc1cf85a521ea19aa2e57b391f474eb695b0ba3fad32`。localhostでの診断で、保存済みtokenは`token_not_found`だったが、
    そのtokenを現在のserverが発行したかは未確認で、b7からの継続の判定には使わない
  - Scratch: `agent/b8-compatibility@691576f60b7f0824e1753bd6823901d01fbe2422`。human ownerが確認したローカル修正4件（pickerの既定値の
    省略、BlockInfoTextの手入力のnamespace補完、workspace zoomの位置ずれ、カード画像と表示名）を加えた。`df34849`からの差分は
    Scratch GUIとVMだけ。fixtureは`054a3af`のまま。成果物: `scratch-image-inputs.tar.gz` 138,375,344 bytes／
    `c7318efdfb22076c2d40501a526d7ca16a121510f7685d875fff34cdc4404843`、`wirescope-app.manifest.json` 2,321 bytes／`6ea468f5…24d0`、
    `wirescope-app.zip`と`bridge-image-inputs.tar.gz`と`contracts.tar.gz`は前のcandidateと同一。局所決定2件はScratchのspokeへ着地
  - Pythonの同梱WireScopeの扱い: `df34849`と`691576f`の間でWireScopeのsourceは変わらず、ZIPはbyte一致で、manifestはsource
    commitだけが違う。このためPythonに作り直しを求めず、`df34849`由来の同梱物のまま凍結に使う（coordinatorの判断。change coneの外）
- **exact setの凍結（`b8-integrated-artifact-set-1`、human owner 2026-10-03承認）**:
  - protocol `23.2.0`／artifact `2320.0.0b8`、Minecraft 1.21.11
  - McRemote `feat/b8-entity-lifecycle-particle@17309919f6340b07abbbe16476ad1d4f762518c0`／JAR `mc-remote-1.21.11-2320.0.0b8.jar` 261,025 bytes／
    `7ab24fa1ff6c20513e46cbf3629f1f4860365acbf3a7e191e48a4e75af1677fb`
  - Python `codex/b8-python-entity-particle@52d35f5304e62f465c1f47ab47c00fe9bcf62470`／wheel `dcedff01…0180`／sdist `9d56d92b…ad32`／
    同梱WireScopeのsource `df34849`
  - Scratch `agent/b8-compatibility@691576f60b7f0824e1753bd6823901d01fbe2422`／上の成果物
  - 共有fixture `scratch-editor@054a3af…`の`entity-particle-v23.2.json` 36,481 bytes／`ca636b4a…39f2`／111 case
  - devの通常環境のidentity（2026-10-03、human ownerがJARを差し替えて記録）: host-native、Minecraft `1.21.11`、Paper `1.21.11-132`、
    Java `21.0.12.1+1`、McRemote JAR `7ab24fa1ff6c20513e46cbf3629f1f4860365acbf3a7e191e48a4e75af1677fb`。認証ON、credential `HEALTHY`、
    標準portの待ち受けを確認。旧b7のJAR、設定、credentialは退避済み
  - 実tokenの継続（統一実施票 0-3）: 未完了。確かめたPythonの保存済みtokenは、差し替え前のb7でも`token_not_found`だったので、
    継続の判定に使えない
  - 実tokenの継続（2026-10-03、Python担当とhuman owner）: **PASS**。devを一時的にb7へ戻してPythonで新しくpairingし（human ownerが
    Minecraftで承認）、保存tokenでb7の`hello`（protocol `23.1.0`）が通った後、b8のJARへ戻して同じtokenで`hello`（protocol `23.2.0`、
    `mc_version` `1.21.11`）が再pairingなしで通った
  - segment 2（Python）の1回目（2026-10-03）: 短いimport、entity lifecycle（無印の`cow`でspawn→nearby→pose get／set→remove）、
    ParticleSpec（dust／blockを`world`／`self`で、無印の`flame`）、`playSound`（無印の`block.bell.use`を`pitch`／`world`、harpを
    `note`／`self`）がPASS。WireScopeのframe 1〜34の表示をhuman ownerが確認した。`playBlockSound`の前の準備で、試験runnerが
    `world.getBlock`の戻り値（`BlockValue`）を辞書として扱った`TypeError`で停止した。serverは`minecraft:air`を正常に返し、clientも
    正常にdecodeしていた（製品の不具合ではない）。Python担当はGit外のrunnerだけを直し、凍結したidentityは変えていない
  - coordinatorの判断: runnerだけの修正なので再凍結しない。1回目のPASSは再利用し、残り（`playBlockSound`、3D graph、`getBlock`の
    WireScope表示）を直したrunnerで同じ凍結identityのまま流す（release運用と責務分担 §7の「harness／runbook／hostのみ」）
  - segment 1（McRemote live-auto、2026-10-03）: **PASS**。PASS行60、FAIL行0、exit code 0。認証ONのまま試験用に一度pairingし（human owner
    承認）、3つの認証済みconnection epochで`protocol` `23.2.0`／`mc_version` `1.21.11`を照合。devのJARが凍結identityと一致することを
    読み取りで確認。試験で作ったcow 257体（容量試験）と試験blockはoriginの近く（overworld、y=72）に残し、原状復元しない（b5と同じ扱い）
  - segment 2（Python）の残り（2026-10-03、run 3）: **PASS**。`getBlock`の取得と仮のstone設置・airへの復元、`playBlockSound`の5つの
    `kind`で既定・`pitch`・`note`とPythonの既定呼び出しの16往復、3D graphのsample 81往復。WireScopeのframe 1〜50と113〜212の表示を
    human ownerが確認。runnerは`15c5c2cf…`を基に残りだけを流す版`c001bd5cbc8ab8b5151133c995dec4f226d82f4b9ac83f786a2e9797574a5c7c`
    （human ownerの選択。Git外のrunnerだけの違いで受け入れる）。凍結identityは不変、再pairingなし。SoundGroupの内部数値、描画、
    聴取、定位、2-playerの差は未検証（segment 4で見る）
  - segment 3（Scratch、2026-10-03、凍結source `691576f`と凍結成果物）: **PASS**（1項目はNOTRUN）。最初の認証済み`hello`で
    `23.2.0`／`1.21.11`を照合、認証ONのまま（pairingはhuman owner承認）。entity lifecycleの各ブロック、particle（無印`flame`、dust、
    block）、サウンド（`playSound`、`playBlockSound`、`N12`→`note`と数字→`pitch`）、カタログID一覧（block 1166／entity 157／particle 115件）、
    pickerの日英名と検索（`gold_block 金ブロック`／`Block of Gold`）と既定値の省略、BlockInfoTextのnamespace補完がPASS。Scratch担当が
    独立のChromiumでWireScope（Scratch source）を開き、entityの4 method、typed particle、サウンド、particleのIDなし通知（送信済み・
    結果未確認）の表示をDOMとscreenshotで確認し、human ownerも4点を目視で承認。b7 release後の是正のうち、空pollで履歴を押し出さない
    ことと数値欄のCtrl+C／Ctrl+VはPASS。server backpressureの案内は、通常の操作でbackpressureが起きず**NOTRUN**（設定変更や負荷で
    無理に起こさなかった）。未確認の範囲として記録し、b8を止める理由にしない（human owner 2026-10-03。是正自体はunit testで確認済み）。試験scriptの誤り2件（TRACE delayの省略、FASTがparticleにも効くという誤ったassertion）はscript側の修正で、
    製品とcandidateは変えていない
  - segment 4（live-human、2026-10-03）: **PASS**（既知の制限1件）。Java版とiPad（Bedrock、Geyser経由）の2 playerで、receiverの`self`／`world`
    （particle、サウンド）、dustの色、block particle、音の定位・減衰・`note`の音階・`playBlockSound`の5 kindを確認。3D graphの描画もPASS
    （効果的なデモにするには工夫が要る、とhuman owner）。iPadではdustの大きさが約1のまま変わらない（Java版では変わる）。b8の対象は
    Java版のserverとclientなので、Bedrockでのdustの大きさは既知の制限として記録する
  - evidence: [`14-evidence/records/2026-10-03-b8-dev-live_ja.md`](../14-evidence/records/2026-10-03-b8-dev-live_ja.md)
  - 凍結後のWireScope列幅の調整: human ownerの希望で時刻列と方向列を詰めた変更が`agent/b8-compatibility@01cdb0bfee3a681697ffa44db5b890045b74b01c`
    にある（`mc-remote/live`の2 fileだけ、142 tests PASS）。新しいWireScope ZIPは83,993 bytes／`7d66aa0d…e579`。凍結set
    `b8-integrated-artifact-set-1`は置き換えていない。b8には入れず、b9で出す（human owner 2026-10-03）
  - release時の注意: McRemoteのtagは、PR #12（candidate）と#13（release workflow）をmainへ入れた後のcommitに打つ。そのcommitの
    CIが作るJARが`7ab24fa1…`と一致するかを、公開前に照合する（plugin本体のsourceは同じで、buildは再現可能と報告されている）
- Stack／backstageの扱い（2026-10-01）: 当面、human ownerが直接コントロールする。coordinatorはStackへ確認票や着手依頼を
  出さない。devの通常環境の事前確認とJARの差し替えはhuman ownerが行い、coordinatorは凍結したexact setと、差し替え後の
  環境のidentity（MC版、Paperのbuild、Java版、JARのSHA-256）の記録だけを受け取る
- blockerと非blocker（human owner 2026-09-30了承）:
  - blocker: Scratchのfixture successor（サウンドのcase、resource種別ごとの無印・完全修飾・非正準形のcase）、Protocol mirror
    とWireScopeのサウンド対応と無印の受け入れ、Scratchからの観測のallowlistの修正。McRemote／Pythonによる取り込み（Pythonは
    同梱WireScopeの作り直しを含む）。McRemoteのcandidateでのlive-autoと、fresh installでの認証ON既定の確認、無印のcaseが
    公開済みb7のJARで落ちることの確認。exact setの凍結後の通常devでの実機試験（代表往復と`mc_version`の照合、2-playerの
    receiver確認をparticleとサウンドで、dust／blockの描画、音が聞こえること・定位、b7からb8へJARを差し替えたときに実tokenの
    まま再接続できること）
  - 非blocker（b9のgateを開くときに扱う）: Scratchのサウンドのlearner block、pickerのalias、b7 release後の是正候補3件、post-b7の
    park 2件、各repoのREADMEの残り。Scratchのentity／particleの9ブロック、カタログID一覧ブロック、pickerの日本語名と検索は
    実装済みなのでcandidateに入れるが、blockerにはしない
  - Windowsの入口ルートは、b8の公開直後にhuman ownerがRelease wheelのURLで確かめる。releaseを止める条件にはせず、結果を
    b9のPyPI登録の判断材料にする
- 日程: 目標は10/3。確認点は10/1の終わりで、Scratchのblockerがそろったかを見る。そろわなければ、その時点で日程を相談する。
  10/2に取り込みと凍結、10/2〜10/3に実機試験
- authorized next action（2026-10-03）: [統一実施票](b8-gate-live-test-sheet_ja.md)を出す。human ownerがdevの通常環境でJARを差し替えて
  identityを記録した後、segment 1〜4を順に行う。tag／releaseの公開はまだ許可しない
- 以前のauthorized next action: [着手依頼](b8-gate-work-instructions_ja.md)を各担当へ出す。
  Stack担当は、dev-integrationの読むだけの事前確認をしてよい（稼働中のMC版、Paperのbuild、Java版、McRemote JARの
  SHA-256、listener、credential domainのhealth。変更しない）。ケータリング方式のセットアップは、b8の公開後にStackの
  別作業として、b8のrelease tagを材料に行う（新規セットアップを1日で仕上げるのが目標。hub NOTESのpark）。このgateの根拠には使わない。shared環境へのcandidate deploy、人間参加の試験、tag／releaseの
  公開はまだ許可しない
- gate result（2026-10-03）: **GREEN — b8横断技術gate完了**。blockerはすべてPASS。non-claimは、server backpressureの案内の実機表示、
  Bedrockでのdustの大きさ、正確な聴感の測定、capacity／soak／rollback、Windows（公開後）、Paper 26.x。公開にはhuman ownerの承認が要る
- release authorization: プロジェクトオーナーの明示承認（2026-10-03）。3 repoともprerelease ON、draft OFF、Latest非対象。tag target、
  default branchへの統合、公開後の照合は下の指示票による
  - McRemote: PR #12をmainへmergeし、そのcommitへ`v1.21.11-2320.0.0b8`。tagのCIが作るJARが`7ab24fa1…77fb`と一致してから公開する。
    添付とtitleは固定workflow（`release.yml`）
  - Python: `52d35f5`をmainへ統合し、そのcommitへ`v2320.0.0b8`。CI成果物がwheel `dcedff01…0180`／sdist `9d56d92b…ad32`と一致して
    から公開する。固定triggerがTestPyPIにも出す
  - Scratch: tagは凍結した`691576f`へ`v2320.0.0b8`。developは`691576f`まで統合する。branchの先頭の`01cdb0b`（列幅、b9）はtagにも
    developにも入れない
  - 一致しないもの（tagのCIのJAR、wheelのdigest等）が出たら、公開せずに止めてcoordinatorへ返す
  - McRemoteのJARの食い違い（2026-10-03）: PR #12をmergeしたcommit `8f13b2f4dc14798899ab5153a0a647c2dea7aa18`へtag
    `v1.21.11-2320.0.0b8`を打ち、tagのCI（run `37113943263`）が作ったJARは261,025 bytesで同じだが、SHA-256が
    `fdffaf0c6e8bf0928ef9872c519ec0ad0c609547cd087040bc2d44daf14d80c6`になり、McRemoteは公開を止めた。coordinatorがCIの成果物と凍結した
    JARを取り出して比べ、148 entryの名前・並び・CRC・サイズ・圧縮方式・時刻・中身のbytesが一致し、違いは146 entryのunix権限bit
    （ファイル664／644、ディレクトリ775／755。buildした環境のumaskの差）だけであることを確かめた。human ownerの判断（2026-10-03）で、
    **CIのJAR `fdffaf0c…`をb8の公開物として受け入れる**。実機試験のPASSは再利用する（release運用と責務分担 §7の「packaging／
    archive metadata」）。凍結set `b8-integrated-artifact-set-1`のMcRemoteの公開JARは`fdffaf0c…`（試験したJAR `7ab24fa1…`と中身は同じ）
- release identity verification（2026-10-03、coordinatorがGitHub APIで読むだけ照合）:
  - Python [v2320.0.0b8](https://github.com/Naohiro2g/minecraft-remote-api/releases/tag/v2320.0.0b8): title「minecraft-remote-api 2320.0.0b8」、
    prerelease=true、draft=false、tag target `52d35f5304e62f465c1f47ab47c00fe9bcf62470`（mainへfast-forward統合、mainの先頭と一致）。asset:
    wheel 195,068 bytes／`dcedff01…0180`、sdist 188,775 bytes／`9d56d92b…ad32`、`manifest.json` 681 bytes／`7aa2868f…9fc0`。manifestは
    schema `mc-remote.release-manifest` v1、`release_tag` `v2320.0.0b8`、`source_commit` `52d35f5`、`bundled_wirescope_source_commit` `df34849`。
    TestPyPIへの公開も成功（担当報告）。Windows検証用のwheel URLは
    `https://github.com/Naohiro2g/minecraft-remote-api/releases/download/v2320.0.0b8/minecraft_remote_api-2320.0.0b8-py3-none-any.whl`
  - Scratch [v2320.0.0b8](https://github.com/Naohiro2g/scratch-editor/releases/tag/v2320.0.0b8): title「mc-remote Scratch 2320.0.0b8」、
    prerelease=true、draft=false、annotated tagのtarget `691576f60b7f0824e1753bd6823901d01fbe2422`、developの先頭も`691576f`（`01cdb0b`は
    b9用のbranchに保持）。asset: `wirescope-app.zip` 83,746 bytes／`4cb34989…0a07`、`wirescope-app.manifest.json` 2,321 bytes／`6ea468f5…24d0`、
    `contracts.tar.gz` 1,908 bytes／`48948ba4…2390`、`manifest.json` 1,168 bytes／`122846bd…2887`。manifestはschema v1、`release_tag`
    `v2320.0.0b8`、`source_commit` `691576f`、OCIは`scratch` `sha256:d595992e05feb891ead10860a14eb292228968d8ca9460505a34fa1d24a1d8c0`、
    `bridge` `sha256:0d7802aba4af418a634afb74c52813810d3b9224ee1ae8e97a485551cf9d79dc`
  - McRemote [v1.21.11-2320.0.0b8](https://github.com/Naohiro2g/McRemote/releases/tag/v1.21.11-2320.0.0b8): title「McRemote 1.21.11 / 2320.0.0b8」、
    prerelease=true、draft=false、annotated tagのtarget `8f13b2f4dc14798899ab5153a0a647c2dea7aa18`（PR #12をmergeしたmainの先頭と一致）。
    asset: `mc-remote-1.21.11-2320.0.0b8.jar` 261,025 bytes／`fdffaf0c…80c6`（受け入れたCIのJAR）、`manifest.json` 387 bytes／
    `382a7a3e…037e`。manifestの`release_tag` `v1.21.11-2320.0.0b8`、`source_commit` `8f13b2f`、role `jar`のdigestが一致。release
    workflow run `37117743334`がsuccess
  - Latest: 3 repoとも変えていない（McRemoteは`v1.21.8-1.4.0`、Pythonは`v1214.10.11`、ScratchはLatestなし）
- gate result（公開）: **3 repoのGitHub prerelease公開identityを確認した（2026-10-03）**。残りはgateのclose（default branchへの
  統合の確認、各repoの`handoff-materials`の分類、parkの見直し、b9の移管の起点にするfixtureの一覧の記録）
- b9の移管の起点（2026-10-03、Scratchの返却）: 公開source `691576f`時点のfixture 12件（Protocol 7、WireScope 4、Bridge 1）の
  path、bytes、SHA-256、case数、consumerを[一覧](../14-evidence/artifacts/2026-10-03-b8-dev-live/scratch/2026-10-03-b8-close-inventory/FIXTURES_ja.md)に収容した。Protocolの主なものは`direction-lightning-v23.1.json`
  20,367 bytes／`586d24bf…0dce`／93 case、`entity-particle-v23.2.json` 36,481 bytes／`ca636b4a…39f2`／111 case、`sign-v23.json`
  5,043 bytes／`7ffb63c2…d30e`／7 group。VM runtimeは`@mc-remote/protocol`をimportせず、VMとWireScopeのtestがrepo相対pathでfixtureを
  読む。release manifestの`contracts`はScratch GUIのconfig schemaで、protocol fixtureの配布物ではない
- handoff-materialsの分類（2026-10-03）: McRemote、Python、Scratchの①の素材と、Scratchの③の素材のテキストを
  `14-evidence/artifacts/2026-10-03-b8-dev-live/`へ全文のまま収容した（一覧と収容しなかったfileは`INVENTORY_ja.md`）。②は各担当が
  後続（b9等）のために保持する
- close（2026-10-03、human ownerの判断）: **b8 gateをCLOSEDとする**。default branchへの統合は照合済み（McRemote main `8f13b2f`、
  Python main `52d35f5`、Scratch develop `691576f`がそれぞれtagと一致）。gateを閉じるときのpark確認（`2026-09-30-09`）で、API一覧、
  ケータリング、Windows、iPad、browser検証能力の行を更新した。各repoの`handoff-materials`の分類と、b9の移管の起点にする
  fixtureの一覧の記録は、hub NOTESのpark「b8 gate closeの残り」で追う
- authorized next action（2026-10-03、公開）: 各repoへ公開の指示票を出す。公開後、coordinatorがtag target、prerelease／draft、
  `manifest.json`のartifact identityをGitHub APIで読むだけ照合し、gateを閉じる
- non-claim: PyPI.orgへの公開とAPI freeze（b9）、capacity／soak／rollback（rc1。rollbackの範囲案はhub NOTESにpark）、public deploy、Scratch learner block、
  サウンド以外の新API（`2026-09-30-03`で初回stable後）、tooling移管（b9）、26.x（`2026-09-30-07`）、Java、
  初回stableの互換

## 2026-09-07 b7.post2（manifest.json導入・収集経路ランスルー／完走）

- gate coordinator: knowledge担当session。人間による明示handoffなしに他担当へ移さない
- human release owner: プロジェクトオーナー
- current phase: **ランスルー完走**。mc-remote-stackのCodexセッションが2026-09-07に収集→preset／order／lock確定→apply→doctorを実作業で通し、発見2件をStack側で手当てして完了した
- 目的: `2026-09-06-02`〜`2026-09-06-04`で確定したmanifest.json方式を実装し、release closeから収集・preset／order／lock確定・apply・doctorまでの経路を実際に通して検証する。protocol／APIは変更しない
- release mode: 軽量mode（`release-operations-responsibility-design_ja.md` §14）。protocol `23.1.0`／artifact `2301.0.0b7`のpost-releaseであり、新API、wire変更、b8実装を含まない
- version／tag表記: `.postN`（ドット区切り）を使う（`2026-09-07-03`）。Scratch `v2301.0.0b7.post2`、McRemote `v1.21.11-2301.0.0b7.post2`、Python `2301.0.0b7.post2`。既に公開済みの`v2301.0.0b7-post1`は差し替えない
- manifest contract: top-levelへ`schema`（`"mc-remote.release-manifest"`）、`schema_version`（整数）、`release_tag`、`source_commit`。`artifacts[]`は`kind`を必ず明示し、`kind:oci`は`locator`＋`digest`、`kind:https-file`は`file`＋`sha256`を持つ。WireScopeは`wirescope`（zip）と`wirescope-manifest`（detached manifest）の2件を個別に載せる。contractsは`contracts.tar.gz`（role `contracts`）。Pythonは`bundled_wirescope_source_commit`をtop-levelへ持つ。manifestはrepo単位で生成し各repo自身のReleaseへ添付する（横断統合manifestは作らない）
- 参加component: McRemote／Python client／Scratch editor（Bridge・WireScopeはScratch releaseへ同梱）。human release ownerの指定により実施した
- 公開されたrelease（coordinatorがGitHub APIでread-only照合）:
  - Scratch `v2301.0.0b7.post2`（source `f133fc95ed7b23109cc1908dc4f0dae066510258`）。manifest roleは`scratch`（oci `ghcr.io/naohiro2g/mc-remote-scratch@sha256:738dae72…`）／`bridge`（oci `ghcr.io/naohiro2g/mc-remote-bridge@sha256:099d24d5…`）／`wirescope`／`wirescope-manifest`／`contracts`の5件
  - Python client `v2301.0.0b7.post2`（source `b94af23404d3f197b37060c0a272a1a1cd972f7d`）。role`wheel`／`sdist`、`bundled_wirescope_source_commit`＝`0be46fcfaca409a5ede10f592520d93e7c59ba15`
  - McRemote `v1.21.11-2301.0.0b7.post2`（source `f99ee8046e1a000699e6c38a4d8625f9918832c5`）。role`jar`
- manifest schema適合: 3件とも`schema`＝`mc-remote.release-manifest`／`schema_version`＝`1`を持ち、全artifactが`kind`を明示していた。tagは3件とも`.postN`ドット表記（`2026-09-06-04`／`2026-09-07-03`のとおり）
- 成功基準（ランスルーの観測対象）: release close直後に開始し、収集がrelease tag 1件の指定だけで完結すること。人間またはagentが個別のcommit／digestを会話やhandoffテキストから思い出す場面が発生しないこと。通常（非ケータリング）でserver起動まで10分未満、ケータリング型でも小幅な追加に収まること（`2026-09-06-02`）
- ランスルーの発見と手当（いずれもStack側でmerge済み。coordinatorはPR本文の申告を受理し、実装の正しさを独自に判定しない）:
  - 非対話SSHで`uv`がPATHに無く、runbook stepが`command not found`で止まった。call siteごとの回避でなく、pinned `uv`を`/usr/local/bin`へsymlinkして解決（mc-remote-stack PR #49）
  - 前presetのprojectから持ち越されたoperator noticeが、対象releaseのScratch product configが既に表示している内容と重複した。`plan`／`apply`／`doctor`はいずれもPASSしている——operatorとproduct noticeの重複は意図的に行う場合があり、機械には持ち越し事故と区別できないため`doctor`の検査対象にしない。収集直後に人間へkeep／edit／add／deleteを問うcheckpointをrunbookへ置く手当てとした（mc-remote-stack PR #50）
- 成功基準に対する観測: 収集段階で個別のcommit／digestを会話やhandoffから思い出す場面は報告されなかった。発見2件はいずれもidentity解決ではなく、環境bootstrapと人間判断の欠落だった。所要時間は未計測のため10分基準の達成可否は主張しない
- 未検証の境界: WireScopeの横断real-browser E2E（同一artifactをPython／Scratch両sourceで順に使う）とhome alphaが未完で、Stack後続gateの再判定も未了（`15-wirescope/wirescope-station-attach-design_ja.md` §10 step 7／step 9）。`2026-09-06-01`によりrelease判定条件はこの欄で扱い、未達のまま進める場合は再開条件をここへ記録する
- 既知の前提: b7以前の公開済みreleaseにはmanifestが無い。既存releaseのartifact identityは本ファイルの凍結済みexact setを正本とする（`deployment-interface-design_ja.md` §4）
- authorized next action: mc-remote-stack担当（Codexセッション）が、収集→preset／order／lock確定→apply→doctorのランスルーを実施し、観測を返す。target host、exact set、実施範囲はhuman release ownerとcoordinatorが指定するまで拡張しない。実行commandの正本はStack runbookに置き、本ファイルへ複製しない（`2026-09-04-04`）
- 返却してほしいもの: 実際に使ったrelease tagとmanifest identity、収集で手が止まった箇所（会話やhandoffから値を思い出す必要が生じた箇所）、各段階の所要時間、doctorの結果、未実施範囲、non-claim
- gate result: **ランスルーの目的（収集経路が実作業で通ること）は達成**。coordinatorが確認したのはGitHub API上のrelease identityとmanifest schema適合までで、実機のapply／doctor結果はStack担当の報告として受理した（`2026-09-03-07`）。横断release gateとしてのGREENは主張しない
- B8への投影（2026-09-23確認、`2026-09-23-02`）: この完走で`2026-09-04-04`のB8 HOLD再開条件は満たされた。B8 contract lockと実装を再開可能とする。B8 release GREEN、public deploy、shared環境変更の許可はこの観測から導かない
- non-claim: b8実装、protocol変更、public deployの可否、初回stable互換は本gateに含めない

## 2026-09-02 b7横断release gate（CLOSED）

- gate coordinator: knowledge担当session。人間による明示handoffなしに他担当へ移さない
- human release owner: プロジェクトオーナー
- current phase: **GitHub prerelease公開完了／b7 gate close**。McRemote／Python／Scratchの3リポをdefault branch（main／main／develop）へ統合し、`v1.21.11-2301.0.0b7`／`v2301.0.0b7`／`v2301.0.0b7`をprerelease公開した。Java／Stackは今回動かさない。OCI pushは未実施
- contract: protocol `23.1.0`／artifact `2301.0.0b7`、`10-protocol/wire-format-design_ja.md` §5.8.2、DECISIONS `2026-09-01-01`／`2026-09-01-02`。permission改訂はhello時snapshot、`mcr.online`／`mcr.offline`独立、状態不一致session close、`mcr.lightning`削除
- exact source set: `b7-integrated-source-set-1`。McRemote `main@3d5f710db97f4b14613f7e0abaafd535701d1906`、Python `main@8f4bc4b96ae74fb5370a3d804676cd07e5352346`、Scratch `develop@773e2984132d82bb6e740d6458107fe42ef68a0a`
- shared fixture: 20,367 bytes、93/93 unique、SHA-256 `586d24bf40136eec31f1827f23ef5b317f15100a17a635d7fe9f165e0af40dce`。三default branchでexact一致。ownerはpark判断どおりScratch内`@mc-remote/protocol`を維持
- gate manifest identity: 正式pre-OCI manifestは未成立。coordinator生成`b7-integrated-artifact-input-1`／manifest SHA-256 `f77242b5…1de8`は参考観測として履歴保持するが、owner provenanceを欠くためgate入力へ使わない
- verification: McRemote／Python担当の統合artifact返却は維持する。Scratch owner set 2（`0be46fcfa…`、direction／lightning learner block実装込み）の四成果物をcoordinatorがlocal stagingでbytes／SHA-256照合し一致。branch実在・HEAD一致・lineage ancestry（`773e298`→`57e2885`→`3d5142f`→`31ca03c`→`0be46fc`）もGitで確認済み。旧「Scratch非参加」判断は`2026-09-02-01`で撤回
- component artifact identity（`b7-scratch-owner-artifact-set-2`、詳細は`13-scratch-client/b7-owner-artifact-generation-instructions_ja.md`）: GUI tar 234,651,616 bytes／SHA-256`d6a569f1…20b8c`、Bridge中間tar 3,052 bytes／SHA-256`11199a8e…31c72`（b6と一致）、WireScope ZIP 79,418 bytes／SHA-256`98d684dc…a263b8`、manifest 2,321 bytes／SHA-256`7498e321…f028f`。test: Protocol28/28、Bridge30/30、WireScope134/134、GUI unit476/1skip、integration127/7skip、Playwright8/8
- component artifact identity（Python更新版）: `codex/b7-wirescope-set2@91a25d317c95570fd9d92b5e63a5f585a856eda3`（parent`8f4bc4b9…`、coordinatorがancestryとbundled WireScope pair一致をGitで確認）。wheel 196,970 bytes／SHA-256`81540d22…6d2ba`、sdist 203,313 bytes／SHA-256`55a9915b…b37a0b`。旧wheel/sdist（177,243／183,908 bytes）はb5時点bundled WireScopeを含むため失効。全回帰253 passed、targeted WireScope/b7 112 passed
- **exact set凍結（`b7-integrated-artifact-set-1`）**: protocol `23.1.0`／artifact `2301.0.0b7`。
  McRemote `main@3d5f710db97f4b14613f7e0abaafd535701d1906`／JAR 222,951 bytes SHA-256`f08388cf393e02db1eb605e707dfaec890792e7a475de5a51caacbc940028ee9`。
  Python `codex/b7-wirescope-set2@91a25d317c95570fd9d92b5e63a5f585a856eda3`（parent`8f4bc4b96ae74fb5370a3d804676cd07e5352346`）／
  wheel 196,970 bytes SHA-256`81540d22b1ee05d7b24bd2e6c9270a37a194c6c1ddc868148a8263624826d2ba`／
  sdist 203,313 bytes SHA-256`55a9915b7607e35e2c1f335561b65fcd38deff90fe49f5b56c65122665b37a0b`。
  Scratch `agent/b7-scratch-wirescope@0be46fcfaca409a5ede10f592520d93e7c59ba15`／
  GUI 234,651,616 bytes SHA-256`d6a569f1f315ca06a24f9d7a987129e824f5df60eb32d226dd6d776f47d20b8c`／
  Bridge中間 3,052 bytes SHA-256`11199a8e6966e8a5160411104934498657f4befd3d27a8fc25c88f51afa31c72`／
  WireScope ZIP 79,418 bytes SHA-256`98d684dc15f369f6568d249357d8fd3af11893859d3c07c2554295df19a263b8`／
  manifest 2,321 bytes SHA-256`7498e32150884aec8c3d562b454d8b042032aa21893ae7fe886c06df2baf028f`。
  shared fixture 20,367 bytes／93 cases SHA-256`586d24bf40136eec31f1827f23ef5b317f15100a17a635d7fe9f165e0af40dce`。
  Java／Stackはこのsetに含めない（b6 baseline維持）。source／artifact identityが一つでも変われば本freezeは失効する
- live-human結果: `2026-09-03-b7-direction-lightning-live`。Python segment PASS（direction／entity direction／lightning、視聴覚確認）、Scratch／WireScope segment PASS（同5 method、real-browser視聴覚確認）。McRemote plugin側blockerは`2026-09-01-b7-direction-lightning-live`のaddendumで既にCLOSED。四component全てのlive-human完了。証跡: [`14-evidence/records/2026-09-03-b7-direction-lightning-live_ja.md`](../14-evidence/records/2026-09-03-b7-direction-lightning-live_ja.md)
- release後是正候補（b7 candidateは変更せず搬送）: WireScope保持windowの空振り占有、Scratch数値入力欄のCtrl+C不動作、server backpressureをclient切断と誤案内するGUI表示。詳細は上記evidence record
- gate result: **GREEN — b7横断技術gate完了／GitHub prerelease公開identity確認完了**
- release authorization: プロジェクトオーナーの明示承認（2026-09-03）。McRemote `v1.21.11-2301.0.0b7`を`3d5f710db97f4b14613f7e0abaafd535701d1906`（既存default）へ、Pythonは`v2301.0.0b7`を`91a25d317c95570fd9d92b5e63a5f585a856eda3`へ、Scratchは`v2301.0.0b7`を`0be46fcfaca409a5ede10f592520d93e7c59ba15`へ固定。Python `main`とScratch `develop`はcoordinatorがScratch担当の分岐なし確認後、これらcandidateへstrict fast-forward統合してから公開した。各releaseはprerelease ON、draft OFF、Latest非対象
- release identity verification: McRemote [v1.21.11-2301.0.0b7](https://github.com/Naohiro2g/McRemote/releases/tag/v1.21.11-2301.0.0b7)はtag target `3d5f710db97f4b14613f7e0abaafd535701d1906`、JAR asset 222,951 bytes／SHA-256 `f08388cf393e02db1eb605e707dfaec890792e7a475de5a51caacbc940028ee9`。Python [v2301.0.0b7](https://github.com/Naohiro2g/minecraft-remote-api/releases/tag/v2301.0.0b7)はtag target `91a25d317c95570fd9d92b5e63a5f585a856eda3`、assetsなし、release notesにwheel／sdist digest記載。Scratch [v2301.0.0b7](https://github.com/Naohiro2g/scratch-editor/releases/tag/v2301.0.0b7)はtag target `0be46fcfaca409a5ede10f592520d93e7c59ba15`、assetsなし、release notesにGUI／Bridge／WireScope digest記載。三件ともprerelease=true、draft=false、既存stable Latest（McRemote `v1.21.8-1.4.0`、Python `v1214.10.11`、Scratchはlatestなし）を変更していないことをGitHub APIで確認した
- authorized next action: default branch統合とrelease identity確認をもってb7 gateをcloseする。PyPI／TestPyPI、registry publish、public deploy、runtime／server変更、b8実装はこのrelease確認に含めない
- non-claim: PyPI／TestPyPI、npm、Modrinth、public server deploy、通常dev環境runbook改訂を主張しない

## 2026-08-27 b6横断release gate（CLOSED）

- gate coordinator: knowledge担当session。人間による明示handoffなしに他担当へ移さない
- human release owner: プロジェクトオーナー
- current phase: **GitHub prerelease identity確認完了／b6 gate close**。`b6-artifact-candidate-set-4`を人間承認後に三repoのtag／GitHub prereleaseへ公開し、tag target、prerelease／draft、Latest非対象、McRemote JAR asset、release notes digestをAPIで確認した
- contract maturity / required test tier: b6 wire contract、共有fixture、target、server runtime identityは固定・照合済み。Tier 2で見つかった二件はScratch GUI／WireScopeのclient-only change coneで閉じ、set 1／2の観測履歴を残してset 3を固定した。b6横断技術gateと公開identityをGREENとして閉じるが、Tier 3完了やstable互換は主張しない
- knowledge contract: `10-protocol/versioning-design_ja.md` §10.11.4、`10-protocol/wire-format-design_ja.md` §5.4／§5.8／§7.3、`10-protocol/beta-to-stable-release-roadmap_ja.md` §3.1、`10-protocol/b6-compatibility-fixture-plan_ja.md`、`15-wirescope/wirescope-deployment-design_ja.md` §14。DECISIONS `2026-08-26-05`／`2026-08-26-06`／`2026-08-26-08`／`2026-08-27-01`／`2026-08-27-02`／`2026-08-27-03`／`2026-08-28-01`。core b6 contract baselineは`b47d979c6779842e9eea892e90f69f0bdbd4dc4b`
- gate manifest identity: Tier 2 evidence入力は`b6-artifact-candidate-set-3`、現行sourceは`b6-integrated-source-set-1`、OCI前の六artifactは`b6-integrated-artifact-input-1`として履歴固定する。入力manifest SHA-256は`1a3b40fc3747359bd2a206f37aa4b8508989b97aedc6b6d584d8cfd49b3c4a4b`。六artifactとScratch／Bridge OCIを`b6-artifact-candidate-set-4`として固定した。OCI identity JSONのSHA-256は`f7229cf2484858867a52b782f8de89c358b6920532555f06e955f05e08413634`。人間可読のbinding recordは`10-protocol/b6-artifact-candidate-record_ja.md` §7〜§10である
- exact compatibility set / freeze status: **公開release identityとして凍結**。McRemote `main@4e8f1ff1bd48bfa28c465f2dc24060fbb419317f`、Python `main@a30a37b15658da655fe1e3535a73fb0e80c06f56`、Scratch／Bridge／WireScope `develop@df9264ec355dd722a848df46e96d4b0fc9340ca2`。protocol `23.0.0`、artifact version `2300.0.0b6`。三repoのtagは各SHAを直接指す
- component readiness:
  - McRemote: clean exportで149/149件とJAR生成をPASSし、JAR 204,463 bytes／SHA-256 `0ec8d4c0b105f3034361b260fc39fcb78013e932e684d34d5ca95c9a6c6a87a6`をdurable stagingと通常devへ固定した。オンライン0人、旧candidate JARのrollback入力を確認して正常停止・一件交換・再起動し、version、credential `HEALTHY`、標準listener、auth否定4 pathをPASSした。新規session pairing後の認証済みhello＋`catalog.get`、同じJARの正常再起動後にpairingなしで同じ期限内tokenを再利用した`catalog.get`もPASS
  - Python: 統合後mainの全source treeはcandidateと同一。clean tarballで242/242件をPASSし、再生成wheel／sdistはset 3とbyte-for-byte同一の`0887807f…1877b`／`0507a10c…da3b`だった。digestをrelease notesへ固定し、binary asset／PyPIなしのGitHub prereleaseとして公開した
  - Scratch: candidateをconflictなしでdevelopへno-ff mergeし、機能差分なし。isolated clean checkoutの`npm ci`＋全workspace production buildをPASSし、GUI tarは旧setと同一`1757f665…7ef5`、WireScope ZIPも同一`b3d62702…ca315`、統合SHAを持つmanifestは新digest`8570d3ee…296f`として固定した。owner報告はprotocol 22/22、WireScope 130/130、Bridge 30/30、GUI 471件PASS＋既知1 skip。Scratch VM aggregateの総数と内訳の表記差はfull suite exact集計PASSへ読み替えないが、関連suiteのisolated PASSとbuild／Tier 2実証が成立し、新規regression観測がないためb6 blockerにしない。manual workflow run `33136505029`でScratch／Bridge OCI build／push／identity生成をPASSし、digestをrelease notesへ固定したGitHub prereleaseとして公開した
- change cone: b6必須はsign三操作、`pickaxe_poke`、Scratch project／sprite browser保存、protocol 23 cleanup。WireScope表示filter／`dropped_frames`／mini配置／poll pair安定化／表示停止はclient-only companionであり、server wire、observer schema、plugin、Python、Bridgeを変更しない
- reused PASS / rationale: set 3のTier 2実証は統合sourceの祖先candidateへ結び、履歴として再利用する。Python／Scratchの統合には機能差分がない。McRemoteの追加change coneは既にb4／b5で実測済みのsession token永続化だけで、production blobも同一のため、全Tier 2 E2Eは反復せず新JARの最小統合smokeへ限定する。Scratch aggregateは全件PASSへ書き換えず、isolated PASSと未返却の集計内訳を分けて保持する
- canonical case audit: `10-protocol/b6-compatibility-fixture-plan_ja.md`。protocol／artifact identity、handle、sign、`pickaxe_poke`、legacy method不在をcase IDへ分け、source candidate set 1のgap、set 2のowner発行と投影、`data.allowed`追補、source candidate set 3のPASSまで記録した。artifact candidate set 1〜3とは別の番号列であり、根本wire shapeの再設計を要求する差分はない
- shared fixture owner: Scratch `agent/b6-source-refresh@104f194d…`の`@mc-remote/protocol/test/fixtures/`。`sign-v23.json`はSHA-256 `7ffb63c264602cba56117eefff1f9604b955df04c5cc655e877772b8ff7cd30e`、`events-v23.json`は`31760d267f3c2641042fbe8595fda9c259134a1c05423271a99cb74da1efa9aa`。三repoの配置bytes、case接続、McRemote productionのsign error順を照合し、共有fixture gate PASS
- target and preflight: 人間承認により論理deployment `dev-integration`、物理hostはホームサーバー`home-host-2`、host-native `run.sh`＋Screen runtimeを再利用する。2026-08-27のread-only preflightでは旧systemd版はinactive、`Minecraft server` Screen sessionと標準port `25565`／`25575`が稼働中で、Paper JARはb5と同じSHA-256 `5ffef465eeeb5f2a3c23a24419d97c51afd7dbb4923ff42df9a3f58bba1ccfba`、現行b5 McRemote JARは公開releaseと同じ`f7ddbcb5a92acadfe1adb7a9f6a4f50a05707e2eefbd1c01ff9aeeebe0a36547`だった。private address、player UUID等のraw log値は本票へ収録しない
- staging and runtime result: set 1〜3を上書きせず、統合後六artifactと入力manifestを別のdurable stagingへ固定して全size／SHA-256を再照合した。通常devは旧candidate JARから統合JARへ一件だけ交換し、Paper、world、config、credential backendを維持した。server起動、新規session認証済み代表call、同じJARの正常再起動後session再利用までPASS。既存`run.sh`を別Screenで包んだ初回操作はserver開始前に終了し、dead outer sessionを除去して`run.sh`を直接実行した。この訂正で製品入力は変更していない。raw token、pairing code、private address、player identityは収録しない
- release authorization: プロジェクトオーナーの明示承認（2026-08-28）。McRemote `v1.21.11-2300.0.0b6`、Python `v2300.0.0b6`、Scratch `v2300.0.0b6`を上記default branch SHAへ固定し、prerelease ON、draft OFF、Latest非対象で公開する。PyPI、Modrinth、public server deploy、通常dev再構築は含めない
- release identity verification: McRemote [v1.21.11-2300.0.0b6](https://github.com/Naohiro2g/McRemote/releases/tag/v1.21.11-2300.0.0b6)はtag target `4e8f1ff1bd48bfa28c465f2dc24060fbb419317f`、JAR 204,463 bytes／SHA-256 `0ec8d4c0…a87a6`、release notes SHA-256 `731f491b…2059`。Python [v2300.0.0b6](https://github.com/Naohiro2g/minecraft-remote-api/releases/tag/v2300.0.0b6)はtag target `a30a37b15658da655fe1e3535a73fb0e80c06f56`、assetsなし、release notes SHA-256 `d7e8293c…55c`。Scratch [v2300.0.0b6](https://github.com/Naohiro2g/scratch-editor/releases/tag/v2300.0.0b6)はtag target `df9264ec355dd722a848df46e96d4b0fc9340ca2`、assetsなし、release notes SHA-256 `a81a0bed…842a`。三件ともprerelease=true、draft=falseで、既存stable Latestを変更していない
- component close verification: McRemoteは三b6 candidate branchがtag／mainの祖先で、protocol／artifact versionと未批准API不在を確認した。Pythonはb6 candidateがtagの祖先で、PyPI／TestPyPI非公開を維持し、post-release ledger `PUBLISHING.md`を`main@b66e7815a2d35101a2e57ce61e91c1993671cb1d`で更新した。Scratchはb6関連branchのcommitまたはcherry-pick内容がtag／developへ全収容され、OCI workflow／digestと再生成WireScope artifactがrelease identityへ一致した。三repoともb6未収容commitなし、branch／worktree削除なし、追加実装なし
- authorized next action: release identityとcomponent close確認をもってb6 gateをcloseする。Python `README.md`のPackage Information表をb5から公開済みb6へ更新する小follow-upだけを残す。Paper 26.2 compatibility pulse、browser bootstrap整理、b7以降のAPI再編は別taskとして起票し、b6 gateへ戻さない
- resolved human decision: `2026-08-27-01`で現行WireScope表示filterをb6 client-only UX v1として受理し、後続の実使用からpending pair保留、表示signatureによるDOM安定化、「表示を一時停止」を同じclient-only UXへ具体化した。表示停止は観測／pollを止めず、通常時の非点滅／copy安定化の代替にしない。正本は`15-wirescope/wirescope-deployment-design_ja.md` §14
- resolved observer boundary: 現行observer allowlistがb6 sign三操作を含まない点は、`2026-08-27-01`がallowlist拡張を含めないと明記した範囲どおり、b6では**WireScope v1の非必須観測範囲**と判定する。signの互換性はScratch APIと実worldで確認し、WireScope E2Eはhello／`pickaxe_poke`／現行allowlist method／`dropped_frames`を使う。filterの`world`分類からsign frame観測済みと推測せず、本判定を理由にScratch SHAを変えない
- resolved Bridge package boundary: set 1〜3の`mc-remote-bridge-dist.tar.gz`はViteが`ws`をexternalizeした`dist/`だけの中間buildで、単独deploy可能なrelease artifactではない。`2026-07-14-04`、Bridge Dockerfile、manual image workflowが既に、`dist/`＋`package.json`＋lock済み`node_modules/ws/`だけを非root runtimeへ入れるmulti-arch OCIを正としている。tarへdependencyを追加する新形式は作らず、残件を統合sourceからのOCI生成／digest固定／container smokeへ限定する
- evidence: `14-evidence/records/2026-08-27-b6-tier2-integration-pulse_ja.md`はset 1初回pulse、`14-evidence/records/2026-08-28-b6-scratch-wirescope-live-human_ja.md`はpoke／Scratch／WireScope継続pulseとset 2／3 change cone、`14-evidence/records/2026-08-28-b6-integrated-artifact-smoke_ja.md`は統合後artifact入力とMcRemote最小runtime smokeを記録する
- gate result: **GREEN — b6横断技術gate完了／最終artifact candidate確認完了**。host-native通常dev、実browser、component test／build、共有fixture、統合後JAR smoke、OCI registry identityの範囲でb6 release candidateを受理する
- non-claim: 観測target変更後の自動再開、live `dropped_frames`、Scratch full suite exact aggregate、OCI runtime deployment smoke、public server deploy、PyPI／Modrinth公開を主張しない。これらをGitHub prerelease作成のblockerにしない
- rollback: 公開済みb5 exact release set。b6 rollback実操作は未実施

## 2026-08-21 b5横断release gate（CLOSED）

- gate coordinator: knowledge担当session。人間による明示handoffなしに他担当へ移さない
- human release owner: プロジェクトオーナー
- current phase: **b5 prerelease identity確認完了／技術gate close**。3 componentのGitHub prereleaseがexact setへ固定され、tag target、公開状態、Latest非対象、asset／release notes digestをAPIで確認した
- contract: 技術scopeはDECISIONS `2026-08-21-01`／`2026-08-21-02`／`2026-08-22-02`、進行責任は`2026-08-21-03`／`2026-08-21-04`。DimensionKeyの説明正本は`10-protocol/dimension-key-design_ja.md`
- exact compatibility set / freeze status: **凍結**。McRemote `bbbb53602a9c375e2ead3ee4c22174d5cf424f55`／JAR 195,998 bytes・SHA-256 `f7ddbcb5a92acadfe1adb7a9f6a4f50a05707e2eefbd1c01ff9aeeebe0a36547`、Scratch `1a11c46bac5696afd3f494caac56ae682ed00fb0`／CI run `32574020556`／GUI build artifact ID `9476135596`・digest `sha256:a5fef95460d2e07accd5eb82276def9eafa36692166e1db34e833447e6f6865e`／Bridge artifact ID `9476136894`・digest `sha256:2b84bf753ac67ea4906c9beb590cdb63d03da282015e40995ec129e3697b8e7b`／common WireScope ZIP `407031d5…a6964`・manifest `15d0c6b9…5bda`、Python `64b0f8831fa33e74f1b70b9102b3f29ec99b8e14`／wheel 170,271 bytes・SHA-256 `370f0fef3d5124a1024cbea8dfb4c65f2080cb545ab342086a827287d0f3f195`／sdist 175,715 bytes・SHA-256 `4337c6502f2be58e2bbf526d657c3f41d962bab08dd5a68eeb9527d66c9896b6`を一組とする。protocol `22.0.0`、artifact `2200.0.0b5`、observer schema／session／handoff／station attach version `1`、compatibility revision `v1.1`。いずれかのsourceまたはartifact identityが変わればこのfreezeを失効させる
- landing verification: `2026-08-21-03`／`2026-08-21-04`の責務契約は全担当で一致。McRemote、Python、Scratch／WireScopeはknowledge `f9d5dc7780ab2673b8872dc7481d230e10ca95d9`とremote mainの一致、`2026-08-22-02`との設計差分なしを確認した。各返却で列挙された差分はknowledge契約の不一致ではなく、旧world契約candidateの未追従実装である。設計再検討へ戻さず、3担当の実装とpush済みidentity返却を許可する
- DimensionKey component refresh:
  - McRemote: **candidate入力固定済み**。remote branch `codex/b5-reproducible-jar@bbbb53602a9c375e2ead3ee4c22174d5cf424f55`。共通DimensionRef codec／resolver、`Bukkit.getWorld(NamespacedKey)`、`build.setDimension`、hello／build context／player／event／entity handleの`dimension`、`unknown_dimension`／`entity_dimension_changed`を実装し、旧method／field／alias／fallbackを撤去した。Java 95 tests、runner 4 tests、clean build、構文検査、diff check PASS。独立clean checkout 2件のJARはbyte-for-byte一致。JARは195,998 bytes／SHA-256 `f7ddbcb5a92acadfe1adb7a9f6a4f50a05707e2eefbd1c01ff9aeeebe0a36547`
  - Scratch／WireScope: **candidate入力固定済み**。remote branch `agent/b5-protocol22-block-value@1a11c46bac5696afd3f494caac56ae682ed00fb0`。DimensionKey command／DTO／build context、標準menuと一般namespace自由入力、validator／adapter／表示を同時更新し、旧union／alias／shimを撤去した。CI run `32574020556`は全job PASS。GUI build artifact ID `9476135596`／digest `sha256:a5fef95460d2e07accd5eb82276def9eafa36692166e1db34e833447e6f6865e`、Bridge artifact ID `9476136894`／digest `sha256:2b84bf753ac67ea4906c9beb590cdb63d03da282015e40995ec129e3697b8e7b`。common WireScope ZIPは59,836 bytes／SHA-256 `407031d5e64279d90572f0843c788d2e4d9daac5b1ad12ffa121fa7f9fca6964`、manifestは2,321 bytes／SHA-256 `15d0c6b9a46ee68ac93dc850c9c5014c46476f7af1a49c7e98b2397cd7f95bda`。同一commitから2回生成してbyte-for-byte一致。observer schema／session、Scratch handoff、station attachはversion `1`
  - Python: **candidate入力固定済み**。remote branch `codex/b5-structured-block-value@64b0f8831fa33e74f1b70b9102b3f29ec99b8e14`。`setDimension()`、canonical build contextの原子的同期、player／event／guard、observer／stationをDimensionKeyへ更新し、旧world API／field／unionを撤去した。Scratch exact sourceからNode `24.19.0`で独立再生成したcommon WireScopeとPython同梱物はbyte-for-byte一致。Python 3.11／3.13で各225 tests、lock／compile／fixture／metadata／RECORD／license検査PASS。独立clean checkout 2件のwheel／sdistはそれぞれbyte-for-byte一致。wheelは170,271 bytes／SHA-256 `370f0fef3d5124a1024cbea8dfb4c65f2080cb545ab342086a827287d0f3f195`、sdistは175,715 bytes／SHA-256 `4337c6502f2be58e2bbf526d657c3f41d962bab08dd5a68eeb9527d66c9896b6`
- component readiness（以下の旧candidate PASSは影響外の観測履歴として保持し、DimensionKey sliceの合格には使わない）:
  - McRemote: **live-auto segment PASS**。source `fc84c8fd5e41c07c5d89671f193fdb7012eabd36`／JAR SHA-256 `7f9bf3616accc27cac100c705aa3bfc722024978a76a5505015d80047054012f`をhost-native `dev-integration`で実行し、runner全項目PASS。修正対象の`world.spawnParticle`は未ロードchunkのload／generate後にaccepted count `1`、`world.spawnEntity`は256 unique handles、257件目`entity_capacity_exhausted`、別epoch独立を実機確認した。structured block、`getBlocks`、`getHeight`、FIFO／flush、1041 notification burst、`events.poll`、validationもPASS。serverは試験後もactiveで標準portを待受。旧source `ef025ce5…`／JAR `17cdc457…aeb6`は修正前candidateとして失効する。試験で生成したentity／blockは再生成可能なruntime stateであり清掃を後続segmentの開始条件にしない。stale／latest cursor、server poll上限縮小、reconnect後cursor失効、3種eventの人間操作は本segmentのnon-claimとして後続へ送る
  - Scratch／WireScope: **決定論的component candidate準備済み**。remote branch `agent/b5-protocol22-block-value@602ecdf809f87a7e33e50d7c465b7248429e26dc`、protocol `22.0.0`／artifact `2200.0.0b5`。CI run `32504972088`はexact headのBuild／Scratch VM／Scratch GUI／Test Resultsが全てsuccess。GUI build artifact ID `9455095975`／digest `sha256:4b8186a32cdeba62dfaf69a58e95c909dcd0351559b6b30459aba4e0b72c9592`、Bridge artifact ID `9455099784`／digest `sha256:cab330cabf38351699bca92e3c22a6299cb23ddaecd7c9c39788f998df284950`。common WireScope ZIPは59,340 bytes／SHA-256 `f3ffaa1c55122b21acaccf9467bbd39c775c44d7e982fa3b11658d10a14b0f49`、detached manifestは2,321 bytes／SHA-256 `b7565dd7f4883020737bbe5f5dfb28819862d0edc54bb4b4d5503d99c5d65780`。manifestはsource commit、Node `24.19.0`、`npm ci && npm run build:artifact --workspace=@mc-remote/live -- --source-commit 602ecdf809f87a7e33e50d7c465b7248429e26dc`、observer schema／session／handoff／station attach version `1`を固定。専用CI uploadはなくlocal `/tmp`を取得元にはしないため、Pythonがpush済みsourceから独立再生成して両SHAへ一致させる。live未実施
  - Python: **決定論的component candidate準備済み**。remote branch `codex/b5-structured-block-value@af2b19dd4a4f0404c4bde439021ca7e017904a04`、protocol `22.0.0`／artifact `2200.0.0b5`。push済みsource内のWireScope ZIP／manifest blobをknowledge coordinatorが再hashし、ScratchのSHAと一致。wheelは167,478 bytes／SHA-256 `a3dacff46027108a6216ded320ad7b75f9b42b4dbdb3e424059c49e0935fcf0c`、sdistは172,944 bytes／SHA-256 `e6684f15197d165203c8b5b9f99669b16893de19f95cfe2456074359e43403fd`。clean commitからのbuild再現、52 focused tests／216全決定論的tests、compileall、metadata／RECORD／license／corresponding source検査PASSと担当報告。observer schema／session／handoff／station attachはversion `1`、compatibility revision `v1.1`は別管理。Actions workflow／runはなく、wheel／sdistはsource commitとexact digestから再生成・照合する。live未実施
- frozen runtime policy / schema: protocol `22.0.0`、artifact `2200.0.0b5`、Minecraft `1.21.11`。plugin command FIFO `1024`、response queue `64` frames、event ring `256` events／`262144` bytes、event poll default／server max `64`／`64`、entity handles `256`、particle count `1000`、work request／session／player／global `4096`／`4096`／`8192`／`32768`、compact poll response最大`61440` bytes。Python send queue `1024`、request／flush timeout `60.0`秒（timeout時は完了不明、自動retryなし、connection回収）、TRACE delay既定`0.25`秒／範囲`0.0`〜`2.0`秒。observer schema、observer session、Scratch handoff、station attachはversion `1`、compatibility set revisionは`v1.1`、observer session frame最大`65536` bytes
- environment preparation correction: プロジェクトオーナーのいう「通常dev環境」は、ケータリング型でないだけでなく、**Docker／Composeを使わずホームサーバー（`home-host-2`）上でPaper／McRemoteを直接動かすhost-native環境**を指す。knowledge coordinatorがこれを「非ケータリングの永続環境」とだけ解釈して`home-server@5`／`compose@5`を採用したのは誤り。knowledge commit `e854039646a84468b506c2c286bc5314f1e10d20`によるapply／doctor許可を撤回する
- invalidated Docker path: Stack PR `#26`／`#27`／`#28`とその検証事実は履歴として保持するが、本gateの通常dev targetとして`home-server@5`、container runtimeを内包する`mcremote-paper@7`、OCI index `sha256:7f69fd6688e03495c8a8f5a46e8a8e82001b4465f4b55bdcd024c02c3624d8c8`、container内Java `jdk-21.0.11+10`、adapter `compose@5`を採用しない。order semantic `97561f1b49aa8f4d96e59ab24647ff2fb3ef93dab670178c33dc9867f13c708d`、lock identity `sha256:b5840f077f0a6fd55221be1795751cad809da00a033933df3f461ca2292ab705`、render manifest `6cd55bd02b6ed52958e6ee163ab852ec809bc0c01541f571e3943e75d3778ea6`はこのgateへapplyしてはならない
- reusable preparation: Stackのreview済みartifact import、標準port `25565`／`25575`、未知listener時のreadiness取消、Paper `1.21.11-132`（54,846,016 bytes／SHA-256 `5ffef465eeeb5f2a3c23a24419d97c51afd7dbb4923ff42df9a3f58bba1ccfba`）の照合結果は再利用できる。旧McRemote JAR `17cdc457…aeb6`のCAS照合結果は履歴として保持するが、現行live setのartifact identityには使わない
- environment staging result: 訂正前のknowledge commit `e854039646a84468b506c2c286bc5314f1e10d20`による許可とHOLD訂正が入れ違いになり、Stackは旧lockを用いたDocker applyを一回実行した。containerはrunning／healthy、Paper／McRemoteのread-only mountと3 managed volumes、OCI index、order／lock／compose／render bindingは旧setと一致したが、doctorはgit-build artifactの`output_filename`／`output_sha256`を共通mount検査が`filename`／`sha256`として読まない実装差分により`doctor_artifact_mount_mismatch`でFAILした。order／lock／generated file／containerの手修正、再apply、rollback、製品live試験は行っていない。この失敗をhost-native gateの失敗へ読み替えず、Docker経路の観測として保持する。runtimeは停止確認が返るまで**意図しない稼働中state**であり、通常dev readinessを取り下げる
- host-native first smoke: knowledge `b84e9901265f15bb9e0ccd30a74be5a2bdc130c5`により旧Docker runtimeを停止し、OpenJDK `21.0.11+10`、Paper `1.21.11-132`、McRemote `1.21.11-2200.0.0b5`をsystemdで直接起動した。Docker container非稼働、port解放後のhost-native listen、workstation LAN到達、tokenなしhelloの`auth_required`はPASS。一方、root所有のMcRemote configへpluginがb5既定値を追記できず`Permission denied`、credential snapshot／revocation authorityが未初期化でcredential domainが`UNHEALTHY`となったためPARTIAL PASSで停止した。serviceはinactive、port `25565`／`25575`解放、追加手修正・再起動・製品試験なし。これはcandidate不具合でなくbootstrap手順の不足として扱う
- host-native readiness: knowledge `5400560225f4a329fd0f40725c91b5465187d872`の最小差分後、systemd serviceは専用accountでactive、boot enableはdisabled、credential domainは`HEALTHY`、通常再起動後も同一domainで`HEALTHY`。Paper／McRemote exact SHA、port `25565`／`25575`、workstation LAN到達、tokenなしprotocol 22 helloの`auth_required`、Docker container 0、未知service／listenerなしを確認。Stack PR `#29` head `8e65214d766a4448b3fc294b794262f294c2679a`は454 tests／ruff／ShellCheck／self-test PASS、backstage PR `#5` head `c91d82d816cb17569ddda621adbab9d8f8df117b`はTOML parse／secret scan／diff check PASS。両PRはdraft／clean。製品API liveは未実施
- Stack PR review: `#29`のhost-native経路とreadiness barrierは採用可能。ただし`data/plugins`がservice account所有のため、root所有JAR fileでもserviceがunlink／置換でき、「immutable入力」という主張と不一致。merge前に`data/plugins`をroot所有・非書込み、`data/plugins/McRemote`だけをservice所有とし、service accountがJARを置換できずconfig／credential backendへ書ける回帰testを追加する。この修正は製品artifact／runtime policyを変えないためlive試験と並行する。backstage `#5`はdraft解除・merge可
- McRemote first segment attempt: candidate `b5_live_auto.py`はtoken／credential入力とpairingを持たず、tokenなしhelloの成功を要求したため、exact auth-enforced serverの正しい`auth_required`でrunner preflight FAIL。plugin不具合とAPI FAILは未観測で、world／entity／origin変更なし。source／JAR／server readinessは維持する。これは製品candidateを失効させず、test harness identityだけを追加固定するgapとする
- runbook cleanup: Stack PR `#28`はreview済みhead `94b86b6f4142024a443a77bcfb1a39c8107aace9`／merge commit `e3d73a5dae44086bde60f36d0fdfa3630d330b28`でmerge済み。通常dev guideとrunbook testの2 filesだけを変更し、orderの既存acknowledgement 2 scalarを具体的なgate理由で設定して再validate、`resolve --allow-unverified`、plan review、後続`apply --allow-unverified`へ進むdurable＋one-shot境界、成功条件、`acknowledgement_reason_required`／`unverified_not_acknowledged`からの戻り先を記載する。lock／generated treeの手編集は禁止したまま。coordinatorはremote main一致、reviewed head包含、外部check 0件をGitHub APIで確認した。担当報告は452 tests／ruff／diff check PASSで、preset／order／lock／artifact／render identity不変。CLI変更なし
- input correction: McRemote作業票のknowledge SHA `f50ebb17…`は存在せず、実在する`f50ebb13f00facfc2e73163a24f002f4c8b77d43`を参照。契約差分なし
- target deployment / profile / lock: logical deploymentは`dev-integration`、physical hostはbackstage管理下のホームサーバー`home-host-2`、channel=`dev`、exposure=`lan-only`、purpose=`integration`、標準server portはJava `25565`／McRemote `25575`。現在の試験runtimeはhost上のPaper server directoryを`run.sh`から名前付きScreen session `Minecraft server`で起動するhost-native／non-Docker環境。旧systemd版はinactive。Paper `1.21.11-132`、McRemote `2200.0.0b5`／JAR `f7ddbcb5…36547`、credential domain `HEALTHY`、両port LISTEN、tokenなしhello `auth_required`を確認済み。起動方式とrunbookの恒久改訂は進行中の製品試験へ混ぜず、試験完了後の別作業とする
- authorized next action:
  - unified test ID: `2026-08-22-b5-dimension-key-live`
  - Python segment: **PASS**。exact source `64b0f8831fa33e74f1b70b9102b3f29ec99b8e14`／wheel `370f0fef…f195`、McRemote `bbbb5360…`／JAR `f7ddbcb5…36547`、WireScope `407031d5…a6964`／manifest `15d0c6b9…5bda`を使用した。authenticated hello、shorthandからcanonical DimensionKeyへの正準化、両build setterのcontext一体同期、pose、旧alias不採用、一般namespaceのserver到達、旧method拒否、失敗時context不変、3 event DTO、same-context guard、意図的mismatch拒否、WireScope schema version `1`／`world` fieldなし、real-browser終了表示をすべてPASS。初期2停止は試験runnerの過剰なerror値固定とbrowserによるsnapshot slot消費で、candidate不具合ではない。最終runは正常終了しcandidate／server／config変更なし
  - Scratch segment: **PASS**。exact source `1a11c46b…`／CI run `32574020556`を使い、標準3dimension menuと完全修飾result、一般namespaceのserver到達、旧`world` alias不在、pose、3 event hat、canonical dimension／origin／loss `0`、real-browser WireScopeのbuild／player／event frameと`world` field不在を確認した。poll frameが履歴を押し流すため操作ごとの分割runを使い、初回旧localhost cacheはfresh originで同じexact artifactを表示して解消。candidate／server設定変更なし、接続終了、worktree clean
  - 省略範囲: standalone McRemote live runner、spawn capacity、block／height、FIFO／1041 notification burst、poll上限、全回帰、試験前後の重複readiness、world／entity清掃を実施しない。既存PASSを再利用する
  - 進行規則: Python PASS後にScratchを開始する。失敗時はそのsegmentで停止し、exact request／response、reason、candidate identityだけを返す。candidate、server配置、config、起動方式を試験中に変更しない。人間操作の取り直しは失敗した操作だけに限定する
  - 返却: 各担当は実行したexact artifact、PASS／FAIL一覧、WireScope確認、未実施範囲、candidate変更なし、接続終了だけを一枚で返す。component GREENや横断GREENを主張しない
- live-auto / live-human: **完了**。追加試験を行わない。正式recordは`14-evidence/records/2026-08-22-b5-dimension-key-live_ja.md`
- gate result: **GREEN — b5横断技術gate完了／prerelease identity確認完了**。exact compatibility setと技術evidenceを変更せず、3 componentのprereleaseを受理する
- release authorization: プロジェクトオーナーの明示承認（2026-08-23）。McRemoteは`v1.21.11-2200.0.0b5`を`bbbb53602a9c375e2ead3ee4c22174d5cf424f55`へ、Pythonは`v2200.0.0b5`を`64b0f8831fa33e74f1b70b9102b3f29ec99b8e14`へ、Scratchは`v2200.0.0b5`を`1a11c46bac5696afd3f494caac56ae682ed00fb0`へ固定する。各releaseはprerelease ON、draft OFF、Latest非対象とし、作成後にtag target、公開状態、asset／release notesのSHA-256をGitHub APIで確認する。McRemote JAR assetを登録し、Pythonはwheel／sdistのSHA-256をrelease notesへ記載する。ScratchはCI／Bridge artifact ID、common WireScope ZIP／manifest SHAをrelease notesへ記載する
- release identity verification: McRemote [v1.21.11-2200.0.0b5](https://github.com/Naohiro2g/McRemote/releases/tag/v1.21.11-2200.0.0b5)はtag target `bbbb53602a9c375e2ead3ee4c22174d5cf424f55`、prerelease ON、draft OFF、Latest非対象、JAR asset 195,998 bytes／SHA-256 `f7ddbcb5…36547`、release notes SHA-256 `64f2cedd…a364`。Python [v2200.0.0b5](https://github.com/Naohiro2g/minecraft-remote-api/releases/tag/v2200.0.0b5)はtag target `64b0f8831fa33e74f1b70b9102b3f29ec99b8e14`、prerelease ON、draft OFF、Latest非対象、assetsなし、release notes SHA-256 `c0375238…0dc04`。Scratch [v2200.0.0b5](https://github.com/Naohiro2g/scratch-editor/releases/tag/v2200.0.0b5)はtag target `1a11c46bac5696afd3f494caac56ae682ed00fb0`、prerelease ON、draft OFF、Latest非対象、追加assetsなし、CI／Bridge digestとWireScope SHAをnotesへ記載。各repo worktreeはclean
- authorized next action: release identity確認をもってb5 gateをcloseする。PyPI／TestPyPI、registry publish、public deploy、runtime／server変更、b6実装はこのrelease確認に含めない。次の作業は別途b5後・b6前の保存entry gateまたはb6 scopeとして起票する
- non-claim: Scratch browser保存、b6 API、full load／soak、capacity本較正、custom loaded dimension成功、他Minecraft／Paper版、通常dev環境runbook改訂、public deploymentを主張しない

### b5から次gateへ持ち越す方法論

- decision: `2026-08-23-01`
- b5の厳密検証でspawn、runner認証、DimensionKeyの問題を発見したことは有効であり、試験項目を破棄しない。
- 手戻りの主因は、仕様形成中の毎回へrelease gate級の固定・環境準備・全検証を適用したこと、通常dev harnessとdeploymentを混同したこと、identityを手転記したことである。
- b6／b7／b8はTier 0〜2でcontractを収束させ、RC候補までTier 4を自動要求しない。capacity／soakは実装が載った後の実測へ送る。
- 次の横断候補前に、常設通常dev integration harnessの正準入口とmachine-readable gate manifestをStack／backstage／knowledgeの各責務に従って実装する。
- b5で実施した非影響PASSは、change coneと元identity／non-claimを明示できる場合に限り後続gateへ再利用できる。

### b5 public deploy 実施記録（2026-08-23）

- decision: `2026-08-23-02`
- 対象 repo: mc-remote-stack（協調: McRemote, scratch-editor）
- gate coordinator: mc-remote-stackリポのClaude Codeセッション。human release ownerが本セッション内でpublic VPS beta（official-public-beta）へのb5 exact set適用を明示承認し、実行した
- 実施日: 2026-08-23
- exact compatibility set遷移: `public-web-paper@5` → `@6`（Stack PR `#31`、merge `7cb0168`）→ `@7`（Stack PR `#34`、merge `a58f51d`）。`vps-server@8` → `@12`
- 適用先: official-public-beta VPS、lock `sha256:a2e93aaf512f895f4ec5482c443a0763ff534f68f611dd14ca58fb49b109bb92`
- credential永続化regressionと修正: 適用直後にMcRemote CredentialServiceが`UNHEALTHY`（`Unknown persisted credential type: session`）となった。`git log --graph`によるcommit history比較で、b5ブランチが共有merge-base `9df8c46`（b4 player pose commits）から、b4側のsession token永続化fix `3496db9`（2026-08-18、`2026-08-02-08`実装、evidence `2026-08-18-b4-session-persistence-home-alpha`）がマージされる前に分岐しており、b5独自のprotocol-22作業が同じcredential関連fileを独立に書き換えたためこの修正が欠落していたと判明した。意図的なb5設計変更ではなく並行branch間の取り込み漏れであり、既存on-disk `session`型recordを読込み時に黙って捨てるだけのshimは、b4で実機検証済みの同一runtime再起動を跨ぐsession token継続を回復しない不完全な対応として不採用とし、`3496db9`をcherry-pickして修正した。McRemote `v1.21.11-2200.0.1b5`（JAR SHA-256 `b20705899e3d352a434640b2b075845e34bdac9bda895ee8d1a768f8d232a844`、独立clean checkout 2件でbyte-for-byte一致、`./gradlew check` 101 tests PASS、うちsession-persistence関連6 tests）としてVPSへ適用した
- live doctor結果: 適用時点で接続player 0名・直近backup 1時間以内の低リスクな窓だった。修正適用後、`docker logs`で`[McRemote] Credential domain health: HEALTHY (healthy)`を確認。`mcrctl doctor`はruntime／lock／network／protocol／homepage／scratch-runtime／wirescope全項目OKで、`compatibility=unverified`のみ既存の想定内WARN（regressionと無関係）
- non-claim: capacity較正、soak、rollback実演、公開向け人間参加試験は本follow-upで実施しない
- 関連決定: `2026-08-23-02`（「b5後・b6前の保存entry gate」という語は時期を示すだけで、public deploy可否を制限する条件ではないという訂正を含む）

## 2026-08-07 Scratch editor `2100.0.0b3`

- candidate: `release/b3@3f1a10a366bfbe76e32b5a31c54da19eddd56e56`
- contract: `13-scratch-client/scratch-roadmap_ja.md` §2.3 / knowledge `3dfbf57c07f2b7985c65edc5564b879f9e67e122`
- CI: run `31145335984`、exact candidate、全job success
- evidence: `14-evidence/records/2026-08-07-scratch-b3-release-gate_ja.md`
- status: **GREEN — tag `v2100.0.0b3`とGitHub prerelease作成を承認**
- release条件: tag targetは上記candidate完全SHA、prerelease ON、draft OFF、Latest非対象
- rollback: `v2100.0.0b2@e19247069d1ae55037c0e9ffc52ea88cde612ac3`
- scope boundary: hosted surface更新は含めない。更新時はdeploy smoke / rollback / re-deployを別gateで確認する
- deferred: catalog picker / WireScope miniはb4、独立WireScopeは`2026-08-06-03`どおりb3非blocker

## 2026-08-07 b3 横断 milestone close

- status: **CLOSED — b3の横断スコープを完了扱いとし、b4の利用者向け機能へ進む**
- decision: `2026-08-07-01`
- Python API: `v2100.0.0b3@af2d11d66a16e3085f569241406a703a1c28c348`、GitHub prerelease、PyPI非公開。正式live根拠は `14-evidence/records/2026-08-06-b3-python-catalog-projection-live-human_ja.md`
- McRemote: `v1.21.11-2100.0.0b3@a3dab998b710f65f42f95058a68ec51d419b097c`、GitHub prerelease、JAR SHA-256 `aeb190705bd9957ce73557dc1be0fe15efe7250ba9bc688945e6f537e00ef78e`
- Scratch editor: `v2100.0.0b3@3f1a10a366bfbe76e32b5a31c54da19eddd56e56`、GitHub prerelease。正式gate根拠は `14-evidence/records/2026-08-07-scratch-b3-release-gate_ja.md`
- scope: versioning §10.11.1項14のcatalog一式、Scratch現行roadmapのb3 scope、各componentのb3 prereleaseを区切りとして閉じる。component番号の永久同期やstable releaseを主張しない
- deferred: long-lived credentialの公開gate、checkpoint＋doctor、end-to-end snapshot rollback、reset／災害復旧は閉じたまま後続へ送る。既定は`session`のまま
- non-claim: Stackの一般profile公開、hosted surface更新、long-lived公開可否をGREENとする記録ではない。これらをb3完了へ遡及混入しない

## 2026-08-16 Python `2100.0.0b4` candidate

- candidate: `codex/b4-player-pose@4d510442db58a94f8b249ddcd9d959381f97276c`
- contract: DECISIONS `2026-08-16-08` / knowledge `b747fa2b3b6c278f1a8e920ba8e02b45e2cf2b47`
- evidence: `14-evidence/records/2026-08-16-b4-python-pose-wirescope-live-human_ja.md`
- status: **PYTHON CANDIDATE PASS — tag／releaseは未承認**
- verified: candidate wheel、main stream 1件、`player.getPose`／`player.setPose`、origin相対座標、automatic browser launch、WireScope UI、終了表示、distribution／license gate
- compatibility set: McRemote `9df8c46d600ff9605dc1822b304715de713e6767` / JAR SHA-256 `ab3b87c38b6876ec4ba26112eff35d7cb016395a1dae1661578fd3690e1dbc46` / WireScope source `56011f71291f47ced69cc4e3c377734f501b6081` / ZIP SHA-256 `1a56617c78c283332f1afe3bdd3797ab37f0cdc3455c86c73c926c751721657f`
- rollback candidate: `v2100.0.0b3@af2d11d66a16e3085f569241406a703a1c28c348`。rollback実操作と再復帰は未実施
- remaining: Scratch／Pythonの順次横断real-browser E2E、home alpha、plugin artifactを含むexact compatibility set最終批准、release後identity確認
- non-claim: 本項だけでPython tag、GitHub prerelease、横断b4 milestoneをGREENにしない

## 2026-08-16 Scratch editor `2100.0.0b4` candidate

- candidate: `release/b4@56011f71291f47ced69cc4e3c377734f501b6081`
- contract: DECISIONS `2026-08-16-08` / knowledge `b747fa2b3b6c278f1a8e920ba8e02b45e2cf2b47`
- CI: run `31934776981`、exact candidate、全job success
- evidence: `14-evidence/records/2026-08-16-scratch-b4-release-gate_ja.md`
- status: **SCRATCH COMPONENT GREEN — tag／releaseは横断gateまで保留**
- verified: Catalog Picker、`player.getPose`／`player.setPose`、Scratch main stream 1件のMessageChannel観察、pose対応common app、clean artifact reproduction、unit／build／CI
- common artifact: ZIP SHA-256 `1a56617c78c283332f1afe3bdd3797ab37f0cdc3455c86c73c926c751721657f` / manifest SHA-256 `f3ec11496b595bbca4ba27a6e938a1149336eb5a2da55e742d60e1681cf4d154`。Python candidateと一致
- rollback target: `v2100.0.0b3@3f1a10a366bfbe76e32b5a31c54da19eddd56e56`。hosted deploy／rollback実操作／再復帰は未実施
- remaining: Scratch／Pythonの順次横断real-browser E2E、plugin artifactを含むexact compatibility set、home alpha、release後identity確認
- non-claim: 本項からPython／plugin／home alphaまたは横断b4 milestoneのGREENを推測しない

## 2026-08-17 b4 home-alpha pre-auth transport correction（初回観測）

- decision: `2026-08-17-01`
- evidence: `14-evidence/records/2026-08-17-b4-home-alpha-integration_ja.md`
- status: **PARTIAL PASS — one-shot認証とb4機能統合はPASS、session token再起動耐性はBLOCKED**
- observed gap: McRemote `dab6908494290c894d8efbe6828707e544860fa1`のclose-after-flushでもresponseからEOF観測まで約41msあり、Bridge経由で`auth_required`直後0msに送る`auth.pairBegin`はtimeoutする。100ms待機では成功し、直接新TCPでは成功したが、固定delayは解決として採用しない
- McRemote input: close-after-flush JAR SHA-256 `f902ed360ac1674143d8e79a49c8e109968f2c38dc36656c91a50dec89082aa8`。plugin追加変更は要求しない
- implemented set: Scratch／Bridge one-shot `8b69ecefc9771a47e2eac8bea242cf96c09d36f3`、pagehide lifecycle `1d2f18785d260564ad4bc30a26a45ef33fc813d6`、McRemote JARは上記digest、Python `4d510442db58a94f8b249ddcd9d959381f97276c`、WireScope ZIP `1a56617c78c283332f1afe3bdd3797ab37f0cdc3455c86c73c926c751721657f`
- passed: `auth_required`直後0msのone-shot pairing、Scratch／Python／WireScope実機一巡、canonical b3 rollback、corrected b4再適用
- failed: 同一corrected b4 runtimeの通常再起動後、期限内session tokenが`auth_required`。candidateはsession tokenをin-memoryだけに保持し、`2026-08-02-08`のhash-only snapshot永続化と不一致
- doctor gap: credential domain `UNINITIALIZED`を現行doctorが検出せずPASS。`2026-08-06-02`のcredential checkpoint／doctor contractは未実装
- next gate: McRemote session record永続化→artifact再固定→同一b4再起動とb3→b4再適用でtoken再利用→Stack credential health／doctor再照合
- non-claim: 既存のPython candidate PASS／Scratch component GREENと今回の機能統合PASSは維持するが、認証再起動FAILが閉じるまでhome-alpha認証、credential継続を含むrollback／再適用、b4 releaseはGREENにしない。100ms待機、EOF依存、自動再送をfixture／runbookへ残さない
- resolution: このFAIL観測は削除しない。後続McRemote `3496db9293baa6e1d4f79439cacbd239ba15e2b7`と`2026-08-18-b4-session-persistence-home-alpha`でsame-b4再起動とb4再適用後のtoken再利用がPASSし、最終判定は下記2026-08-18項へ移った

## 2026-08-18 b4 横断 release gate

- decision: `2026-08-16-08`／`2026-08-17-01`／`2026-08-18-01`
- status: **CLOSED — exact b4 compatibility setのGitHub prerelease公開identityを確認し、b4 milestoneを閉じる**
- protected value: Scratch／Pythonの保存済み建築コード。復旧基準はコード保存→空環境再構築→再pairing→必要なら書き換え→再実行
- exact set:
  - McRemote `3496db9293baa6e1d4f79439cacbd239ba15e2b7`／JAR SHA-256 `331633ef15a729658496e89fe49cb8a5eb5ebcb2ec86937b7e5313528d7ec997`
  - Python `4d510442db58a94f8b249ddcd9d959381f97276c`／wheel SHA-256 `eeed6261972987946b5e22dd8ff8d3533a758c7db57472d1d82766fbf964e7d0`
  - Scratch／Bridge one-shot `8b69ecefc9771a47e2eac8bea242cf96c09d36f3`、pagehide lifecycle `1d2f18785d260564ad4bc30a26a45ef33fc813d6`
  - WireScope ZIP SHA-256 `1a56617c78c283332f1afe3bdd3797ab37f0cdc3455c86c73c926c751721657f`／manifest SHA-256 `f3ec11496b595bbca4ba27a6e938a1149336eb5a2da55e742d60e1681cf4d154`
  - Stack `780d99291d669fd1ec98c513245bf6fdbac36271`／runtime implementation `cd3ff18e31534f394e5fc7ad63af1f164ce54f15`／`home-server@3`／`mcremote-paper@6`
- passed:
  - Scratch Catalog Picker、player pose、Scratch／Python main stream各1件の共通WireScope観察
  - pre-auth one-shot pairing、固定delay・自動再送なし
  - same-b4通常再起動後の期限内session token認証
  - b4再適用後の同token認証。b3はb4 session recordを読めずfail closedし、snapshotを破損しなかった
  - 新規world／credential環境でのScratch `.sb3`／Python source再pairing・再実行とserver側独立照合
  - b3 artifact rollback／b4再適用、exact artifact／lock照合
- formal evidence:
  - `2026-08-16-scratch-b4-release-gate`
  - `2026-08-16-b4-python-pose-wirescope-live-human`
  - `2026-08-17-b4-home-alpha-integration`（初回PASS／FAILを保持）
  - `2026-08-18-b4-session-persistence-home-alpha`
  - `2026-08-18-b4-code-preservation-recovery-live-human`
- release identities（GitHub API再確認済み）:
  - [Python `v2100.0.0b4`](https://github.com/Naohiro2g/minecraft-remote-api/releases/tag/v2100.0.0b4): target=`4d510442db58a94f8b249ddcd9d959381f97276c`、prerelease=true、draft=false、Latest非対象。binary assetなし、release notesにwheel／sdist digestを固定、PyPI／TestPyPI非公開
  - [Scratch `v2100.0.0b4`](https://github.com/Naohiro2g/scratch-editor/releases/tag/v2100.0.0b4): target=`1d2f18785d260564ad4bc30a26a45ef33fc813d6`、release ID `372338711`、prerelease=true、draft=false、Latest非対象、追加assetなし
  - [McRemote `v1.21.11-2100.0.0b4`](https://github.com/Naohiro2g/McRemote/releases/tag/v1.21.11-2100.0.0b4): annotated tag target=`3496db9293baa6e1d4f79439cacbd239ba15e2b7`、prerelease=true、draft=false、Latest非対象。asset=`mc-remote-1.21.11-2100.0.0b4.jar`／140,712 bytes／SHA-256 `331633ef15a729658496e89fe49cb8a5eb5ebcb2ec86937b7e5313528d7ec997`
- non-blocking observations:
  - b3はb4の`session` recordを理解せず`unknown_persisted_credential_type_session`となる。b3をcredential継続付きdowngrade runtimeとしては承認しない
  - checkpoint projectionは未実装で、Stack doctorは`doctor_credential_health_unsupported`としてfail closedする。これをdoctor PASSへ読み替えない
- deferred / non-claim: long-lived credential一般公開、checkpoint／doctor完成、world backup／restore、一般Stack profile、public hosted deployment、PyPI／Modrinth公開、substream／multi-stream、b5以降。これらをb4 GREENから推測しない
