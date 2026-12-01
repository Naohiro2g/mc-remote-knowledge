# runner image label固定：Scratch／toolingの返却

- knowledge contract path：`00-hub/runner-image-pin-instructions_ja.md`「共通」「Scratch editor（WireScope、minecraft-remote-tooling）」。
- knowledge contract commit（実際に読んだremote main）：`86a4ce2431696a6c8a699b75058ea0d07fa916bd`。runtime／INDEXも実読。
- 作業日：2026-11-10。両PRのCI成功後、指示票に記載されたhuman ownerの許可に従って担当がmergeした。
- 変更は自repoのworkflowのrunnerラベルだけ。Scratch 12 file／17 job、tooling 1 file／1 job。YAML parseとgit diff --check、差分がラベル置換だけであることの検査がPASS。

## PR・merge・CI

### scratch-editor

- [PR #31](https://github.com/Naohiro2g/scratch-editor/pull/31) → `develop`、merge済み。
- PR head：`79a34d4df0d0aec05c9864d3f5ed81a848529cbb`。
- merge commit：`24876896e8f47245dff43be336a0eaf5899e3436`。remoteの既定branchの先頭も同SHAであることを確認した。
- PR CI：[run 42658686348](https://github.com/Naohiro2g/scratch-editor/actions/runs/42658686348) success。
- merge後CI：[run 42664658122](https://github.com/Naohiro2g/scratch-editor/actions/runs/42664658122) success。
- 実ログ：`SCRATCH_MERGE_CI_IMAGES.json`。全実行jobで `Image: ubuntu-24.04`、`Version: 20261101.360.1`。

### minecraft-remote-tooling

- [PR #3](https://github.com/Naohiro2g/minecraft-remote-tooling/pull/3) → `main`、merge済み。
- PR head：`aacdd7ad67b3a7802101207125ce8743b7911c3b`。
- merge commit：`df61e589aa994d4c65b2a2cdc9a4d4cbc0721b2b`。remoteの既定branchの先頭も同SHAであることを確認した。
- PR CI：[run 42658952424](https://github.com/Naohiro2g/minecraft-remote-tooling/actions/runs/42658952424) success。
- merge後CI：[run 42660197216](https://github.com/Naohiro2g/minecraft-remote-tooling/actions/runs/42660197216) success。
- 実ログ：`TOOLING_MERGE_CI_IMAGES.json`。全実行jobで `Image: ubuntu-24.04`、`Version: 20261101.360.1`。

Scratchのpush側PR head CI run42658455111とcommitlint run42658686264もsuccess。merge後のDebug push run42664658524（info）もsuccessで同じImage／Version（SCRATCH_MERGE_DEBUG_IMAGES.json）。

## 変更したfileとruns-onの前後

| repo | file | job | 前 | 後 |
| --- | --- | --- | --- | --- |
| scratch-editor | `.github/workflows/ci.yml` | `build` | `ubuntu-latest` | `ubuntu-24.04` |
| scratch-editor | `.github/workflows/commitlint.yml` | `commitlint` | `ubuntu-latest` | `ubuntu-24.04` |
| scratch-editor | `.github/workflows/deploy-playground-preview.yml` | `preview` | `ubuntu-latest` | `ubuntu-24.04` |
| scratch-editor | `.github/workflows/gha-debug.yml` | `info` | `ubuntu-latest` | `ubuntu-24.04` |
| scratch-editor | `.github/workflows/ghpages-cleanup.yml` | `cleanup` | `ubuntu-latest` | `ubuntu-24.04` |
| scratch-editor | `.github/workflows/mc-remote-candidate.yml` | `candidate` | `ubuntu-latest` | `ubuntu-24.04` |
| scratch-editor | `.github/workflows/mc-remote-images.yml` | `build` | `ubuntu-latest` | `ubuntu-24.04` |
| scratch-editor | `.github/workflows/pages.yml` | `build` | `ubuntu-latest` | `ubuntu-24.04` |
| scratch-editor | `.github/workflows/pages.yml` | `deploy` | `ubuntu-latest` | `ubuntu-24.04` |
| scratch-editor | `.github/workflows/publish.yml` | `release-prep` | `ubuntu-latest` | `ubuntu-24.04` |
| scratch-editor | `.github/workflows/publish.yml` | `build` | `ubuntu-latest` | `ubuntu-24.04` |
| scratch-editor | `.github/workflows/publish.yml` | `cd` | `ubuntu-latest` | `ubuntu-24.04` |
| scratch-editor | `.github/workflows/publish.yml` | `finalize` | `ubuntu-latest` | `ubuntu-24.04` |
| scratch-editor | `.github/workflows/signature-assistant.yml` | `CLA-Assistant` | `ubuntu-latest` | `ubuntu-24.04` |
| scratch-editor | `.github/workflows/test-packages.yml` | `test` | `ubuntu-latest` | `ubuntu-24.04` |
| scratch-editor | `.github/workflows/test-packages.yml` | `results` | `ubuntu-latest` | `ubuntu-24.04` |
| scratch-editor | `.github/workflows/update-i18n.yml` | `update-i18n` | `ubuntu-latest` | `ubuntu-24.04` |
| minecraft-remote-tooling | `.github/workflows/ci.yml` | `test` | `ubuntu-latest` | `ubuntu-24.04` |

## merge後CIの各jobのRunner Image

下表は各jobのSet up jobログのRunner Image欄を実際に取得した結果。時刻付きのImage／Version原文とIncluded Software／Image Release URLは上記JSONへ保存した。全量logは保存していない。

| repo／run | job | job ID | Runner ImageのImage行 | Version |
| --- | --- | ---: | --- | --- |
| scratch-editor／42664658122 | Build | 129324967574 | `Image: ubuntu-24.04` | `20261101.360.1` |
| scratch-editor／42664658122 | Test / Test scratch-render | 129329109506 | `Image: ubuntu-24.04` | `20261101.360.1` |
| scratch-editor／42664658122 | Test / Test scratch-paint | 129329109529 | `Image: ubuntu-24.04` | `20261101.360.1` |
| scratch-editor／42664658122 | Test / Test task-herder | 129329109562 | `Image: ubuntu-24.04` | `20261101.360.1` |
| scratch-editor／42664658122 | Test / Test scratch-gui | 129329109582 | `Image: ubuntu-24.04` | `20261101.360.1` |
| scratch-editor／42664658122 | Test / Test scratch-vm | 129329109606 | `Image: ubuntu-24.04` | `20261101.360.1` |
| scratch-editor／42664658122 | Test / Test scratch-storage | 129329109627 | `Image: ubuntu-24.04` | `20261101.360.1` |
| scratch-editor／42664658122 | Test / Test scratch-svg-renderer | 129329109663 | `Image: ubuntu-24.04` | `20261101.360.1` |
| scratch-editor／42664658122 | Test / Test scratch-media-lib-scripts | 129329109760 | `Image: ubuntu-24.04` | `20261101.360.1` |
| scratch-editor／42664658122 | Test / Test Results | 129333532967 | `Image: ubuntu-24.04` | `20261101.360.1` |
| scratch-editor／42664658122 | Test Results | 129333658040 | runner割当なし（報告用check） | 該当なし |
| minecraft-remote-tooling／42660197216 | Build and test | 129309397271 | `Image: ubuntu-24.04` | `20261101.360.1` |

- Scratch主CIの実行jobは10件。別の`Test Results`（129333658040）は、テスト報告用actionが作るcheckで、runner_id／runner_name=null、labels=[]、steps=[]、開始と終了が同時刻。ログAPIは404。runnerで実行したjobのImage確認漏れとして扱わない。
- ubuntu-24.04はOS世代のlabelの固定。今後もGitHubの定期更新でImage Versionは変わり得る。今回観測したVersionを恒久固定した変更ではない。

## Windows／macOS／既存固定label／arm

- 両repoともWindows／macOSのrunner指定は無い。選び直した版は無く、根拠のWindows／macOS runも該当なし。LAN ZIPの対象OSとCIのrunnerは別である。
- 変更前から版を指定していた自repo内のrunner labelは、両repoとも0件。
- arm runnerの指定も両repoとも無い。Scratchのcandidate／imagesとtooling CIはUbuntuのjobでbuildxにlinux/amd64,linux/arm64を渡す。Scratchの公開imagesにはQEMU設定がある。これらの設定は変更しておらず、公開workflowやcandidateのdispatchはしていない。
- workflowが無いrepoは今回の担当には無い（Scratch 13 file、tooling 1 file）。Scratchの1 fileは外部reusable workflowのcallerなので自分のruns-onを持たない。

## -latestが残るところと理由

- 自repoの.github/workflows/内のrunner指定には、両repoとも-latestは残っていない。matrix／reusable入力にも別のrunner指定は無い。
- 外部例外：[scratchfoundation/.githubの固定SHAのreusable workflow](https://github.com/scratchfoundation/.github/blob/d081d35ff1da8b5f9b08f88287aa7a76cd2cbcad/.github/workflows/request-copilot-review.yml#L62)のrequest-reviewは`runs-on: ubuntu-latest`。Scratchのrequest-copilot-review.ymlが呼ぶ先であり、runnerを渡すworkflow_call入力は無い。自repoのruns-on変更では制御できず、今回の範囲で本家のsourceや固定SHAを変えていない。

## CI以外の起動失敗

- PR作成時のpull_request_targetイベントのSignature Assistant run42658685761とDebug Info run42658687405はstartup_failure。APIでcheck run／jobが0件、ログAPIも404と確認した。原因は未確定。base branchで実行されるイベントで、新labelがrunnerで実行されて失敗した結果ではない。
- 主CIとcommitlintは上記のとおりsuccessで、merge直前のPR APIはmergeable=true／mergeable_state=cleanだった。これらの補助workflowを含め全runが成功したとは返さない。

## 変更しなかったものと素材の扱い

- actionsやtoolの版、job名、workflow名／file名、trigger、permission、matrix、source、fixture、tooling lockには変更無し。tag／Releaseの作成、公開workflowの実行、shared deployはしていない。
- PR headとmerge後のtreeは同じことをfetchして確認：Scratch48114c7fcc809ae86916cce2743f3047df2c201a、tooling d1e3bc0fdd25b51640ccfdd994ea66ea15d1205a。両作業cloneはclean。元のScratch作業ツリーの既存未追跡4件は保持。
- 分類②。引継ぎ先はcoordinator／Scratch／tooling担当。用途はmerge、CI、Image照合の返却。正式な記録または後続票へ移し、固有参照がなくなった後に整理できる。knowledgeの正式record配置・commitは行っていない。
