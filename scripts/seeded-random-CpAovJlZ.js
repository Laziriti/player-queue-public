// scripts/utils/seeded-random.ts
function e(e) {
	let t = 0x811c9dc5;
	for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
	let n = t >>> 0;
	return () => {
		n = n + 0x6d2b79f5 | 0;
		let e = Math.imul(n ^ n >>> 15, 1 | n);
		return e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e, ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
export { e as t };
