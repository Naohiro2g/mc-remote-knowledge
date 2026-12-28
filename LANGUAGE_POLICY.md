# 言語方針：日本語SSOTと公開面の多言語展開 / Language Policy: Japanese SSOT & Multi-Language Public Surfaces

## 日本語

### 1. 設計の一次情報（SSOT）は日本語で維持します

本プロジェクト（`mc-remote`）の第一言語（一次情報）は日本語です。設計記録・横断決定・プロトコル契約を集約するナレッジリポジトリ（`mc-remote-knowledge`）および各開発リポジトリ直下の正本 `README.md` は日本語で記述し、二重管理による更新遅れや情報の乖離（ドリフト）を防ぎ、高鮮度かつ正確な一次情報（SSOT）を保ちます。

### 2. 経緯と公開面・アプリ・README の多言語展開（L10N）

従来は英語を主要言語として位置づけ、2026年9月には LLM による自動翻訳・要約精度の向上を背景に、日本語単一 SSOT への一本化へ方針を転換しました。

その後、Web版 Scratch、.NET箱庭 / Unity Webアプリ、Python箱庭 / Pyxelアプリなど公開面と入口が広がる中で、初学者や海外利用者が最初に触れる画面・案内まで自動翻訳のみに委ねると、「箱庭（Sandbox）」「アプリ（App）」「クライアント（Client）」やコマンド表記が揺れて入口の壁が残ることが分かりました。そこで 2026年12月より、**日本語を設計 SSOT に保ったまま、公開ホームページ・参加アプリ・クライアント・各リポジトリ README を公式に多言語展開する形へ発展**させています（2026年12月〜2027年1月にかけて段階展開中）。

- **翻訳の基準**：日本語正本からまず英語（`en`）を作成して固定対訳表と人間レビューで用語を固め、「日本語正本＋確定英語＋固定対訳表」を基準に他言語へ展開します（公開箱庭は Mojang ガイドラインに配慮し `Public Sandbox` と表記します）。
- **対象ロケール**：画面内に言語切替 UI を持つ Web・GUI 面（ホームページ、Scratch、WireScope、Unity Webアプリ、Bevy Webアプリ；独自切替 UI ラベルは誤操作からの復帰しやすさを優先し地球儀アイコン＋全言語共通 `Language` に統一）は **`ja`, `ja-Hira`, `en`, `it`, `es`, `fr`, `de`, `nl`, `sv`, `pt-BR`, `hi`, `zh-TW`, `zh-CN` の 13 ロケール**（`ja-Hira` は子どもと日本語学習者の双方を想定し、**やさしい日本語＋文節ごとの分かち書き**・固有名詞の英字維持・定着カタカナ語維持で記述します）、OS ロケールに `ja-Hira` が存在しない文字コード系クライアント（Python、Rust、TypeScript、C#、Java 等）は `ja-Hira` を除く **12 ロケール**とし、未対応ロケールはすべて `en` へフォールバックします。
- **各公開リポジトリの README 配置**：ルート直下は日本語正本の `README.md` 1 本（冒頭に言語切替リンク列）とし、翻訳版は直下の `README_L10N/README.<locale>.md`（リポ内相対リンクは `../` へ 1 段補正）へ順次配置します。
- **言語選択状態の共有（`mc_remote_lang` Cookie）**：Web 画面・アプリ間で言語選択を引き継ぐため、ユーザー操作時のみ機能的 Cookie `mc_remote_lang`（公開時は `Domain=.mc-remote.com; SameSite=Lax; Secure`、LAN／ローカルは `Domain` なしホスト Cookie）と `localStorage` を併用します。言語別 URL を持つホームページは閲覧時の自動強制リダイレクトを行いません（`2026-12-28-01`）。

### 3. Issue / Pull Request での多言語参加を歓迎します

Issue や Pull Request における議論は、検索性やグローバルな知見の共有のために日本語または英語を基本とする場合がありますが、**ご自身の母国語（第一言語）での投稿やフィードバックを拒否するものではありません**。世界中からのご参加を心より歓迎いたします。

---

## English

### 1. Japanese Remains the Single Source of Truth (SSOT) for Design

The core team's primary language is Japanese. Our knowledge base repository (`mc-remote-knowledge` — covering system architecture, cross-cutting `DECISIONS`, and protocol contracts) and the canonical root `README.md` in each repository are authored in Japanese. Maintaining one canonical design SSOT prevents update lag and drift between parallel specifications.

### 2. Background & Multi-Language (L10N) Rollout for Public Surfaces

Historically, we positioned English as our primary README language, and in September 2026 we shifted to a Japanese-only SSOT model on the strength of modern LLM-assisted translation.

As the ecosystem grew to include browser Scratch, the .NET Sandbox / Unity Web App, and the Python Sandbox / Pyxel App, relying solely on ad-hoc machine translation for user-facing entry points introduced term drift (for example, around *Sandbox*, *App*, *Client*, and command syntax). Starting in December 2026, we have expanded our policy: **while keeping Japanese as the design SSOT, we are rolling out curated multi-language support across our public website, Apps, Clients, and repository READMEs** (phased rollout from December 2026 through January 2027).

- **Translation workflow**: From the Japanese original, we first craft and human-review the English (`en`) text against a pinned glossary (including calling hosted worlds **Public Sandboxes** in accordance with Mojang guidelines), then translate other languages from the pair of Japanese original + verified English + glossary.
- **Target locales**: Web and GUI surfaces with an in-app language switcher (website, Scratch, WireScope, Unity Web App, Bevy Web App; custom switchers use a universal globe icon + immutable `Language` label for easy recovery from accidental switches) target **13 locales** (`ja`, `ja-Hira`, `en`, `it`, `es`, `fr`, `de`, `nl`, `sv`, `pt-BR`, `hi`, `zh-TW`, `zh-CN` — where `ja-Hira` serves both young children and learners of Japanese using **Easy Japanese (`やさしい日本語`) with word-spaced hiragana**, keeping proper nouns in Latin script and established loanwords in katakana). Code-based Clients (Python, Rust, TypeScript, C#, Java, etc.) target **12 locales** excluding `ja-Hira` (since OS locales have no `ja-Hira`), with `en` as fallback.
- **Repository README layout**: Each repository keeps only the canonical Japanese `README.md` at the root (with a top language-switcher bar) and places localized editions under `README_L10N/README.<locale>.md` (adjusting repo-internal relative links with `../`).
- **Shared language preference (`mc_remote_lang` Cookie)**: To carry a user's explicit language selection across `*.mc-remote.com` subdomains and same-host LAN ports, Web surfaces store the functional Cookie `mc_remote_lang` (`Domain=.mc-remote.com; SameSite=Lax; Secure` on public HTTPS, host-only cookie on LAN/localhost) alongside `localStorage` only upon explicit user action. Localized static homepage URLs do not auto-redirect on load (`2026-12-28-01`).

### 3. Contributions in Your Native Language Are Always Welcome

While discussions in issues and pull requests may use Japanese or English for searchability and shared context, **we warmly welcome feedback and contributions in your native language** from anywhere in the world.
