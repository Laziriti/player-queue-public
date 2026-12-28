// scripts/visual-dialog/vn-library-keyboard.ts
var e = ".vn-bg-option, .vn-bg-recent-card, .vn-folder-item, .vn-preset-item, .vn-preset-card:not(.vn-sp-card), .vn-sp-card .vn-preset-card-launch";
function t(t, n, r) {
	let i = [...t.querySelectorAll(e)].filter((e) => e.getClientRects().length);
	if (!i.length) return;
	let a = n ? i.indexOf(n) : -1, o = n;
	if (a < 0 || !n) o = i.find((e) => e.matches(".selected, .vn-preset-selected")) ?? i[0];
	else if (r === "ArrowLeft" || r === "ArrowRight") o = i[a + (r === "ArrowLeft" ? -1 : 1)] ?? n;
	else {
		let e = n.getBoundingClientRect(), t = r === "ArrowDown" ? 1 : -1, a = 1e400, s = 1e400;
		for (let n of i) {
			let r = n.getBoundingClientRect(), i = (r.top - e.top) * t;
			if (i < 4 || i > a + 3) continue;
			let c = Math.abs(r.left + r.width / 2 - e.left - e.width / 2);
			(i < a - 3 || c < s) && (o = n, a = i, s = c);
		}
	}
	o?.focus({ preventScroll: !0 }), o?.scrollIntoView({
		block: "nearest",
		inline: "nearest"
	});
}
function n(n, r) {
	let i = /* @__PURE__ */ new Set();
	n.addEventListener("keydown", (r) => {
		if (r.isComposing || r.altKey || r.ctrlKey || r.metaKey) return;
		let a = r.target, o = n.querySelector(".vn-tab-panel.active:is([data-tab=background],[data-tab=presets]), .vn-preset-cards:has(.vn-sp-card)");
		if (!o || a.closest(".vn-preset-detail-panel, .vn-tag-picker, [popover]")) return;
		let s = o.querySelector(".vn-library-searchbox input"), c = a.closest(e), l = () => {
			i.add(r.key), r.preventDefault(), r.stopImmediatePropagation();
		};
		if (r.key === "Escape") {
			if (r.repeat && i.has(r.key)) return l();
			if (!s?.value || a !== s && a.matches("input, textarea, select, [contenteditable]")) return;
			l(), s.value = "", s.dispatchEvent(new Event("input", { bubbles: !0 })), s.focus();
		} else if (a === c && ["Enter", " "].includes(r.key)) l(), r.repeat || c.click();
		else if (r.key.startsWith("Arrow")) {
			if (a === s) {
				if (r.key === "ArrowLeft" || r.key === "ArrowRight") return;
			} else if (a.matches("input, textarea, select, [contenteditable]")) return;
			(c || o.contains(a) || a === n || a.matches(".vn-tab-btn.active")) && (l(), t(o, c, r.key));
		}
	}, {
		capture: !0,
		signal: r
	}), n.addEventListener("keyup", (e) => {
		i.delete(e.key) && e.stopImmediatePropagation();
	}, {
		capture: !0,
		signal: r
	});
}
export { n as t };
