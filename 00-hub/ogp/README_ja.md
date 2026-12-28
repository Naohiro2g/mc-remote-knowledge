# `mc-remote` 横断・日英併記 OGP マスターカード（正本）

マイクラリモコン（`mc-remote`）の公式ホームページおよび単一 URL Web アプリ（Scratch / `Unity Webアプリ` / `Bevy Webアプリ` / WireScope）で共通利用する、**日英併記 `1200×630` 軽量プログレッシブ JPEG** OGP カードの正本です。拘束は [DECISIONS_ja.md](../DECISIONS_ja.md) `2026-12-28-01`・`2026-12-28-02` を参照してください。

## 設計方針

- **日英併記・1 サーフェス 1 枚**: 単一 URL の Web アプリは言語ごとに OGP 画像を出し分けられないため、全サーフェスで **日本語＋英語を 1 枚に併記**する方針に統一します（`mc-remote.com` ホームページも `/` と `/en/` で同カードを共用）。
- **権利・共通ブランド**: 全 5 種は [`00-hub/favicons/`](../favicons/README_ja.md) の自作 SVG アイコンと公開リポジトリ収録スクリーンショットから合成しています（独自ブロック表現に `TNT` 表記を含めない、非公式表示を明記）。
- **軽量仕様**: `1200×630` px・プログレッシブ JPEG（`quality=84`, `optimize=True`、すべて `110 KB` 未満）。各アプリは静的ファイルとして配置し、`WebGL.data` 等の本体バンドルサイズは増やしません。

## 5 種マスター一覧

| サーフェス | ファイル | プレビュー | サイズ (bytes) | SHA-256 |
| --- | --- | --- | ---: | --- |
| 公式ホームページ（`mc-remote.com`） | [`01-portal-ogp.jpg`](01-portal-ogp.jpg) | ![01-portal-ogp](01-portal-ogp.jpg) | 109503 | `820ffdf764af1debb9e3c1220f40d0f5b5c863cb2d56d4d9218545190cd1965c` |
| Scratch（`scratch.mc-remote.com`） | [`02-scratch-ogp.jpg`](02-scratch-ogp.jpg) | ![02-scratch-ogp](02-scratch-ogp.jpg) | 103752 | `fccae57f618e4a58e29f0a899897638c970007c7a7d8006a4976f275790b7c11` |
| `Unity Webアプリ`（`unity-app.mc-remote.com`） | [`03-unity-app-ogp.jpg`](03-unity-app-ogp.jpg) | ![03-unity-app-ogp](03-unity-app-ogp.jpg) | 81727 | `77e473a5b4168b8bcfa9f3cb51ac71a03115381e3fb8e6fca9b773e483c906c6` |
| `Bevy Webアプリ`（`bevy-app.mc-remote.com`） | [`04-bevy-app-ogp.jpg`](04-bevy-app-ogp.jpg) | ![04-bevy-app-ogp](04-bevy-app-ogp.jpg) | 82084 | `19af56f289ddba41b5f3693a367a5f7b9a7ed50ffccf587c638c5385314a1946` |
| `WireScope`（`wirescope.mc-remote.com`） | [`07-wirescope-ogp.jpg`](07-wirescope-ogp.jpg) | ![07-wirescope-ogp](07-wirescope-ogp.jpg) | 73293 | `4d62b494c7a6e7aefa8a775fcc52a09910a5d07ead51e3a351df427a2c7e6479` |

## 各 Web アプリ HTML `<head>` 組み込みテンプレート

対応する画像を配信ルート（例: `/ogp.jpg`、ホームページは `/images/ogp.jpg`）に配置し、次を追加します。`og:image` と `twitter:image` は**必ず公開 HTTPS の絶対 URL** を指定します。

```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="mc-remote (マイクラリモコン)" />
<meta property="og:title" content="<App Title JA / EN>" />
<meta property="og:description" content="<Short bilingual description>" />
<meta property="og:url" content="https://<subdomain>.mc-remote.com/" />
<meta property="og:image" content="https://<subdomain>.mc-remote.com/ogp.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="<Bilingual alt text>" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="<App Title JA / EN>" />
<meta name="twitter:description" content="<Short bilingual description>" />
<meta name="twitter:image" content="https://<subdomain>.mc-remote.com/ogp.jpg" />
```

> 補足: `WireScope` は HTTP `Content-Security-Policy` ヘッダで `img-src 'self'` を有効にして初めて favicon・OGP 等が同一オリジンから読み込まれます（`00-hub/2400-4-release-instructions_ja.md` §6）。SNS クローラーは HTML `<head>` の絶対 URL を取得します。
