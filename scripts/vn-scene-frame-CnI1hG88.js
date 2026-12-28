import { t as e } from "./math-gmytRFiT.js";
import { _ as t, g as n, p as r } from "./vn-overlays-CGDsCjV-.js";
import { n as i } from "./animation-readiness-lBpNrbgR.js";
import { t as a } from "./scene-intro-DsShXq6H.js";
// scripts/visual-dialog/media/vn-media-utils.ts
var o = Object.freeze([
	"jpg",
	"jpeg",
	"png",
	"webp",
	"gif"
]), s = Object.freeze([
	"mp4",
	"webm",
	"ogg",
	"ogv",
	"mov",
	"m4v"
]);
function c(e) {
	if (typeof e != "string") return "";
	let t = (e.startsWith("blob:") && e.includes("#") ? e.slice(e.indexOf("#") + 1).split("?", 1)[0] : e.split(/[?#]/, 1)[0]).split("/").pop(), n = t.lastIndexOf(".");
	return n < 0 ? "" : t.slice(n + 1).toLowerCase();
}
function l(e) {
	return s.includes(c(e));
}
function u(e) {
	let t = Object.assign(document.createElement("video"), {
		className: "vn-bg-video",
		src: e,
		autoplay: !0,
		loop: !0,
		muted: !0,
		playsInline: !0
	});
	return t.setAttribute("playsinline", ""), t.setAttribute("disablepictureinpicture", ""), t;
}
async function d(e, { signal: t, timeoutMs: n } = {}) {
	if (t?.throwIfAborted(), e.error) throw e.error;
	if (!(e.readyState >= 2)) return new Promise((r, i) => {
		let a = new AbortController(), o = { signal: a.signal }, s, c = (e, t) => {
			clearTimeout(s), a.abort(), e(t);
		};
		e.addEventListener("loadeddata", () => c(r), o), e.addEventListener("error", () => c(i, e.error), o), t?.addEventListener("abort", () => c(i, t.reason), o), n != null && (s = setTimeout(() => c(i, new DOMException("Video frame timed out", "TimeoutError")), n));
	});
}
function f(e) {
	e.pause(), e.removeAttribute("src"), e.load();
}
// scripts/visual-dialog/scene/vn-frame-settings.ts
var p = {
	brightness: {
		initial: 100,
		min: 25,
		max: 175,
		unit: "%"
	},
	contrast: {
		initial: 100,
		min: 25,
		max: 175,
		unit: "%"
	},
	saturation: {
		initial: 100,
		min: 0,
		max: 200,
		unit: "%"
	},
	temperature: {
		initial: 0,
		min: -100,
		max: 100
	}
}, m = {
	color: {
		...p,
		tintColor: {
			initial: "#ffffff",
			color: !0
		},
		tintStrength: {
			initial: 0,
			min: 0,
			max: 100,
			unit: "%"
		}
	},
	framing: {
		fit: {
			initial: "cover",
			choices: ["cover", "contain"]
		},
		scale: {
			initial: 100,
			min: 50,
			max: 200,
			unit: "%"
		},
		x: {
			initial: 0,
			min: -50,
			max: 50,
			unit: "%"
		},
		y: {
			initial: 0,
			min: -50,
			max: 50,
			unit: "%"
		},
		matte: {
			initial: "#000000",
			color: !0
		},
		bars: {
			initial: 0,
			min: 0,
			max: 15,
			unit: "%"
		}
	},
	camera: {
		zoom: {
			initial: "inherit",
			choices: [
				"inherit",
				"off",
				"on"
			]
		},
		drift: {
			initial: "inherit",
			choices: [
				"inherit",
				"off",
				"left",
				"right"
			]
		},
		shake: {
			initial: 0,
			min: 0,
			max: 100,
			unit: "%"
		}
	},
	focus: { blur: {
		initial: 0,
		min: 0,
		max: 16,
		unit: "px"
	} }
}, h = (e) => Object.freeze(Object.fromEntries(Object.entries(e).map(([e, { initial: t }]) => [e, t]))), g = {
	...m.color,
	...m.framing,
	...m.camera,
	...m.focus
}, _ = h(g), v = {
	backgroundOverlay: "vn.bg.overlay",
	vignette: "vn.bg.vignette",
	groundFog: "vn.bg.groundFog"
};
function y(e) {
	return t(e) && Object.entries(e).every(([e, t]) => {
		if (!Object.hasOwn(g, e)) return !1;
		let { choices: r, color: i } = g[e];
		return r ? typeof t == "string" && r.includes(t) : i ? typeof t == "string" && /^#[\da-f]{6}$/i.test(t) : n(t);
	});
}
function b(t) {
	return Object.fromEntries(Object.entries(g).map(([n, { min: r, max: i, initial: a }]) => {
		let o = t?.[n] ?? a;
		return [n, r == null ? o : e(Math.round(Number(o)), r, i)];
	}));
}
// scripts/visual-dialog/scene/vn-id-utils.ts
var x = "icons/svg/mystery-man.svg";
function S(e) {
	let t = e.indexOf("#");
	return t === -1 ? e : e.slice(0, t);
}
function C(e) {
	return e.startsWith("actor-") ? e.slice(6) : null;
}
function w(e) {
	return `actor-${e}`;
}
function T(e, t = {}) {
	try {
		let n = C(e);
		if (n) {
			let r = game.actors.get(n);
			return r ? r.img || r.prototypeToken?.texture?.src || "icons/svg/mystery-man.svg" : t[e] || "icons/svg/mystery-man.svg";
		}
		return (canvas?.tokens?.get(e))?.actor?.img || t[e] || "icons/svg/mystery-man.svg";
	} catch {
		return t[e] || "icons/svg/mystery-man.svg";
	}
}
// scripts/visual-dialog/media/vn-preload.ts
var E = 80, D = 2, O = class {
	static _cache = /* @__PURE__ */ new Map();
	static _pending = /* @__PURE__ */ new Map();
	static _queue = [];
	static _running = !1;
	static _failed = /* @__PURE__ */ new Set();
	static progress() {
		return {
			pending: this._pending.size + this._queue.length,
			failed: this._failed.size
		};
	}
	static resetScene() {
		this._queue.length = 0;
		for (let e of this._pending.values()) e.cancel();
		this._failed.clear();
	}
	static isPreloadable(e) {
		return typeof e == "string" && !!e && e !== "none" && e !== "icons/svg/mystery-man.svg" && !l(e);
	}
	static stepUrls(e, t = 0) {
		let n = [...e.keys()], i = [...n.slice(t), ...n.slice(0, t)], a = /* @__PURE__ */ new Set();
		for (let t of i) {
			let n = e[t];
			n.background && a.add(n.background);
			for (let e of r(n.overlays)) a.add(e);
			for (let e of [
				...n.leftIds ?? [],
				...n.centerIds ?? [],
				...n.rightIds ?? []
			]) {
				let t = T(S(e), n.portraitImages ?? {});
				t === "icons/svg/mystery-man.svg" && (t = n.portraitImages?.[e]), a.add(t);
			}
		}
		return [...a].filter((e) => this.isPreloadable(e));
	}
	static load(e) {
		if (this._cache.has(e)) return Promise.resolve();
		let t = this._pending.get(e);
		if (t) return t.promise;
		let n = new Image();
		n.decoding = "async";
		let r, i = new Promise((e) => {
			r = e;
		}), a = (t) => {
			this._pending.get(e)?.img === n && (this._pending.delete(e), n.onload = n.onerror = null, t === "loaded" ? (this._failed.delete(e), this._cache.set(e, n), this._cache.size > E && this._cache.delete(this._cache.keys().next().value)) : t === "failed" ? this._failed.add(e) : n.removeAttribute("src"), r());
		};
		return this._pending.set(e, {
			img: n,
			promise: i,
			cancel: () => a("cancelled")
		}), n.onload = async () => {
			try {
				await n.decode?.();
			} catch {}
			a("loaded");
		}, n.onerror = () => a("failed"), n.src = e, i;
	}
	static ready(e, t = 1500, n) {
		return n?.aborted || !this.isPreloadable(e) ? Promise.resolve() : i(this.load(e), {
			signal: n,
			timeout: t
		});
	}
	static readyOverlays(e, t) {
		let n = new Set(r(e).filter((e) => this.isPreloadable(e)));
		return n.size ? Promise.all([...n].map((e) => this.ready(e, void 0, t))) : null;
	}
	static decodedImage(e) {
		let t = this._cache.get(e) ?? this._pending.get(e)?.img;
		return t?.complete && t.naturalWidth > 0 ? t : null;
	}
	static enqueue(e) {
		for (let t of e) this.isPreloadable(t) && !this._cache.has(t) && !this._pending.has(t) && !this._queue.includes(t) && this._queue.push(t);
		this._pump();
	}
	static async _pump() {
		if (!this._running) {
			this._running = !0;
			try {
				for (; this._queue.length;) await Promise.all(this._queue.splice(0, D).map((e) => this.load(e))), await new Promise((e) => setTimeout(e, 40));
			} finally {
				this._running = !1;
			}
		}
	}
};
// scripts/visual-dialog/visual-effects/vn-stage-transition.ts
function k() {
	let e = [];
	return {
		set(t, n, r) {
			e.push([
				t,
				n,
				t.style.getPropertyValue(n),
				t.style.getPropertyPriority(n)
			]), t.style.setProperty(n, r);
		},
		restore() {
			for (let [t, n, r, i] of e) r ? t.style.setProperty(n, r, i) : t.style.removeProperty(n);
		}
	};
}
function A(e, t) {
	let n = e.getAnimations({ subtree: !0 }).flatMap((e) => {
		if (!(e instanceof CSSAnimation) || e.currentTime === null || !(e.effect instanceof KeyframeEffect)) return [];
		let { target: t, pseudoElement: n } = e.effect;
		return [{
			target: t,
			pseudoElement: n,
			name: e.animationName,
			time: e.currentTime
		}];
	});
	if (t(), n.length) for (let t of e.getAnimations({ subtree: !0 })) {
		if (!(t instanceof CSSAnimation) || !(t.effect instanceof KeyframeEffect)) continue;
		let { target: e, pseudoElement: r } = t.effect, i = n.findIndex((n) => n.target === e && n.pseudoElement === r && n.name === t.animationName);
		i < 0 || (t.currentTime = n[i].time, n.splice(i, 1));
	}
}
var j = class {
	static _active = /* @__PURE__ */ new WeakMap();
	static STAGE = ".vn-bg-layer, .vn-frame-media, .vn-frame-bars, .vn-frame-filters, .vn-background-overlay, .vn-bo-leaving, .vn-side, .vn-caption, .vn-vignette, .vn-ambient-light, .vn-particles, .vn-particles-canvas, .vn-ground-fog, .vn-pixi-background, .vn-overlays, .vn-tv-frame, [class^=\"vn-fx-\"]";
	static cancel(e) {
		this._active.get(e)?.cancel();
	}
	static async run(e, t, n) {
		if (!e?.isConnected) return;
		if (this.cancel(e), e.classList.contains("minimized") || !document.startViewTransition) return n();
		let r = document.createElement("div");
		r.className = "vn-orbit-stage";
		let i = t.type !== "orbit", o = i ? {
			dissolve: "vnLookDissolve",
			zoom: "vnLookZoom",
			blur: "vnLookBlur"
		}[t.type] : "vnOrbitIn";
		r.classList.toggle("vn-look-stage", i);
		let s = () => {
			let t = [...e.querySelectorAll(":scope > *")].filter((e) => e !== r && e.matches(this.STAGE));
			t.length && A(e, () => r.append(...t));
		};
		e.prepend(r), s();
		let c = new MutationObserver(s);
		c.observe(e, { childList: !0 });
		let l = document.documentElement, { set: u, restore: d } = k(), f = !1, p = !1, m, h, g = 0, _ = () => {
			p || (p = !0, cancelAnimationFrame(g), h?.(), c.disconnect(), A(e, () => r.replaceWith(...r.childNodes)), d(), l.classList.remove("vn-orbit-active", "vn-look-active"), this._active.get(e) === v && this._active.delete(e));
		}, v = { cancel: () => {
			f = !0, m?.skipTransition(), _();
		} };
		this._active.set(e, v);
		let y = async () => {
			e.isConnected && (f || (h = a(e)), await n(), f || s());
		};
		try {
			u(l, "view-transition-name", "none"), u(l, "--vn-orbit-ms", `${t.bg}ms`), u(l, "--vn-orbit-direction", String(-t.direction)), i && (u(l, "--vn-look-in", o), l.classList.add("vn-look-active")), u(r, "view-transition-name", "vn-orbit-stage"), [...e.querySelectorAll(":scope > *")].filter((e) => e !== r && !e.hidden).forEach((e, t) => u(e, "view-transition-name", `vn-orbit-ui-${t}`)), l.classList.add("vn-orbit-active"), m = document.startViewTransition(y), m.ready.then(() => {
				if (p) return;
				let e = document.getAnimations().find((e) => "animationName" in e && e.animationName === o), t = () => {
					(e?.effect?.getComputedTiming().progress ?? 1) >= (i ? .32 : .6) ? h?.() : g = requestAnimationFrame(t);
				};
				t();
			}, (e) => {
				f || console.warn("VN: Stage transition skipped:", e.message);
			}), await m.updateCallbackDone, await m.finished;
		} finally {
			_();
		}
	}
	static async teleport(e, t, n, r, i) {
		let o = document.documentElement, { set: s, restore: c } = k(), l = new AbortController(), u, d, f = !1, p = () => {
			f || (f = !0, d?.(), l.abort(), u?.skipTransition(), t.remove(), c(), o.classList.remove("vn-teleport-capture"), e.classList.remove("vn-teleporting", "vn-teleport-destination"));
		};
		r.addEventListener("abort", p, { once: !0 });
		try {
			s(o, "view-transition-name", "none"), s(o, "--vn-teleport-background-out", "1"), s(o, "--vn-teleport-cast-out", "1"), s(o, "--vn-teleport-cast-in", "0"), s(o, "--vn-teleport-warp", "0"), s(o, "--vn-teleport-arrival-scale", "1.18"), s(e, "view-transition-name", "vn-teleport-scene"), [...e.querySelectorAll(":scope > *")].forEach((e, n) => {
				e.matches(".vn-side, .vn-caption") ? (s(e, "view-transition-name", `vn-teleport-cast-${n}`), s(e, "view-transition-class", "vn-teleport-cast")) : e !== t && !e.matches(this.STAGE) && s(e, "view-transition-name", `vn-teleport-ui-${n}`);
			}), o.classList.add("vn-teleport-capture"), u = document.startViewTransition(async () => {
				!r.aborted && e.isConnected && (d = a(e), e.classList.add("vn-teleport-destination"), await n(), r.aborted || (e.querySelector(".vn-caption")?.classList.remove("vn-caption--in"), s(t, "view-transition-name", "vn-teleport-warp"), t.style.visibility = ""));
			});
			try {
				await u.ready;
			} catch {
				await u.updateCallbackDone;
				return;
			}
			if (r.aborted) return;
			u.finished.then(p, p), e.classList.add("vn-teleporting"), await i(o.style, l.signal, d);
		} finally {
			r.removeEventListener("abort", p), p();
		}
	}
}, M = [
	.2126,
	.7152,
	.0722
];
function N(e, t) {
	if (!t) return "";
	let n = t / 100, r = `<svg xmlns="http://www.w3.org/2000/svg"><filter id="tint" color-interpolation-filters="sRGB"><feColorMatrix values="${[
		1,
		3,
		5
	].flatMap((t, r) => {
		let i = parseInt(e.slice(t, t + 2), 16) / 255;
		return [
			...M.map((e, t) => n * e * i + (t === r ? 1 - n : 0)),
			0,
			0
		];
	}).join(" ")} 0 0 0 1 0"/></filter></svg>`;
	return `url("data:image/svg+xml,${encodeURIComponent(r)}#tint")`;
}
// scripts/visual-dialog/visual-effects/vn-color-correction.ts
function P({ brightness: e = 100, contrast: t = 100, saturation: n = 100 }, r = "") {
	let i = r ? [r] : [];
	return e !== 100 && i.push(`brightness(${e}%)`), t !== 100 && i.push(`contrast(${t}%)`), n !== 100 && i.push(`saturate(${n}%)`), i;
}
function F(e) {
	return [1 + e * .002, 1 - e * .002];
}
function I(e) {
	if (!e) return "";
	let [t, n] = F(e), r = `<svg xmlns="http://www.w3.org/2000/svg"><filter id="temperature" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="linear" slope="${t}"/><feFuncB type="linear" slope="${n}"/></feComponentTransfer></filter></svg>`;
	return `url("data:image/svg+xml,${encodeURIComponent(r)}#temperature")`;
}
// scripts/visual-dialog/scene/vn-scene-frame.ts
var L = /* @__PURE__ */ new WeakMap();
function R(e) {
	return L.get(e) ?? _;
}
function z(e, t = "") {
	let { tintColor: n, tintStrength: r, blur: i } = e, a = P(e, t);
	return r && a.push(N(n, r)), i && a.push(`blur(${i}px)`), a.join(" ") || "none";
}
function B() {
	return "<div class=\"vn-frame-media\" aria-hidden=\"true\"><div class=\"vn-bg-layer\"></div></div>\n        <div class=\"vn-frame-bars\" aria-hidden=\"true\"></div>\n        <svg class=\"vn-frame-filters\" width=\"0\" height=\"0\" aria-hidden=\"true\">\n            <filter id=\"vn-frame-temperature\" color-interpolation-filters=\"sRGB\">\n                <feComponentTransfer><feFuncR type=\"linear\"/><feFuncB type=\"linear\"/></feComponentTransfer>\n            </filter>\n        </svg>";
}
function V(e, t = _) {
	if (!e) return;
	L.set(e, t);
	let { temperature: n, fit: r, scale: i, x: a, y: o, matte: s, bars: c, shake: l } = t, u = e.style;
	if (n) {
		let [t, r] = F(n);
		e.querySelector("feFuncR")?.setAttribute("slope", String(t)), e.querySelector("feFuncB")?.setAttribute("slope", String(r));
	}
	let d = z(t, n ? "url(#vn-frame-temperature)" : "");
	u.setProperty("--vn-frame-grade", d), u.setProperty("--vn-frame-scale", i === 100 ? "none" : String(i / 100)), u.setProperty("--vn-frame-x", `${a}%`), u.setProperty("--vn-frame-y", `${o}%`), u.setProperty("--vn-frame-matte", s), u.setProperty("--vn-frame-bars", `${c}vh`);
	let f = l * .065 + 47.5 * (l / 100) ** 2.5;
	u.setProperty("--vn-frame-shake", `${f}px`), u.setProperty("--vn-frame-overscan", `${Math.max(15, Math.ceil(f) + 3)}px`), e.classList.toggle("vn-frame-rumble", l > 0), e.classList.toggle("vn-frame-offset", a !== 0 || o !== 0), e.toggleAttribute("data-frame-contain", r === "contain");
}
function H(e) {
	if (!e || matchMedia("(prefers-reduced-motion: reduce)").matches || e.matches(".vn-lite, .minimized, .vn-closing")) return;
	e.getAnimations().find((e) => e.id === "vn-frame-impact")?.cancel(), e.classList.add("vn-frame-impact");
	let t = e.animate([
		{
			"--vn-impact-x": "0px",
			"--vn-impact-y": "0px"
		},
		{
			"--vn-impact-x": "-10px",
			"--vn-impact-y": "6px",
			offset: .12
		},
		{
			"--vn-impact-x": "8px",
			"--vn-impact-y": "-4px",
			offset: .26
		},
		{
			"--vn-impact-x": "-5px",
			"--vn-impact-y": "-2px",
			offset: .43
		},
		{
			"--vn-impact-x": "4px",
			"--vn-impact-y": "2px",
			offset: .6
		},
		{
			"--vn-impact-x": "0px",
			"--vn-impact-y": "0px"
		}
	], 450);
	t.id = "vn-frame-impact", t.onfinish = () => e.classList.remove("vn-frame-impact");
}
export { s as C, f as D, c as E, d as O, o as S, l as T, _, H as a, y as b, N as c, x as d, C as f, p as g, w as h, B as i, j as l, S as m, R as n, P as o, T as p, z as r, I as s, V as t, O as u, m as v, u as w, b as x, v as y };
