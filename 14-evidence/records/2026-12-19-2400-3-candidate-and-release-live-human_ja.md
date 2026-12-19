# `2400.3.0`（protocol `24.1.0`・`.NET箱庭 LAN`・`Python箱庭`）の候補・公開後の実機確認（2026-12-19）

> test class: `live-human`。12月19日に出した`2400.3.0`（`00-hub/2400-3-release-instructions_ja.md`）の候補と公開物を、human ownerがUbuntu・Windows 11・macOS（およびLAN閲覧端末）で確かめ、公開VPS適用後にcoordinatorが外向きTCP／HTTPS応答を照合した。機器の名前、ユーザー名、手元のpath、非公開IPアドレスは収録しない。

## identity

- Unity（`.NET箱庭`＋`Unity Webアプリ`＋`.NET箱庭 LAN`）：`Naohiro2g/mc-remote-unity-sandbox` `5e3a91372158d0ec010c1d7a49e8dcde1ebac2c3`（merge `854af789698578d3be1934d8c8c85ddbf5efc728`、`v2400.3.0`、GHCR OCI Index `sha256:495effd6c847b7dfa025d9a2568532d624c611e09348161d4d8fda9f38ad26f7`）
  - Linux x64 ZIP：`63,657,778` bytes、`be91897c35978939e3c1afff1ab89f10aa3ed39c94604cd623bfc03e264c8be5`
  - Windows x64 ZIP：`64,059,278` bytes、`902ab80e6fa424232efddd3fae779cf351c19485ab46e1486d8c5615d3f6afb1`
  - macOS arm64 ZIP：`60,727,893` bytes、`5f7a6a11ebd169406f0c7f8144c92207887f44e4a2f533fc45e9049955a08204`
- McRemote：`Naohiro2g/McRemote` `89032e1a53cdd6719add92419c7af2e1a73ec9ea`（merge `79510da5cc36fd7f2f09deab37319405f5d4bd05`、`v2400.3.0`）
  - `mc-remote-2400.3.0.jar`：`366,926` bytes、`ee4d0d2dea013edced998a090735f5ab94d353023a4bac373a130c29570de2c6`
- `Python箱庭`（`Python箱庭`＋`Pyxelアプリ`）：`Naohiro2g/mc-remote-python-sandbox` `a44c2502535e3d9ad89f01e7341f213d198ff4893b2570b573165a711b033f9c`（`v2400.3.0`）
- 据え置きのclient／tooling：Python（`minecraft-remote-api`）`2400.2.0`、Scratch（`scratch-editor`）`v2400.2.0`、`minecraft-remote-tooling` `v2400.0.0`
- 環境：
  - Ubuntu：Ubuntu `24.04.5 LTS`（Linux `7.0.0-44-generic` `x86_64`）、Google Chrome `158.0.8127.88`
  - Windows 11：`10.0.26300.10251`
  - macOS：macOS `26.7.1`（`25G241`、`arm64`）、Google Chrome `159.0.8154.110`
  - LAN閲覧端末：iPhone、Windows 11

## 公開前の結果（2026-12-19 午前）

