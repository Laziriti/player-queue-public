import { Buffer as e, BufferUsage as t, Geometry as n, Mesh as r, Shader as i } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
import { i as a, r as o } from "./portrait-surface-DN2zhmwH.js";
import { t as s } from "./seeded-random-CpAovJlZ.js";
// scripts/visual-dialog/visual-effects/character-fx/glass-portrait-mesh.ts
var c = {
	default: {
		rays: 6,
		inner: [9, 5],
		outer: [24, 9],
		amplitude: 1
	},
	large: {
		rays: 4,
		inner: [12, 5],
		outer: [34, 10],
		amplitude: 1.3
	},
	fine: {
		rays: 10,
		inner: [6, 3],
		outer: [15, 6],
		amplitude: .75
	}
}, l = (e) => e * Math.PI / 180, u = (e) => [0, 1].map((t) => e.reduce((e, n) => e + n[t], 0) / e.length);
function d(r, i) {
	let a = s(`glass|${r}`), [o, d] = [40 + a() * 20, 24 + a() * 22], { rays: f, inner: p, outer: m, amplitude: h } = c[i] ?? c.default, g = (e, t) => Array.from({ length: f }, (n, r) => {
		let i = (r + (a() - .5) * t) * 2 * Math.PI / f;
		return [o + Math.cos(i) * e, d + Math.sin(i) * e * 1.6];
	}), _ = p[0] + a() * p[1], v = m[0] + a() * m[1], y = [
		g(_, .6),
		g(v, .5),
		g(160, .4)
	], b = [y[0]];
	for (let e = 0; e < 2; e++) for (let t = 0; t < f; t++) {
		let n = (t + 1) % f, [r, i, o, s] = [
			y[e][t],
			y[e][n],
			y[e + 1][n],
			y[e + 1][t]
		];
		e === 0 && a() < .35 ? b.push([
			r,
			i,
			o
		], [
			r,
			o,
			s
		]) : b.push([
			r,
			i,
			o,
			s
		]);
	}
	let x = b.map((e) => {
		let [t, n] = u(e), r = e.map(([e, r]) => {
			let i = Math.hypot(e - t, r - n), a = Math.max(0, 1 - .8 / i);
			return [t + (e - t) * a, n + (r - n) * a];
		}), i = u(r), [s, c] = i, f = (.6 + Math.min(1, Math.hypot(s - o, (c - d) / 1.6) / 60) * 1.8) * h, p = (e) => [
			(a() - .5) * .018 * f * e,
			(a() - .5) * .011 * f * e,
			l((a() - .5) * 11 * f),
			l((a() - .5) * 11 * f),
			l((a() - .5) * 2.6 * f)
		];
		return {
			inset: r,
			center: i,
			from: p(1),
			to: p(1.6),
			duration: 7 + a() * 7,
			delay: -a() * 12
		};
	}), S = [];
	for (let { inset: e, center: t, from: n, to: r, duration: i, delay: o } of x) {
		let s = a() < .7 ? [
			1,
			1,
			1,
			.03 + a() * .16
		] : [
			10 / 255,
			40 / 255,
			70 / 255,
			.04 + a() * .12
		];
		for (let a = 0; a < e.length; a++) {
			let c = e[a], l = e[(a + 1) % e.length], u = [...c, ...l].map((e) => e / 100);
			for (let [e, a] of [
				t,
				c,
				l
			]) S.push(e / 100, a / 100, t[0] / 100, t[1] / 100, ...u, ...n.slice(0, 4), ...r.slice(0, 4), n[4], r[4], i, o, ...s);
		}
	}
	let C = 24 * Float32Array.BYTES_PER_ELEMENT, w = new e({
		data: new Float32Array(S),
		usage: t.VERTEX
	}), T = (e, t) => ({
		buffer: w,
		format: e,
		stride: C,
		offset: t
	});
	return new n({ attributes: {
		aPosition: T("float32x2", 0),
		aCenter: T("float32x2", 8),
		aEdge: T("float32x4", 16),
		aFrom: T("float32x4", 32),
		aTo: T("float32x4", 48),
		aMotion: T("float32x4", 64),
		aTint: T("float32x4", 80)
	} });
}
var f = "#version 300 es\n    in vec2 aPosition;\n    in vec2 aCenter;\n    in vec4 aEdge;\n    in vec4 aFrom;\n    in vec4 aTo;\n    in vec4 aMotion; // start angle, end angle, duration, delay\n    in vec4 aTint;\n    uniform vec2 uSize;\n    uniform vec2 uSurface;\n    uniform float uPadding;\n    uniform float uWobbleTime;\n    uniform vec4 uPlacement;\n    out vec2 vPoint;\n    flat out vec4 vEdge;\n    flat out vec4 vTint;\n\n    vec2 rotate(vec2 point, float angle) {\n        float c = cos(angle), s = sin(angle);\n        return vec2(c * point.x - s * point.y, s * point.x + c * point.y);\n    }\n    void main() {\n        float phase = fract((uWobbleTime - aMotion.w) / aMotion.z);\n        float progress = uWobbleTime < 0.0 ? 0.0 : smoothstep(0.0, 1.0, 1.0 - abs(2.0 * phase - 1.0));\n        vec4 pose = mix(aFrom, aTo, progress);\n        vec2 center = aCenter * uSize;\n        vec3 point = vec3(aPosition * uSize - center, 0.0);\n        point.xy = rotate(point.xy, mix(aMotion.x, aMotion.y, progress));\n        point.xz = rotate(point.xz, -pose.w);\n        point.yz = rotate(point.yz, pose.z);\n        float w = 1.0 - point.z / 900.0;\n        vec2 offset = center + pose.xy * uSize + uPadding - 0.5 * uSurface;\n        vec2 clip = (point.xy + w * offset) * vec2(2.0, -2.0) / uSurface;\n        gl_Position = vec4(clip * uPlacement.xy + w * uPlacement.zw, 0.0, w);\n        vPoint = aPosition * uSize;\n        vEdge = aEdge * vec4(uSize, uSize);\n        vTint = aTint;\n    }\n", p = Math.tan(l(22)), m = `#version 300 es
    in vec2 vPoint;
    flat in vec4 vEdge;
    flat in vec4 vTint;
    uniform sampler2D uTexture;
    uniform vec2 uSize;
    uniform vec4 uImage;
    uniform float uGlint;
    uniform vec4 uAccent;
    uniform float uRim;
    uniform float uOpacity;
    out vec4 color;

    void main() {
        vec2 uv = (vPoint - uImage.xy) / uImage.zw;
        if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) discard;
        vec4 sampleColor = texture(uTexture, uv);
        float glintPosition = (vPoint.x + ${p} * (vPoint.y - uSize.y * 0.5)) / uSize.x;
        float glint = 0.6 * max(0.0, 1.0 - abs(glintPosition - 0.5 - uGlint) / 0.17);
        vec2 edgeDirection = normalize(vEdge.zw - vEdge.xy);
        float edgeDistance = abs(dot(vPoint - vEdge.xy, vec2(-edgeDirection.y, edgeDirection.x)));
        float rim = 0.6 * (1.0 - smoothstep(0.0, 0.9, edgeDistance));
        // Paint the gloss and rim at the sampled alpha, including translucent portrait edges.
        vec3 lit = mix(sampleColor.rgb, mix(vec3(1), uAccent.rgb, .55 * uAccent.a) * sampleColor.a, glint);
        lit = mix(lit, vTint.rgb * sampleColor.a, vTint.a);
        lit = mix(lit, mix(vec3(0.922, 0.973, 1.0), uAccent.rgb, uAccent.a) * sampleColor.a, min(1.0, rim * uRim));
        color = vec4(lit, sampleColor.a) * uOpacity;
    }
`, h = class {
	texture;
	shader;
	root;
	uniforms;
	wobbleStart;
	wasWobbling;
	glintVisible;
	constructor(e, t, n) {
		this.texture = new o(e), this.shader = i.from({
			gl: {
				vertex: f,
				fragment: m,
				name: "vn-portrait-glass",
				preferredFragmentPrecision: "highp"
			},
			resources: {
				uTexture: this.texture.source,
				glass: {
					uSize: {
						value: /* @__PURE__ */ new Float32Array(2),
						type: "vec2<f32>"
					},
					uSurface: {
						value: /* @__PURE__ */ new Float32Array(2),
						type: "vec2<f32>"
					},
					uImage: {
						value: /* @__PURE__ */ new Float32Array(4),
						type: "vec4<f32>"
					},
					uPadding: {
						value: 0,
						type: "f32"
					},
					uWobbleTime: {
						value: -1,
						type: "f32"
					},
					uAccent: {
						value: /* @__PURE__ */ new Float32Array(4),
						type: "vec4<f32>"
					},
					uRim: {
						value: 1,
						type: "f32"
					},
					uGlint: {
						value: -1.8,
						type: "f32"
					},
					...a()
				}
			}
		}), this.uniforms = this.shader.resources.glass.uniforms, this.root = new r({
			geometry: d(t, n),
			shader: this.shader
		});
	}
	resize(e) {
		let { width: t, height: n, padX: r } = e;
		this.texture.resize(e, this.uniforms.uImage), this.uniforms.uSize.set([t, n]), this.uniforms.uPadding = r;
	}
	padding(e, t) {
		let n = Math.ceil(Math.max(e, t) * .1);
		return [n, n];
	}
	update({ options: e, seconds: t, motion: n, active: r, transitioning: i, width: a, height: o, now: s, dirty: c }) {
		this.uniforms.uRim = e.amount, this.uniforms.uAccent.set(e.rgb ? [...e.rgb, e.strength] : [
			0,
			0,
			0,
			0
		]);
		let l = n && r && !i;
		l ? this.wobbleStart ??= s : this.wobbleStart = null;
		let u = n ? g(t, a, o) : {
			offset: -100,
			visible: !1
		}, d = c || l || this.wasWobbling || u.visible || this.glintVisible;
		return this.uniforms.uWobbleTime = l ? (s - this.wobbleStart) / 1e3 : -1, this.uniforms.uGlint = u.offset, this.wasWobbling = l, this.glintVisible = u.visible, d;
	}
	destroy() {
		this.root.geometry.destroy(!0), this.root.destroy(), this.shader.destroy(), this.texture.destroy();
	}
};
function g(e, t, n) {
	let r = e % 6, i = Math.min(1, r / 2.7), a = -1.8 + 3.6 * (i * i * (3 - 2 * i)), o = .67 + p * n / (2 * t);
	return {
		offset: a,
		visible: Math.abs(a) < o
	};
}
export { h as GlassPortraitMesh };
