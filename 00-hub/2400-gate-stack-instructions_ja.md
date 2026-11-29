# `2400`と、12月1日の最新版とLTSの依頼（mc-remote-stack）

> 2026-11-19に、`2400.0.0`を12月1日0時（JST）に出し、同じ時にLTSの名前で`2321`の系列を出すと決めた（`2026-11-19-01`、
> `2026-11-19-02`）。12月1日の名前の票（`00-hub/sandbox-lts-names-instructions_ja.md`）の続きで、そこと違うところはこの票に従う。
> gateは`00-hub/release-gate-notes_ja.md`の「2026-11-19 `2400`横断release gate」。参照するknowledge commitは、この依頼が入った
> mainのcommitです。

## 決まったこと

- 12月1日0時に出す。デプロイとホームページの改訂まで、3時間以内に終える。延期するかは11月27日に決め、延期なら12月5日
- 11月25日から、`sb-lts`は有料GAMEsのMcRemote `2321.2.0`（これまでの`sb`をworldごと移したもの）。11月30日までは`sb`も同じ
  serverを指す（`2026-11-21-01`。下の「GAMEsの引っ越し（2026-11-21に足した）」）
- 12月1日の姿：

  | 名前 | 最新版（`2400`） | LTS（`2321`） |
  | --- | --- | --- |
  | Minecraft | `sb`：McRemote `2400.0.0`（公開VPS） | `sb-lts`：McRemote `2321.2.0`（有料GAMEs） |
  | Web | `scratch`、`wirescope`：Scratch `2400.0.0`、Bridge `2400.0.0`、runtime config `schema_version: 2` | `scratch-lts`、`wirescope-lts`：Scratch `v2321.1.0`、Bridge `v2321.0.0` |
  | .NET箱庭とUnity Webアプリ（前の名前はUnity箱庭） | `dotnet-sb`と`unity-app`：`2400.0.0`、外のport `25586` | `dotnet-sb-lts`と`unity-app-lts`：`2321.2.0`（IMEと座標の見え方を直したもの）、外のport `25585` |

  名前は2026-11-28に替えた。旧名の`unity-sb`と`unity-sb-lts`も残す（下の「12月1日の名前の替え（2026-11-28に足した）」）

- 接続先の一覧は、組ごとに同じ系列だけにする。`scratch`の組は`sb`と`dotnet-sb`、`scratch-lts`の組は`sb-lts`と`dotnet-sb-lts`
  （`2026-11-19-02`③。前の票の「どちらの組も両方を選べる」を改める）。majorが違うとhelloで断られる
- Unity箱庭は、`unity-sb`と`unity-sb-lts`を別のcontainerにする。外へTCPを開け、`unity-sb-lts`は`25585`、`unity-sb`は`25586`
  （`2026-11-20-03`。下の「公開VPSのUnity箱庭のport（2026-11-20に足した）」）
- `-beta`の名前：11月中は`2400`の予行演習に使う。12月からは、しばらく最新版を指す保険として残す。案内の正面は、接尾辞の無い
  名前とLTS（`2026-11-19-02`④）
- Scratch OCIは、凍結したdigestのまま出す。今の公開のworkflowには作り直す経路があるので、`2321.1`と同じように止めて出す
- 出した後に、McRemoteのcredentialのfileのmode（`0600`、`0700`）を、`sb`と`sb-lts`の両方で確かめる（`2026-11-11-03`）

## すること

1. **11月中の予行演習**（11/25〜30）：`2400.0.0rc1`を`sb-beta`（McRemote）、`scratch-beta`（Scratch、Bridge、runtime config
   `schema_version: 2`）、`wirescope-beta`で動かす。Unity箱庭のrc1をどうつなぐかの案（名前を足すか、手元で試すか）。その間、
   `scratch`の組（`2321.1.0`）の一覧の`sb-beta`はつながらなくなるので、外すかどうか
2. **12月1日の構成**：上の姿のprofile、preset、lock、runtime config
3. **検証機での通し**（11/28〜29）：最後の候補で、12月1日の手順を最初から最後まで通し、時間を計る
4. **12月1日0時からの手順**：順番、それぞれにかかる時間、うまく行かなかったときの戻し方
5. **`sb-lts`**：GAMEsの引っ越しは、human ownerが行う（下の「GAMEsの引っ越し（2026-11-21に足した）」。前は、`sb-retro`から
   McRemote `2321.2.0`へ移す手順と止まる時間を頼んでいた）。Stackは、公開VPSのBridgeから、GAMEsのTCP 25575へつなぐ（11月25日から）
6. **doctor**：両方の系列で、到達と認証を確かめる

## 返却

