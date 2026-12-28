(() => {
	const select = document.getElementById("site-lang-select");
	if (!select) return;

	const LANG_KEY = "mc_remote_lang";
	const SUPPORTED_LANGS = new Set([
		"ja",
		"ja-Hira",
		"en",
		"it",
		"es",
		"fr",
		"de",
		"nl",
		"sv",
		"pt-BR",
		"hi",
		"zh-TW",
		"zh-CN",
	]);

	const persistLangPreference = (lang) => {
		if (!SUPPORTED_LANGS.has(lang)) return;
		try {
			localStorage.setItem(LANG_KEY, lang);
		} catch (_) {
			// Ignore storage errors (private browsing / restricted iframe)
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
	};

	const currentLang = select.dataset.currentLang || document.documentElement.lang || "ja";
	const resetSelection = () => {
		select.value = currentLang;
	};

	resetSelection();
	window.addEventListener("pageshow", resetSelection);

	select.addEventListener("change", () => {
		const option = select.selectedOptions[0];
		if (!option || option.disabled || select.value === currentLang) {
			resetSelection();
			return;
		}
		const targetLang = option.value;
		let target = option.dataset.href;
		if (!target) {
			resetSelection();
			return;
		}
		// Persist only on explicit user interaction (no auto-redirect on load).
		persistLangPreference(targetLang);
		if (location.protocol === "file:" && target.endsWith("/")) {
			target += "index.html";
		}
		if (option.dataset.keepHash === "true" && location.hash) {
			target += location.hash;
		}
		location.href = target;
	});
})();
