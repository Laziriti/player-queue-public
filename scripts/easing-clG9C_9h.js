// scripts/visual-dialog/visual-effects/easing.ts
function e([e, t, n, r], i) {
	let a = i;
	for (let t = 0; t < 8; t++) {
		let t = 1 - a, r = 3 * e * t * t * a + 3 * n * t * a * a + a * a * a - i, o = 3 * e * t * t + 6 * (n - e) * t * a + 3 * (1 - n) * a * a;
		if (Math.abs(r) < 1e-5 || !o) break;
		a -= r / o;
	}
	a = a < 0 ? 0 : a > 1 ? 1 : a;
	let o = 1 - a;
	return 3 * t * o * o * a + 3 * r * o * a * a + a * a * a;
}
export { e as t };