- 実際に読んだknowledge commit
- 1〜6のPR（番号、head、merge）と手順の場所
- 1：rc1を`-beta`で動かしたimageのdigest、Unity箱庭のrc1の案
- 3：検証機で通した時間と、つまずいたところ
- 4：12月1日0時からの順番と時間の見込み
- 5：GAMEsへつなぐBridgeの設定と、doctorの結果。Stackの外で要るもの（DNS、有料GAMEsのMcRemoteの設定など）
- 確かめられなかったことと、その理由

## 公開VPSのUnity箱庭のport（2026-11-20に足した）

`2026-11-20-03`。human owner 2026-11-20「Unity箱庭を25586、Unity箱庭LTSを25585（デフォルト値）として、外部からの接続を許すことに
する。」「今作っているコンテナイメージをデプロイ。」。今は、Unity箱庭のTCPを外へ開けていない（`2026-11-18-01`）。

- 外へTCPを開ける：`25585`はLTSの系列（`unity-sb-lts`）、`25586`は最新版の系列（`unity-sb`）。開ける前に、下の「上限の無い間の
  対策と見張り（2026-11-20に足した）」を用意する（`2026-11-20-04`。`2026-11-20-03`③を改めた）
- 12月1日まで：`25585`にLTSの`2321.2.0`を置く。今の公開のScratch（`2321.1.0`、Bridge `2321.0.0`）がつなぐUnity箱庭も、この
  containerにする。`25586`には`2400.0.0rc1`を置き、`scratch-beta`の組からつなぐ（上の「すること」の1の、Unity箱庭のrc1をどう
  つなぐかの答え）。12月1日に、`25586`を`2400.0.0`へ替える
- Bridgeが中からつなぐportは、外のportと別に持てる。LTSのBridge（`v2321.0.0`）は、全ての接続先に共通のportを1つしか持たない
  （`sb-lts`はGAMEsの`25575`）。中のportの割り当ての案を出す
- image：coordinatorが2026-11-20にGHCRで照合した次のdigestを動かす。数日のうちに、上限の対策を入れた版へ替える（coordinatorが
  照合してから。2026-11-24に照合した。下の「上限の対策版へ替える（2026-11-24に足した）」）。`candidate-be17313`は、戻すときのため
  12月1日まで消さない

  | port | tag | 版 | indexのdigest |
  | --- | --- | --- | --- |
  | `25585` | `candidate-f7d0f9a` | `2321.2.0` | `sha256:b11d435f2cd327d66d1af0a424d130970044eeeb55cb2838ff5ad763e008bfc0` |
  | `25586` | `candidate-1dc3cbd` | `2400.0.0rc1` | `sha256:563f55f456eab1aae90cb522b23e34ed7b0d79b4f9c29b8c9b43bb279ecf67a0` |

返却に足すもの：PR、firewallとcomposeの差分、外から2つのportへhelloを送った結果（`protocol`と`server.version`）、動かしたdigest、
Bridgeの接続先の設定（中のport）

## 上限の無い間の対策と見張り（2026-11-20に足した）

`2026-11-20-04`。human owner 2026-11-20「docker側でできる対策やモニタリングの手法など準備した上で、実際に攻撃があるのか、プラス
自分で攻撃して確かめる、で行きたい。」。Unity箱庭のserverには、TCPの接続の数（送り元ごと、全体）、helloの前に待つ時間、
`auth.pairBegin`の回数、承認を待つcodeの数、1行の長さの上限が無い。待つcodeの記録の一部は、pollされないと消えない。Unity Webの
`/ws/sync`の受け取る長さにも上限が無い（Unity Webは今も公開している）。数日のうちに、serverに上限を入れた版へ替える

- docker側でできる対策：上のどれかを突かれても、Unity箱庭のcontainerが同じ機械のほかのserviceを巻き込まず、落ちたら戻るように
  する。案を出し、human ownerと相談して入れる。Unity箱庭のserverは、再起動するとtokenを失い、利用者はペアリングし直す
  （`2026-11-15-06`）
- Unity担当の見立て（2026-11-20）：composeで、memory 512MB（swap無し）、CPU 0.5、process 256、開けるfile 1024、
  `restart: unless-stopped`、logは10MBを3つまで。これで同じ機械のほかのserviceに影響は出ないと見ている。Stackは、これを出発点に、
  機械の余裕、普段のmemory、送り元ごとの絞り方（hostのfirewall）、見張りを足して案を出す
- 見張り：接続の数、containerのmemoryとCPU、再起動の回数などを、どう見るかの案
- 攻撃して確かめる：human ownerが自分で攻撃して確かめる。試す項目（上の上限の無いところ）と、その間に見るものの案を出す

