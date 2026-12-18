// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/scene-layers/scene-layer-material.ts
var e = [
	"background-image",
	"background-color",
	"background-position",
	"background-size",
	"background-repeat",
	"background-origin",
	"background-clip",
	"background-blend-mode",
	"border-radius",
	"box-shadow",
	"color",
	"font",
	"letter-spacing",
	"text-align",
	"text-shadow",
	"white-space"
], t = "vn-fx-sample-paint";
function n(e, n) {
	if (e.classList.contains("vn-fx-sample-paint")) return n();
	e.classList.add(t);
	try {
		return n();
	} finally {
		e.classList.remove(t);
	}
}
var r = (e) => e.replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&apos;"
})[e]);
async function i(e, t, n, i, a, o = 0) {
	let s = Math.ceil((e + 2 * o) * a), c = Math.ceil((t + 2 * o) * a), l = Object.entries(n).map(([e, t]) => `${e}:${t}`).join(";"), u = `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${c}" viewBox="0 0 ${e + 2 * o} ${t + 2 * o}">
        <foreignObject x="0" y="0" width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml"
        style="position:absolute;left:${o}px;top:${o}px;width:${e}px;height:${t}px;${r(l)}">${r(i)}</div></foreignObject></svg>`, d = new Image();
	return d.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(u)}`, await d.decode(), d;
}
function a(e) {
	let t = [], n = 0, r = "", i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a];
		o === "\\" ? a++ : r ? o === r && (r = "") : o === "\"" || o === "'" ? r = o : o === "(" ? n++ : o === ")" ? n-- : o === "," && !n && (t.push(e.slice(i, a).trim()), i = a + 1);
	}
	return t.push(e.slice(i).trim()), t;
}
var o = /* @__PURE__ */ new Set(["vnHoloGrid", "vnVhsTrackNoise"]), s = (e = "0", t) => parseFloat(e) * (e.endsWith("%") ? t / 100 : 1), c = (e, t) => {
	let n = String(e).split(/,\s*/);
	return n[t % n.length];
};
function l(e, t, n, r) {
	let i = r.effect.getKeyframes(), o = e.backgroundSize.split(", ");
	return a(e.backgroundImage).flatMap((e, r) => {
		if (e === "none") return [];
		let [a, l = a] = o[r % o.length].split(" "), u = a === "auto" ? t : s(a, t), d = l === "auto" ? n : s(l, n), f = i.map((e) => {
			let [i, a] = e.backgroundPosition ? c(e.backgroundPosition, r).split(" ") : [c(e.backgroundPositionX, r), c(e.backgroundPositionY, r)];
			return {
				x: s(i, t - u),
				y: s(a, n - d),
				offset: e.computedOffset,
				easing: e.easing
			};
		}), p = Math.max(...f.map((e) => e.x)), m = Math.max(...f.map((e) => e.y));
		return [{
			width: t + p - Math.min(...f.map((e) => e.x)),
			height: n + m - Math.min(...f.map((e) => e.y)),
			paint: {
				"background-image": e,
				"background-size": `${u}px ${d}px`,
				"background-position": `${p}px ${m}px`
			},
			frames: f.map(({ x: e, y: t, offset: n, easing: r }) => ({
				translate: `${e - p}px ${t - m}px`,
				offset: n,
				easing: r
			}))
		}];
	});
}
function u(t, n, r, i) {
	let a = n.getPropertyValue("--vn-fx-text") ? getComputedStyle(t, "::before").content.slice(1, -1) : "", s = Object.fromEntries(e.map((e) => [e, n.getPropertyValue(e)]));
	if (a && (s["white-space"] = "nowrap"), s["background-image"] = s["background-image"].replace(/(-?[\d.]+)(vw|vh)\b/g, (e, t, n) => `${Number(t) * (n === "vw" ? window.innerWidth : window.innerHeight) / 100}px`), s["background-image"] === "none" && s["background-color"] === "rgba(0, 0, 0, 0)" && s["box-shadow"] === "none" && !a) return null;
	let c = n.animationName.split(", ").some((e) => o.has(e)) ? t.getAnimations().find((e) => e instanceof CSSAnimation && o.has(e.animationName)) : void 0, u = c ? l(n, r, i, c) : [];
	return u.length && (s["background-image"] = "none", s["background-position"] = "0% 0%", s["background-size"] = "auto"), {
		definition: {
			width: r,
			height: i,
			label: a,
			paint: s,
			patterns: u,
			padding: a ? 12 : 0
		},
		track: c
	};
}
export { t as i, n, u as r, i as t };
