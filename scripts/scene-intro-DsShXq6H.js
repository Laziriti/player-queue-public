import { t as e } from "./animation-readiness-lBpNrbgR.js";
// scripts/visual-dialog/visual-effects/scene-intro.ts
var t = /* @__PURE__ */ new WeakMap();
function n(e) {
	let n = { revealed: !1 };
	return t.set(e, n), e.classList.add("vn-intro-held"), () => {
		n.revealed = !0, t.get(e) === n && (t.delete(e), e.classList.remove("vn-intro-held"));
	};
}
function r(n, r = () => !0) {
	let i = t.get(n), a = e(() => (!i || i.revealed) && r());
	return (e) => a(e) / 1e3;
}
export { r as n, n as t };