返却に足すもの：docker側の対策の差分、見張りの方法、開けた後に見た接続（攻撃らしいものがあったか）、攻撃して確かめたときに
起きたこと（containerと機械への影響）。送り元のaddressは返却に書かず、数で返す

## 上限の対策版へ替える（2026-11-24に足した）

`2026-11-20-04`③、`2026-11-24-01`。Unity担当が、serverに上限を入れた版を返し、coordinatorがGHCRで照合した
（`00-hub/release-gate-notes_ja.md`の「Unity箱庭の上限の対策版の照合（2026-11-24）」）。

- image：11月25日に、次のdigestへ替える（human owner 2026-11-24「上限の対策版は明日で良いです。」）。前の`candidate-f7d0f9a`、`candidate-1dc3cbd`、`candidate-be17313`は、
  戻すときのため12月1日まで消さない

  | port | tag | 版 | indexのdigest |
  | --- | --- | --- | --- |
  | `25585` | `candidate-1594805` | `2321.2.0` | `sha256:9bd2ec444d5cea362729bacbea4d1b8ccd6905b169a467aaa57cdb4b4d05e24a` |
  | `25586` | `candidate-6ce475e` | `2400.0.0rc1` | `sha256:e39109f0e3ff6bbc9ef2a0f4fb6048735817fa250a5226b404430ace52101097` |

- serverが持つ上限：TCPの接続の数（全体、helloの前、送り元ごと）、helloの前に待つ時間、`auth.pairBegin`の回数、承認を待つcodeの
  数、1行の長さ、Unity Webの`/ws/sync`の受け取る長さ。当たると、応答を返さずに閉じる。値はgate notesの照合の節にある
- Bridgeが中からつなぐ利用者は、Unity箱庭のserverから1つの送り元に見え、送り元ごとの上限（同時32本、`auth.pairBegin`は60秒に
  20回）が全員の合計にかかる。このまま出す（`2026-11-24-01`④）。見張りで、Unity箱庭への接続の数が32本に近づいたら、返却に書く
- 替えた後：外から2つのportへhelloを送る（`protocol`と`server.version`）。2026-11-24と同じ5つの自己攻撃をもう一度行い、前との
  違いを見る。ほかのcontainerへの影響も見る。human ownerは、Unity担当の人間の試験の案で、普段の動きを確かめる

返却に足すもの：動かしたdigest、外からのhelloの結果、5つの自己攻撃の結果（前との違い）、ほかのcontainerへの影響

## GAMEsの引っ越し（2026-11-21に足した）

`2026-11-21-01`。human owner 2026-11-21「3日か、30日かの選択肢だったので、実験サーバーとして30日借りる。すぐにretroを引っ越し。」
「25日、今のGAMEsにLTSを引っ越し。ここまでは私の作業。すぐに終わる。」「25日、VPSにrc1をデプロイ。12月1日にcurrentをデプロイ。」

- human ownerがすること：`sb-retro`を、30日借りる2つ目の有料GAMEs（実験サーバー）へすぐ移す。11月25日に、これまでの`sb`の
  Minecraftをworldごと今のGAMEsへ移し、McRemote `2321.2.0`にする。DNS（11月25日に`sb`と`sb-lts`を今のGAMEsへ、12月1日に
  `sb`を公開VPSへ）
  - 2026-11-21：`sb-retro`は移し、DNSも切り替えた。今のGAMEsには`2321.2.0`を入れ、`sb-lts`の名前でつながる（worldは
    `sb-retro`のもの）。11月25日までは、human ownerがMcRemoteの人間の試験に使う
  - 11月25日に移すのは、worldとLuckPermsのDB。McRemoteのcredentialは移さないので、`sb-lts`では利用者がペアリングし直す
