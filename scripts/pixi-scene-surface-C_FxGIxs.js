import { t as e } from "./pixi-particle-surface-C0UEYx3R.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/scene-layers/pixi-scene-surface.ts
var t = class extends e {
	canvas;
	observer;
	width = 0;
	height = 0;
	dpr = 1;
	async mount(e, t, n, r, i = 1e400) {
		let a = this.canvas = document.createElement("canvas");
		if (a.className = `vn-pixi-background ${t}`, a.setAttribute("aria-hidden", "true"), await this.init(a, r), n.aborted || !e.isConnected) return !1;
		if (this.context.isContextLost()) throw Error("Scene surface WebGL context lost during startup");
		(e.querySelector(":scope > .vn-orbit-stage") ?? e).appendChild(a);
		let o = () => {
			this.width = e.clientWidth, this.height = e.clientHeight, this.dpr = Math.min(window.devicePixelRatio, i / Math.max(1, this.width, this.height)), this.resize(Math.round(this.width * this.dpr), Math.round(this.height * this.dpr));
		};
		return o(), this.observer = new ResizeObserver(o), this.observer.observe(e), !0;
	}
	destroy() {
		this.observer?.disconnect(), this.canvas?.remove(), super.destroy();
	}
};
export { t };
