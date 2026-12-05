# .NET箱庭とUnity Webアプリの`2400.1.0`の候補の、手元での確認（2026-12-04〜05）

> test class: `live-human`。12月5日12時に出す`2400.1.0`（`2026-12-01-02`、依頼は`00-hub/unity-2400-1-release-instructions_ja.md`）の
> 候補を、human ownerが手元のLinuxの機械のDockerで動かし、同じ機械のChromeでUnity Webアプリを開き、Scratchからつないで確かめた。
> coordinatorが会話でその場で段ごとに案内した。画面の写しとWireScopeの記録は、human ownerが会話に貼ったもので、Git外。機器の名前、
> IPアドレス、ペアコード、観察対象の名前は収録しない。

## identity

- 候補：`ghcr.io/naohiro2g/mc-remote-unity-sandbox@sha256:6d7b501fc023f497f50c97b1ecb2928f45e332455fd21012c44f9e41783d0dd4`
  （`candidate-91a9f8a`、PR #6のhead `91a9f8a4e71ab5e795715705aad440c1c7099eb0`）。`docker pull`の`Digest:`が全桁で一致した
- 起動：`docker run --rm -p 5080:8080 -p 25585:25585`（Unity Webアプリは手元の`5080`、TCPは`25585`）
- Scratch：手元で動かしたエディター。helloの`client`は`scratch-mcremote` `2400.0.0`。接続の信号機の試作（未commit。hub NOTESの
  「Minecraftサーバーの再起動の後」の行）が入っていた
- ブラウザ：LinuxのGoogle Chrome

## 結果

| 段 | 時刻（JST） | 見えたこと |
| --- | --- | --- |
| 0. 起動 | 12-04 23:19 | `/healthz`は`version` `2400.1.0`、`protocol` `24.0.0`、`seq` 0、`connections` 0、`tcpPort` 25585 |
| 1. Unity Webを開く | 23:21 | chatの最初の文は「ようこそ、.NET箱庭へ！ (v2400.1.0)」。HUDは`脚 L 100 63 114 / [ - - - ]`、`Q`を2回で`照準 +`に替わり、ボタンの札も`脚 L(Q×2)`と`照準 +(Q×2)`で替わる。右下に区画0〜24の25個のボタン。操作の案内は「操作▼」と「操作▲」でたためる。`/healthz`の`connections`は1 |
| 2. Scratchをつなぐ | 23:26 | 新しいsessionで、`build`を付けないhelloは、ペアリングの前は`auth_required`。ペアリングの後は`origin` `[200, 0, 200]`、`catalog_hash` `f5d3af41641642e84ec8fce0f81d78c670a78b00821dbbb6d96e6b027b35ebac`、`server` `mc-remote-unity-sandbox` `2400.1.0`、`y_sea` 62、`build_range` 1000。Unity WebのHUDの2つ目の座標は、1つ目から`(200, 0, 200)`を引いた値 |
| 3. 位置と向き | 23:34〜23:40 | 下の表。Unity Webで動くたびに、Scratchの`player.getPos`と`player.getDirection`が変わった |
| 4. ブロック | 23:52より前 | Scratchのブロックの一覧は39件（「取得済み — 1.21.11 · CACHE · f5d3af41」）。名前は日本語と英語（「`bricks` レンガ」など）。区画24で、airを除く38種類を1列に置き、Unity WebのHUDは38個。レンガ7種類は模様つきで描かれた。`/healthz`の`seq`は42 |
| 5. 外周 | 23:52 | 原点からの`(199, 63, 0)`（世界の`(399, 63, 200)`）は置けた。`(200, 63, 0)`は`out_of_bounds`で、`data`は`world_border`の中心`(0, 0)`、大きさ`800`、`y_min` -64、`y_max` 319、外れた地点`(400, 63, 200)`。Scratchの画面にも、外れた地点と外周が出た |
| 6. 照準 | 23:52の後 | 16m以内で狙うと、HUDは`照準 + 216 63 200 / 16 63 0`で、狙ったブロックに細い縁取りが付いた。遠くでは`照準 + [-] / [-]`で、縁取りは消えた |

3の値（原点からの位置）：

| 時刻 | Unity Webでしたこと | `player.getPos` | `player.getDirection` |
| --- | --- | --- | --- |
| 23:34 | 最初の位置（世界の`(100.5, 63.02, 114.5)`） | `[-99.5, 63.02, -85.5]` | `[0.86814, -0.104528, 0.485187]` |
| 23:39:23 | 動いて、北を向いた | `[-199.481, 63.02, -159.148]` | `[-0.002173, -0.088424, -0.996081]` |
| 23:39:57 | 北へ進んだ | `[-199.495, 63.02, -165.522]` | 同じ |
| 23:40:24 | 「区画0」で飛んだ | `[-394.5, 96, -359.5]` | `[-0.123937, -0.03966, -0.991497]` |

区画0へ飛んだ後の値は、Unityの返却の値と全桁で同じだった。Scratchがつながってブロックを置いている間も、`/healthz`の`connections`は1だった。

human ownerのゴー：2026-12-05「１２時でゴー」。

Bevy Webアプリでの同じ候補の確かめは、Bevyの返却（`00-hub/unity-2400-1-release-instructions_ja.md`の「Bevyの返却と照合（2026-12-05）」）。

## 公開の後（2026-12-05）

Stackが11:54に公開VPSの最新版を候補へ替えた後（`00-hub/unity-2400-1-release-instructions_ja.md`の「12月5日の公開（2026-12-05）」）、
human ownerが`unity-app.mc-remote.com`と`bevy-app.mc-remote.com`を開き、Scratchから最新版の.NET箱庭へつないだ。

| 段 | 時刻（JST） | 見えたこと |
| --- | --- | --- |
| 1. `unity-app`を開く | 12:06より前 | chatの最初の文は「ようこそ、.NET箱庭へ！ (v2400.1.0)」。区画0〜24の25個のボタン |
| 2. Scratchをつなぐ | 12:06〜12:07 | 最初のhelloは`token_not_found`（applyで箱庭が起動し直し、前のtokenが無くなった）、次は`auth_required`。ペアリングの後のhelloは`origin` `[200, 0, 200]`、`server` `mc-remote-unity-sandbox` `2400.1.0`、`catalog_hash` `f5d3af41…ebac`、`build_range` 1000。WireScopeの「初期原点」も`200, 0, 200`。その後、作品のブロックで原点を`(100, 0, 100)`に替えた |
| 3. ブロック | 12:07の後 | 原点からの`(2, 63, 0)`に置いた`bricks`は、`unity-app`ではレンガの模様、`bevy-app`（`preview-20261203`）では薄紫の格子。どちらのHUDも2個 |

## 確かめていないこと

- GPUのある機械での5×5の重さ（FPSとメモリ）
- 英語の表示（`EN`）
- `glass`、`ice`、`tinted_glass`などの透け方（遠目に見ただけ）
- 歩く人が外周で止まること、下へ落ちたときに初期位置へ戻ること（Unityの返却だけ）
- 公開での`player.getPos`と`getDirection`（手元の候補で見た。公開は同じdigest）