- Paperとplugin（2026-11-21に足した。取り先のページは2026-11-22に足した）：公開VPSも、最新版に合わせる（human owner
  2026-11-21。2026-11-07の方針「基本的には最新版に追従し、問題がないか確認する」と同じ）。11月25日に`2400.0.0rc1`を置くときに、
  その時の最新版にする。12月1日は、11月25日から30日に試した組のまま出す。2026-11-21の最新は、Paper 26.3 #257、Geyser
  2.12.1-b1306、LuckPerms 5.5.91。GAMEsは、human ownerが同じ組の最新版にする
  - 取り先は、下の表のダウンロードページ（human owner 2026-11-21、2026-11-22）。入れる前に、ホームページとダウンロードページの
    注意書き（対応するMinecraftとJavaの版、JARの種類など）を読んで、取るJARを選ぶ。入れた後は、起動のlogでerrorとwarningを
    見る。配布元の変更や注意書きに合わせられるように、この票ではファイル名を決めない（human owner 2026-11-22「ファイル名
    レベルでやっていると、変更や注意書きがあったときには対応できないね。」）

    | plugin | ホームページ | ダウンロードページ |
    | --- | --- | --- |
    | Paper | <https://papermc.io/> | <https://papermc.io/downloads/paper> |
    | Geyser、Floodgate | <https://geysermc.org/> | <https://geysermc.org/download> |
    | ViaVersion | <https://viaversion.com/> | <https://hangar.papermc.io/ViaVersion/ViaVersion/versions?channel=Snapshot> |
    | ViaBackwards | <https://viaversion.com/> | <https://hangar.papermc.io/ViaVersion/ViaBackwards/versions?channel=Snapshot> |
    | LuckPerms | <https://luckperms.net/> | <https://luckperms.net/download> |
    | WorldEdit | <https://enginehub.org/worldedit> | <https://modrinth.com/plugin/worldedit/versions?l=bukkit> |
    | AdvancedPortals | <https://advancedportals.sekwah.com/> | <https://dev.bukkit.org/projects/advanced-portals/files> |
    | DiscordSRV | <https://discordsrv.com/> | <https://www.spigotmc.org/resources/discordsrv.18494/> |
    | ServerBackup | <https://server-backup.net/> | <https://www.spigotmc.org/resources/79320/> |

  - 2026-11-22に分かっていること：ViaVersion／ViaBackwardsは、dev build（`-SNAPSHOT`）にする（今の公開VPSの`sb`は、正式版の
    5.12.2）。LuckPermsは、Modrinthでは時々しか更新されない（2026-11-21は5.5.71）。AdvancedPortalsは、2026-11-21に2.8.1が
    出た。BukkitDevには`-spigot.jar`と`-legacy-spigot.jar`があり、`-legacy-spigot.jar`はMinecraft 1.13未満用。
    `discordsrv.com`は、Modrinthのページへ転送される
- ViaVersion（2026-11-21に足した）：公開VPSの`sb-beta`（12月1日から`sb`）のViaVersionのconfigの`block-versions`に、
  `"1.20.5-1.20.6"`、`"1.21-1.21.1"`、`"1.21.2-1.21.3"`、`"1.21.4"`を入れる（`2026-11-21-04`）。今の公開VPSの`sb`も、
  11月25日に移すまでは同じにする。Stackの配布の既定にも入れるかは、案を出す（2026-11-24：`mcrctl`が作るconfigには入れず、
  `examples/`の雛形と手順書に入れた。human ownerの指示による。PR #93）
- 11月25日からの公開VPSのworld（2026-11-24に足した）：`sb-beta`のrc1は、新しいworldで始める。pluginの設定は引き継ぐ
  （human owner 2026-11-24）
- 11月25日（Stack）：公開VPSで`2400.0.0rc1`を`sb-beta`として動かす（上の「すること」の1）。公開VPSのBridgeが`sb`へつなぐ先を、
  GAMEsのTCP 25575にする（DNSの名前でつないでいるなら、DNSの切り替えで足りるかを確かめる）。Scratchの一覧は、2026-11-21の返却の
  予定のまま（`scratch`の組は`sb`と`unity-sb-lts`、`scratch-beta`の組は`sb-beta`と`unity-sb`）
- 12月1日（Stack）：公開VPSのMcRemoteを`2400.0.0`にして、`sb`の名前で出す。GAMEsの`sb-lts`は、そのまま
- credentialのfileのmode（`2026-11-11-03`）：`sb-lts`では11月25日の後に確かめる。GAMEsの中の確かめ方は、human ownerと相談する
- `-lts`の名前は、新しい方のLTSを指す。LTSは3月と9月に出し、2つまで（`2026-11-21-03`）

返却に足すもの：11月25日のBridgeの設定の差分と、doctorの結果（`sb`、`sb-lts`、`sb-beta`）。入れたPaperとpluginの版と
SHA-256と、取ったページ（ViaVersion／ViaBackwardsは、Hangarの版の名前も）。注意書きで気づいたことと、起動のlogのerrorと
warning。ViaVersionのconfigの差分と、起動のlogで警告が消えたこと。配布の既定の案

## 11月25日のrc1の値（2026-11-25に足した）

`2400-set-1`を凍結し、pre-releaseが出て、coordinatorが照合した（`00-hub/release-gate-notes_ja.md`の「pre-releaseの照合（2026-11-25）」）。
`-beta`の組には、次のものを入れる。作り直さない

