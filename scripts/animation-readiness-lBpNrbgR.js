// scripts/visual-dialog/visual-effects/animation-readiness.ts
function e(e, { signal: t, timeout: n } = {}) {
	return new Promise((r) => {
		let i, a = (e) => {
			clearTimeout(i), t?.removeEventListener("abort", o), r(e);
		}, o = () => a(void 0);
		if (Promise.resolve(e).then(a, o), t?.aborted) return o();
		t?.addEventListener("abort", o, { once: !0 }), n != null && (i = setTimeout(o, n));
	});
}
function t(e = () => !0) {
	let t, n = 0;
	return (r) => t === void 0 && !e() ? 0 : (t !== void 0 && (n += Math.min(Math.max(0, r - t), 100)), t = Math.max(t ?? r, r), n);
}
export { e as n, t };
