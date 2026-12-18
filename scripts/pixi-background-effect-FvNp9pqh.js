import { E as e, O as t } from "./vn-scene-frame-CzrV4W8w.js";
import { n } from "./animation-readiness-lBpNrbgR.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/background/pixi-background-effect.ts
var r = /* @__PURE__ */ new WeakMap(), i = /* @__PURE__ */ new WeakMap();
async function a(e, t) {
	if (!e) return;
	await Promise.resolve();
	let r = i.get(e);
	r?.size && await n(Promise.allSettled(r.values()), {
		signal: t,
		timeout: 1500
	});
}
function o(e) {
	return e.match(/^url\("(.*)"\)$/s)?.[1]?.replace(/\\(["\\])/g, "$1");
}
function s(e, t, n) {
	let r = t instanceof HTMLVideoElement ? t.videoWidth : t?.naturalWidth, i = t instanceof HTMLVideoElement ? t.videoHeight : t?.naturalHeight;
	if (!n || !r || !i || !e.width || !e.height) return e;
	let a = Math.min(e.width / r, e.height / i);
	return {
		...e,
		width: Math.max(1, Math.round(r * a)),
		height: Math.max(1, Math.round(i * a)),
		contained: !0
	};
}
function c(e, t) {
	Object.assign(e.style, t.contained ? {
		inset: "0",
		margin: "auto",
		width: `${t.width}px`,
		height: `${t.height}px`
	} : {
		inset: "",
		margin: "",
		width: "",
		height: ""
	});
}
var l = class {
	load;
	canvasClass;
	measure;
	prepare;
	animate;
	mount;
	continuous;
	isAnimating;
	composeBackground;
	overlay;
	mutations;
	resize;
	#e = /* @__PURE__ */ new Map();
	#t = new AbortController();
	#n = null;
	#r = 0;
	constructor({ load: e, canvasClass: t, measure: n = (e, t) => ({
		width: t.clientWidth,
		height: t.clientHeight
	}), prepare: r, animate: i = (e, t) => e.render(t / 1e3), mount: a = (e, t) => t.appendChild(e), continuous: o = !0, isAnimating: s = () => !1, composeBackground: c = !1 }) {
		this.load = e, this.canvasClass = t, this.measure = n, this.prepare = r, this.animate = i, this.mount = a, this.continuous = o, this.isAnimating = s, this.composeBackground = c;
	}
	get signal() {
		return this.#t.signal;
	}
	get loading() {
		return [...this.#e.values()].some((e) => e.pending);
	}
	drawFor(e) {
		this.#r = performance.now() + e, this.#s();
	}
	refresh() {
		for (let e of this.#e.values()) e.layout = null;
		this.#i();
	}
	start(e) {
		this.overlay = e, this.mutations = new MutationObserver((t) => {
			t.some(({ target: t, type: n, attributeName: r }) => {
				if (!(t instanceof HTMLElement)) return !1;
				if (n === "childList") return t === e || t.matches?.(".vn-bg-layer, .vn-orbit-stage, .vn-frame-media");
				if (t === e) return r === "data-frame-contain";
				if (t.classList?.contains("vn-bg-video")) return !0;
				let i = this.#e.get(t);
				return i && i.backgroundImage !== t.style.backgroundImage;
			}) && this.#i();
		}), this.mutations.observe(e, {
			childList: !0,
			subtree: !0,
			attributes: !0,
			attributeFilter: [
				"style",
				"src",
				"data-frame-contain"
			]
		}), this.resize = new ResizeObserver(() => this.#i()), this.resize.observe(e), this.#i();
	}
	stop() {
		this.#t.abort(), this.mutations?.disconnect(), this.resize?.disconnect(), this.#n !== null && cancelAnimationFrame(this.#n);
		for (let e of this.#e.values()) this.#f(e);
		this.#e.clear();
	}
	#i() {
		let e = new Set(this.overlay.querySelectorAll(".vn-bg-layer"));
		for (let [t, n] of this.#e) e.has(t) || (this.resize.unobserve(t), this.#f(n), this.#e.delete(t));
		for (let t of e) {
			let e = t.querySelector(":scope > .vn-bg-video"), n = t.style.backgroundImage, r = e ? e.getAttribute("src") : o(n), a = this.#e.get(t);
			if (a && a.video === e && a.url === r || (a ? this.#f(a) : this.resize.observe(t), a = {
				layer: t,
				video: e,
				url: r,
				abort: new AbortController()
			}, this.#e.set(t, a)), a.backgroundImage = n, !r || a.abort.signal.aborted) continue;
			let s = this.#a(a), l = a.visible;
			if (a.visible = s.width > 0 && s.height > 0, !a.visible) continue;
			let u = window.devicePixelRatio, d = !a.layout || s.contained !== a.layout.contained || Object.keys(s).some((e) => s[e] !== a.layout?.[e]);
			if (d && (a.layout = s, a.data = this.prepare?.(s, t), a.start = performance.now()), !a.pending && !a.mesh) {
				let e = i.get(t) ?? /* @__PURE__ */ new Map();
				i.set(t, e), a.pending = !0;
				let n = this.#o(a);
				e.set(a, n), n.then(() => e.delete(a));
			} else a.mesh && (d || u !== a.dpr || !l) && this.#u(a, () => {
				a.mesh.resize(s, a.data), c(a.canvas, s), this.continuous || this.animate(a.mesh, performance.now(), a.start, a.data);
			});
			a.dpr = u;
		}
		this.#s();
	}
	#a({ layer: e, video: t, image: n }) {
		return s(this.measure(this.overlay, e), t ?? n, this.overlay.hasAttribute("data-frame-contain"));
	}
	async #o(i) {
		let { layer: a, video: o, url: s, abort: { signal: l } } = i, u = document.createElement("canvas");
		u.className = `vn-pixi-background ${this.canvasClass}`, u.setAttribute("aria-hidden", "true"), i.canvas = u;
		let d = null;
		if (s) try {
			let f = o;
			f || (f = i.image = new Image(), f.crossOrigin = "anonymous", f.src = s);
			let p = await n(Promise.all([this.load(), f instanceof HTMLVideoElement ? t(f, { signal: l }) : f.decode()]).then(([e]) => ({ Mesh: e }), (e) => ({ error: e })), {
				signal: l,
				timeout: 5e3
			});
			if (l.aborted || !a.isConnected) return;
			if (!p) throw Error("Background effect resources timed out");
			if ("error" in p) throw p.error;
			if (d = new p.Mesh(), await d.init(u, f, o ? "video" : e(s)), l.aborted || !a.isConnected) return;
			let m = this.#a(i);
			i.layout && (!m.contained || m.width === i.layout.width && m.height === i.layout.height && i.layout.contained) || (i.layout = m, i.data = this.prepare?.(m, a)), d.resize(i.layout, i.data), c(u, i.layout), i.start = performance.now(), this.animate(d, i.start, i.start, i.data), d.checkUpload(), u.addEventListener("webglcontextlost", () => this.#d(i, /* @__PURE__ */ Error("WebGL context lost")), { signal: l }), o?.addEventListener("error", () => this.#d(i, o.error), { signal: l }), this.mount(u, a, this.overlay), i.mesh = d, r.set(u, {
				mesh: d,
				composeBackground: this.composeBackground,
				redraw: (e = performance.now()) => {
					this.animate(i.mesh, e, i.start, i.data), this.#s();
				}
			}), d = null, i.mesh.watchVideo(() => {
				!this.continuous && i.visible && !i.mesh?.present && this.#u(i, () => this.animate(i.mesh, performance.now(), i.start, i.data));
			}), this.#s();
		} catch (e) {
			l.aborted || this.#d(i, e);
		} finally {
			d?.destroy(), i.pending = !1;
		}
	}
	#s() {
		this.#n === null && [...this.#e.values()].some((e) => this.#l(e)) && (this.#n = requestAnimationFrame(this.#c));
	}
	#c = (e) => {
		this.#n = null;
		for (let t of this.#e.values()) t.mesh && t.visible && !t.mesh?.present && this.#u(t, () => this.animate(t.mesh, e, t.start, t.data));
		this.#s();
	};
	#l(e) {
		return e.mesh && e.visible && !e.mesh?.present && (this.continuous || this.isAnimating() || this.#r >= performance.now() || e.video && !e.video.requestVideoFrameCallback);
	}
	#u(e, t) {
		try {
			t();
		} catch (t) {
			this.#d(e, t);
		}
	}
	#d(e, t) {
		console.error(`VN: Pixi background effect failed (${this.canvasClass})`, t), this.#f(e);
	}
	#f(e) {
		i.get(e.layer)?.delete(e), e.abort.abort(), e.canvas && r.delete(e.canvas), e.canvas?.remove(), e.mesh?.destroy(), e.mesh = null, e.image?.removeAttribute("src");
	}
};
export { c as a, o as i, r as n, a as o, s as r, l as t };
