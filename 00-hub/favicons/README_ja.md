# `mc-remote` 横断赤キューブ系 SVG favicon ファミリー（正本）

マイクラリモコン（`mc-remote`）の全 Web 面・参加アプリ・LAN ランチャー・デスクトップ窓で共通に使う 7 種のフルブリード SVG favicon マスター（正本）です。拘束は [DECISIONS_ja.md](../DECISIONS_ja.md) `2026-12-27-04`・`2026-12-28-02` を参照してください。

## 権利と共通方針

- 全 7 種は Mojang（Minecraft）のテクスチャ／モデル、`TNT` 文字表記、Scratch 公式商標イラストを一切含まない **100% 自作の幾何ベクター SVG**（`viewBox="0 0 32 32"`、外周黒縁取りなし）です。
- 各リポジトリの公開ライセンス（MIT 等）でそのまま配布・同梱できます。
- 「赤＋白帯キューブ」で `mc-remote` 共通ブランドを示しつつ、ブラウザの `16×16` タブバー（ダーク／ライト両テーマ）で複数タブを並べたときの識別性を最優先に設計しています。

## 7 種マスター一覧

![mc-remote 7種 SVG favicon プレビュー（16px / 32px / 64px、ライト・ダーク背景）](preview-sheet.png)

| アイコン | ファイル | 対象サーフェス | 識別特徴（`viewBox="0 0 32 32"`） | サイズ (bytes) | SHA-256 |
| :---: | --- | --- | --- | ---: | --- |
| <img src="01-portal.svg" width="32" height="32" alt="01-portal"> | [`01-portal.svg`](01-portal.svg) | 公式ホームページ（`mc-remote.com`） | 赤＋白帯キューブ・V字ハイライト `#F6ABA1`・6点折れ線グレー導火線 `#505050` | 962 | `6e54600ca5bc6a61391960ef09415724e6fd81b3cf91cc6403fe1294a5404be4` |
| <img src="02-scratch-cat.svg" width="32" height="32" alt="02-scratch-cat"> | [`02-scratch-cat.svg`](02-scratch-cat.svg) | Scratch（公開 `scratch` / `-lts`・`Scratch LAN` エディタ） | 3/4 丸顔猫・直立単色一体耳・同寸黒点目鼻・斜め黒 2 本ひげ | 1691 | `2166e3138da1784e6f1d691a4e4e711404c2f1a427a01cb2322473211340e8f7` |
| <img src="03-unity-sandbox.svg" width="32" height="32" alt="03-unity-sandbox"> | [`03-unity-sandbox.svg`](03-unity-sandbox.svg) | `Unity Webアプリ`（`unity-app` / `-lts`・`unity-sb` / `-lts`・`.NET箱庭 LAN` `/`） | 草天面 `#1F9D45`＋緑の垂れ＋V字ハイライト `#86EFAC`＋上寄せ**黒**正方形 `#111318` | 1043 | `06a5571bb7594e6623c4af4a1a5bd174309c874363865317af8414e25becc13f` |
| <img src="04-bevy-sandbox.svg" width="32" height="32" alt="04-bevy-sandbox"> | [`04-bevy-sandbox.svg`](04-bevy-sandbox.svg) | `Bevy Webアプリ`（`bevy-app` / `-lts`） | 草天面 `#1F9D45`＋緑の垂れ＋V字ハイライト `#86EFAC`＋上寄せ**白**正方形 `#FFFFFF` | 1043 | `d96c09a730f75c3f9c55a04fca4e98d4a4e608576c6e8ed7c913cfb61bf93f8d` |
| <img src="05-pyxel-sandbox.svg" width="32" height="32" alt="05-pyxel-sandbox"> | [`05-pyxel-sandbox.svg`](05-pyxel-sandbox.svg) | `Python箱庭`／`Pyxelアプリ`（`2026-12-15-01`） | 草天面 `#1F9D45`＋緑の垂れ＋V字ハイライト `#86EFAC`＋上寄せ**水色**正方形 `#38BDF8` | 1048 | `82274a71560a93c235eedc3f4685035f624acba1f86ff9a37fcf893be8e05b98` |
| <img src="06-launcher-settings.svg" width="32" height="32" alt="06-launcher-settings"> | [`06-launcher-settings.svg`](06-launcher-settings.svg) | LAN ランチャー／設定（`.NET箱庭 LAN` `/launcher`・`Scratch LAN` 設定・`はじめに.html` 等） | グレー導火線（`#505050`）付き赤キューブ右下 `<mask>` 抜き＋大型スレートシルバー 6 枚歯車 `#7B899D` | 2166 | `0351264fd35e033f14d1f1d3f31abebd1d0322f2320433f671439385e9bf9f21` |
| <img src="07-wirescope.svg" width="32" height="32" alt="07-wirescope"> | [`07-wirescope.svg`](07-wirescope.svg) | `WireScope`（公開・ローカル観測 UI） | グレー導火線（`#505050`）付き赤キューブ `<mask>` 抜き＋大型ティール虫眼鏡 `#14B8A6`・波形 `#5EEAD4` | 1909 | `322a78916925b1c4e95f5cb58ea050de6ac8a4eee5026c6aaecf53392fa5236d` |