| もの | 取り先 | 照合する値 |
| --- | --- | --- |
| McRemote（`sb-beta`） | <https://github.com/Naohiro2g/McRemote/releases/tag/v2400.0.0rc1>の`mc-remote-2400.0.0rc1.jar` | 349,793 bytes `9583b7e9db16e3062cfb8ea5be1c7b5330e1df92eaeea1dd7b2fdb77a75d457a` |
| Scratch（`scratch-beta`） | `ghcr.io/naohiro2g/mc-remote-scratch:v2400.0.0rc1` | `sha256:a24be219c79d8fa5273bc0a82df0ec94fcc3da3a2114e5577cde5a3f5d7780a9` |
| Bridge（`scratch-beta`） | `ghcr.io/naohiro2g/mc-remote-bridge:v2400.0.0rc1` | `sha256:d8b7024475c5d1f6a855e1d8be84c2fec7136d6e992cb8464091ebc63a548aa9` |
| WireScope（`wirescope-beta`） | <https://github.com/Naohiro2g/minecraft-remote-tooling/releases/tag/v2400.0.0rc1>の`wirescope-app.zip`と`wirescope-app.manifest.json` | 85,269 bytes `09a62fc044ccd933614dc6a2cdf5c53b368202d450abd3d66680468b06268a1c`、2,339 bytes `6a2de3d3f4cf9024ffd6d1316347c07a2471eef822262da931ae2314b8709603` |
| Unity箱庭（`unity-sb`） | 上の「上限の対策版へ替える（2026-11-24に足した）」のまま。`v2400.0.0rc1`のtagも同じdigestを指す | `sha256:e39109f0e3ff6bbc9ef2a0f4fb6048735817fa250a5226b404430ace52101097` |

- Bridgeが`sb`へつなぐ先をGAMEsへ替えるのは、human ownerが`sb`のworldをGAMEsへ移した後
- 返却に足すもの：Webの接続先の一覧の表示名（`scratch`と`scratch-beta`の組）。ホームページの呼び方（マイクラ箱庭サーバー、
  Unity箱庭。`2026-11-25-01`）と比べるため。今は変えない

## 12月1日の一覧の表示名と、LTSのUnity箱庭（2026-11-26に足した）

返却（`2026-11-25-beta-rc1-and-unity-limits`）の照合は、`00-hub/release-gate-notes_ja.md`の「Stackの返却の照合（2026-11-26）」。

- 接続先の一覧の表示名：12月1日から次にする（`2026-11-25-01`①、human owner 2026-11-26）。11月30日までは今のまま。
  2026-11-28に、下の「12月1日の名前の替え（2026-11-28に足した）」の表へ替えた

  | 組 | 表示名 |
  | --- | --- |
  | `scratch` | 「マイクラ箱庭サーバー」（`sb`）、「Unity箱庭サーバー」（`unity-sb`） |
  | `scratch-lts` | 「マイクラ箱庭サーバー（LTS）」（`sb-lts`）、「Unity箱庭サーバー（LTS）」（`unity-sb-lts`） |
  | `scratch-beta` | `scratch`と同じ |

- `unity-sb-lts`：`candidate-1594805`は、Unity Webが真っ黒になる（返却の§2-3）。戻さずに置いておく（human owner 2026-11-26）。
  Unity担当が`2321.2.0`のまま作り直す（期限は11月27日）。coordinatorが照合してから替える。digestは、照合の後にこの節へ足す。
  検証機での通し（11/28〜29）も、作り直したimageで行う。間に合わなければ、coordinatorへ言う
- 2026-11-26：作り直したimageが返り、coordinatorが照合した（gate notesの「McRemote `2321.2.0`と、LTSのUnity箱庭の作り直しの照合
  （2026-11-26）」）。`unity-sb-lts`を次へ替える。`candidate-1594805`と`candidate-f7d0f9a`は、戻すときのため12月1日まで消さない

  | port | tag | 版 | indexのdigest |
  | --- | --- | --- | --- |
  | `25585` | `candidate-1594805-2` | `2321.2.0` | `sha256:0737c28a1753847d8d1c4218a26561af083886def4457c2e3cd64d84f3c76828` |

  返却に足すもの：動かしたdigest、外からのhello（`protocol`と`server.version`）、`https://unity-sb-lts.mc-remote.com/`の`WebGL.data`の
  bytesとSHA-256（`14,208,678` bytes、`1040cd821ec5a6afc5ca518bbaefe0030e18749e64a372da52fae812ac39fc84`になるはず）、doctor
- 2026-11-26：返り、coordinatorが照合した（gate notesの「Stackの`unity-sb-lts`の差し替えの照合（2026-11-26）」）

## 12月1日の名前の替え（2026-11-28に足した）

