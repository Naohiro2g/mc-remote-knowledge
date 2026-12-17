# マイクラリモコンの「箱庭」とは何か

> 考え方の正本（`2026-11-28-01`⑤）。human ownerが2026-11-28に書いた「マイクラリモコンの「箱庭」とは何か」。日本語の部分の後に、
> 英語の部分を置く（2026-11-30に戻した、`2026-11-30-01`）。どちらにも、12月1日の公開に合わせて次のことを足した：.NET箱庭のLTSの例
> （`dotnet-sb-lts.mc-remote.com`、claude.aiの案）、.NET箱庭とUnity Webアプリが同居していること（`2026-11-28-01`④）、Bevy
> Webアプリは試作中であること（`2026-11-27-01`）、前の呼び名の「Unity箱庭」、利用者が自分で立てたものも箱庭であること
> （human owner 2026-11-30。`00-hub/terms-glossary_ja.md`の「箱庭」）。英語の部分の建築コードの文は、日本語の部分に合わせて
> 「目指す」にした。語の拘束は`00-hub/terms-glossary_ja.md`の「箱庭、参加アプリ、クライアント」。公開の名前は`2026-11-28-02`、
> repoは`2026-11-28-03`。

**mc-remote（マイクラリモコン）** は、 **「箱庭」、「参加アプリ」、「クライアント（リモコン）」** の3層から構成されています。

## 3層構造の全体像

<table>
  <thead>
    <tr>
      <th>層</th>
      <th>役割</th>
      <th>本家マイクラ構成</th>
      <th>mc-remote構成</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>1. 箱庭</strong><br> (<code>Sandbox</code>)</td>
      <td>リモコン命令を受け付ける世界・サーバー</td>
      <td><strong>マイクラ箱庭</strong><br>（マイクラサーバー<br>＋<strong>mc-remoteサーバー</strong>）</td>
      <td><strong>.NET箱庭</strong><br>（.NETサーバー<br>＋<strong>mc-remoteサーバー</strong>）<br><strong>Python箱庭</strong><br>（Pythonサーバー<br>＋<strong>mc-remoteサーバー</strong>）<br>※Rust箱庭 も検討中。</td>
    </tr>
    <tr>
      <td><strong>2. 参加アプリ</strong><br> (<code>App</code>)</td>
      <td>プレイヤーが箱庭に入って歩き回るためのアプリ</td>
      <td><strong>マイクラアプリ</strong><br>（Java版、統合版）</td>
      <td><strong>Unity Webアプリ</strong><br><strong>Bevy Webアプリ</strong>（試作中）<br><strong>Pyxelアプリ</strong><br> デスクトップ版も検討中。</td>
    </tr>
    <tr>
      <td><strong>3. クライアント</strong><br> (<code>Client</code>)</td>
      <td>ユーザーの建築コードを実行し、箱庭へ命令を送るリモコンツール</td>
      <td colspan="2" align="center"><strong>mc-remoteクライアント</strong><br>（Scratch / Python / Rust /<br> Java / TypeScript / C# など）</td>
    </tr>
  </tbody>
</table>

---

## 各用語の定義

### 1. 箱庭（世界・サーバー）

リモコン命令で自由にブロックを置いたり動かしたりできる「箱庭＝砂場＝ワールド」と、その状態を管理するサーバーを指します。

C2CC（Code2Create.Club）が公開している「公式の箱庭」だけでなく、利用者が自分で立てたものも箱庭です。たとえば、自分のMinecraftサーバーにmc-remoteプラグインを入れれば、それはマイクラ箱庭です。

