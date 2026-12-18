import { Container as e, ImageSource as t, Sprite as n, Texture as r, WebGLRenderer as i } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
import { i as a, n as o, r as s, t as c } from "./scene-layer-material-Cw3h6k-S.js";
var l = ".vn-fx-tint, .vn-fx-rays, .vn-fx-edges, .vn-fx-flash, .vn-fx-scan, .vn-fx-bloom, .vn-vignette, .vn-ground-fog, .vn-ambient-light, .vn-fx-grain, .vn-fx-before, .vn-fx-after, .vn-background-overlay, .vn-bo-leaving", u = "vn-fx-pixi-painted", d = /* @__PURE__ */ new Set([a, u]), f = (e) => (e ?? "").split(/\s+/).filter((e) => e && !d.has(e)).join(" "), p = class {
	#e = /* @__PURE__ */ new Map();
	overlay;
	surface;
	renderer;
	maxBitmapEdge = 0;
	mutations;
	resize;
	size;
	#t = new AbortController();
	#n = null;
	async start(e) {
		let t = this.#t.signal;
		this.overlay = e;
		let n = this.surface = new OffscreenCanvas(1, 1), r = n.getContext("webgl2", {
			alpha: !0,
			depth: !1,
			stencil: !0,
			antialias: !1
		});
		if (!r) throw Error("WebGL 2 unavailable for scene layers");
		let a = new i();
		try {
			await a.init({
				canvas: n,
				context: r,
				backgroundAlpha: 0,
				textureGCActive: !1
			});
		} catch (e) {
			throw a.gl && a.destroy(), r.getExtension("WEBGL_lose_context")?.loseContext(), e;
		}
		if (t.aborted || !e.isConnected || r.isContextLost()) {
			if (a.destroy(), !t.aborted && e.isConnected) throw Error("Scene layers WebGL context lost during startup");
		} else this.renderer = a, this.maxBitmapEdge = Math.min(r.getParameter(r.MAX_TEXTURE_SIZE), r.getParameter(r.MAX_RENDERBUFFER_SIZE), ...r.getParameter(r.MAX_VIEWPORT_DIMS)), n.addEventListener("webglcontextlost", () => {
			console.error("VN: Pixi scene layers WebGL context lost"), this.stop();
		}, { signal: t }), this.mutations = new MutationObserver((t) => {
			t.some(({ target: t, type: n, attributeName: r, oldValue: i }) => !(t instanceof HTMLElement) || t !== e && (n !== "attributes" || !this.#e.has(t)) ? !1 : r !== "class" || f(i) !== f(t.className)) && this.refresh();
		}), this.mutations.observe(e, {
			attributeOldValue: !0,
			attributeFilter: ["class", "style"],
			childList: !0,
			subtree: !0
		}), this.resize = new ResizeObserver(() => this.refresh()), this.resize.observe(e), window.addEventListener("resize", () => this.refresh(), { signal: t }), this.refresh();
	}
	refresh() {
		this.renderer && this.#n === null && (this.#n = requestAnimationFrame(() => {
			if (this.#n = null, !this.overlay.isConnected) this.stop();
			else try {
				this.#r();
			} catch (e) {
				console.error("VN: Pixi scene layers failed", e), this.stop();
			}
		}));
	}
	#r() {
		let e = new Set(this.overlay.querySelectorAll(l));
		for (let [t, n] of this.#e) e.has(t) || (this.#s(n), this.#e.delete(t));
		let t = o(this.overlay, () => [...e].flatMap((e) => {
			let t = e.offsetWidth, n = e.offsetHeight;
			return !t || !n ? [] : [[e, s(e, getComputedStyle(e), t, n)]];
		}));
		for (let [e, n] of t) {
			let t = this.#e.get(e);
			t || (t = { element: e }, this.#e.set(e, t));
			let r = window.devicePixelRatio, i = n && JSON.stringify([n.definition, r]);
			t.key === i && t.track === n?.track ? this.#a(t) : (t.key = i, t.track = n?.track, n ? this.#i(t, n, r) : this.#s(t));
		}
	}
	async #i(e, t, n) {
		let { definition: { width: r, height: i, paint: a, label: o, padding: s, patterns: l }, track: d } = t, f = Math.max(r + 2 * s, i + 2 * s, ...l.map((e) => Math.max(e.width, e.height)));
		if (Math.ceil(f * n) > this.maxBitmapEdge) {
			this.#s(e);
			return;
		}
		let p = e.request = {};
		try {
			let [t, ...f] = await Promise.all([c(r, i, a, o, n, s), ...l.map((e) => c(e.width, e.height, e.paint, "", n))]);
			if (e.request !== p || !this.renderer || !e.element.isConnected) return;
			this.#s(e), e.request = p, e.canvas = this.#o(t, r + 2 * s, i + 2 * s, n, s);
			let m = [e.canvas];
			if (l.length && d?.effect) {
				let t = e.motion = document.createElement("div");
				t.className = "vn-fx-pixi-motion", t.setAttribute("aria-hidden", "true"), m.push(t), e.animations = [];
				for (let r = l.length - 1; r >= 0; r--) {
					let i = l[r], a = this.#o(f[r], i.width, i.height, n);
					t.appendChild(a);
					let o = new Animation(new KeyframeEffect(a, i.frames, d.effect.getTiming()), d.timeline);
					e.animations.push(o);
				}
				this.#a(e);
			}
			e.element.prepend(...m), e.element.classList.add(u);
		} catch (t) {
			if (e.request !== p) return;
			console.error("VN: Pixi scene material failed", t), this.#s(e);
		}
	}
	#a(e) {
		if (!e.animations || !e.track) return;
		let { track: t } = e, n = t.playState === "paused";
		if (e.paused !== n) {
			e.paused = n;
			for (let r of e.animations) n ? (r.pause(), r.currentTime = t.currentTime ?? 0) : t.startTime === null ? (r.currentTime = t.currentTime, r.play()) : r.startTime = t.startTime;
		}
	}
	#o(i, a, o, s, c = 0) {
		if (!this.renderer || !this.surface) throw Error("Scene renderer unavailable");
		let l = `${a},${o},${s}`;
		l !== this.size && (this.renderer.resize(a, o, s), this.size = l);
		let u = document.createElement("canvas");
		u.setAttribute("aria-hidden", "true"), u.className = "vn-fx-pixi-layer", u.width = this.surface.width, u.height = this.surface.height, u.style.cssText = `top:${-c}px;left:${-c}px;width:${a}px;height:${o}px`;
		let d = u.getContext("bitmaprenderer");
		if (!d) throw Error("Bitmap renderer unavailable");
		let f = new e(), p = new r({ source: new t({
			resource: i,
			resolution: s
		}) });
		f.addChild(new n(p));
		try {
			this.renderer.render({
				container: f,
				clear: !0
			});
			let e = this.renderer.gl;
			if (e.getError() !== e.NO_ERROR || e.isContextLost()) throw Error("Scene layer could not render");
			let t = this.surface.transferToImageBitmap();
			try {
				d.transferFromImageBitmap(t);
			} finally {
				t.close();
			}
			return u;
		} finally {
			f.destroy({ children: !0 }), p.destroy(!0);
		}
	}
	#s(e) {
		e.request = null, e.canvas?.remove(), e.motion?.remove();
		for (let t of e.animations ?? []) t.cancel();
		e.canvas = e.motion = e.animations = null, e.paused = void 0, e.element.classList.remove(u);
	}
	stop() {
		this.#t.abort(), this.mutations?.disconnect(), this.resize?.disconnect(), this.#n !== null && cancelAnimationFrame(this.#n), this.#n = null;
		for (let e of this.#e.values()) this.#s(e);
		this.#e.clear(), this.renderer?.destroy(), this.renderer = null, this.surface = null;
	}
};
export { p as PixiSceneLayers };
