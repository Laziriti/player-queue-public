import { t as e } from "./math-gmytRFiT.js";
// scripts/utils/validation.ts
function t(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === Object.prototype || t === null;
}
var n = (e) => typeof e == "string", r = (e) => typeof e == "boolean", i = (e) => Number.isFinite(e), a = (e) => (t) => Array.isArray(t) && t.every(e), o = (e) => (n) => t(n) && Object.values(n).every(e), s = (e, t) => Object.entries(t).every(([t, n]) => e[t] == null || n(e[t])), c = (e, t) => (e.order ?? 0) - (t.order ?? 0), l = ["back", "front"], u = [
	"normal",
	"multiply",
	"screen",
	"overlay",
	"soft-light"
], d = ["free", "cover"], f = 1e3, p = Object.freeze({
	x: [-50, 150],
	y: [-50, 150],
	width: [2, 300],
	rotation: [-180, 180],
	opacity: [0, 100],
	spin: [-180, 180],
	scrollSpeed: [0, 100],
	scrollAngle: [0, 360]
}), m = Object.freeze({
	x: 50,
	y: 50,
	width: 40,
	rotation: 0,
	opacity: 100,
	blend: "normal",
	layer: "front",
	fit: "free",
	flip: !1,
	name: "",
	visible: !0,
	locked: !1,
	spin: 0,
	scrollSpeed: 0,
	scrollAngle: 0
}), h = 500, g = (e) => n(e) && e.length > 0 && e.length <= h && !/^\s*(javascript|vbscript):/i.test(e), _ = (e) => (t) => e.includes(t), v = (e) => n(e) && e.length <= 80, y = (e) => n(e) && /^#[\da-f]{6}$/i.test(e), b = {
	order: Number.isSafeInteger,
	x: i,
	y: i,
	width: i,
	rotation: i,
	opacity: i,
	blend: _(u),
	layer: _(l),
	fit: _(d),
	flip: r,
	name: v,
	visible: r,
	locked: r,
	spin: i,
	scrollSpeed: i,
	scrollAngle: i
};
function x(e) {
	return t(e) && n(e.id) && e.id.length > 0 && e.id.length <= 40 && s(e, b) && (e.type === "text" ? n(e.text) && e.text.length <= 1e3 && (e.color == null || y(e.color)) : (e.type == null || e.type === "image") && g(e.src));
}
var S = a(x), C = (t, n) => {
	let [r, i] = p[t];
	return e(Math.round(Number(n) * 10) / 10, r, i);
};
function w(e) {
	let t = {
		...m,
		...Object.fromEntries(Object.entries(e).filter(([, e]) => e != null))
	}, n = t.type === "text";
	return {
		id: e.id,
		...e.order == null ? {} : { order: e.order },
		...n ? {
			type: "text",
			text: t.text,
			color: (t.color ?? "#ffffff").toLowerCase()
		} : { src: t.src },
		x: C("x", t.x),
		y: C("y", t.y),
		width: C("width", t.width),
		rotation: C("rotation", t.rotation),
		opacity: Math.round(C("opacity", t.opacity)),
		blend: t.blend,
		layer: t.layer,
		fit: n ? "free" : t.fit,
		flip: !n && t.flip,
		name: t.name.trim(),
		visible: t.visible,
		locked: t.locked,
		spin: n ? 0 : C("spin", t.spin),
		scrollSpeed: n ? 0 : C("scrollSpeed", t.scrollSpeed),
		scrollAngle: n ? 0 : C("scrollAngle", t.scrollAngle)
	};
}
function T(e) {
	if (!S(e)) return [];
	let t = /* @__PURE__ */ new Set();
	return e.filter((e) => !t.has(e.id) && t.add(e.id)).slice(0, 50).map(w).sort(c);
}
var E = (e) => (e ?? []).filter((e) => e.type !== "text").map((e) => e.src), D = (e) => `<div class="vn-overlays" data-layer="${e}"></div>`;
function O(e, t) {
	let n = e.style;
	n.setProperty("--ov-x", `${t.x}%`), n.setProperty("--ov-y", `${t.y}%`), n.setProperty("--ov-w", `${t.width}%`), n.setProperty("--ov-rot", `${t.rotation}deg`), n.setProperty("--ov-flip", t.flip ? "-1" : "1"), n.setProperty("--ov-opacity", String(t.opacity / 100)), n.setProperty("--ov-blend", t.blend), e.dataset.fit = t.fit, e.classList.toggle("vn-overlay-hidden", !t.visible), e.classList.toggle("vn-position-locked", t.locked);
}
function k(e, t) {
	let n = e.firstElementChild, r = n.firstElementChild, i = r.firstElementChild;
	i.getAttribute("src") !== t.src && (i.onload = () => {
		i.naturalWidth && n.style.setProperty("--ov-ratio", String(i.naturalHeight / i.naturalWidth));
	}, i.setAttribute("src", t.src), r.replaceChildren(i)), t.scrollSpeed && r.childElementCount === 1 ? r.append(i.cloneNode(), i.cloneNode(), i.cloneNode()) : !t.scrollSpeed && r.childElementCount > 1 && r.replaceChildren(i);
	let a = t.flip ? -1 : 1;
	n.style.animationDuration = t.spin ? `${360 / Math.abs(t.spin)}s` : "", n.style.animationDirection = t.spin * a < 0 ? "reverse" : "normal", n.classList.toggle("vn-overlay-spinning", !!t.spin && t.fit === "free");
	let o = t.scrollAngle * Math.PI / 180, s = t.scrollSpeed * Math.cos(o) * a, c = t.scrollSpeed * Math.sin(o);
	for (let [e, t] of [["x", s], ["y", c]]) {
		let n = Math.abs(t) > 1e-6;
		r.style.setProperty(`--ov-time-${e}`, n ? `${100 / Math.abs(t)}s` : "0s"), r.style.setProperty(`--ov-dir-${e}`, t > 0 ? "reverse" : "normal");
	}
	n.classList.toggle("vn-overlay-scrolling", !!t.scrollSpeed);
}
function A(e, t) {
	let n = e.type === "text", r = document.createElement("div");
	return r.className = "vn-overlay-item", n ? (r.classList.add("vn-overlay-text"), r.append(document.createElement("span"))) : r.innerHTML = "<div class=\"vn-overlay-frame\"><div class=\"vn-overlay-tiles\"><img alt=\"\" draggable=\"false\"></div></div>", r.dataset.overlayId = e.id, t && e.visible && (r.classList.add("vn-overlay-in"), r.addEventListener("animationend", () => r.classList.remove("vn-overlay-in"), { once: !0 })), r;
}
function j(e, t) {
	if (!t) {
		e.remove();
		return;
	}
	if (e.classList.contains("vn-overlay-out")) return;
	e.classList.remove("vn-overlay-in"), e.classList.add("vn-overlay-out");
	let n = () => {
		e.classList.contains("vn-overlay-out") && e.remove();
	};
	e.addEventListener("animationend", n, { once: !0 }), setTimeout(n, 700);
}
function M(e, t, { fade: n = !0 } = {}) {
	if (!e) return;
	let r = Object.fromEntries(l.map((t) => [t, e.querySelector(`.vn-overlays[data-layer="${t}"]`)])), i = new Map([...e.querySelectorAll(".vn-overlay-item")].map((e) => [e.dataset.overlayId, e])), a = /* @__PURE__ */ new Map();
	for (let e of T(t)) {
		if (!r[e.layer]) continue;
		let t = i.get(e.id), o = e.type === "text";
		if (t && t.classList.contains("vn-overlay-text") !== o && (t.remove(), t = void 0), t ? t.classList.contains("vn-overlay-out") && t.classList.remove("vn-overlay-out") : t = A(e, n), o) {
			let n = t.firstElementChild;
			n.textContent !== e.text && (n.textContent = e.text), t.style.color = e.color;
		} else k(t, e);
		O(t, e), t.dataset.order = String(e.order ?? 0), a.set(e.id, {
			el: t,
			layer: e.layer
		});
	}
	for (let [e, t] of i) a.has(e) || j(t, n);
	for (let e of l) {
		let t = r[e];
		if (!t) continue;
		let n = t.firstElementChild;
		for (let { el: r, layer: i } of a.values()) if (i === e) {
			for (; n && !n.matches(".vn-overlay-item:not(.vn-overlay-out)");) n = n.nextElementSibling;
			n === r ? n = n.nextElementSibling : t.insertBefore(r, n);
		}
	}
}
export { t as _, p as a, o as b, y as c, T as d, D as f, i as g, r as h, l as i, S as l, a as m, u as n, M as o, E as p, d as r, c as s, f as t, v as u, n as v, s as y };
