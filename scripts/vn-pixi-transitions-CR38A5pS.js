import { CanvasSource as e, Container as t, Graphics as n, Mesh as r, RenderTarget as i, Shader as a } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
import { E as o, g as s, l as c, n as l, r as u, u as d } from "./vn-scene-frame-CzrV4W8w.js";
import { t as f } from "./scene-intro-DsShXq6H.js";
import { t as p } from "./easing-clG9C_9h.js";
import { t as m } from "./pixi-scene-surface-C_FxGIxs.js";
import { a as h, i as g, n as _, o as v, r as y } from "./pixi-background-effect-FvNp9pqh.js";
import { n as b, r as x, t as S } from "./pixi-background-quad-D86OKwCD.js";
import { n as C, t as w } from "./math-gmytRFiT.js";
import { t as T } from "./animation-readiness-lBpNrbgR.js";
// scripts/visual-dialog/visual-effects/vn-pixi-transitions.ts
var E = (e) => p([
	.25,
	.1,
	.25,
	1
], e), D = (e) => p([
	.65,
	0,
	.35,
	1
], e), O = 1280, k = .27, A = .82;
function j(e, t, n) {
	return t.aborted ? Promise.resolve() : new Promise((r, i) => {
		let a = T(), o, s = () => {
			cancelAnimationFrame(o), t.removeEventListener("abort", c), document.removeEventListener("visibilitychange", u);
		}, c = () => {
			s(), r();
		}, l = (t) => {
			let r = document.hidden || e <= 0 ? 1 : w(a(t) / e, 0, 1);
			try {
				n(r, t) === !1 || r === 1 ? c() : o = requestAnimationFrame(l);
			} catch (e) {
				s(), i(e);
			}
		}, u = () => {
			document.hidden && l(performance.now());
		};
		t.addEventListener("abort", c, { once: !0 }), document.addEventListener("visibilitychange", u), o = requestAnimationFrame(l), document.hidden && l(performance.now());
	});
}
var M = "#version 300 es\n    in vec2 vPoint;\n    uniform sampler2D uOutgoing;\n    uniform float uProgress;\n    uniform float uDirection;\n    out vec4 color;\n\n    vec3 streaks(sampler2D scene, vec2 p, float zoom, float stretch, float travel) {\n        if (stretch <= .001) return texture(scene, .5 + p / zoom).rgb;\n        float r = length(p);\n        vec2 ray = p / max(r, 0.0001);\n        float angle = atan(ray.y, ray.x + 0.0001);\n        float bend = stretch * uDirection * (.23 + .11 * sin(angle * 3.0 + travel - r * 6.0));\n        ray = mat2(cos(bend), sin(bend), -sin(bend), cos(bend)) * ray;\n\n        // Each ray pulls a band of actual background pixels out in depth.\n        float flow = .73 + .17 * sin(angle * 7.0 + travel) + .10 * sin(angle * 19.0 - travel * 1.6);\n        float depth = r / zoom + stretch * flow * (1.0 - exp(-r * 10.0)) * .22;\n        float smear = stretch * flow * smoothstep(0.0, .19, r) * .32;\n        vec3 sum = vec3(0.0);\n        for (int i = 0; i < 7; i++) {\n            float step = float(i) / 6.0;\n            vec2 uv = .5 + ray * max(0.0, depth + (step - .5) * smear);\n            sum += texture(scene, clamp(uv, .001, .999)).rgb;\n        }\n        return sum / 7.0;\n    }\n\n    void main() {\n        float t = uProgress;\n        vec2 p = vPoint - .5;\n        float dive = smoothstep(.13, .53, t);\n        float through = smoothstep(.39, .80, t);\n        float arrival = smoothstep(.44, .92, t);\n        float reach = mix(-.20, .93, arrival);\n        float distanceFromCenter = length(p * vec2(1.0, .92));\n        float reveal = 1.0 - smoothstep(reach - .15, reach + .19, distanceFromCenter);\n        float remaining = 1.0 - reveal;\n        if (remaining <= 0.0) {\n            color = vec4(0.0);\n            return;\n        }\n        vec3 from = streaks(uOutgoing, p, 1.0 + 4.4 * dive * dive + 2.0 * through, dive, 3.2 * dive + 3.6 * through);\n        // The transparent opening reveals the browser's live, styled destination.\n        color = vec4(from * remaining, remaining);\n    }\n";
function N(t, n, r, i, a, o = s) {
	let c = document.createElement("canvas"), l = Math.min(1, O / Math.max(i, a));
	c.width = Math.max(1, Math.round(i * l)), c.height = Math.max(1, Math.round(a * l));
	let d = c.getContext("2d"), f = [r ? getComputedStyle(r).filter : "none", u(o)].filter((e) => e !== "none").join(" ") || "none";
	if (t) {
		let e = t instanceof HTMLVideoElement ? t.videoWidth : t.naturalWidth, n = t instanceof HTMLVideoElement ? t.videoHeight : t.naturalHeight, r = (o.fit === "contain" ? Math.min : Math.max)(c.width / e, c.height / n) * o.scale / 100, i = e * r, a = n * r;
		d.fillStyle = o.matte, d.fillRect(0, 0, c.width, c.height), d.filter = f, d.drawImage(t, (c.width - i) / 2 + c.width * o.x / 100, (c.height - a) / 2 + c.height * o.y / 100, i, a), d.filter = "none";
	} else {
		let e = d.createRadialGradient(c.width * .5, c.height * .8, 0, c.width * .5, c.height * .8, Math.max(c.width, c.height) * .7);
		e.addColorStop(0, "#141828"), e.addColorStop(1, "#05050c"), d.fillStyle = e, d.fillRect(0, 0, c.width, c.height);
	}
	if (r) {
		let e = n.getBoundingClientRect(), t = c.width / e.width, i = c.height / e.height;
		for (let n of r.children) {
			if (!(n instanceof HTMLCanvasElement)) continue;
			let r = _.get(n);
			if (!r || r.mesh.context?.isContextLost()) continue;
			let a = n.getBoundingClientRect();
			a.width && a.height && (r.redraw(), d.filter = f, d.drawImage(n, (a.left - e.left) * t, (a.top - e.top) * i, a.width * t, a.height * i));
		}
		d.filter = "none";
	}
	if (t && n.querySelector(".vn-background-overlay")) {
		d.save(), d.scale(c.width / 2, c.height / 2);
		let e = d.createRadialGradient(1, 1, 0, 1, 1, Math.SQRT2);
		e.addColorStop(0, "rgba(0,0,0,0.35)"), e.addColorStop(1, "rgba(0,0,0,0.65)"), d.fillStyle = e, d.fillRect(0, 0, 2, 2), d.restore();
	}
	return new e({ resource: c });
}
async function P(e, t, n, i) {
	let o = e.querySelector(".vn-bg-layer"), s = o?.querySelector(".vn-bg-video"), u = await (async (e, t) => {
		if (t) {
			if (t.readyState < 2) throw Error("Background video has no decoded frame");
			return t;
		}
		if (!e || !d.isPreloadable(e)) return null;
		await d.ready(e);
		let n = d.decodedImage(e);
		if (!n) throw Error("Background image has no decoded frame");
		return n;
	})(g(o?.style.backgroundImage ?? ""), s);
	if (i.aborted || !e.isConnected) return;
	let f = new m(), p, h, _;
	try {
		if (!await f.mount(e, "vn-pixi-transition-cover vn-pixi-teleport", i, () => {}, O)) return;
		f.canvas.style.visibility = "hidden", p = N(u, e, o, f.width, f.height, l(e)), _ = b(), h = a.from({
			gl: {
				vertex: x,
				fragment: M,
				name: "vn-teleport",
				preferredFragmentPrecision: "highp"
			},
			resources: {
				uOutgoing: p,
				scene: {
					uSize: {
						value: new Float32Array([1, 1]),
						type: "vec2<f32>"
					},
					uProgress: {
						value: 0,
						type: "f32"
					},
					uDirection: {
						value: t.direction,
						type: "f32"
					}
				}
			}
		}), f.stage.addChild(new r({
			geometry: _,
			shader: h
		})), f.renderer.render({ container: f.stage });
		let s = f.context;
		if (s.getError() !== s.NO_ERROR || s.isContextLost()) throw Error("Teleport texture upload failed");
		let d = (e, t, n) => {
			let r = w((n - e) / (t - e), 0, 1);
			return r * r * (3 - 2 * r);
		};
		await c.teleport(e, f.canvas, n, i, (e, n, r) => j(t.bg, n, (t) => {
			if (s.isContextLost()) throw Error("Teleport WebGL context lost");
			t >= .65 && r?.(), e.setProperty("--vn-teleport-background-out", String(+(t < k))), e.setProperty("--vn-teleport-cast-out", String(1 - d(0, .2, t))), e.setProperty("--vn-teleport-cast-in", String(d(.83, 1, t))), e.setProperty("--vn-teleport-warp", String(d(.08, k, t) * (1 - d(A, .99, t)))), e.setProperty("--vn-teleport-arrival-scale", String(C(1.18, 1, d(.49, .88, t)))), h.resources.scene.uniforms.uProgress = t, f.renderer.render({ container: f.stage });
		}));
	} finally {
		f.destroy(), _?.destroy(!0), h?.destroy(), p?.destroy();
	}
}
var F = "#version 300 es\n    in vec2 vPoint;\n    uniform sampler2D uTexture;\n    uniform vec2 uSize;\n    uniform vec4 uCover;\n    uniform vec4 uLook;\n    uniform float uZoom;\n    uniform float uWipe;\n    uniform float uWipeDirection;\n    uniform float uFlipY;\n    out vec4 color;\n\n    vec4 photo(vec2 p) {\n        vec2 uv = (p - uCover.xy) * uCover.zw;\n        return texture(uTexture, vec2(uv.x, mix(uv.y, 1.0 - uv.y, uFlipY)));\n    }\n\n    void main() {\n        float wipeX = uWipeDirection < 0.0 ? uSize.x - vPoint.x : vPoint.x;\n        if (wipeX > uSize.x * uWipe) discard;\n        vec2 p = (vPoint - 0.5 * uSize) / uZoom + 0.5 * uSize;\n        vec4 source = photo(p);\n        if (uLook.y > 0.0) {\n            vec2 d = vec2(uLook.y * 1.41421356, 0.0);\n            source = source * 0.25 + (photo(p + d.xy) + photo(p - d.xy) + photo(p + d.yx) + photo(p - d.yx)) * 0.125\n                + (photo(p + d.xx) + photo(p - d.xx) + photo(p + vec2(d.x, -d.x)) + photo(p + vec2(-d.x, d.x))) * 0.0625;\n        }\n        vec3 rgb = mix(vec3(dot(source.rgb, vec3(0.213, 0.715, 0.072))), source.rgb, uLook.w);\n        color = vec4(min(rgb * uLook.z, vec3(source.a)), source.a) * uLook.x;\n    }\n";
function I(e, t, n) {
	let r = E(n), i = (e) => E(n < e ? n / e : (n - e) / (1 - e));
	if (t === "zoom") e.uZoom = C(1.15, 1, r), e.uLook.set([
		r,
		C(6, 0, r),
		1,
		1
	]);
	else if (t === "blur") {
		let t = i(.4);
		e.uLook.set(n < .4 ? [
			t,
			C(25, 8, t),
			C(1.3, 1.1, t),
			1
		] : [
			1,
			C(8, 0, t),
			C(1.1, 1, t),
			1
		]);
	} else if (t === "flash") {
		let t = i(.18);
		e.uLook.set(n < .18 ? [
			t,
			0,
			C(4, 3, t),
			C(0, .2, t)
		] : [
			1,
			0,
			C(3, 1, t),
			C(.2, 1, t)
		]);
	} else if (t === "black") {
		let t = i(.4);
		e.uLook.set(n < .4 ? [
			t,
			0,
			0,
			1
		] : [
			1,
			0,
			t,
			1
		]);
	} else t === "sweep" ? e.uWipe = D(n) : e.uLook[0] = r;
}
var L = (e) => ({
	uLook: {
		value: new Float32Array([
			1,
			0,
			1,
			1
		]),
		type: "vec4<f32>"
	},
	uZoom: {
		value: 1,
		type: "f32"
	},
	uWipe: {
		value: 1,
		type: "f32"
	},
	uWipeDirection: {
		value: 1,
		type: "f32"
	},
	uFlipY: {
		value: e,
		type: "f32"
	}
});
function R(e, t, n, r, i) {
	return a.from({
		gl: {
			vertex: x,
			fragment: F,
			name: e,
			preferredFragmentPrecision: "highp"
		},
		resources: {
			uTexture: t,
			scene: {
				uSize: {
					value: n,
					type: "vec2<f32>"
				},
				uCover: {
					value: r,
					type: "vec4<f32>"
				},
				...L(i)
			}
		}
	});
}
var z = class {
	surface;
	target;
	geometry;
	shader;
	stage;
	base;
	baseShader;
	uniforms;
	constructor(e) {
		this.surface = e;
		let { mesh: n } = e, { screen: { width: a, height: o }, resolution: s } = n.renderer;
		this.target = new i({
			width: a,
			height: o,
			resolution: s,
			depth: n.depth,
			colorTextures: 1
		}), this.geometry = b(), this.shader = R("vn-background-effect-transition", this.target.colorTexture, new Float32Array([a, o]), new Float32Array([
			0,
			0,
			1 / a,
			1 / o
		]), 1), this.uniforms = this.shader.resources.scene.uniforms, this.stage = new t(), this.stage.addChild(new r({
			geometry: this.geometry,
			shader: this.shader
		})), e.composeBackground && (this.baseShader = R("vn-background-effect-base", n.source, n.uniforms.uSize, n.uniforms.uCover, 0), this.base = new t(), this.base.addChild(new r({
			geometry: this.geometry,
			shader: this.baseShader
		}))), n.present = (e, t) => {
			let { width: n, height: r } = e.screen;
			(n !== this.target.width || r !== this.target.height || e.resolution !== this.target.resolution) && (this.target.resize(n, r, e.resolution), this.uniforms.uSize.set([n, r]), this.uniforms.uCover.set([
				0,
				0,
				1 / n,
				1 / r
			])), this.base && e.render({
				container: this.base,
				target: this.target,
				clearColor: [
					0,
					0,
					0,
					0
				]
			}), e.render({
				container: t,
				target: this.target,
				clear: !this.base,
				clearColor: [
					0,
					0,
					0,
					0
				]
			}), e.render({ container: this.stage });
		};
	}
	destroy() {
		this.surface.mesh.present = void 0, this.base?.destroy({ children: !0 }), this.baseShader?.destroy(), this.stage.destroy({ children: !0 }), this.geometry.destroy(!0), this.shader.destroy(), this.target.destroy();
	}
};
async function B(e, t, n, r, i, a, s, c = 1) {
	let l = n ? "video" : o(t), u = () => [...e.children].find((e) => e instanceof HTMLCanvasElement && e.matches(".vn-pixi-background:not(.vn-pixi-transition)"));
	if (l === "gif" || l === "apng" || /^data:image\/(?:gif|apng)[;,]/i.test(t)) return;
	let f = n ?? d.decodedImage(t);
	if (!f || n && n.readyState < 2) throw Error("Background media is not ready for a Pixi transition");
	let p = document.createElement("canvas");
	p.className = "vn-pixi-background vn-pixi-transition", p.setAttribute("aria-hidden", "true");
	let m = null, g, b = !1;
	p.addEventListener("webglcontextlost", () => {
		b = !0;
	});
	try {
		if (await v(e, a), a.aborted || (u() || (m = new S(), await m.init(p, f, l, {
			fragment: F,
			name: "vn-background-transition",
			uniforms: L(0)
		}), m.uniforms.uWipeDirection = c), a.aborted)) return;
		let t, n, o, d, x = !1;
		await j(i, a, (i, a) => {
			let l = e.clientWidth, v = e.clientHeight;
			if (!e.isConnected || !l || !v) return !1;
			let S = u();
			if (S) {
				let t = _.get(S);
				if (!t || g && g.surface !== t) return !1;
				let n = !g;
				return n && (g = new z(t), g.uniforms.uWipeDirection = c, p.remove(), m?.destroy(), m = null), I(g.uniforms, r, i), t.redraw(a), n && (t.mesh.checkUpload(), e.classList.add("vn-bg-pixi-transition"), e.style.visibility = "", s()), !0;
			}
			if (b) throw Error("Background transition WebGL context lost");
			if (!m) return !1;
			let C = !!e.closest("[data-frame-contain]");
			if (t !== l || n !== v || o !== window.devicePixelRatio || d !== C) {
				t = l, n = v, o = window.devicePixelRatio, d = C;
				let e = y({
					width: t,
					height: n
				}, f, d);
				m.resize(e), h(p, e);
			}
			return I(m.uniforms, r, i), m.render(), x || (m.checkUpload(), m.watchVideo(), e.append(p), e.classList.add("vn-bg-pixi-transition"), e.style.visibility = "", x = !0, s()), !0;
		});
	} finally {
		p.remove(), e.classList.remove("vn-bg-pixi-transition"), g?.destroy(), m?.destroy();
		let t = _.get(u());
		g && t === g.surface && !t.mesh.context?.isContextLost() && t.redraw();
	}
}
var V = "#version 300 es\n    in vec2 aPosition;\n    out float vX;\n    void main() {\n        vX = aPosition.x;\n        gl_Position = vec4(aPosition * 2.0 - 1.0, 0.0, 1.0);\n    }\n", H = "#version 300 es\n    in float vX;\n    uniform float uOffset;\n    uniform float uDirection;\n    out vec4 color;\n\n    void main() {\n        float x = (uDirection < 0.0 ? 1.0 - vX : vX) - uOffset;\n        float alpha = min(smoothstep(-0.12, 0.0, x), 1.0 - smoothstep(1.0, 1.12, x));\n        float glow = (1.0 - smoothstep(0.12, 0.23, max(-x, x - 1.0))) * 0.18 * (1.0 - alpha);\n        color = vec4(vec3(5, 6, 12) / 255.0 * alpha + vec3(136, 192, 208) / 255.0 * glow, alpha + glow);\n    }\n";
async function U(e, { type: t, direction: i = 1 }, o, s, c, l) {
	let u = new m(), d, h, g, _ = !1, v = !1, y = !1;
	try {
		if (!await u.mount(e, "vn-pixi-transition-cover", l, () => {
			v = !0;
		})) {
			if (l.aborted || !e.isConnected) return;
			throw Error("Curtain context lost");
		}
		let m;
		if (t === "sweep") d = b(), h = a.from({
			gl: {
				vertex: V,
				fragment: H,
				name: "vn-sweep-curtain",
				preferredFragmentPrecision: "highp"
			},
			resources: { curtain: {
				uOffset: {
					value: 0,
					type: "f32"
				},
				uDirection: {
					value: i,
					type: "f32"
				}
			} }
		}), u.stage.addChild(new r({
			geometry: d,
			shader: h
		})), m = (e, t) => {
			h.resources.curtain.uniforms.uOffset = (D(e) - Number(t)) * 1.24;
		};
		else {
			let e = t === "flash" ? 0xf6f8ff : 0, r = u.stage.addChild(new n().rect(0, 0, 1, 1).fill(e));
			m = (e, t) => {
				r.alpha = t ? p([
					.42,
					0,
					1,
					1
				], e) : 1 - p([
					0,
					0,
					.58,
					1
				], e), r.scale.set(u.canvas.width, u.canvas.height);
			};
		}
		let x = (e) => j(e ? o : s, l, (t) => {
			if (v) throw Error("Curtain WebGL context lost");
			!e && t >= .35 && g?.(), m(t, e), u.renderer.render({ container: u.stage });
		});
		if (await x(!0), l.aborted) return;
		_ = y = !0, g = f(e), l.addEventListener("abort", g, { once: !0 }), await c(), y = !1, await x(!1);
	} catch (e) {
		if (y) throw e;
		l.aborted || console.error("VN: Pixi curtain failed", e);
	} finally {
		g && (l.removeEventListener("abort", g), g()), u.destroy(), d?.destroy(!0), h?.destroy();
	}
	!_ && !l.aborted && e.isConnected && await c();
}
export { B as playPixiBackground, U as playPixiCover, P as playPixiTeleport };
