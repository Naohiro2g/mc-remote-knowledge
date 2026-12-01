# Scratch v2321.2.0 範囲拡大後の候補返却

- knowledge contract path: `00-hub/23212-gate-candidate-instructions_ja.md`「範囲を広げた後の候補（2026-11-17）」
- knowledge contract commit（実読）: `890945bebd45061d4013e77675a4fd0425ced272`
- 旧PR36のartifact `14173277606`は今回の候補に使いません。この票が範囲拡大後の返却です。
- branch: `agent/scratch-23212-expanded-20261117`
- head: `05f7326663627dc9429f0513a2b832e797ad47f5`
- [PR38](https://github.com/Naohiro2g/scratch-editor/pull/38)（mergeはhuman ownerの判断）
- [候補CI44096287207](https://github.com/Naohiro2g/scratch-editor/actions/runs/44096287207)：success
- [PR CI44096292807](https://github.com/Naohiro2g/scratch-editor/actions/runs/44096292807)、[push CI44096115099](https://github.com/Naohiro2g/scratch-editor/actions/runs/44096115099)：success
- artifact ID: `14334227788`、name: `scratch-candidate-05f7326663627dc9429f0513a2b832e797ad47f5`
- artifact: 1,385,149,482 bytes、digest: `sha256:8ce65baa9ec64c2c938ac47de3a4b03dd02292c66af18c9d8ff95bac03396b2c`
- Scratch OCI index: `sha256:830710e6f743579b6dc46ab90c790c6dde1cbd9df470364f32d746c0d094955f`
- tooling: `37a4e79f7536b4b4a5cc9eeb7a2470b1d622a726`（[tooling PR13](https://github.com/Naohiro2g/minecraft-remote-tooling/pull/13)、CI44093466928、artifact14333465844）
- Bridge OCI index: `sha256:ae63f463f37eda03ca3442ae848aea03ea57eee9b0fdbc09b91c549370b19acb`
- `candidate-manifest.json`はこのmaterialsへ同梱。`IDENTITIES.json`に独立計測とOCI label、3 OSの内側のidentityを収録。

## 配布物とidentity

| file | bytes | SHA-256 |
| --- | ---: | --- |
| bridge.oci.tar | 114626048 | `6ae3201893676278939ccefb096ce74030aaa69050a8801cfc181aec3d9f3452` |
| candidate-manifest.json | 2664 | `0772be11c1ae61405ef2cb5cc8d70e114439a106449edcd0372fb76c34f5be3d` |
| contracts.tar.gz | 2641 | `ea16b791383b510de93cce8f43c072b5a9c856df7d23217f825af5cda392eb25` |
| mc-remote-scratch-LAN-2321.2.0-linux-x64.artifact.json | 336 | `c7a42a827ca3b3a4379bd5fc92e9192f3f433da1b93b1c85622ca5951e86daf3` |
| mc-remote-scratch-LAN-2321.2.0-linux-x64.zip | 274119333 | `651541f704cff1a392977d81da0cf4f6f99a006f5ac33297877d5f54b803bb20` |
| mc-remote-scratch-LAN-2321.2.0-macos-arm64.artifact.json | 340 | `03c536329c2e4b7239f0f4d411778a790fb36a19b7f19cee9fd94f65dce6a335` |
| mc-remote-scratch-LAN-2321.2.0-macos-arm64.zip | 268863280 | `8193e35c8e377e494ffa18dfe03f33b3036db6a90be5f1291c0c98e2118aced3` |
| mc-remote-scratch-LAN-2321.2.0-windows-x64.artifact.json | 340 | `10ed1bf73cf8a2a56947653c42ddc783bc266793c3925339cd03acbd95d05491` |
| mc-remote-scratch-LAN-2321.2.0-windows-x64.zip | 264511615 | `1b75f50e2ccfbf3767c5ddeac014df8defeb0700c59127a6c01185dce85a2eaf` |
| scratch-gui.tar.gz | 141146067 | `7595eb9133f2eeb42a70beea48f02bf25867c0024fb3bbdd3c7b020cb78837f3` |
| scratch.oci.tar | 330439680 | `626015e456af2e11f671e8d7b5da9004f579d4a71c8ba040b81c30c6273c0cde` |
| wirescope-app.manifest.json | 2339 | `fe5f589872d2d64c83082d13b11f60ec302176e7760decde8de22e3ce59a7e99` |
| wirescope-app.zip | 85269 | `09a62fc044ccd933614dc6a2cdf5c53b368202d450abd3d66680468b06268a1c` |

GitHub APIのartifact metadataと、ダウンロードしたZIP全体の大きさ・SHA-256が一致しました。
全payloadのbytesとSHA-256を`candidate-manifest.json`と独立照合しました。
Bridge OCI、WireScope ZIP/manifestはtooling候補のfileと同じbytes・SHA-256です。
3 OSのZIP内の`data/identity.json`は、version 2321.2.0、source=head、dirty=false、tooling=37a4e79、Bridge digest=上記に一致。
内側のWireScope manifestも同じsourceです。launcher/setup/connection-targetsの収容内容もsourceと照合しました。

## ブロック一覧

- path: `mc-remote/block-reference/site/`と`site/2321.2.0/`
- release: `2321.2.0`、protocol: `23.2.1`
- sourceRef: `f9e6625f4246529f0e894875ce20dccb21f6fc1c`
- sourceCommit: `f9e6625f4246529f0e894875ce20dccb21f6fc1c`
- `site/2321.2.0/blocks.json`: 88687 bytes、SHA-256 `40c018b78dba77acfaeacbb59e4bc32a5d90ae96b074d1843753e34abde9af1f`
- 53 block、組み合わせ例2個。Unityの分類は27 block。
- 生成元から候補headまではsiteの生成物14 fileだけ。`GENERATED_FILES.txt`に全件。旧版ページの変更はありません。
- Unity分類の基準は、凍結の入力になったUnity候補`be17313007155227a46098e7b8c85c381a0dd3f3`の実装です。
  `SandboxRpcSession.cs`、`SandboxJsonRpcDispatcher.cs`、`SandboxEventRing.cs`を実読しました。
  knowledgeのUnity READMEには追加前のmethod一覧が残っているため、候補sourceを基準にしました。
- 対象はhello/authの3、建築設定/flushの3、ブロックの5、プレイヤーの6、catalogの1、chat/eventsの2の計20 method。
  これに対応するローカル情報読取りを含めた27 blockです。詳細は`UNITY_CLASSIFICATION_ja.md`。
- `events.poll`はchat_postedを出します。ツルハシ/飛び道具のhatは対応に含めません。
  次元はオーバーワールド、カタログはブロックIDに対応します。

## 変更と試験

- `v2321.1.0`から31 commit・157 file。全件は`COMMITS.txt`／`CHANGED_FILES.txt`、機能別の材料は`CHANGE_SUMMARY_ja.md`。
- 本家追従の追加と推奨ブラウザ下限の追加引き上げはありません。package.jsonの差分もありません。
- b9c791d3feのマージ済み実装から、今回追加したのはtooling固定、Unity分類と説明、一覧の再生成です。
  VM/GUIの実行コード・wire・共有fixtureの内容・LANランチャーの実装はb9c791d3feから変更していません。
- v2321.1.0との差にはE2再接続とserver_requires_helloへの対応も含まれます。LANのランチャー/はじめに.htmlも旧版とは異なります。
- CIは全packageのbuild/test成功。GUIのChromium/Firefox、VM、release metadataの契約検査も含みます。
- 候補workflowでLANのWindows x64・macOS arm64・Linux x64を生成。Linuxの実ZIPで起動・終了の自動smokeがPASS。
- 手元の変更範囲検査：共有fixture25 fileの固定入力を照合、tooling artifact照合、候補manifest/取得の9 test、
  LAN境界29 test、Python11 test、一覧filter2 test、release-manifest96 testがPASS。
- ブロック一覧の画像と値は、VM・翻訳・描画sourceが生成元と同じであることをdiffで確認したエディターから取得しました。
- 人間試験案は`HUMAN_TEST_ja.md`。Paper 26.3 #244/McRemote 2321.2.0とUnity箱庭候補の両方を対象にしています。
- 新配布物での人間の実サーバー確認、Windows/macOSの実機起動、iPad/Android/RTL実画面は未実施です。

## OCIのversionとmtime

- Scratchのlinux/amd64・linux/arm64双方：versionラベル=`v2321.2.0`、revision=候補head。
- config.createdは双方`2026-11-17T13:44:37Z`（source epoch）。
- アプリCOPY layerのmtimeは、双方の1734 fileで同じ`1794923536`（2026-11-17T13:52:16+00:00）です。
  両CPU版で一致しますが、source epochと同じ値ではありません。LAN ZIPのentry時刻は1980-01-01固定です。
- 調べたlabelとmtimeは`IDENTITIES.json`に収録。今回のOCIを凍結する場合、このdigestのまま昇格し、作り直しません。

## 公開時にcoordinatorが合わせること

- tag・Release・registry公開は未実施です。PR38/PR13のmergeはhuman ownerへ返します。
- tagのtargetは候補headを使います。一覧sourceはその親で、間はsite生成物だけです。
- 現行の公開workflowはpublished Releaseの存在とtag先commit、候補run/head/sourceの厳密一致を検査します。develop祖先の直接検査はありません。
- 現行workflowにはScratch OCIの再build経路があるため、今回のOCI digestを保持する公開では、
  候補をpreserve-digestsで昇格する手順またはworkflow対応が必要です。詳細は`CHANGE_SUMMARY_ja.md`。
- Webの工場出荷runtime configは接続無効のv1です。配備時はStackがv2を渡し、新BridgeとScratchを組にします。LANはランチャーがv2を生成します。

## 素材と整理

正式evidenceではない搬送素材です。返却の照合・knowledgeへの着地後に整理できます。
artifact本体はGitHub Actions（90日保持）と候補checkoutの`candidate/`に保持しています。
