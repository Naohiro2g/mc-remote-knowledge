(() => {
	"use strict";

	const LANG_KEY = "mc_remote_lang";
	const SUPPORTED_LANGS = new Set(["ja", "ja-Hira", "en"]);
	const MAX_16 = 65535;
	const MAX_8 = 255;

	const I18N = {
		ja: {
			htmlLang: "ja",
			docTitle: "2進数・16進数の実験場 — マイクラリモコン (mc-remote)",
			skipLink: "本文へスキップ",
			navQuickstart: "はじめる",
			navSandbox: "箱庭",
			navRoadmap: "ロードマップ",
			navReleases: "リリース",
			trailHome: "マイクラリモコン",
			trailTrack: "デジタル時計ルート ①",
			trailCurrent: "2進数・16進数の実験場",
			pageTitle: "2進数・16進数の実験場",
			pageLead: "ボタンを押したり各桁を動かしたりして、2進数・8進数・10進数・16進数の「桁・位・重み」とシフトの動きを観察する実験場です。",
			trialNote: "※ 教材の試作ページです（トップページからは未リンク）。",
			explorerTitle: "1. 4つの進数を同時に動かしてみよう",
			autoCountLegend: "自動カウント",
			ratePlus4: "+4倍",
			ratePlus2: "+2倍",
			ratePlus1: "+1倍",
			ratePause: "停止",
			rateMinus1: "-1倍",
			rateMinus2: "-2倍",
			rateMinus4: "-4倍",
			rateBadge: (rate) => rate === 4 ? "+4倍 (0.25s)"
				: rate === 2 ? "+2倍 (0.5s)"
				: rate === 1 ? "+1倍 (1.0s)"
				: rate === 0 ? "停止中"
				: rate === -1 ? "-1倍 (1.0s)"
				: rate === -2 ? "-2倍 (0.5s)"
				: "-4倍 (0.25s)",
			transportAria: (rate) => rate === 4 ? "<<< +4倍（0.25秒ごとに +1）"
				: rate === 2 ? "<< +2倍（0.5秒ごとに +1）"
				: rate === 1 ? "< +1倍（1秒ごとに +1）"
				: rate === 0 ? "|| 停止（自動カウントを止める）"
				: rate === -1 ? "> -1倍（1秒ごとに -1）"
				: rate === -2 ? ">> -2倍（0.5秒ごとに -1）"
				: ">>> -4倍（0.25秒ごとに -1）",
			observeAutoStart: "0 から 1秒ごとに自動でカウントアップしています。ボタンや桁を押すとその値から動き続けます（入力欄を選ぶと一時停止）。",
			observeAutoRate: (rate) => rate === 4 ? "自動カウント：+4倍（0.25秒ごとに +1、上限の次は 0 へ戻ります）。"
				: rate === 2 ? "自動カウント：+2倍（0.5秒ごとに +1、上限の次は 0 へ戻ります）。"
				: rate === 1 ? "自動カウント：+1倍（1秒ごとに +1、上限の次は 0 へ戻ります）。"
				: rate === 0 ? "自動カウントを停止しました（手動でじっくり操作できます）。"
				: rate === -1 ? "自動カウント：-1倍（1秒ごとに -1、0 の次は上限へ戻ります）。"
				: rate === -2 ? "自動カウント：-2倍（0.5秒ごとに -1、0 の次は上限へ戻ります）。"
				: "自動カウント：-4倍（0.25秒ごとに -1、0 の次は上限へ戻ります）。",
			observeAutoPaused: (v) => `入力欄を選んだため、${v} で自動カウントを一時停止しました。`,
			bitWidthLegend: "ビット幅",
			width8: "8ビット (0〜255)",
			width16: "16ビット (0〜65,535)",
			groupLegend: "2進数の区切り色ガイド",
			group4: "4桁区切り（16進と対応）",
			group3: "3桁区切り（8進と対応）",
			group0: "区切りなし",
			overflowLegend: "上限を超えたとき",
			ovClamp: "上限で止める",
			ovWrap: "あふれ切り捨て（Nビット固定）",
			presetLabel: "プリセット：",
			presetZero: "0 リセット",
			presetMax: "最大 (全1)",
			presetInvert: "ビット反転 (~)",
			observeTitle: "いま起きたこと",
			observeInitial: (v) => `${v} を表示しています。ボタンを押したり、2進数の桁をクリックして変化を観察しましょう。`,
			expand16Btn: "16ビットに広げる",
			weightsTitle: "重みの内訳（たし算で確かめる）",
			baseInfo: {
				2: { name: "2進数", radix: "BIN (2)", hint: "0〜1（クリックでON/OFF）", short: "2進" },
				8: { name: "8進数", radix: "OCT (8)", hint: "0〜7（3桁区切り）", short: "8進" },
				10: { name: "10進数", radix: "DEC (10)", hint: "0〜9（ふだんの数）", short: "10進" },
				16: { name: "16進数", radix: "HEX (16)", hint: "0〜9, A〜F（4桁区切り）", short: "16進" },
			},
			inputPlaceholder: (b) => b === 2 ? "例: 0010 1010" : b === 8 ? "例: 052" : b === 10 ? "例: 42" : "例: 2A",
			errChars: (b) => b === 2 ? "エラー：0 と 1（とスペース）だけを入力してください。"
				: b === 8 ? "エラー：0〜7 の数字だけを入力してください。"
				: b === 10 ? "エラー：0〜9 の数字だけを入力してください。"
				: "エラー：0〜9 と A〜F だけを入力してください。",
			errEmpty: "エラー：数値を入力してください。",
			errRange: (max) => `エラー：0〜${max.toLocaleString("en-US")} の範囲で入力してください。`,
			digitIncAria: (baseName, weight) => `${baseName} ${weight}の位を1増やす (+${weight})`,
			digitDecAria: (baseName, weight) => `${baseName} ${weight}の位を1減らす (-${weight})`,
			bitToggleAria: (weight, bit) => `2進数 ${weight}の位（現在 ${bit}）を切り替え`,
			actionAria: (label, baseName) => `${label} (${baseName})`,
			obsManual: (baseName, raw, v, expanded) =>
				`${baseName}で「${raw}」を入力 → ${v}（10進）に更新しました${expanded ? "（上限を超えたため16ビットに広げました）" : ""}。`,
			obsPreset: (label, v) => `プリセット「${label}」 → ${v}（10進）`,
			obsInvert: (from, to, w) => `ビット反転（${w}ビット）：${from} → ${to}（すべての 0 と 1 が入れ替わりました）`,
			obsDigit: (baseName, weight, delta, from, to) => `${baseName}の ${weight} の位を ${delta > 0 ? "+" : "−"}1（${delta > 0 ? "+" : ""}${delta}）：${from} → ${to}`,
			obsBitToggle: (weight, nextBit, from, to) => `2進数の ${weight} の位を ${nextBit} に切り替え：${from} → ${to}`,
			obsOp: (from, label, to) => `${from} ${label} → ${to}`,
			obsShiftTrunc: (from, label, to, rem, binTail) =>
				`${from} ${label} → ${to}（切り捨てられたあまり: ${rem}${binTail ? ` ／ 2進数の右端「${binTail}」がこぼれ落ちました` : ""}）`,
			obsShiftExact: (from, label, to) =>
				`${from} ${label} → ${to}（あまり 0 ／ きれいに右へ桁がずれました）`,
			obsClampMax: (from, label, max, width) =>
				`${from} ${label} は ${width}ビットの上限 ${max} を超えるため ${max} で止めました。`,
			obsClampMin: (from, label) => `${from} ${label} は 0 より小さくなるため 0 で止めました。`,
			obsWrapMax: (from, label, raw, to, width) =>
				`${from} ${label} ＝ ${raw} → ${width}ビットを超える上位桁を切り捨てて ${to} になりました。`,
			obsWrapMin: (from, label, raw, to, width) =>
				`${from} ${label} ＝ ${raw} → ${width}ビットの下端をまたいで ${to} になりました。`,
			obsWidth: (w, clamped, v) => `${w}ビット表示に切り替えました${clamped ? `（値が上限を超えたため ${v} に収めました）` : ""}。`,
			obsOverflowMode: (m) => m === "clamp" ? "上限で止めるモードにしました。" : "あふれ切り捨て（Nビット固定）モードにしました。",
			obsGroupMode: (g) => g === 4 ? "4桁区切り（16進数 1桁 ＝ 2進数 4桁）を表示します。" : g === 3 ? "3桁区切り（8進数 1桁 ＝ 2進数 3桁）を表示します。" : "2進数の区切り色をオフにしました。",
			arithTitle: "2. 縦の筆算（2進数・16進数の足し算・引き算）",
			arithBaseLegend: "進数",
			arithBase2: "2進数の筆算 (BIN)",
			arithBase16: "16進数の筆算 (HEX)",
			arithOpLegend: "計算",
			arithOpAdd: "＋ 足し算",
			arithOpSub: "− 引き算",
			arithModeLegend: "表示モード",
			arithModeObserve: "繰り上がり・答えを見る",
			arithModePractice: "自分で入力して確かめる",
			arithPresetLabel: "例題：",
			bridgeToA: "上の値を A にセット",
			bridgeToB: "上の値を B にセット",
			bridgeResultUp: "答えを上の実験場へ送る",
			operandALabel: "上の数 A",
			operandBLabel: "下の数 B",
			swapAlertText: "A より B のほうが大きいため答えはマイナスになります。筆算の繰り下がりを観察するときは「大きい数 − 小さい数」にしてみましょう。",
			swapBtn: "A と B を入れ替える",
			practiceCheck: "答え合わせ",
			practiceHint: "ヒント（繰り上がり・繰り下がり）",
			practiceClear: "入力をクリア",
			colExplainTitle: "この桁の計算",
			decCheckTitle: "10進数での検算",
			rowLabels: { weight: "位", carry: "くり", a: "A", b: "B", ans: "答え" },
			carryWord: "繰り上がり",
			borrowWord: "繰り下がり",
			practiceInputAria: (weight) => `${weight}の位の答えを入力`,
			resultColAria: (weight, d) => `${weight}の位 答え ${d}（クリックで計算の内訳）`,
			explainAdd: (w, a, b, cin, sum, digit, cout, base) => {
				const sumStr = base === 16 && sum >= 10 ? `${sum}(${sum.toString(16).toUpperCase()})` : String(sum);
				const parts = [`${w}の位：${dispDigit(a, base)} + ${dispDigit(b, base)}`];
				if (cin) parts.push(`+ 繰り上がり1`);
				parts.push(`= ${sumStr}`);
				if (cout) parts.push(`→ この位は ${dispDigit(digit, base)}、左の位へ 1 繰り上がります。`);
				else parts.push(`→ この位は ${dispDigit(digit, base)}。`);
				return parts.join(" ");
			},
			explainSub: (w, a, b, bin, bout, eff, digit, base) => {
				const step = [];
				let cur = a;
				if (bin) {
					step.push(`右へ 1 貸したので ${a}→${a - 1}`);
					cur = a - 1;
				}
				if (bout) {
					step.push(`${cur} から ${dispDigit(b, base)} は引けないため左から 1（＝${base}）を借りて (${base}+${cur}) − ${dispDigit(b, base)} = ${eff - b}`);
				} else {
					step.push(`${cur} − ${dispDigit(b, base)} = ${eff - b}`);
				}
				return `${w}の位：${step.join("、")} → この位は ${dispDigit(digit, base)}。`;
			},
			explainPracticePrompt: "各桁に 1 文字ずつ入力してみましょう（入力すると自動で左の位へ移動します）。",
			explainPracticeAllOk: "全桁ぴったり正解です！",
			explainPracticeSomeNg: (ok, total) => `${total}桁中 ${ok}桁が正解です。赤い枠の位を見直してみましょう。`,
			explainNeg: (diff) => `この画面では 2 の補数ではなく「−${diff}（負の数）」になります。上のボタンで A と B を入れ替えて繰り下がりを観察しましょう。`,
			decCheckSubNeg: (a, b) => `答えは負の数（−${b - a}）です。入れ替えると ${b} − ${a} = ${b - a} の繰り下がりを確認できます。`,
			decCheckOk: (base) => `${base}進数の筆算結果と、10進数の計算結果が一致しています。`,
			decCheckWaiting: "入力して「答え合わせ」を押すと一致を確認できます。",
			sentToOp: (which, val) => `上の実験場の値 ${val} を筆算の ${which} にセットしました。`,
			sentResultUp: (val) => `筆算の答え ${val} を上の実験場へ送りました。`,
		},
		"ja-Hira": {
			htmlLang: "ja-Hira",
			docTitle: "2しんすう・16しんすう の じっけんば — マイクラリモコン (mc-remote)",
			skipLink: "ほんぶん へ スキップ",
			navQuickstart: "はじめる",
			navSandbox: "はこにわ",
			navRoadmap: "ロードマップ",
			navReleases: "リリース",
			trailHome: "マイクラリモコン",
			trailTrack: "デジタルどけい ルート ①",
			trailCurrent: "2しんすう・16しんすう の じっけんば",
			pageTitle: "2しんすう・16しんすう の じっけんば",
			pageLead: "ボタン を おしたり けた を うごかしたり して、2しんすう・8しんすう・10しんすう・16しんすう の「けた・くらい・おもみ」と ずれかた を みてみよう。",
			trialNote: "※ きょうざい の しさく ページ です（トップページ からは まだ つながって いません）。",
			explorerTitle: "1. 4つ の かず を どうじ に うごかしてみよう",
			autoCountLegend: "じどう カウント",
			ratePlus4: "+4ばい",
			ratePlus2: "+2ばい",
			ratePlus1: "+1ばい",
			ratePause: "ていし",
			rateMinus1: "-1ばい",
			rateMinus2: "-2ばい",
			rateMinus4: "-4ばい",
			rateBadge: (rate) => rate === 4 ? "+4ばい (0.25s)"
				: rate === 2 ? "+2ばい (0.5s)"
				: rate === 1 ? "+1ばい (1.0s)"
				: rate === 0 ? "ていしちゅう"
				: rate === -1 ? "-1ばい (1.0s)"
				: rate === -2 ? "-2ばい (0.5s)"
				: "-4ばい (0.25s)",
			transportAria: (rate) => rate === 4 ? "<<< +4ばい（0.25びょう ごと に +1）"
				: rate === 2 ? "<< +2ばい（0.5びょう ごと に +1）"
				: rate === 1 ? "< +1ばい（1びょう ごと に +1）"
				: rate === 0 ? "|| ていし（じどう カウント を とめる）"
				: rate === -1 ? "> -1ばい（1びょう ごと に -1）"
				: rate === -2 ? ">> -2ばい（0.5びょう ごと に -1）"
				: ">>> -4ばい（0.25びょう ごと に -1）",
			observeAutoStart: "0 から 1びょう ごと に じどう で ふえて います。ボタン や けた を おす と その かず から つづきます（にゅうりょく らん を えらぶ と ていし）。",
			observeAutoRate: (rate) => rate === 4 ? "じどう カウント：+4ばい（0.25びょう ごと に +1）。"
				: rate === 2 ? "じどう カウント：+2ばい（0.5びょう ごと に +1）。"
				: rate === 1 ? "じどう カウント：+1ばい（1びょう ごと に +1）。"
				: rate === 0 ? "じどう カウント を とめました。"
				: rate === -1 ? "じどう カウント：-1ばい（1びょう ごと に -1）。"
				: rate === -2 ? "じどう カウント：-2ばい（0.5びょう ごと に -1）。"
				: "じどう カウント：-4ばい（0.25びょう ごと に -1）。",
			observeAutoPaused: (v) => `にゅうりょく らん を えらんだ ので、${v} で じどう カウント を とめました。`,
			bitWidthLegend: "ビット の はば",
			width8: "8ビット (0〜255)",
			width16: "16ビット (0〜65,535)",
			groupLegend: "2しんすう の くぎり いろ ガイド",
			group4: "4けた くぎり（16しんすう と ペア）",
			group3: "3けた くぎり（8しんすう と ペア）",
			group0: "くぎり なし",
			overflowLegend: "いちばん おおきい かず を こえた とき",
			ovClamp: "じょうげん で とめる",
			ovWrap: "あふれた けた を きりすて（Nビット こてい）",
			presetLabel: "プリセット：",
			presetZero: "0 リセット",
			presetMax: "さいだい (ぜんぶ 1)",
			presetInvert: "ビット はんてん (~)",
			observeTitle: "いま おきた こと",
			observeInitial: (v) => `${v} を ひょうじ して います。ボタン を おしたり、2しんすう の けた を クリック して へんか を みてみよう。`,
			expand16Btn: "16ビット に ひろげる",
			weightsTitle: "おもみ の わけかた（たしざん で たしかめる）",
			baseInfo: {
				2: { name: "2しんすう", radix: "BIN (2)", hint: "0〜1（クリック で ON/OFF）", short: "2しん" },
				8: { name: "8しんすう", radix: "OCT (8)", hint: "0〜7（3けた くぎり）", short: "8しん" },
				10: { name: "10しんすう", radix: "DEC (10)", hint: "0〜9（ふだん の かず）", short: "10しん" },
				16: { name: "16しんすう", radix: "HEX (16)", hint: "0〜9, A〜F（4けた くぎり）", short: "16しん" },
			},
			inputPlaceholder: (b) => b === 2 ? "れい: 0010 1010" : b === 8 ? "れい: 052" : b === 10 ? "れい: 42" : "れい: 2A",
			errChars: (b) => b === 2 ? "エラー：0 と 1（と スペース）だけ を いれて ください。"
				: b === 8 ? "エラー：0〜7 の すうじ だけ を いれて ください。"
				: b === 10 ? "エラー：0〜9 の すうじ だけ を いれて ください。"
				: "エラー：0〜9 と A〜F だけ を いれて ください。",
			errEmpty: "エラー：すうじ を いれて ください。",
			errRange: (max) => `エラー：0〜${max.toLocaleString("en-US")} の あいだ で いれて ください。`,
			digitIncAria: (baseName, weight) => `${baseName} ${weight} の くらい を 1 ふやす (+${weight})`,
			digitDecAria: (baseName, weight) => `${baseName} ${weight} の くらい を 1 へらす (-${weight})`,
			bitToggleAria: (weight, bit) => `2しんすう ${weight} の くらい（いま ${bit}）を きりかえ`,
			actionAria: (label, baseName) => `${label} (${baseName})`,
			obsManual: (baseName, raw, v, expanded) =>
				`${baseName} で「${raw}」を いれました → ${v}（10しんすう）に かわりました${expanded ? "（おおきかった ので 16ビット に ひろげました）" : ""}。`,
			obsPreset: (label, v) => `プリセット「${label}」 → ${v}（10しんすう）`,
			obsInvert: (from, to, w) => `ビット はんてん（${w}ビット）：${from} → ${to}（ぜんぶ の 0 と 1 が いれかわりました）`,
			obsDigit: (baseName, weight, delta, from, to) => `${baseName} の ${weight} の くらい を ${delta > 0 ? "+" : "−"}1（${delta > 0 ? "+" : ""}${delta}）：${from} → ${to}`,
			obsBitToggle: (weight, nextBit, from, to) => `2しんすう の ${weight} の くらい を ${nextBit} に きりかえ：${from} → ${to}`,
			obsOp: (from, label, to) => `${from} ${label} → ${to}`,
			obsShiftTrunc: (from, label, to, rem, binTail) =>
				`${from} ${label} → ${to}（きりすてた あまり: ${rem}${binTail ? ` ／ 2しんすう の みぎはし「${binTail}」が おちました` : ""}）`,
			obsShiftExact: (from, label, to) =>
				`${from} ${label} → ${to}（あまり 0 ／ きれい に みぎ へ ずれました）`,
			obsClampMax: (from, label, max, width) =>
				`${from} ${label} は ${width}ビット の じょうげん ${max} を こえる ので ${max} で とめました。`,
			obsClampMin: (from, label) => `${from} ${label} は 0 より ちいさく なる ので 0 で とめました。`,
			obsWrapMax: (from, label, raw, to, width) =>
				`${from} ${label} ＝ ${raw} → ${width}ビット を こえた けた を きりすてて ${to} に なりました。`,
			obsWrapMin: (from, label, raw, to, width) =>
				`${from} ${label} ＝ ${raw} → ${width}ビット の 0 を またいで ${to} に なりました。`,
			obsWidth: (w, clamped, v) => `${w}ビット ひょうじ に きりかえました${clamped ? `（じょうげん を こえた ので ${v} に しました）` : ""}。`,
			obsOverflowMode: (m) => m === "clamp" ? "じょうげん で とめる モード に しました。" : "あふれた けた を きりすてる モード に しました。",
			obsGroupMode: (g) => g === 4 ? "4けた くぎり（16しんすう 1けた ＝ 2しんすう 4けた）を みせて います。" : g === 3 ? "3けた くぎり（8しんすう 1けた ＝ 2しんすう 3けた）を みせて います。" : "くぎり いろ を けしました。",
			arithTitle: "2. たて の ひっさん（2しんすう・16しんすう の たしざん・ひきざん）",
			arithBaseLegend: "しんすう",
			arithBase2: "2しんすう の ひっさん (BIN)",
			arithBase16: "16しんすう の ひっさん (HEX)",
			arithOpLegend: "けいさん",
			arithOpAdd: "＋ たしざん",
			arithOpSub: "− ひきざん",
			arithModeLegend: "みかた",
			arithModeObserve: "くりあがり・こたえ を みる",
			arithModePractice: "じぶん で いれて たしかめる",
			arithPresetLabel: "れいだい：",
			bridgeToA: "うえ の かず を A に いれる",
			bridgeToB: "うえ の かず を B に いれる",
			bridgeResultUp: "こたえ を うえ の じっけんば へ おくる",
			operandALabel: "うえ の かず A",
			operandBLabel: "した の かず B",
			swapAlertText: "A より B が おおきい ため こたえ は マイナス に なります。くりさがり を みる とき は「おおきい かず − ちいさい かず」に して みましょう。",
			swapBtn: "A と B を いれかえる",
			practiceCheck: "こたえあわせ",
			practiceHint: "ヒント（くりあがり・くりさがり）",
			practiceClear: "けす",
			colExplainTitle: "この くらい の けいさん",
			decCheckTitle: "10しんすう で たしかめる",
			rowLabels: { weight: "くらい", carry: "くり", a: "A", b: "B", ans: "こたえ" },
			carryWord: "くりあがり",
			borrowWord: "くりさがり",
			practiceInputAria: (weight) => `${weight} の くらい の こたえ を いれる`,
			resultColAria: (weight, d) => `${weight} の くらい こたえ ${d}（クリック で けいさん を みる）`,
			explainAdd: (w, a, b, cin, sum, digit, cout, base) => {
				const sumStr = base === 16 && sum >= 10 ? `${sum}(${sum.toString(16).toUpperCase()})` : String(sum);
				const parts = [`${w} の くらい：${dispDigit(a, base)} + ${dispDigit(b, base)}`];
				if (cin) parts.push(`+ くりあがり 1`);
				parts.push(`= ${sumStr}`);
				if (cout) parts.push(`→ この くらい は ${dispDigit(digit, base)}、ひだり へ 1 くりあがります。`);
				else parts.push(`→ この くらい は ${dispDigit(digit, base)}。`);
				return parts.join(" ");
			},
			explainSub: (w, a, b, bin, bout, eff, digit, base) => {
				const step = [];
				let cur = a;
				if (bin) {
					step.push(`みぎ へ 1 かした ので ${a}→${a - 1}`);
					cur = a - 1;
				}
				if (bout) {
					step.push(`${cur} から ${dispDigit(b, base)} は ひけない ので ひだり から 1（＝${base}）を かりて (${base}+${cur}) − ${dispDigit(b, base)} = ${eff - b}`);
				} else {
					step.push(`${cur} − ${dispDigit(b, base)} = ${eff - b}`);
				}
				return `${w} の くらい：${step.join("、")} → この くらい は ${dispDigit(digit, base)}。`;
			},
			explainPracticePrompt: "それぞれ の くらい に 1もじ ずつ いれて みよう（いれる と じどう で ひだり の くらい へ うごきます）。",
			explainPracticeAllOk: "ぜんぶ ぴったり せいかい です！",
			explainPracticeSomeNg: (ok, total) => `${total}けた の うち ${ok}けた が せいかい です。あかい わく を みなおしてみよう。`,
			explainNeg: (diff) => `この がめん では「−${diff}」に なります。ボタン で A と B を いれかえて くりさがり を みてみましょう。`,
			decCheckSubNeg: (a, b) => `こたえ は マイナス（−${b - a}）です。いれかえる と ${b} − ${a} = ${b - a} で くりさがり を みてみられます。`,
			decCheckOk: (base) => `${base}しんすう の ひっさん と 10しんすう の こたえ が おなじ です。`,
			decCheckWaiting: "いれて「こたえあわせ」を おす と ただしい か わかります。",
			sentToOp: (which, val) => `うえ の ${val} を ひっさん の ${which} に いれました。`,
			sentResultUp: (val) => `ひっさん の こたえ ${val} を うえ の じっけんば へ おくりました。`,
		},
		en: {
			htmlLang: "en",
			docTitle: "Binary & Hex Playground — Minecraft Remote (mc-remote)",
			skipLink: "Skip to main content",
			navQuickstart: "Get Started",
			navSandbox: "Sandboxes",
			navRoadmap: "Roadmap",
			navReleases: "Releases",
			trailHome: "Minecraft Remote",
			trailTrack: "Digital Clock Route ①",
			trailCurrent: "Binary & Hex Playground",
			pageTitle: "Binary & Hex Playground",
			pageLead: "Click buttons and individual digits to observe place values, weights, and bit shifts across binary, octal, decimal, and hexadecimal.",
			trialNote: "* Draft curriculum page (not yet linked from the top page).",
			explorerTitle: "1. Explore Four Number Bases Together",
			autoCountLegend: "Auto count",
			ratePlus4: "+4x",
			ratePlus2: "+2x",
			ratePlus1: "+1x",
			ratePause: "Pause",
			rateMinus1: "-1x",
			rateMinus2: "-2x",
			rateMinus4: "-4x",
			rateBadge: (rate) => rate === 4 ? "+4x (0.25s)"
				: rate === 2 ? "+2x (0.5s)"
				: rate === 1 ? "+1x (1.0s)"
				: rate === 0 ? "Paused"
				: rate === -1 ? "-1x (1.0s)"
				: rate === -2 ? "-2x (0.5s)"
				: "-4x (0.25s)",
			transportAria: (rate) => rate === 4 ? "<<< +4x (+1 every 0.25s)"
				: rate === 2 ? "<< +2x (+1 every 0.5s)"
				: rate === 1 ? "< +1x (+1 every 1s)"
				: rate === 0 ? "|| Pause (stop auto count)"
				: rate === -1 ? "> -1x (-1 every 1s)"
				: rate === -2 ? ">> -2x (-1 every 0.5s)"
				: ">>> -4x (-1 every 0.25s)",
			observeAutoStart: "Auto-counting up from 0 every second. Click buttons or bits to continue from that value (focusing an input pauses).",
			observeAutoRate: (rate) => rate === 4 ? "Auto count: +4x (+1 every 0.25s, wraps from max to 0)."
				: rate === 2 ? "Auto count: +2x (+1 every 0.5s, wraps from max to 0)."
				: rate === 1 ? "Auto count: +1x (+1 every 1s, wraps from max to 0)."
				: rate === 0 ? "Auto count paused."
				: rate === -1 ? "Auto count: -1x (-1 every 1s, wraps from 0 to max)."
				: rate === -2 ? "Auto count: -2x (-1 every 0.5s, wraps from 0 to max)."
				: "Auto count: -4x (-1 every 0.25s, wraps from 0 to max).",
			observeAutoPaused: (v) => `Paused auto count at ${v} while editing an input.`,
			bitWidthLegend: "Bit width",
			width8: "8-bit (0–255)",
			width16: "16-bit (0–65,535)",
			groupLegend: "Binary grouping color guide",
			group4: "4-bit groups (match Hex)",
			group3: "3-bit groups (match Octal)",
			group0: "No grouping",
			overflowLegend: "On overflow",
			ovClamp: "Clamp at limit",
			ovWrap: "Drop overflow bits (N-bit wrap)",
			presetLabel: "Presets:",
			presetZero: "0 Reset",
			presetMax: "Max (all 1s)",
			presetInvert: "Invert bits (~)",
			observeTitle: "What just happened",
			observeInitial: (v) => `Showing ${v}. Click buttons or binary bits to observe how each base responds.`,
			expand16Btn: "Expand to 16-bit",
			weightsTitle: "Place-weight sum",
			baseInfo: {
				2: { name: "Binary", radix: "BIN (2)", hint: "0–1 (click bit to toggle)", short: "BIN" },
				8: { name: "Octal", radix: "OCT (8)", hint: "0–7 (3-bit groups)", short: "OCT" },
				10: { name: "Decimal", radix: "DEC (10)", hint: "0–9 (everyday base)", short: "DEC" },
				16: { name: "Hex", radix: "HEX (16)", hint: "0–9, A–F (4-bit groups)", short: "HEX" },
			},
			inputPlaceholder: (b) => b === 2 ? "e.g. 0010 1010" : b === 8 ? "e.g. 052" : b === 10 ? "e.g. 42" : "e.g. 2A",
			errChars: (b) => b === 2 ? "Error: enter only 0 and 1 (spaces allowed)."
				: b === 8 ? "Error: enter only digits 0–7."
				: b === 10 ? "Error: enter only digits 0–9."
				: "Error: enter only 0–9 and A–F.",
			errEmpty: "Error: enter a value.",
			errRange: (max) => `Error: enter a value between 0 and ${max.toLocaleString("en-US")}.`,
			digitIncAria: (baseName, weight) => `Increase ${baseName} ${weight}s place by 1 (+${weight})`,
			digitDecAria: (baseName, weight) => `Decrease ${baseName} ${weight}s place by 1 (-${weight})`,
			bitToggleAria: (weight, bit) => `Toggle binary ${weight}s bit (currently ${bit})`,
			actionAria: (label, baseName) => `${label} (${baseName})`,
			obsManual: (baseName, raw, v, expanded) =>
				`Entered "${raw}" in ${baseName} → updated to ${v} (decimal)${expanded ? " (expanded to 16-bit)" : ""}.`,
			obsPreset: (label, v) => `Preset "${label}" → ${v} (decimal)`,
			obsInvert: (from, to, w) => `Bitwise NOT (${w}-bit): ${from} → ${to} (every 0 and 1 flipped)`,
			obsDigit: (baseName, weight, delta, from, to) => `${baseName} ${weight}s place ${delta > 0 ? "+" : "−"}1 (${delta > 0 ? "+" : ""}${delta}): ${from} → ${to}`,
			obsBitToggle: (weight, nextBit, from, to) => `Toggled binary ${weight}s bit to ${nextBit}: ${from} → ${to}`,
			obsOp: (from, label, to) => `${from} ${label} → ${to}`,
			obsShiftTrunc: (from, label, to, rem, binTail) =>
				`${from} ${label} → ${to} (dropped remainder: ${rem}${binTail ? ` / right-end bit "${binTail}" shifted out` : ""})`,
			obsShiftExact: (from, label, to) =>
				`${from} ${label} → ${to} (remainder 0 / clean right shift)`,
			obsClampMax: (from, label, max, width) =>
				`${from} ${label} exceeds the ${width}-bit max (${max}), so it was clamped at ${max}.`,
			obsClampMin: (from, label) => `${from} ${label} would go below 0, so it was clamped at 0.`,
			obsWrapMax: (from, label, raw, to, width) =>
				`${from} ${label} = ${raw} → dropped overflow above ${width} bits → ${to}.`,
			obsWrapMin: (from, label, raw, to, width) =>
				`${from} ${label} = ${raw} → wrapped around 0 (${width}-bit) → ${to}.`,
			obsWidth: (w, clamped, v) => `Switched to ${w}-bit mode${clamped ? ` (clamped to ${v})` : ""}.`,
			obsOverflowMode: (m) => m === "clamp" ? "Set overflow behavior to Clamp at limit." : "Set overflow behavior to N-bit wrap (drop high bits).",
			obsGroupMode: (g) => g === 4 ? "Showing 4-bit groups (1 hex digit = 4 binary bits)." : g === 3 ? "Showing 3-bit groups (1 octal digit = 3 binary bits)." : "Binary grouping guide turned off.",
			arithTitle: "2. Column Arithmetic (Binary & Hex Addition / Subtraction)",
			arithBaseLegend: "Base",
			arithBase2: "Binary (BIN)",
			arithBase16: "Hex (HEX)",
			arithOpLegend: "Operation",
			arithOpAdd: "+ Addition",
			arithOpSub: "− Subtraction",
			arithModeLegend: "Mode",
			arithModeObserve: "Show carries & answer",
			arithModePractice: "Type answer to check",
			arithPresetLabel: "Examples:",
			bridgeToA: "Use top value as A",
			bridgeToB: "Use top value as B",
			bridgeResultUp: "Send answer to explorer",
			operandALabel: "Top operand A",
			operandBLabel: "Bottom operand B",
			swapAlertText: "B is larger than A, so the answer is negative. To observe column borrowing, try larger − smaller.",
			swapBtn: "Swap A and B",
			practiceCheck: "Check answer",
			practiceHint: "Hints (carries / borrows)",
			practiceClear: "Clear inputs",
			colExplainTitle: "This column step",
			decCheckTitle: "Decimal cross-check",
			rowLabels: { weight: "Place", carry: "Carry", a: "A", b: "B", ans: "Ans" },
			carryWord: "Carry",
			borrowWord: "Borrow",
			practiceInputAria: (weight) => `Enter answer digit for ${weight}s place`,
			resultColAria: (weight, d) => `${weight}s place answer ${d} (click for step breakdown)`,
			explainAdd: (w, a, b, cin, sum, digit, cout, base) => {
				const sumStr = base === 16 && sum >= 10 ? `${sum}(${sum.toString(16).toUpperCase()})` : String(sum);
				const parts = [`${w}s place: ${dispDigit(a, base)} + ${dispDigit(b, base)}`];
				if (cin) parts.push(`+ carry 1`);
				parts.push(`= ${sumStr}`);
				if (cout) parts.push(`→ write ${dispDigit(digit, base)}, carry 1 to the left.`);
				else parts.push(`→ write ${dispDigit(digit, base)}.`);
				return parts.join(" ");
			},
			explainSub: (w, a, b, bin, bout, eff, digit, base) => {
				const step = [];
				let cur = a;
				if (bin) {
					step.push(`lent 1 to the right (${a}→${a - 1})`);
					cur = a - 1;
				}
				if (bout) {
					step.push(`cannot subtract ${dispDigit(b, base)} from ${cur}, so borrow 1 (= ${base}) from the left: (${base}+${cur}) − ${dispDigit(b, base)} = ${eff - b}`);
				} else {
					step.push(`${cur} − ${dispDigit(b, base)} = ${eff - b}`);
				}
				return `${w}s place: ${step.join(", ")} → write ${dispDigit(digit, base)}.`;
			},
			explainPracticePrompt: "Type one digit per column (focus moves left automatically).",
			explainPracticeAllOk: "All columns match!",
			explainPracticeSomeNg: (ok, total) => `${ok} of ${total} columns match. Check the red-bordered cells.`,
			explainNeg: (diff) => `Negative result (−${diff}). Swap A and B above to explore positive borrowing.`,
			decCheckSubNeg: (a, b) => `Negative result (−${b - a}). Swapping lets you inspect ${b} − ${a} = ${b - a}.`,
			decCheckOk: (base) => `Base-${base} column arithmetic matches the decimal calculation.`,
			decCheckWaiting: "Enter digits and press Check answer to verify.",
			sentToOp: (which, val) => `Loaded explorer value ${val} into operand ${which}.`,
			sentResultUp: (val) => `Sent arithmetic answer ${val} to the explorer above.`,
		},
	};

	const BASE_OPS = {
		2: [
			{ label: "+1", kind: "add", n: 1 },
			{ label: "-1", kind: "add", n: -1 },
			{ label: "×2", kind: "mul", n: 2, shift: true },
			{ label: "×1/2", kind: "div", n: 2, shift: true },
			{ label: "×4", kind: "mul", n: 4, shift: true },
			{ label: "×1/4", kind: "div", n: 4, shift: true },
		],
		8: [
			{ label: "+1", kind: "add", n: 1 },
			{ label: "-1", kind: "add", n: -1 },
			{ label: "×8", kind: "mul", n: 8, shift: true },
			{ label: "×1/8", kind: "div", n: 8, shift: true },
		],
		10: [
			{ label: "+1", kind: "add", n: 1 },
			{ label: "-1", kind: "add", n: -1 },
			{ label: "+10", kind: "add", n: 10 },
			{ label: "-10", kind: "add", n: -10 },
			{ label: "×10", kind: "mul", n: 10, shift: true },
			{ label: "×1/10", kind: "div", n: 10, shift: true },
		],
		16: [
			{ label: "+1", kind: "add", n: 1 },
			{ label: "-1", kind: "add", n: -1 },
			{ label: "×4", kind: "mul", n: 4, shift: true },
			{ label: "×1/4", kind: "div", n: 4, shift: true },
			{ label: "×16", kind: "mul", n: 16, shift: true },
			{ label: "×1/16", kind: "div", n: 16, shift: true },
		],
	};

	const ARITH_PRESETS = {
		"2:add": [
			{ a: 0b0101, b: 0b0010, label: "0101 + 0010" },
			{ a: 0b0111, b: 0b0001, label: "0111 + 0001" },
			{ a: 0b1011, b: 0b0110, label: "1011 + 0110" },
			{ a: 0b1111, b: 0b0001, label: "1111 + 0001" },
		],
		"2:sub": [
			{ a: 0b1101, b: 0b0100, label: "1101 − 0100" },
			{ a: 0b1010, b: 0b0011, label: "1010 − 0011" },
			{ a: 0b1000, b: 0b0001, label: "1000 − 0001" },
			{ a: 0b10000, b: 0b0001, label: "10000 − 0001" },
		],
		"16:add": [
			{ a: 0x12, b: 0x25, label: "12 + 25" },
			{ a: 0x0f, b: 0x01, label: "0F + 01" },
			{ a: 0x1a, b: 0x28, label: "1A + 28" },
			{ a: 0x9c, b: 0x64, label: "9C + 64" },
		],
		"16:sub": [
			{ a: 0x3e, b: 0x14, label: "3E − 14" },
			{ a: 0x10, b: 0x01, label: "10 − 01" },
			{ a: 0x32, b: 0x1a, label: "32 − 1A" },
			{ a: 0x100, b: 0x01, label: "100 − 01" },
		],
	};

	const DIGIT_COUNT = {
		8: { 2: 8, 8: 3, 10: 3, 16: 2 },
		16: { 2: 16, 8: 6, 10: 5, 16: 4 },
	};

	const BASES = [2, 8, 10, 16];

	const state = {
		lang: detectInitialLang(),
		value: 0,
		prevValue: 0,
		bitWidth: 8,
		groupMode: 4,
		overflowMode: "clamp",
		autoRate: 1,
		pulseOnRender: false,
		showExpandHint: false,
		lastObs: null,
		arithBase: 2,
		arithOp: "add",
		arithMode: "observe",
		arithA: 0b1011,
		arithB: 0b0110,
		selectedCol: null,
		practiceInputs: {},
		practiceChecked: false,
		practiceHint: false,
	};

	let announceTimer = null;
	let autoTimer = null;

	function dispDigit(d, base) {
		return base === 16 && d >= 10 ? `${d.toString(16).toUpperCase()}(${d})` : String(d);
	}

	function detectInitialLang() {
		const params = new URLSearchParams(location.search);
		const qLang = params.get("lang");
		if (qLang && SUPPORTED_LANGS.has(qLang)) return qLang;

		const cookieMatch = document.cookie.match(/(?:^|;\s*)mc_remote_lang=([^;]+)/);
		if (cookieMatch) {
			const cLang = decodeURIComponent(cookieMatch[1]);
			if (SUPPORTED_LANGS.has(cLang)) return cLang;
		}
		try {
			const saved = localStorage.getItem(LANG_KEY);
			if (saved && SUPPORTED_LANGS.has(saved)) return saved;
		} catch (_) {
			// Ignore storage errors
		}
		return "ja";
	}

	function persistLang(lang) {
		if (!SUPPORTED_LANGS.has(lang)) return;
		try {
			localStorage.setItem(LANG_KEY, lang);
		} catch (_) {
			// Ignore storage errors
		}
		if (location.protocol !== "http:" && location.protocol !== "https:") return;
		const host = location.hostname;
		const attrs = [
			`${LANG_KEY}=${encodeURIComponent(lang)}`,
			"Path=/",
			"Max-Age=31536000",
			"SameSite=Lax",
		];
		if (host === "mc-remote.com" || host.endsWith(".mc-remote.com")) {
			attrs.push("Domain=.mc-remote.com", "Secure");
		} else if (location.protocol === "https:") {
			attrs.push("Secure");
		}
		document.cookie = attrs.join("; ");
	}

	function t() {
		return I18N[state.lang] || I18N.ja;
	}

	function maxForWidth(w = state.bitWidth) {
		return w === 16 ? MAX_16 : MAX_8;
	}

	function announce(text) {
		const el = document.getElementById("polite-announcer");
		if (!el) return;
		clearTimeout(announceTimer);
		el.textContent = "";
		announceTimer = setTimeout(() => {
			el.textContent = text;
		}, 120);
	}

	function formatValueForBase(val, base, width = state.bitWidth) {
		if (base === 10) return String(val);
		const len = DIGIT_COUNT[width][base];
		const raw = val.toString(base).toUpperCase().padStart(len, "0");
		if (base === 2 && state.groupMode > 0) {
			const g = state.groupMode;
			const chunks = [];
			for (let i = raw.length; i > 0; i -= g) {
				chunks.unshift(raw.slice(Math.max(0, i - g), i));
			}
			return chunks.join(" ");
		}
		return raw;
	}

	function formatArithOperand(val, base) {
		if (base === 2) {
			const raw = val.toString(2);
			const padLen = Math.max(4, Math.ceil(raw.length / 4) * 4);
			const padded = raw.padStart(padLen, "0");
			const chunks = [];
			for (let i = padded.length; i > 0; i -= 4) {
				chunks.unshift(padded.slice(Math.max(0, i - 4), i));
			}
			return chunks.join(" ");
		}
		return val.toString(16).toUpperCase().padStart(Math.max(2, val.toString(16).length), "0");
	}

	function parseInputForBase(raw, base) {
		const cleaned = raw.replace(/[\s_]+/g, "").toUpperCase();
		if (!cleaned) return { ok: false, reason: "empty" };
		const re = base === 2 ? /^[01]+$/
			: base === 8 ? /^[0-7]+$/
			: base === 10 ? /^[0-9]+$/
			: /^[0-9A-F]+$/;
		if (!re.test(cleaned)) return { ok: false, reason: "chars" };
		const val = parseInt(cleaned, base);
		if (!Number.isFinite(val) || val < 0 || val > MAX_16) return { ok: false, reason: "range" };
		return { ok: true, value: val, cleaned };
	}

	function setFieldError(inputEl, errEl, message) {
		if (!inputEl || !errEl) return;
		const errorId = inputEl.dataset.error;
		const ids = (inputEl.getAttribute("aria-describedby") || "")
			.split(/\s+/)
			.filter((id) => id && id !== errorId);
		if (message) {
			errEl.textContent = message;
			errEl.hidden = false;
			inputEl.setAttribute("aria-invalid", "true");
			if (errorId) ids.push(errorId);
		} else {
			errEl.textContent = "";
			errEl.hidden = true;
			inputEl.setAttribute("aria-invalid", "false");
		}
		if (ids.length) inputEl.setAttribute("aria-describedby", ids.join(" "));
		else inputEl.removeAttribute("aria-describedby");
	}

	function groupIndexForColumn(base, placeIndex) {
		if (state.groupMode === 4) {
			if (base === 2) return Math.floor(placeIndex / 4);
			if (base === 16) return placeIndex;
		} else if (state.groupMode === 3) {
			if (base === 2) return Math.floor(placeIndex / 3);
			if (base === 8) return placeIndex;
		}
		return -1;
	}

	function setObservation(message, showExpand = false) {
		state.lastObs = message;
		state.showExpandHint = showExpand;
		const obsEl = document.getElementById("observe-text");
		const expBtn = document.getElementById("btn-expand-16");
		if (obsEl) obsEl.textContent = message;
		if (expBtn) expBtn.hidden = !showExpand;
	}

	function scheduleAutoTimer() {
		if (autoTimer !== null) {
			clearInterval(autoTimer);
			autoTimer = null;
		}
		if (state.autoRate === 0) return;
		const absRate = Math.abs(state.autoRate);
		const intervalMs = absRate === 4 ? 250 : absRate === 2 ? 500 : 1000;
		autoTimer = setInterval(() => {
			const step = state.autoRate > 0 ? 1 : -1;
			const mod = maxForWidth() + 1;
			const next = ((state.value + step) % mod + mod) % mod;
			state.prevValue = state.value;
			state.value = next;
			state.pulseOnRender = false;
			renderBaseRows();
			renderWeights();
		}, intervalMs);
	}

	function setAutoRate(rate, fromInputFocus = false) {
		state.autoRate = rate;
		scheduleAutoTimer();
		updateToolbarPressed();
		const msg = fromInputFocus ? t().observeAutoPaused(state.value) : t().observeAutoRate(rate);
		setObservation(msg, state.showExpandHint);
		announce(msg);
	}

	function applyValue(nextVal, message, showExpand = false) {
		state.prevValue = state.value;
		state.value = nextVal;
		state.pulseOnRender = true;
		setObservation(message, showExpand);
		if (state.autoRate !== 0) scheduleAutoTimer();
		renderBaseRows();
		renderWeights();
	}

	function handleRowOp(base, op) {
		const dict = t();
		const from = state.value;
		const maxVal = maxForWidth();
		const mod = maxVal + 1;

		if (op.kind === "div") {
			const to = Math.floor(from / op.n);
			const rem = from % op.n;
			if (rem > 0) {
				let binTail = "";
				if (op.n === 2) binTail = from.toString(2).slice(-1);
				else if (op.n === 4) binTail = from.toString(2).padStart(2, "0").slice(-2);
				else if (op.n === 8) binTail = from.toString(2).padStart(3, "0").slice(-3);
				else if (op.n === 16) binTail = from.toString(2).padStart(4, "0").slice(-4);
				const msg = dict.obsShiftTrunc(from, op.label, to, rem, binTail);
				applyValue(to, msg, false);
				announce(msg);
			} else {
				const msg = dict.obsShiftExact(from, op.label, to);
				applyValue(to, msg, false);
				announce(msg);
			}
			return;
		}

		const raw = op.kind === "add" ? from + op.n : from * op.n;
		if (raw > maxVal) {
			if (state.overflowMode === "clamp") {
				const msg = dict.obsClampMax(from, op.label, maxVal, state.bitWidth);
				applyValue(maxVal, msg, state.bitWidth === 8);
				announce(msg);
			} else {
				const wrapped = raw & (mod - 1);
				const msg = dict.obsWrapMax(from, op.label, raw, wrapped, state.bitWidth);
				applyValue(wrapped, msg, state.bitWidth === 8);
				announce(msg);
			}
			return;
		}
		if (raw < 0) {
			if (state.overflowMode === "clamp") {
				const msg = dict.obsClampMin(from, op.label);
				applyValue(0, msg, false);
				announce(msg);
			} else {
				const wrapped = ((raw % mod) + mod) % mod;
				const msg = dict.obsWrapMin(from, op.label, raw, wrapped, state.bitWidth);
				applyValue(wrapped, msg, false);
				announce(msg);
			}
			return;
		}
		const msg = dict.obsOp(from, op.label, raw);
		applyValue(raw, msg, false);
		announce(msg);
	}

	function handleDigitDelta(base, placeIndex, sign) {
		const dict = t();
		const weight = base ** placeIndex;
		const delta = sign * weight;
		const from = state.value;
		const maxVal = maxForWidth();
		const mod = maxVal + 1;
		const raw = from + delta;
		let next = raw;
		let showExpand = false;
		if (raw > maxVal) {
			if (state.overflowMode === "clamp") {
				next = maxVal;
				showExpand = state.bitWidth === 8;
			} else {
				next = raw & (mod - 1);
			}
		} else if (raw < 0) {
			next = state.overflowMode === "clamp" ? 0 : ((raw % mod) + mod) % mod;
		}
		const msg = dict.obsDigit(dict.baseInfo[base].name, weight, delta, from, next);
		applyValue(next, msg, showExpand);
		announce(msg);
	}

	function handleBitToggle(placeIndex) {
		const dict = t();
		const weight = 2 ** placeIndex;
		const from = state.value;
		const next = from ^ weight;
		const nextBit = (next & weight) ? 1 : 0;
		const msg = dict.obsBitToggle(weight, nextBit, from, next);
		applyValue(next, msg, false);
		announce(msg);
	}

	function buildBaseRowsSkeleton() {
		const container = document.getElementById("base-rows");
		container.innerHTML = "";
		const dict = t();

		for (const base of BASES) {
			const row = document.createElement("div");
			row.className = "base-row";
			row.dataset.base = String(base);

			// Left column: label + manual input
			const meta = document.createElement("div");
			meta.className = "base-meta";

			const titleLine = document.createElement("div");
			titleLine.className = "base-title-line";
			const label = document.createElement("label");
			label.className = "base-name";
			label.htmlFor = `base-input-${base}`;
			label.textContent = dict.baseInfo[base].name;
			const radix = document.createElement("span");
			radix.className = "base-radix";
			radix.textContent = dict.baseInfo[base].radix;
			titleLine.append(label, radix);

			const hint = document.createElement("span");
			hint.className = "base-hint";
			hint.id = `base-hint-${base}`;
			hint.textContent = dict.baseInfo[base].hint;

			const input = document.createElement("input");
			input.type = "text";
			input.id = `base-input-${base}`;
			input.className = "base-input";
			input.autocomplete = "off";
			input.spellcheck = false;
			input.inputMode = base === 10 || base === 2 || base === 8 ? "numeric" : "text";
			input.placeholder = dict.inputPlaceholder(base);
			input.dataset.error = `base-error-${base}`;
			input.setAttribute("aria-describedby", hint.id);
			input.setAttribute("aria-invalid", "false");

			const err = document.createElement("div");
			err.id = `base-error-${base}`;
			err.className = "input-error";
			err.hidden = true;

			const commitInput = () => {
				const parsed = parseInputForBase(input.value, base);
				const d = t();
				if (!parsed.ok) {
					const msg = parsed.reason === "empty" ? d.errEmpty
						: parsed.reason === "chars" ? d.errChars(base)
						: d.errRange(MAX_16);
					setFieldError(input, err, msg);
					announce(msg);
					return;
				}
				setFieldError(input, err, "");
				let expanded = false;
				if (parsed.value > MAX_8 && state.bitWidth === 8) {
					state.bitWidth = 16;
					expanded = true;
					updateToolbarPressed();
				}
				const msg = d.obsManual(d.baseInfo[base].name, input.value.trim(), parsed.value, expanded);
				applyValue(parsed.value, msg, false);
				announce(msg);
			};

			input.addEventListener("focus", () => {
				if (state.autoRate !== 0) setAutoRate(0, true);
			});
			input.addEventListener("keydown", (e) => {
				if (e.isComposing) return;
				if (e.key === "Enter") {
					e.preventDefault();
					commitInput();
				}
			});
			input.addEventListener("blur", () => {
				const parsed = parseInputForBase(input.value, base);
				if (parsed.ok && parsed.value === state.value) {
					setFieldError(input, err, "");
					input.value = formatValueForBase(state.value, base);
					return;
				}
				commitInput();
			});

			meta.append(titleLine, hint, input, err);

			// Center column: scrollable digit cards
			const scroll = document.createElement("div");
			scroll.className = "digits-scroll";
			const strip = document.createElement("div");
			strip.className = "digits-strip";
			strip.id = `digits-strip-${base}`;
			scroll.append(strip);

			// Right column: action buttons
			const actions = document.createElement("div");
			actions.className = "row-actions";
			for (const op of BASE_OPS[base]) {
				const btn = document.createElement("button");
				btn.type = "button";
				btn.className = op.shift ? "op-btn op-shift" : "op-btn";
				btn.textContent = op.label;
				btn.dataset.opLabel = op.label;
				btn.setAttribute("aria-label", dict.actionAria(op.label, dict.baseInfo[base].name));
				btn.addEventListener("click", () => handleRowOp(base, op));
				actions.append(btn);
			}

			row.append(meta, scroll, actions);
			container.append(row);
		}
	}

	function renderBaseRows() {
		const dict = t();
		const maxVal = maxForWidth();
		const changed = state.value !== state.prevValue;

		for (const base of BASES) {
			const labelEl = document.querySelector(`label[for="base-input-${base}"]`);
			const hintEl = document.getElementById(`base-hint-${base}`);
			const inputEl = document.getElementById(`base-input-${base}`);
			const errEl = document.getElementById(`base-error-${base}`);
			if (labelEl) labelEl.textContent = dict.baseInfo[base].name;
			if (hintEl) hintEl.textContent = dict.baseInfo[base].hint;
			if (inputEl) {
				inputEl.placeholder = dict.inputPlaceholder(base);
				if (document.activeElement !== inputEl) {
					inputEl.value = formatValueForBase(state.value, base);
					setFieldError(inputEl, errEl, "");
				}
			}

			const actionBtns = document.querySelectorAll(`.base-row[data-base="${base}"] .op-btn`);
			actionBtns.forEach((btn) => {
				btn.setAttribute("aria-label", dict.actionAria(btn.dataset.opLabel, dict.baseInfo[base].name));
			});

			const strip = document.getElementById(`digits-strip-${base}`);
			if (!strip) continue;
			strip.innerHTML = "";

			const count = DIGIT_COUNT[state.bitWidth][base];
			const curStr = state.value.toString(base).toUpperCase().padStart(count, "0");
			const prevStr = state.prevValue.toString(base).toUpperCase().padStart(count, "0");

			for (let pos = 0; pos < count; pos++) {
				const placeIndex = count - 1 - pos;
				const weight = base ** placeIndex;
				const ch = curStr[pos];
				const prevCh = prevStr[pos];
				const grp = groupIndexForColumn(base, placeIndex);
				const prevGrp = pos > 0 ? groupIndexForColumn(base, placeIndex + 1) : grp;

				const card = document.createElement("div");
				card.className = "digit-card";
				if (state.bitWidth === 16) card.classList.add("is-16bit");
				if (grp >= 0) {
					card.classList.add(`grp-${grp % 6}`);
					if (pos > 0 && grp !== prevGrp) card.classList.add("group-gap");
				}
				if (state.pulseOnRender && changed && ch !== prevCh) card.classList.add("digit-changed");

				const wt = document.createElement("span");
				wt.className = "digit-weight";
				wt.textContent = String(weight);

				const incBtn = document.createElement("button");
				incBtn.type = "button";
				incBtn.className = "digit-step-btn";
				incBtn.textContent = "▲";
				incBtn.setAttribute("aria-label", dict.digitIncAria(dict.baseInfo[base].name, weight));
				incBtn.disabled = state.overflowMode === "clamp" && state.value + weight > maxVal;
				incBtn.addEventListener("click", () => handleDigitDelta(base, placeIndex, 1));

				let face;
				if (base === 2) {
					face = document.createElement("button");
					face.type = "button";
					face.className = ch === "1" ? "digit-face bit-on" : "digit-face";
					face.textContent = ch;
					face.setAttribute("aria-pressed", ch === "1" ? "true" : "false");
					face.setAttribute("aria-label", dict.bitToggleAria(weight, ch));
					face.addEventListener("click", () => handleBitToggle(placeIndex));
				} else {
					face = document.createElement("span");
					face.className = "digit-face";
					face.textContent = ch;
				}

				const decBtn = document.createElement("button");
				decBtn.type = "button";
				decBtn.className = "digit-step-btn";
				decBtn.textContent = "▼";
				decBtn.setAttribute("aria-label", dict.digitDecAria(dict.baseInfo[base].name, weight));
				decBtn.disabled = state.overflowMode === "clamp" && state.value - weight < 0;
				decBtn.addEventListener("click", () => handleDigitDelta(base, placeIndex, -1));

				card.append(wt, incBtn, face, decBtn);
				strip.append(card);
			}
		}
	}

	function renderWeights() {
		const dl = document.getElementById("weights-list");
		if (!dl) return;
		const dict = t();
		const v = state.value;
		dl.innerHTML = "";

		for (const base of BASES) {
			const dt = document.createElement("dt");
			dt.textContent = `${dict.baseInfo[base].short}:`;
			const dd = document.createElement("dd");
			if (v === 0) {
				dd.textContent = "0";
			} else {
				const s = v.toString(base).toUpperCase();
				const terms = [];
				for (let i = 0; i < s.length; i++) {
					const d = parseInt(s[i], base);
					if (d === 0) continue;
					const w = base ** (s.length - 1 - i);
					if (base === 2) terms.push(String(w));
					else if (base === 16 && d >= 10) terms.push(`${d}(${s[i]})×${w}`);
					else terms.push(`${d}×${w}`);
				}
				dd.textContent = `${terms.join(" + ")} = ${v}`;
			}
			dl.append(dt, dd);
		}
	}

	function updateToolbarPressed() {
		const dict = t();
		const autoCard = document.getElementById("auto-counter-card");
		if (autoCard) autoCard.dataset.running = state.autoRate === 0 ? "false" : "true";
		const rateBadge = document.getElementById("auto-rate-badge");
		if (rateBadge) rateBadge.textContent = dict.rateBadge(state.autoRate);
		document.querySelectorAll("[data-auto-rate]").forEach((btn) => {
			const rate = Number(btn.dataset.autoRate);
			btn.setAttribute("aria-pressed", rate === state.autoRate ? "true" : "false");
			btn.setAttribute("aria-label", dict.transportAria(rate));
		});
		document.querySelectorAll("[data-width]").forEach((btn) => {
			btn.setAttribute("aria-pressed", Number(btn.dataset.width) === state.bitWidth ? "true" : "false");
		});
		document.querySelectorAll("[data-group]").forEach((btn) => {
			btn.setAttribute("aria-pressed", Number(btn.dataset.group) === state.groupMode ? "true" : "false");
		});
		document.querySelectorAll("[data-overflow]").forEach((btn) => {
			btn.setAttribute("aria-pressed", btn.dataset.overflow === state.overflowMode ? "true" : "false");
		});
		document.querySelectorAll("[data-arith-base]").forEach((btn) => {
			btn.setAttribute("aria-pressed", Number(btn.dataset.arithBase) === state.arithBase ? "true" : "false");
		});
		document.querySelectorAll("[data-arith-op]").forEach((btn) => {
			btn.setAttribute("aria-pressed", btn.dataset.arithOp === state.arithOp ? "true" : "false");
		});
		document.querySelectorAll("[data-arith-mode]").forEach((btn) => {
			btn.setAttribute("aria-pressed", btn.dataset.arithMode === state.arithMode ? "true" : "false");
		});
		const hintBtn = document.getElementById("btn-toggle-hint");
		if (hintBtn) hintBtn.setAttribute("aria-pressed", state.practiceHint ? "true" : "false");
	}

	/* Part 2: Column Arithmetic */
	function computeArithmetic() {
		const base = state.arithBase;
		const a = state.arithA;
		const b = state.arithB;
		const op = state.arithOp;

		if (op === "add") {
			const result = a + b;
			const cols = Math.max(
				base === 2 ? 4 : 2,
				a.toString(base).length,
				b.toString(base).length,
				result.toString(base).length
			);
			const columns = [];
			let carry = 0;
			for (let i = 0; i < cols; i++) {
				const da = Math.floor(a / base ** i) % base;
				const db = Math.floor(b / base ** i) % base;
				const sum = da + db + carry;
				const digit = sum % base;
				const carryOut = Math.floor(sum / base);
				columns.push({
					i,
					weight: base ** i,
					da,
					db,
					carryIn: carry,
					sum,
					digit,
					carryOut,
				});
				carry = carryOut;
			}
			return { base, op, isNegative: false, result, cols, columns };
		}

		// Subtraction
		if (a < b) {
			const diff = b - a;
			const cols = Math.max(base === 2 ? 4 : 2, a.toString(base).length, b.toString(base).length);
			return { base, op, isNegative: true, result: -diff, diff, cols, columns: [] };
		}

		const result = a - b;
		const cols = Math.max(
			base === 2 ? 4 : 2,
			a.toString(base).length,
			b.toString(base).length,
			result.toString(base).length
		);
		const columns = [];
		let borrowIn = 0;
		for (let i = 0; i < cols; i++) {
			const da = Math.floor(a / base ** i) % base;
			const db = Math.floor(b / base ** i) % base;
			let cur = da - borrowIn;
			let borrowOut = 0;
			if (cur < db) {
				cur += base;
				borrowOut = 1;
			}
			const digit = cur - db;
			columns.push({
				i,
				weight: base ** i,
				da,
				db,
				borrowIn,
				borrowOut,
				effectiveTop: cur,
				digit,
			});
			borrowIn = borrowOut;
		}
		return { base, op, isNegative: false, result, cols, columns };
	}

	function renderArithPresets() {
		const list = document.getElementById("arith-preset-list");
		if (!list) return;
		list.innerHTML = "";
		const key = `${state.arithBase}:${state.arithOp}`;
		const presets = ARITH_PRESETS[key] || [];
		for (const p of presets) {
			const btn = document.createElement("button");
			btn.type = "button";
			btn.className = "preset-btn";
			btn.textContent = p.label;
			btn.addEventListener("click", () => {
				state.arithA = p.a;
				state.arithB = p.b;
				state.practiceInputs = {};
				state.practiceChecked = false;
				state.selectedCol = null;
				renderArithmetic();
			});
			list.append(btn);
		}
	}

	function pickDefaultCol(calc) {
		if (!calc.columns.length) return null;
		const interesting = calc.columns.find((c) => c.carryIn || c.carryOut || c.borrowIn || c.borrowOut);
		return interesting ? interesting.i : 0;
	}

	function renderColumnExplanation(calc) {
		const el = document.getElementById("col-explain-text");
		if (!el) return;
		const dict = t();
		if (calc.isNegative) {
			el.textContent = dict.explainNeg(calc.diff);
			return;
		}
		if (state.arithMode === "practice") {
			if (!state.practiceChecked) {
				el.textContent = dict.explainPracticePrompt;
			} else {
				const okCount = calc.columns.filter((c) => {
					const user = (state.practiceInputs[c.i] || "").toUpperCase();
					return user === c.digit.toString(calc.base).toUpperCase();
				}).length;
				el.textContent = okCount === calc.cols
					? dict.explainPracticeAllOk
					: dict.explainPracticeSomeNg(okCount, calc.cols);
			}
			return;
		}
		const colIdx = state.selectedCol !== null && state.selectedCol < calc.cols ? state.selectedCol : pickDefaultCol(calc);
		state.selectedCol = colIdx;
		const c = calc.columns.find((item) => item.i === colIdx);
		if (!c) return;
		if (calc.op === "add") {
			el.textContent = dict.explainAdd(c.weight, c.da, c.db, c.carryIn, c.sum, c.digit, c.carryOut, calc.base);
		} else {
			el.textContent = dict.explainSub(c.weight, c.da, c.db, c.borrowIn, c.borrowOut, c.effectiveTop, c.digit, calc.base);
		}
	}

	function renderArithmetic() {
		const dict = t();
		const calc = computeArithmetic();
		updateToolbarPressed();
		renderArithPresets();

		const opSym = document.getElementById("arith-op-symbol");
		if (opSym) opSym.textContent = state.arithOp === "add" ? "＋" : "−";

		const inA = document.getElementById("arith-input-a");
		const inB = document.getElementById("arith-input-b");
		const errA = document.getElementById("arith-error-a");
		const errB = document.getElementById("arith-error-b");
		if (inA && document.activeElement !== inA) {
			inA.value = formatArithOperand(state.arithA, state.arithBase);
			setFieldError(inA, errA, "");
		}
		if (inB && document.activeElement !== inB) {
			inB.value = formatArithOperand(state.arithB, state.arithBase);
			setFieldError(inB, errB, "");
		}

		const swapAlert = document.getElementById("swap-alert");
		if (swapAlert) swapAlert.hidden = !calc.isNegative;

		const sendResultBtn = document.getElementById("btn-send-result");
		if (sendResultBtn) sendResultBtn.disabled = calc.isNegative || calc.result > MAX_16;

		const practiceActions = document.getElementById("practice-actions");
		if (practiceActions) practiceActions.hidden = state.arithMode !== "practice" || calc.isNegative;

		const board = document.getElementById("arith-board");
		board.innerHTML = "";

		if (calc.isNegative) {
			const msg = document.createElement("p");
			msg.style.fontFamily = "var(--lab-mono)";
			msg.style.fontWeight = "800";
			msg.style.fontSize = "1.15rem";
			msg.style.color = "#9a3412";
			msg.textContent = `−${calc.diff.toString(calc.base).toUpperCase()} (${calc.base}) = −${calc.diff} (10)`;
			board.append(msg);
		} else {
			if (state.selectedCol === null || state.selectedCol >= calc.cols) {
				state.selectedCol = pickDefaultCol(calc);
			}
			const grid = document.createElement("div");
			grid.className = "arith-grid";
			grid.style.gridTemplateColumns = `auto repeat(${calc.cols}, minmax(46px, auto))`;

			const displayCols = [...calc.columns].reverse(); // MSB -> LSB
			const showCarryRow = state.arithMode === "observe" || state.practiceHint;

			// Row 1: place weights
			const wLbl = document.createElement("div");
			wLbl.className = "ag-label";
			wLbl.textContent = dict.rowLabels.weight;
			grid.append(wLbl);
			for (const c of displayCols) {
				const cell = document.createElement("div");
				cell.className = "ag-weight";
				if (state.arithMode === "observe" && c.i === state.selectedCol) cell.classList.add("ag-col-active");
				cell.textContent = String(c.weight);
				grid.append(cell);
			}

			// Row 2: carry/borrow badges
			const cLbl = document.createElement("div");
			cLbl.className = "ag-label";
			cLbl.textContent = calc.op === "add" ? dict.carryWord : dict.borrowWord;
			grid.append(cLbl);
			for (const c of displayCols) {
				const cell = document.createElement("div");
				cell.className = "ag-carry-cell";
				if (state.arithMode === "observe" && c.i === state.selectedCol) cell.classList.add("ag-col-active");
				if (showCarryRow) {
					if (calc.op === "add" && c.carryIn) {
						const b = document.createElement("span");
						b.className = "carry-badge";
						b.textContent = "+1";
						cell.append(b);
					} else if (calc.op === "sub" && (c.borrowIn || c.borrowOut)) {
						const b = document.createElement("span");
						b.className = "borrow-badge";
						if (c.borrowIn && c.borrowOut) {
							b.textContent = `${c.da}→${c.da - 1}+${calc.base}`;
						} else if (c.borrowIn) {
							b.textContent = `${c.da}→${c.da - 1}`;
						} else {
							b.textContent = `+${calc.base}`;
						}
						cell.append(b);
					}
				}
				grid.append(cell);
			}

			// Row 3: A digits
			const aLbl = document.createElement("div");
			aLbl.className = "ag-label";
			aLbl.textContent = dict.rowLabels.a;
			grid.append(aLbl);
			const aLen = state.arithA.toString(calc.base).length;
			for (const c of displayCols) {
				const cell = document.createElement("div");
				cell.className = "ag-digit";
				if (c.i >= aLen && c.da === 0) cell.classList.add("is-leading-zero");
				if (state.arithMode === "observe" && c.i === state.selectedCol) cell.classList.add("ag-col-active");
				cell.textContent = c.da.toString(calc.base).toUpperCase();
				grid.append(cell);
			}

			// Row 4: op + B digits
			const bLbl = document.createElement("div");
			bLbl.className = "ag-label";
			bLbl.textContent = `${calc.op === "add" ? "＋" : "−"} ${dict.rowLabels.b}`;
			grid.append(bLbl);
			const bLen = state.arithB.toString(calc.base).length;
			for (const c of displayCols) {
				const cell = document.createElement("div");
				cell.className = "ag-digit";
				if (c.i >= bLen && c.db === 0) cell.classList.add("is-leading-zero");
				if (state.arithMode === "observe" && c.i === state.selectedCol) cell.classList.add("ag-col-active");
				cell.textContent = c.db.toString(calc.base).toUpperCase();
				grid.append(cell);
			}

			// Rule
			const rule = document.createElement("div");
			rule.className = "ag-rule";
			grid.append(rule);

			// Row 5: Result (observe buttons or practice inputs)
			const rLbl = document.createElement("div");
			rLbl.className = "ag-label";
			rLbl.textContent = dict.rowLabels.ans;
			grid.append(rLbl);

			for (const c of displayCols) {
				const ansChar = c.digit.toString(calc.base).toUpperCase();
				if (state.arithMode === "observe") {
					const btn = document.createElement("button");
					btn.type = "button";
					btn.className = "ag-res-btn";
					btn.textContent = ansChar;
					btn.setAttribute("aria-pressed", c.i === state.selectedCol ? "true" : "false");
					btn.setAttribute("aria-label", dict.resultColAria(c.weight, ansChar));
					btn.addEventListener("click", () => {
						state.selectedCol = c.i;
						renderArithmetic();
					});
					grid.append(btn);
				} else {
					const wrap = document.createElement("div");
					wrap.className = "ag-practice-cell";
					const inp = document.createElement("input");
					inp.type = "text";
					inp.maxLength = 1;
					inp.className = "ag-practice-input";
					inp.dataset.col = String(c.i);
					inp.autocomplete = "off";
					inp.spellcheck = false;
					inp.value = state.practiceInputs[c.i] || "";
					inp.setAttribute("aria-label", dict.practiceInputAria(c.weight));

					const mark = document.createElement("span");
					mark.className = "practice-mark";
					if (state.practiceChecked) {
						const match = (inp.value || "").toUpperCase() === ansChar;
						inp.classList.add(match ? "is-correct" : "is-wrong");
						mark.classList.add(match ? "ok" : "ng");
						mark.textContent = match ? "✓" : "×";
					}

					inp.addEventListener("input", () => {
						const cleaned = inp.value.toUpperCase().replace(/[^0-9A-F]/g, "").slice(-1);
						const validRe = calc.base === 2 ? /^[01]$/ : /^[0-9A-F]$/;
						const finalChar = validRe.test(cleaned) ? cleaned : "";
						inp.value = finalChar;
						state.practiceInputs[c.i] = finalChar;
						state.practiceChecked = false;
						inp.classList.remove("is-correct", "is-wrong");
						mark.textContent = "";
						if (finalChar && c.i + 1 < calc.cols) {
							const next = board.querySelector(`.ag-practice-input[data-col="${c.i + 1}"]`);
							if (next) next.focus();
						}
					});
					inp.addEventListener("keydown", (e) => {
						if (e.key === "ArrowLeft" && c.i + 1 < calc.cols) {
							const next = board.querySelector(`.ag-practice-input[data-col="${c.i + 1}"]`);
							if (next) next.focus();
						} else if (e.key === "ArrowRight" && c.i - 1 >= 0) {
							const prev = board.querySelector(`.ag-practice-input[data-col="${c.i - 1}"]`);
							if (prev) prev.focus();
						} else if (e.key === "Backspace" && !inp.value && c.i - 1 >= 0) {
							const prev = board.querySelector(`.ag-practice-input[data-col="${c.i - 1}"]`);
							if (prev) prev.focus();
						}
					});

					wrap.append(inp, mark);
					grid.append(wrap);
				}
			}
			board.append(grid);
		}

		// Decimal cross-check
		const decEq = document.getElementById("dec-check-eq");
		const decNote = document.getElementById("dec-check-note");
		const opChar = calc.op === "add" ? "+" : "−";
		if (decEq) {
			if (calc.isNegative) decEq.textContent = `${state.arithA} − ${state.arithB} = −${calc.diff}`;
			else decEq.textContent = `${state.arithA} ${opChar} ${state.arithB} = ${calc.result}`;
		}
		if (decNote) {
			if (calc.isNegative) decNote.textContent = dict.decCheckSubNeg(state.arithA, state.arithB);
			else if (state.arithMode === "practice" && !state.practiceChecked) decNote.textContent = dict.decCheckWaiting;
			else decNote.textContent = dict.decCheckOk(calc.base);
		}

		renderColumnExplanation(calc);
	}

	function applyStaticI18n() {
		const dict = t();
		document.documentElement.lang = dict.htmlLang;
		document.title = dict.docTitle;
		const skip = document.getElementById("skip-link");
		if (skip) skip.textContent = dict.skipLink;

		document.querySelectorAll("[data-i18n]").forEach((el) => {
			const key = el.dataset.i18n;
			const val = dict[key];
			if (typeof val === "string") el.textContent = val;
		});

		const select = document.getElementById("learn-lang-select");
		if (select) {
			select.value = state.lang;
			select.dataset.currentLang = state.lang;
		}
	}

	function wireEvents() {
		// Language switcher
		const langSelect = document.getElementById("learn-lang-select");
		if (langSelect) {
			langSelect.addEventListener("change", () => {
				const opt = langSelect.selectedOptions[0];
				if (!opt || opt.disabled || !SUPPORTED_LANGS.has(opt.value)) {
					langSelect.value = state.lang;
					return;
				}
				state.lang = opt.value;
				persistLang(state.lang);
				applyStaticI18n();
				updateToolbarPressed();
				const dict = t();
				setObservation(dict.observeAutoRate(state.autoRate), state.showExpandHint);
				renderBaseRows();
				renderWeights();
				renderArithmetic();
			});
		}

		// Auto-counter transport buttons
		document.querySelectorAll("[data-auto-rate]").forEach((btn) => {
			btn.addEventListener("click", () => {
				setAutoRate(Number(btn.dataset.autoRate), false);
			});
		});

		// Bit width
		document.querySelectorAll("[data-width]").forEach((btn) => {
			btn.addEventListener("click", () => {
				const w = Number(btn.dataset.width);
				if (w === state.bitWidth) return;
				state.bitWidth = w;
				let clamped = false;
				if (w === 8 && state.value > MAX_8) {
					state.prevValue = state.value;
					state.value = state.overflowMode === "wrap" ? (state.value & MAX_8) : MAX_8;
					clamped = true;
				}
				updateToolbarPressed();
				const msg = t().obsWidth(w, clamped, state.value);
				setObservation(msg, false);
				renderBaseRows();
				renderWeights();
				announce(msg);
			});
		});

		// Expand 16-bit shortcut button inside observation bar
		const expandBtn = document.getElementById("btn-expand-16");
		if (expandBtn) {
			expandBtn.addEventListener("click", () => {
				state.bitWidth = 16;
				updateToolbarPressed();
				const msg = t().obsWidth(16, false, state.value);
				setObservation(msg, false);
				renderBaseRows();
				renderWeights();
				announce(msg);
			});
		}

		// Grouping guide
		document.querySelectorAll("[data-group]").forEach((btn) => {
			btn.addEventListener("click", () => {
				state.groupMode = Number(btn.dataset.group);
				updateToolbarPressed();
				const msg = t().obsGroupMode(state.groupMode);
				setObservation(msg, false);
				renderBaseRows();
				announce(msg);
			});
		});

		// Overflow mode
		document.querySelectorAll("[data-overflow]").forEach((btn) => {
			btn.addEventListener("click", () => {
				state.overflowMode = btn.dataset.overflow;
				updateToolbarPressed();
				const msg = t().obsOverflowMode(state.overflowMode);
				setObservation(msg, false);
				renderBaseRows();
				announce(msg);
			});
		});

		// Presets
		document.querySelectorAll("[data-preset]").forEach((btn) => {
			btn.addEventListener("click", () => {
				const raw = btn.dataset.preset;
				const next = raw === "max" ? maxForWidth() : Number(raw);
				const msg = t().obsPreset(btn.textContent.trim(), next);
				applyValue(next, msg, false);
				announce(msg);
			});
		});

		// Invert bits
		const invertBtn = document.getElementById("btn-invert-bits");
		if (invertBtn) {
			invertBtn.addEventListener("click", () => {
				const from = state.value;
				const next = (~from) & maxForWidth();
				const msg = t().obsInvert(from, next, state.bitWidth);
				applyValue(next, msg, false);
				announce(msg);
			});
		}

		// Arithmetic base / op / mode
		document.querySelectorAll("[data-arith-base]").forEach((btn) => {
			btn.addEventListener("click", () => {
				const nextBase = Number(btn.dataset.arithBase);
				if (nextBase === state.arithBase) return;
				state.arithBase = nextBase;
				state.practiceInputs = {};
				state.practiceChecked = false;
				state.selectedCol = null;
				renderArithmetic();
			});
		});

		document.querySelectorAll("[data-arith-op]").forEach((btn) => {
			btn.addEventListener("click", () => {
				state.arithOp = btn.dataset.arithOp;
				state.practiceInputs = {};
				state.practiceChecked = false;
				state.selectedCol = null;
				renderArithmetic();
			});
		});

		document.querySelectorAll("[data-arith-mode]").forEach((btn) => {
			btn.addEventListener("click", () => {
				state.arithMode = btn.dataset.arithMode;
				state.practiceChecked = false;
				renderArithmetic();
			});
		});

		// Bridge buttons
		document.getElementById("btn-send-a").addEventListener("click", () => {
			state.arithA = state.value;
			state.practiceInputs = {};
			state.practiceChecked = false;
			state.selectedCol = null;
			renderArithmetic();
			announce(t().sentToOp("A", state.value));
		});

		document.getElementById("btn-send-b").addEventListener("click", () => {
			state.arithB = state.value;
			state.practiceInputs = {};
			state.practiceChecked = false;
			state.selectedCol = null;
			renderArithmetic();
			announce(t().sentToOp("B", state.value));
		});

		document.getElementById("btn-send-result").addEventListener("click", () => {
			const calc = computeArithmetic();
			if (calc.isNegative || calc.result > MAX_16) return;
			if (calc.result > MAX_8 && state.bitWidth === 8) {
				state.bitWidth = 16;
				updateToolbarPressed();
			}
			const msg = t().sentResultUp(calc.result);
			applyValue(calc.result, msg, false);
			announce(msg);
		});

		// Operand inputs & steppers
		const wireOperand = (which, inputId, errId, incId, decId) => {
			const inp = document.getElementById(inputId);
			const err = document.getElementById(errId);
			const commit = () => {
				const parsed = parseInputForBase(inp.value, state.arithBase);
				const d = t();
				if (!parsed.ok) {
					const msg = parsed.reason === "empty" ? d.errEmpty
						: parsed.reason === "chars" ? d.errChars(state.arithBase)
						: d.errRange(MAX_16);
					setFieldError(inp, err, msg);
					announce(msg);
					return;
				}
				setFieldError(inp, err, "");
				if (which === "A") state.arithA = parsed.value;
				else state.arithB = parsed.value;
				state.practiceInputs = {};
				state.practiceChecked = false;
				state.selectedCol = null;
				renderArithmetic();
			};
			inp.addEventListener("keydown", (e) => {
				if (e.isComposing) return;
				if (e.key === "Enter") {
					e.preventDefault();
					commit();
				}
			});
			inp.addEventListener("blur", commit);
			document.getElementById(incId).addEventListener("click", () => {
				if (which === "A") state.arithA = Math.min(MAX_16, state.arithA + 1);
				else state.arithB = Math.min(MAX_16, state.arithB + 1);
				state.practiceInputs = {};
				state.practiceChecked = false;
				renderArithmetic();
			});
			document.getElementById(decId).addEventListener("click", () => {
				if (which === "A") state.arithA = Math.max(0, state.arithA - 1);
				else state.arithB = Math.max(0, state.arithB - 1);
				state.practiceInputs = {};
				state.practiceChecked = false;
				renderArithmetic();
			});
		};
		wireOperand("A", "arith-input-a", "arith-error-a", "btn-a-inc", "btn-a-dec");
		wireOperand("B", "arith-input-b", "arith-error-b", "btn-b-inc", "btn-b-dec");

		// Swap A and B
		document.getElementById("btn-swap-ab").addEventListener("click", () => {
			[state.arithA, state.arithB] = [state.arithB, state.arithA];
			state.practiceInputs = {};
			state.practiceChecked = false;
			state.selectedCol = null;
			renderArithmetic();
		});

		// Practice controls
		document.getElementById("btn-check-practice").addEventListener("click", () => {
			state.practiceChecked = true;
			renderArithmetic();
		});
		document.getElementById("btn-toggle-hint").addEventListener("click", () => {
			state.practiceHint = !state.practiceHint;
			renderArithmetic();
		});
		document.getElementById("btn-clear-practice").addEventListener("click", () => {
			state.practiceInputs = {};
			state.practiceChecked = false;
			renderArithmetic();
		});
	}

	function init() {
		applyStaticI18n();
		buildBaseRowsSkeleton();
		updateToolbarPressed();
		setObservation(t().observeAutoStart, false);
		renderBaseRows();
		renderWeights();
		renderArithmetic();
		wireEvents();
		scheduleAutoTimer();
	}

	init();
})();