* **マイクラ箱庭** ：本家 Minecraft サーバーに、 **mc-remoteプラグイン（サーバー）** を導入した環境。<br>― C2CC（Code2Create.Club）公開環境の例： （最新版）`sb.mc-remote.com`, （LTS版）`sb-lts.mc-remote.com`
* **.NET箱庭** ：`.NET` で実装された独自の世界サーバーに、**mc-remoteサーバー機能** を統合した環境。<br>― C2CC（Code2Create.Club）公開環境の例： （最新版）`dotnet-sb.mc-remote.com`, （LTS版）`dotnet-sb-lts.mc-remote.com`<br>― 今は、Unity Webアプリと同じリポジトリ（`mc-remote-unity-sandbox`）、イメージ、コンテナに同居していて、.NET箱庭のサーバーがUnity Webアプリも配信しています。
* **Python箱庭** ：`Python` で実装された独自の世界サーバーに、**mc-remoteサーバー機能** を統合した環境（ローカルPC向け、既定100×100×100の盆栽サイズ）。<br>― **Pyxelアプリ** と同じリポジトリ（`mc-remote-python-sandbox`）に同居しています（`2026-12-15-01`）。
* **Rust箱庭** ：同様に、Rust実装も検討中。

### 2. 参加アプリ（描画・操作）

箱庭に接続し、3D空間の描画や視点移動・歩行を行うフロントエンドを指します。フロントエンドとはユーザーが直接操作する「端」のことで、一般的にはクライアントとも呼ばれますが、マイクラリモコンでは混乱を避けるため『アプリ』と呼びます。

* **マイクラアプリ**：本家 Minecraft アプリ。
* **mc-remoteアプリ**：`.NET箱庭` や `Python箱庭` などの **mc-remote** 構成の箱庭へ接続するための描画アプリ。実装エンジンと配布形態で以下のように区別します。
  * **Unity Webアプリ**<br>― C2CC（Code2Create.Club）公開環境の例： （最新版）https://unity-app.mc-remote.com/, （LTS版）https://unity-app-lts.mc-remote.com/
  * **Unityデスクトップアプリ**
  * **Bevy Webアプリ**（試作中）
  * **Bevyデスクトップアプリ**
  * **Pyxelアプリ**（`Python箱庭` と同居）

### 3. mc-remoteクライアント・建築コード

* **クライアント**：箱庭へコマンドを送信するAPIライブラリ・実行環境（Scratch / Python / Rust / Java / TypeScript / C# など）。参加／描画側と区別するため、「クライアント」はこの層のみを指します。C2CC（Code2Create.Club）公開環境の場合、箱庭の `sb.mc-remote.com` や `dotnet-sb.mc-remote.com` などに接続します。
* **建築コード**：ユーザーが各言語のクライアントAPIを使って書くコード本体。接続先の箱庭（本家マイクラ／.NET箱庭／Python箱庭）が変わっても、同じ建築コードをそのまま動かせることを目指します。

### 前の呼び名

2026年11月28日より前は、.NET箱庭とUnity Webアプリの組を「Unity箱庭」と呼んでいました。LTS版（`2321.2.0`）のUnity Webアプリの画面には、この呼び名が残っています。

---

# What is a "Sandbox" in mc-remote?

The **mc-remote** ecosystem is structured into three distinct layers: **Sandbox**, **App**, and **Client (Command Sender)**.

## 3-Layer Architecture Overview