> ファイル名 `05-pyxel-sandbox.svg` は SHA-256 固定のため据え置き、SSOT 文書内の日本語呼称は確定名（`Python箱庭`／`Pyxelアプリ`、`2026-12-15-01`）に統一しています。

## 派生形式の生成規約（全サーフェス共通）

ラスタライズには `<mask>` と SVG 2 `href` を正確に描画する **Chromium `<canvas>`** または **`resvg`** を使用します（旧 ImageMagick 6 内部 MSVG は不使用）。

| 用途 / 環境 | 形式・サイズ | 背景・余白 | 備考 |
| --- | --- | --- | --- |
| ブラウザタブ・標準ブックマーク | `favicon.svg`＋`favicon.ico`（`16` / `32` / `48` RGBA） | 透過 | `<link rel="icon" type="image/svg+xml">`＋`sizes="32x32"`、ルート `/favicon.ico`・Unity `TemplateData/favicon.ico` 上書き |
| iPadOS / iOS お気に入り・ホーム画面追加 | `apple-touch-icon.png`（`180×180` PNG） | **不透明 `#EEF2F7`＋周囲約 10% 余白** | 透過部の純黒塗り潰しで黒導火線・黒ひげ・黒マーカーが沈むのを防ぐ |
| Web App Manifest（Chromebook / Android / PC） | `icon-192.png`・`icon-512.png` | `any`＝透過、`maskable`＝`#EEF2F7`＋約 15% 余白 | 必要面のみ同梱 |
| 同一オリジン役割別画面（`.NET箱庭 LAN` `/launcher`） | `/launcher/favicon.svg`・`/launcher/favicon.ico`・`/launcher/apple-touch-icon.png` | 同上 | `/`（`03`）と `/launcher`（`06`）を出し分け、`2026-12-27-02` の `data/server/` と `data/webapps/unity-app/` 分離に整合 |
| LAN パッケージ同梱オフライン HTML（`はじめに.html` 等） | inline data URI SVG（`06`） | 透過 | 単一 HTML 完結のまま表示 |
| Windows `.exe`・コンソール窓・タスクバー | マルチサイズ `.ico`（`16` / `24` / `32` / `48` / `256` RGBA） | 透過 | `.NET箱庭 LAN` は `<ApplicationIcon>` に `06` 由来 `.ico`。`Scratch LAN` 同梱の公式 `node.exe` は無改変維持 |
| デスクトップネイティブ窓（`Pyxelアプリ` 等） | 透過 PNG（`32` / `64` / `256` 等） | 透過 | 対応マスター SVG から生成 |
| 起動スクリプト（`.cmd`/`.command`/`.sh`）・ZIP 展開フォルダ | 付与しない | — | `desktop.ini` や `Icon\r` 細工はせず、将来の MSIX / macOS `.app`（`.icns`）/ Linux `.desktop` で付与 |

## リアルタイム確認・診断・書き出しツール（`preview.html`）

今後のアイコン調整や大サイズ詳細化のたびに一時確認ページを作り直さず、その場で実ブラウザタブ確認・Inkscape 書き出し検査・派生形式生成を行うための単一 HTML ツールを正本フォルダに恒久配置しています。

- ファイル: [`preview.html`](preview.html)（`60,818` B / `16e37e90ae7dea15aa640da9f41a20e2d20377059a60b452428a61a6101873d9`、外部依存ゼロ）
- 読み込み方式: `file://` の直接オープン（全 7 種 SVG を内蔵）と、`http(s)://` 配信（同階層の `.svg` ファイルを自動再読込）の双方に対応します。
- 実タブ動的テスト: ボタン操作・キー `1`〜`8`・2 秒自動巡回でブラウザタブの `<link rel="icon">` と `document.title` を即時更新します（`SVG` / `16×16` ラスタ / `32×32` ラスタ切替）。
- 5 背景・サイズ検証: 黒 `#000000`・ダーク `#202124`・ライト `#DEE1E6`・白 `#FFFFFF`・iOS `#EEF2F7`（10% 余白）の 5 背景 × `16〜256px`＋`8×` ピクセル格子で横並び比較できます。
- Inkscape SVG 診断・自動整形: 生 SVG をドラッグ＆ドロップして異常（白台紙 `<rect>`・`mm` 単位・`transform="matrix(...)"` 等）を検出し、透過 `viewBox="0 0 32 32"` へ自動整形できます。
- ワンクリック書き出し: Chromium `<canvas>` で `.svg` / `favicon.ico`（`16/32/48` RGBA）/ `launcher-app.ico`（`16/24/32/48/256` RGBA）/ `apple-touch-icon.png`（`180×180` `#EEF2F7`＋10% 余白）を生成・保存します。