`2026-11-28-01`、`2026-11-28-02`。「Unity箱庭」を、.NET箱庭（server）とUnity Webアプリ（ブラウザで開いて見るもの）に分けて呼び、
その名前で公開デビューする。human owner 2026-11-28「12月1日を目指し、延期なら12月5日。これは既定路線。」「ポイントは、
「Unity箱庭」はまだデビューすらしていないこと。」。portとcontainerとimageは変えない。判断の期限（11月27日）の後の変更なので、
返却は11月29日中にほしい。延期するかは、この返却とUnity担当の返事を見て、human ownerが決める。

| 今の名前 | 新しい名前 | 中身 |
| --- | --- | --- |
| `unity-sb` | .NET箱庭は`dotnet-sb`（外のport `25586`）、Unity Webアプリは`https://unity-app.mc-remote.com/` | 最新版の`2400` |
| `unity-sb-lts` | .NET箱庭は`dotnet-sb-lts`（外のport `25585`）、Unity Webアプリは`https://unity-app-lts.mc-remote.com/` | LTSの`2321.2.0` |

- DNS：新しい4つの名前を作り、旧名の`unity-sb`と`unity-sb-lts`はCNAMEで新しい名前へ向ける。変えるのはhuman owner（backstage）。
  Stackは、要るレコードを返却に書く
- Caddy：新しい名前と旧名の両方で、同じcontainerのUnity Webアプリと`/ws/sync`を出す。新しい名前の証明書も取る。`dotnet-sb`と
  `dotnet-sb-lts`をブラウザで開いたときの扱いはまだ決めていない（hub NOTESの行。Unity Webアプリへ転送するのはclaude.aiの案）。
  案を返す
- 接続先の一覧：`scratch`、`scratch-lts`、`scratch-beta`の組で、Unity箱庭の接続先の名前と表示名を替える。組ごとの一覧と既定の
  接続先は変えない。一覧の接続先のIDを替えると、ブラウザに残った選択が既定へ戻るかもしれない（`2400`の人間の試験で、設定ページの
  「既定」より前に選んだIDが先に使われた）。IDを替えるかは案を返す。表示名は、12月1日から次にする

  | 組 | 表示名 |
  | --- | --- |
  | `scratch` | 「マイクラ箱庭サーバー」（`sb`）、「.NET箱庭サーバー」（`dotnet-sb`） |
  | `scratch-lts` | 「マイクラ箱庭サーバー（LTS）」（`sb-lts`）、「.NET箱庭サーバー（LTS）」（`dotnet-sb-lts`） |
  | `scratch-beta` | `scratch`と同じ |

  Scratch担当の返事（2026-11-28、`v2400.0.0rc1`と`v2321.1.0`で同じ）：表示名だけを替えれば、ブラウザに残った選択とペアリングの
  tokenはそのまま使える。一覧の接続先の`id`（形式v2）か`sandbox`（形式v1）を替えると、選択は既定の接続先へ戻り、tokenは
  引き継がれないのでペアリングし直す。それぞれの組の一覧がどちらの形式かと、`id`や`sandbox`を替えずに済むかを、案に書く

- いつ：一覧の名前と表示名は、12月1日0時からの手順に入れる。DNS、Caddy、証明書は前もって用意してよい。検証機での通し（11/28〜29）に
  新しい名前を入れる
- doctor：新しい名前と旧名の両方で、Unity Webアプリが開くこと、`/ws/sync`がつながること、外からのhello（`25585`と`25586`）
- ペアリング：旧名から新しい名前へ移った人は、ペアリングし直す。許容する（`2026-11-28-02`③）

返却に足すもの：DNSのレコードの一覧（human ownerに頼むもの）、Caddyの設定の差、新しい名前の証明書、一覧の名前と表示名とID、
doctorの結果、12月1日の手順で増える時間。確かめられなかったことと、その理由

### 第1報（2026-11-28）で決めたこと

第1報（knowledge `3455f6d`を読んだ。PR #96と#95、Stackの`main`は`aefd489`）を照合し、human ownerが決めた（2026-11-28「8〜11、
オススメでオッケー」）。照合は`00-hub/release-gate-notes_ja.md`の「名前の替え（2026-11-28）」。

- `dotnet-sb`と`dotnet-sb-lts`をブラウザで開いたら、`unity-app`と`unity-app-lts`へ302で転送する（第1報の案のとおり）
- 接続先の一覧のIDも、`dotnet-sb`と`dotnet-sb-lts`へ替える。表示名は上の表のとおり。12月1日は、どの組もペアリングし直しになる
  （`scratch`は一覧の形式とprotocolのmajorが替わり、`scratch-beta`はcontainerの入れ替えでserverのtokenが消え、`scratch-lts`は新しい
  origin）ので、IDを替えても利用者の手間は増えない
