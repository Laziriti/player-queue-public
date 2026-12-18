// scripts/utils/math.ts
function e(e, t, n) {
	return Math.max(t, Math.min(e, n));
}
function t(e, t, n) {
	return e + (t - e) * n;
}
function n(t, n, r) {
	let i = e((r - t) / (n - t), 0, 1);
	return i * i * (3 - 2 * i);
}
export { t as n, n as r, e as t };