<table>
  <thead>
    <tr>
      <th>Layer</th>
      <th>Role</th>
      <th>Minecraft Setup</th>
      <th>mc-remote Setup</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>1. Sandbox</strong></td>
      <td>World and server that accepts remote commands</td>
      <td><strong>Minecraft Sandbox</strong><br>(Minecraft Server<br>+ <strong>mc-remote Server</strong>)</td>
      <td><strong>.NET Sandbox</strong><br>(.NET Server<br>+ <strong>mc-remote Server</strong>)<br><strong>Python Sandbox</strong><br>(Python Server<br>+ <strong>mc-remote Server</strong>)<br>*Rust Sandbox also under consideration.</td>
    </tr>
    <tr>
      <td><strong>2. App</strong></td>
      <td>App for players to enter and walk around the sandbox</td>
      <td><strong>Minecraft App</strong><br>(Java Edition, Bedrock Edition)</td>
      <td><strong>Unity Web App</strong><br><strong>Bevy Web App</strong> (prototype)<br><strong>Pyxel App</strong><br>Desktop versions also under consideration.</td>
    </tr>
    <tr>
      <td><strong>3. Client</strong></td>
      <td>Remote control tool that runs user build code and sends commands to the sandbox</td>
      <td colspan="2" align="center"><strong>mc-remote Client</strong><br>(Scratch / Python / Rust /<br>Java / TypeScript / C#, etc.)</td>
    </tr>
  </tbody>
</table>

---

## Term Definitions

### 1. Sandbox (World / Server)

A "sandbox" world where blocks can be freely placed and manipulated via remote commands, along with the server managing its state.

A sandbox is not limited to the "public sandboxes" that C2CC (Code2Create.Club) hosts publicly; one that users set up themselves is also a sandbox. For example, your own Minecraft server with the mc-remote plugin installed is a Minecraft Sandbox.

* **Minecraft Sandbox**: A Minecraft server running the **McRemote plugin (mc-remote server)**.<br>— C2CC (Code2Create.Club) public examples: (Current) `sb.mc-remote.com`, (LTS) `sb-lts.mc-remote.com`
* **.NET Sandbox**: A custom world server implemented in `.NET` with integrated **mc-remote server** functionality.<br>— C2CC (Code2Create.Club) public examples: (Current) `dotnet-sb.mc-remote.com`, (LTS) `dotnet-sb-lts.mc-remote.com`<br>— It currently shares one repository (`mc-remote-unity-sandbox`), image and container with the Unity Web App; the .NET Sandbox server also serves the Unity Web App.
* **Python Sandbox**: A custom world server implemented in `Python` with integrated **mc-remote server** functionality (for local PCs, defaulting to a bonsai-sized 100×100×100 world).<br>— It shares one repository (`mc-remote-python-sandbox`) with the **Pyxel App** (`2026-12-15-01`).
* **Rust Sandbox**: A Rust implementation is similarly under consideration.

### 2. App (Rendering / Interaction)

The frontend that connects to a sandbox to render the 3D space and handle camera/player movement. A "frontend" is the user-facing end operated directly by the user; while it is commonly referred to as a "client," **mc-remote** calls it an **"App"** to avoid confusion.

* **Minecraft App**: The Minecraft game app (Java Edition / Bedrock Edition).
* **mc-remote App**: A rendering app that connects to an **mc-remote**-setup sandbox (such as the `.NET Sandbox` or `Python Sandbox`). Distinguished by engine and distribution format:
  * **Unity Web App**<br>— C2CC (Code2Create.Club) public examples: (Current) <https://unity-app.mc-remote.com/>, (LTS) <https://unity-app-lts.mc-remote.com/>
  * **Unity Desktop App**
  * **Bevy Web App** (prototype)
  * **Bevy Desktop App**
  * **Pyxel App** (bundled with `Python Sandbox`)

### 3. mc-remote Client & Build Code

* **Client**: An API library or runtime environment (Scratch / Python / Rust / Java / TypeScript / C#, etc.) that sends commands to a sandbox. To distinguish it from the rendering/participation side, the term **"Client"** is reserved strictly for this layer. When using the C2CC (Code2Create.Club) public environments, it connects to sandboxes such as `sb.mc-remote.com` or `dotnet-sb.mc-remote.com`.
* **Build Code**: The code written by the user using a client API in their chosen language. It aims to run unchanged whether the target sandbox is a Minecraft Sandbox, a .NET Sandbox, or a Python Sandbox.

### Former Name

Before November 28, 2026, the pair of the .NET Sandbox and the Unity Web App was called the "Unity Sandbox" (Japanese: 「Unity箱庭」). The LTS (`2321.2.0`) Unity Web App still shows this name on screen.

---
