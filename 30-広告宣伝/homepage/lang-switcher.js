(() => {
	const select = document.getElementById("site-lang-select");
	if (!select) return;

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
		let target = option.dataset.href;
		if (!target) {
			resetSelection();
			return;
		}
		if (location.protocol === "file:" && target.endsWith("/")) {
			target += "index.html";
		}
		if (option.dataset.keepHash === "true" && location.hash) {
			target += location.hash;
		}
		location.href = target;
	});
})();
