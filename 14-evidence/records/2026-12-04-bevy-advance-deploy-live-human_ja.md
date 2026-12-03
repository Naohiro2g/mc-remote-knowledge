# Bevy Webアプリの先行デプロイの、ブラウザでの確認（2026-12-04）

> test class: `live-human`。Bevy Webアプリの先行デプロイ（`2026-12-01-01`、依頼は`00-hub/bevy-advance-deploy-instructions_ja.md`）の
> 最後の段で、human ownerが公開の4つのhostを並べて開き、coordinatorが会話でその場で手順を案内した。画面の写しはhuman ownerが
> 会話に貼ったもので、Git外。coordinatorは各段の後に、外から`/healthz`を見た。player名、機器の識別、IPアドレス、ペアコードは
> 収録しない。

## identity

- Bevy Webアプリ：pre-release `preview-20261203`（`674a5003327bbc72aea4ebbfe22a755517db213b`）。zip 8,124,853 bytes
  `c695799f764df09272e702f6058a3305d2f0622ecac09945e2f460b7610429f4`、manifest 2,407 bytes
  `cfe0103ac427c75efe7215b32cceb125c91dd4412d805f6e6fe14a1c62f1cbfa`
- 公開VPS：Stack `fb4dbe4099f21a9baf373364217c0d20ebe9a8ea`（PR #98）、lock
  `sha256:6f671f2b3f9230cff757e33f2372a922a7e45db5a4db6bbd5cd10b08e6c7b432`（2026-12-03 17:37（JST）にapply）
- 開いたhost：最新版の組`bevy-app.mc-remote.com`と`unity-app.mc-remote.com`（.NET箱庭`2400.0.0`、protocol `24.0.0`）、LTSの組
  `bevy-app-lts.mc-remote.com`と`unity-app-lts.mc-remote.com`（`2321.2.0`、`23.3.0`）
- ブラウザ：Linux（x86_64）のGoogle Chrome 158.0.8127.88。4つを別のwindowで2×2に並べた

## 結果

2026-12-04 5:17〜5:32（JST）。

| 段 | 画面で見えたこと | 外から見た`/healthz` |
| --- | --- | --- |
| 開く前 | — | 最新版：seq 2908、接続0。LTS：seq 0、接続0 |
| 1. 4つを開く | 4つとも「オンライン（自動同期中）」。最新版の組は、BevyとUnityがどちらも1025個で、Bevyの再同期は23領域、Unityのスナップショットは23件。LTSの組は、どちらも0個。Unityの挨拶の版は`v2400.0.0`と`v2321.2.0` | 最新版：接続2。LTS：接続2 |
| 2. `bevy-app-lts`の組で1つ置く | Scratchから`bevy-app-lts`とペアリングし、原点`(100, 0, 100)`が同期された。TNTを`96 63 100`（原点から`-4 63 0`）に置いた。`bevy-app-lts`と`unity-app-lts`に現れ、どちらも1個。最新版の組は1025個のまま | 最新版：seq 2908のまま。LTS：seq 1 |
| 3. `bevy-app`の組で1つ置く | Scratchのつなぐ先を最新版に替え、`bevy-app`とペアリングし、原点`(100, 0, 100)`が同期された。水色のブロックを`102 65 100`（原点から`2 65 0`）に置いた。`bevy-app`と`unity-app`に現れ、どちらも1026個。LTSの組は1個のまま | 最新版：seq 2909。LTS：seq 1のまま |
| 4. chat | `[viewer] hello current`が`bevy-app`と`unity-app`にだけ出た。`[stream-1] hello bevy TLS`が`bevy-app-lts`と`unity-app-lts`にだけ出た | — |

2つのhostのBevyは、それぞれ自分の組の.NET箱庭だけにつながり、置いたブロックとchatは同じ組のUnity Webアプリにだけ現れた。

BevyとUnityでは画角が違い、同じ位置と向きでも写る範囲が違う。画角はそれぞれの環境の既定のままで、揃えていない（human owner
2026-12-04「FOVが違うので見え方は違う。」「FOVは環境のデフォルトで45度と60度だったと思います。あえて残している。」）。

## 確かめていないこと

- ほかのブラウザ、OS、スマートフォンとタブレット
- 使ったScratchの版とつなぎ方、ブロックの種類の名前（画面の見た目だけ）
- Bevyが知らないブロックのIDを受けたときの扱い。12月5日の`2400.1.0`の候補のimageで見る
  （`00-hub/bevy-advance-deploy-instructions_ja.md`の「Bevyの返却と照合（2026-12-03）」）