- mcrctlとVPSの道具に残る`unity-sandbox`の名前（roleの名前、containerの名前、label、doctorの出力、見張りの道具）は、12月1日の
  後に回す（hub NOTESの「Stackの中に残る旧名（`unity-sandbox`）」）
- 12月1日か12月5日かは、11/30の最後のgoで、第2報を見て決める

第2報（11月29日中）に足すもの：新しい名前の証明書、公開VPSでのdoctor（Unity Webアプリ、`/ws/sync`、302の転送）、検証機での
12月1日の手順の通しと時間。検証機での通しには、照合が済んだ最後の候補を使う（`00-hub/release-gate-notes_ja.md`の「最後の候補の
照合（2026-11-28〜）」。まだのcomponentは、そろったものから）

### 第2報（2026-11-28）で決めたこと

第2報（knowledge `3455f6d`を読んだ。検証機では`2400.0.0rc1`の組で通した）を照合し、human ownerが決めた（2026-11-28
「オッケーです」）。照合は`00-hub/release-gate-notes_ja.md`の「名前の替え（2026-11-28）」。上の「第1報（2026-11-28）で決めたこと」は
`aeac334`で足したもので、第2報はその前のcommitを読んでいた。

- 公開VPSへ、新しい名前の部分（`sandboxes.toml`、Caddy、新しい4つの名前の証明書、`dotnet-sb`と`dotnet-sb-lts`の302の転送）だけを
  先に入れる。接続先の一覧（`targets.toml`）は、12月1日0時からの手順で替える
- 入れる前に、Caddyのほかに起動し直すcontainerがあれば、coordinatorへ知らせる。11/30までは、`unity-app`を開くとrc1の画面が出るが、
  まだ案内していないので構わない
- 入れた後、公開VPSでdoctorを通す（新しい名前と旧名で、Unity Webアプリ、`/ws/sync`、302の転送、外からのhello）
- 検証機での通し（第2報）は、手順と時間の確かめとして受け入れる。McRemote、Scratch、toolingの最後の候補を照合して最後の組を
  凍結したら、11/30の最後のgoの前に、その組で短くもう一度通す（presetを替え、`mcrctl resolve`から`docker compose up --wait`と
  doctorまで）。組の値は、凍結のときにこの票へ足す

返却（第3報）：公開VPSで起動し直したcontainer、新しい名前の証明書、公開VPSのdoctorの結果。最後の組での通しの結果と、動かした
digest

### 第3報（2026-11-28）で決めたこと

第3報（最初の版はknowledge `3455f6d`、出し直した「前半」の版は`82dac3b`を読んだ。公開VPSを`vps-server@22`にした）を照合し、
human ownerが決めた（2026-11-28「１８−２０　オッケー」）。照合は`00-hub/release-gate-notes_ja.md`の「名前の替え（2026-11-28）」。
返却を書く前に、knowledgeの最新の`main`を読む。

- 先に入れたことは受け入れる（新しい名前はまだ案内していない）。止めて起動し直したcontainer（8つすべて、49.88秒）は、出し直した
  版で返った
- 見張り（`unity-sandbox-watch`）が今も記録しているかを、11/30の最後のgoの前に確かめる。記録の場所と、最後の記録の時刻を返す。
  止まっていたら、12月1日の前に戻す
- 12月1日に替える表示名は、上の「12月1日の名前の替え（2026-11-28に足した）」の表のとおり、「.NET箱庭サーバー」（`scratch`と
  `scratch-beta`）と「.NET箱庭サーバー（LTS）」（`scratch-lts`）。「（最新版）」は付けない
- 最後の組での短い通しは、上の「第2報（2026-11-28）で決めたこと」のとおり

返却（第4報）：見張りの記録の場所と最後の記録の時刻、最後の組での通しの結果と動かしたdigest

2026-11-28：見張りの分が返った（止まっていない。`00-hub/release-gate-notes_ja.md`の「Stackの第4報の見張りの分」）。残りは、最後の
組での通しの結果と動かしたdigest

## 最後の組（2026-11-29に足した）

最後の組`2400-set-2`を凍結した（`00-hub/release-gate-notes_ja.md`の「凍結する最後の組（2026-11-29、`2400-set-2`）」）。上の
「第2報（2026-11-28）で決めたこと」のとおり、11/30の最後のgoの前に、検証機でこの組で短くもう一度通す（presetを替え、
`mcrctl resolve`から`docker compose up --wait`とdoctorまで）。12月1日の公開VPSでも、この値を使う。作り直さない。どの役に
入れるかは、12月1日の手順のとおり

