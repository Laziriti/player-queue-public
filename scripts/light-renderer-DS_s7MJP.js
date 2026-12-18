import { WebGLRenderer as e } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/light-renderer.ts
var t = class t {
	#e;
	#t;
	#n = new AbortController();
	#r = "";
	static async create(n) {
		let r = new OffscreenCanvas(1, 1), i = r.getContext("webgl2", {
			alpha: !0,
			depth: !1,
			stencil: !0,
			antialias: !1
		});
		if (!i) throw Error("WebGL 2 unavailable for scene lights");
		let a = new e();
		try {
			if (await a.init({
				canvas: r,
				context: i,
				backgroundAlpha: 0,
				textureGCActive: !1
			}), i.isContextLost()) throw Error("Scene light context lost during setup");
			return new t(r, a, n);
		} catch (e) {
			throw a.gl ? a.destroy() : i.getExtension("WEBGL_lose_context")?.loseContext(), e;
		}
	}
	constructor(e, t, n) {
		this.#e = e, this.#t = t, e.addEventListener("webglcontextlost", n, { signal: this.#n.signal });
	}
	render(e, t, n, r, i, a, o) {
		let s = `${n},${r}`;
		if (s !== this.#r && (this.#t.resize(n, r), this.#r = s), e.render(this.#t, n, r, i, a, o), this.#t.gl.isContextLost()) throw Error("Scene light WebGL context lost");
		let c = this.#e.transferToImageBitmap();
		try {
			t.transferFromImageBitmap(c);
		} finally {
			c.close();
		}
	}
	destroy() {
		this.#n.abort(), this.#t.destroy();
	}
};
export { t as LightRenderer };
