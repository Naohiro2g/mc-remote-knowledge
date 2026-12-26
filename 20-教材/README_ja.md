# 20-教材（スポーク）

役割: 教材・サンプルコードの開発記録・決定ログ。`mc-remote-samples`（`2026-12-27-01`；旧 `mc_remote_samples` は `1214` 世代アーカイブ予定）、Jupyter デモノートブック、AI アシスト学習の方針などを扱う。

対象年齢: Scratch での入門者は「8〜80歳」を目標とする。

このディレクトリは mc-remote-knowledge のスポーク。`00-hub/` の方針（全体計画・理念・全体アーキテクチャ）に従う。

横断的な影響を持つ決定（複数ワークストリームに波及するもの）は、ここに書くと同時に `00-hub/DECISIONS_ja.md` に1行追記する。

## カリキュラム

これまでの教材を決まった道筋として整える位置づけ（自転車の後ろを支える方便）、コンテンツと順番、言語と出力先は
[カリキュラムの設計](curriculum-design_ja.md)を参照する。

## XYZ軸の空間で建てる

最初のコマで、Scratchから箱庭サーバーにつなぎ、XYZ軸のある空間でブロックを置いて形を作る教材は
[XYZ軸の空間で建てる教材の設計](xyz-space-learning-design_ja.md)を参照する。

## Client sample

各Client Library開発repoのREADME隣接examplesと、`mc-remote-samples`のショーケース／コレクション（厳選重複・2軸一覧、`2026-12-27-01`）は役割を分ける。
配置、owner、metadata、WireScopeのread-only境界は
[Client sampleの配置と多言語学習UX](client-sample-learning-ux_ja.md)を参照する。

## Scratch作品の提出・共有

McRemoteは一般UGC hostingや独自の提出serviceを持たない。作品の提出・共有を行う場合、保護者、学校、
教室運営者、団体または成人利用者が、使用する手段、内容・権利、写真・録音・個人情報、保存期間・削除、
問題発生時の対応を管理する。子ども本人だけへこの管理を負わせない。

教材とteacher checklistは、ブラウザ保存と`.sb3`／`.sprite3`ファイルの違い、browser storageの
origin／profile境界、外部共有でも内容・権利確認が必要なことを説明する。McRemote自身が配る作例は、
一般利用者の投稿物と分け、内容、license／credit、対応version、更新・撤回方法を審査する。説明正本は
[Scratch作品の保存・移送設計](../13-scratch-client/scratch-project-storage-transfer-design_ja.md)、拘束は
`2026-08-16-01`〜`2026-08-16-03`を参照する。
