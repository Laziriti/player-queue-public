import { _ as e, c as t, g as n, h as r, m as i, s as a, u as o, v as s, y as c } from "./vn-overlays-CGDsCjV-.js";
import { t as l } from "./math-gmytRFiT.js";
// scripts/visual-dialog/overlay/vn-lights.ts
var u = ["back", "front"], d = [
	"mix",
	"add",
	"dark"
], f = [
	"none",
	"pulse",
	"flame",
	"wave",
	"chroma",
	"sweep",
	"mist",
	"rays"
], p = Object.freeze({
	x: [-50, 150],
	y: [-50, 150],
	width: [5, 300],
	rotation: [-180, 180],
	angle: [10, 360],
	intensity: [0, 100],
	softness: [0, 100],
	core: [0, 100],
	shade: [0, 100],
	flicker: [0, 100],
	speed: [0, 100],
	amount: [0, 100]
}), m = Object.freeze({
	x: 50,
	y: 30,
	width: 60,
	rotation: 0,
	angle: 360,
	color: "#ffe2a8",
	intensity: 60,
	softness: 70,
	core: 0,
	shade: 0,
	flicker: 0,
	layer: "back",
	mode: "mix",
	animation: "none",
	speed: 50,
	amount: 60,
	name: "",
	visible: !0,
	locked: !1
}), h = (e) => (t) => e.includes(t), g = {
	order: Number.isSafeInteger,
	shape: h(["radial", "cone"]),
	spread: n,
	layer: h(u),
	mode: h(d),
	animation: h(f),
	color: t,
	preset: (e) => s(e) && e.length <= 24,
	name: o,
	visible: r,
	locked: r,
	...Object.fromEntries(Object.keys(p).map((e) => [e, n]))
};
function _(t) {
	return e(t) && s(t.id) && t.id.length > 0 && t.id.length <= 40 && c(t, g);
}
var v = i(_), y = (e) => e.flicker > 0 || e.animation !== "none", b = (e, t) => {
	let [n, r] = p[e];
	return l(Math.round(Number(t) * 10) / 10, n, r);
};
function x(e) {
	let t = {
		...m,
		...Object.fromEntries(Object.entries(e).filter(([, e]) => e != null))
	};
	return e.angle == null && e.shape === "cone" && (t.angle = 2 * l(Math.round((e.spread ?? 40) * 10) / 10, 5, 90)), {
		id: e.id,
		...e.order == null ? {} : { order: e.order },
		...t.preset ? { preset: t.preset } : {},
		layer: t.layer,
		mode: t.mode,
		animation: t.animation,
		color: t.color.toLowerCase(),
		name: t.name.trim(),
		visible: t.visible,
		locked: t.locked,
		...Object.fromEntries(Object.keys(p).map((e) => [e, b(e, t[e])]))
	};
}
function S(e) {
	if (!v(e)) return [];
	let t = /* @__PURE__ */ new Set();
	return e.filter((e) => !t.has(e.id) && t.add(e.id)).slice(0, 25).map(x).sort(a);
}
export { d as a, S as c, p as i, m as n, y as o, u as r, v as s, f as t };