| 段 | 見えたこと |
| --- | --- |
| 1. Ubuntu `.NET箱庭 LAN` 起動・ペアリング・チャット隔離 | SHA-256全桁一致。`http://127.0.0.1:8701/launcher`、`http://127.0.0.1:8701/`（Unity Webアプリ）、同梱`はじめに.html`が崩れず表示。Scratch LAN `2400.2.0`から`.NET箱庭`（`127.0.0.1:25585`）へWireScope miniでペアリングしてブロック設置が反映。未ペアリングの別タブで打った通常チャットは自分の画面だけに留まり、ペアリング済み画面へ流れないことを確認（起動案内バナー直後にサーバーログが流れてバナーが読まれなくなる点は非ブロッカーとして`00-hub/NOTES_ja.md`へ記録） |
| 2. 2万ブロックFPSと4万ブロック上限ホット切替 | 2万ブロック設置で視界内FPS低下が起きないことを確認。4万ブロック設置は既定上限（`32,768`）で`McRpcError: [block_count_limit_exceeded] block count limit exceeded`になった後、`/launcher`から上限を拡大すると再起動・再ペアリングなしで通った |
| 3. LAN／教室共有・リセット・安全終了 | `0.0.0.0:8701`公開に切り替え、同一LAN上のiPhoneおよびWindows 11のブラウザから3D画面を閲覧できた。ワールドリセット後もペアリングが維持され、`/launcher`の「安全に終了」で接続が終了した |
| 4. Windows 11 `.NET箱庭 LAN` | SHA-256全桁一致。`start-dotnet-sandbox.cmd`ダブルクリックで起動し、`http://127.0.0.1:8701/`・`/launcher`表示、Scratch LAN `2400.2.0`（`127.0.0.1:25585`）からのペアリング・ブロック設置反映、黒い端末窓を「×」で閉じたときの即時切断を確認 |
| 5. macOS `arm64` `.NET箱庭 LAN` | SHA-256全桁一致。`start-dotnet-sandbox.command`起動時の初回警告を「システム設定 → プライバシーとセキュリティ → このまま開く」で許可し、ad-hoc署名＋CoreCLR JITが`SIGKILL`されずにサーバーが起動することを確認。`http://127.0.0.1:8701/`表示、Scratch LAN `2400.2.0`（`127.0.0.1:25585`）でのペアリング・ブロック設置、端末窓を閉じたときの即時切断を確認 |
| 6. `Python箱庭`＋Python `2400.2.0` | `mc-remote-python-sandbox`（既定`127.0.0.1:25525`、`protocol: "24.1.0"`）へPyPI公開版`minecraft-remote-api 2400.2.0`から接続し、`dimension.OVERWORLD`・`world_info.OVERWORLD`（8キー：`56`/`155`/`56`/`156`/`63`/`62`/`None`/`None`）・`world_info.Y_SEA`の投影、39種カタログ（`f5d3af41…`）、範囲内設置および範囲外`out_of_bounds`を確認 |

## 公開後の結果（2026-12-19 昼）

| 段 | 見えたこと |
| --- | --- |
| 7. GitHub Release・GHCR公開実体 | `mc-remote-python-sandbox` `v2400.3.0`、`mc-remote-unity-sandbox` `v2400.3.0`（3 OS LAN ZIP）、`McRemote` `v2400.3.0`（JAR＋検証JSON等5件）のすべてが`Latest`（`draft=false`, `prerelease=false`）で公開され、GHCR `ghcr.io/naohiro2g/mc-remote-unity-sandbox:v2400.3.0`（`sha256:495effd6…`）の匿名pull応答と全assetのbytes／SHA-256が候補と全桁一致した |
| 8. 公開VPS apply・ポート入れ替え・日英ホームページ同期 | `public-beta-2400-20261125`へ`public-web-paper@22`＋最新版`.NET箱庭` `v2400.3.0`＋外向きTCPポート入れ替え（`2026-12-17-01`）を適用（新`lock_identity` `sha256:6fe734611eebe3d07d3556bef7b3e3d223a5c261cb58e4ea402e36e46dee5912`、`mcrctl doctor` 11行PASS）。外からTCP `sb.mc-remote.com:25575`（`24.1.0`・`24.0.0`→`auth_required`）、`sb-lts.mc-remote.com:25575`（`23.3.0`）、`dotnet-sb.mc-remote.com:25585`（`24.1.0`・`24.0.0`→`auth_required`）、`dotnet-sb-lts.mc-remote.com:25586`（`23.3.0`）、HTTPS `unity-app`・`bevy-app` `/healthz`（`2400.3.0` / `24.1.0`）、`-lts` `/healthz`（`2321.2.0` / `23.3.0`）、`scratch*`・`wirescope*`（HTTP `200`）、および`mc-remote.com/`・`/en/`主要5ページ・`/lang-switcher.js`・`/roadmap/`（HTTP `200`・正本一致）を確認した |

## 確かめていないこと

- Windows 11初期状態（Git未導入）からの`Python箱庭` ZIP取得・`uv`初回導入〜Scratch LAN `[＋ 接続先を追加]`（`127.0.0.1:25525`）の第三者通し確認（12月の基本教材整理の中で継続確認する）