| もの | 取り先 | 照合する値 |
| --- | --- | --- |
| McRemote | McRemoteのCI（run `46143736615`）のartifact `15261958808`の`mc-remote-2400.0.0.jar`。下書きのRelease `v2400.0.0`ができたら、その添付でもよい | 349,791 bytes `edd4ea797660af21873e89bc6d69a2281f839c5796c837d1eb01b3111e52b9fc` |
| Scratch | `ghcr.io/naohiro2g/mc-remote-scratch:v2400.0.0`（Scratch担当が入れた後） | `sha256:6efa2f782cd6e074aaad78890fc0a4d5a8cf6c8d844d04169749e2c39d17ab39` |
| Bridge | `ghcr.io/naohiro2g/mc-remote-bridge:v2400.0.0`（tooling担当が入れた後） | `sha256:b3aa637036fdb7b95a313d653b77fddd32248e17a5422bc9dba316c8fccdb9c0` |
| WireScope | toolingのCI（run `46145513113`）のartifact `15263542240`の`wirescope-app.zip`と`wirescope-app.manifest.json`。下書きのReleaseの添付でもよい | 85,269 bytes `09a62fc044ccd933614dc6a2cdf5c53b368202d450abd3d66680468b06268a1c`、2,339 bytes `105f61b4d2c8bcac382228541c7067bcd901969574e133212ad65cd4ef537091` |
| .NET箱庭とUnity Webアプリ（最新版） | `ghcr.io/naohiro2g/mc-remote-unity-sandbox:candidate-b28bb5a`（`v2400.0.0`のtagは12月1日に足す） | `sha256:a34a1b3ff435f6d15ffdda89be3f8ce0022395258e7fabb218b07db1e4500465` |
| .NET箱庭とUnity Webアプリ（LTS） | 上の「12月1日の一覧の表示名と、LTSのUnity箱庭（2026-11-26に足した）」のまま（`candidate-1594805-2`） | `sha256:0737c28a1753847d8d1c4218a26561af083886def4457c2e3cd64d84f3c76828` |

- ScratchとBridgeの`v2400.0.0`は、GHCRに入ったらcoordinatorが照合して知らせる。それまでは、ほかのもので準備してよい。
  2026-11-29に入り、coordinatorが照合して知らせた
- 返却（第4報の残り）：最後の組での通しの結果、動かしたdigestとfileのbytesとSHA-256、doctor。11/30の最後のgoの前に

### 第4報（2026-11-29）で決めたこと

第4報の残り（knowledge `e7a800e`を読んだ。PR #97、検証機で`2400-set-2`を通した）を照合し、human ownerが決めた（2026-11-29
「29,30オッケーです。」）。照合は`00-hub/release-gate-notes_ja.md`の「名前の替え（2026-11-28）」の「Stackの第4報の残り」。

- 12月1日の公開VPSでも、0時の前に、McRemoteのJARとWireScopeの2つを、上の表の取り先（McRemoteのCIのartifact `15261958808`、
  toolingのartifact `15263542240`か下書き）から取って置いておく（検証機と同じ）。`public-web-paper@20`の取り先はRelease
  `v2400.0.0`のURLで、公開されるまで取れないため。0時に、componentの公開を待たずに替えられる。公開の後、ReleaseのURLのfileが
  同じbytesかは、coordinatorが照合する
- PR #97は、11/30のgoの後、12月1日0時の前に、human ownerがmergeする。12月5日に延ばしても、同じPRを使う

返却（12月1日の替えの後）：替えた時刻とかかった時間、動かしたdigestとfileのbytesとSHA-256、doctor（両方の系列、新しい名前と
旧名）、接続先の一覧の名前と表示名（Minecraftも）、`sb`のMcRemoteのcredentialのfileのmode。うまく行かなかったところと、戻したもの

2026-11-30：human ownerが、12月1日に出すと確定した（`00-hub/release-gate-notes_ja.md`の「最後のgo（2026-11-30）」）。上の
とおり、0時の前にfileを置き、human ownerがPR #97をmergeしてから、12月1日0時（JST）に替える

## coordinatorがすること

- PRをGitHubのAPIで照合する。候補のdigestと、`-beta`と検証機で動かしたdigestを突き合わせる
- 12月1日の前に、ホームページ（版の表、リリース一覧、はじめる（1）と（2）、LTSの説明、移行のページ、ロードマップ）と、
  Scratchのお知らせの文を作って、human ownerに見せる
- 12月1日に、Scratchのブロック一覧（`api/scratch/2400.0.0/`と入口。`2321.2.0/`は取り込まない）と、API一覧の`api/24.0.0/`を
  入れる（2026-11-26に足した。human owner 2026-11-26「1〜3、それで進めてください」）。API一覧の`api/23.3.0/`は、McRemote
  `2321.2.0`が出たので先に入れる
