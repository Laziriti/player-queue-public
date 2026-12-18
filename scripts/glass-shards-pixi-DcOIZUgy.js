import { Buffer as e, BufferUsage as t, Geometry as n, Mesh as r } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
import { t as i } from "./seeded-random-CpAovJlZ.js";
import { t as a } from "./pixi-background-mesh-DasfvQEx.js";
import { t as o } from "./glass-surface-M26H0Cr-.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/glass/glass-shards-pixi.ts
var s = (e) => `#version 300 es
    ${e}
    in vec2 aPosition;
    in vec2 aCenter;
    in vec4 aMotion;
    in vec3 aSurface;
    uniform vec2 uSize;
    uniform float uTime;
    uniform float uStill;
    out vec2 vLocal;
    out vec3 vSurface;
    out float vOpacity;
    flat out vec3 vNormal;
    flat out float vSeed;
    flat out float vDistance;
    #ifdef GLASS_BACKGROUND
        out vec2 vPoint;
    #endif

    mat2 turn(float a) { return mat2(cos(a), sin(a), -sin(a), cos(a)); }

    void main() {
        float span = min(uSize.x, uSize.y);
        vec2 impact = uSize * 0.5;
        vSeed = aMotion.z;
        vLocal = (aPosition - aCenter) / span;
        vDistance = length(aCenter - impact) / span;
        #ifdef GLASS_BACKGROUND
            vPoint = aPosition;
            if (vSeed < -1.5) {
                vSurface = vec3(0.0);
                vNormal = vec3(0.0, 0.0, 1.0);
                vOpacity = 1.0;
                gl_Position = vec4(aPosition / uSize * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
                return;
            }
        #endif
        if (vSeed < 0.0) {
            vSurface = vec3(0.0);
            vNormal = vec3(0.0, 0.0, 1.0);
            vOpacity = 0.0;
            vec2 p = impact + (aPosition - impact) * mix(0.40, 1.0, clamp(uTime * 4.0, 0.0, 1.0));
            gl_Position = uTime < 0.28
                ? vec4(p / uSize * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0)
                : vec4(2.0, 2.0, 0.0, 1.0);
            return;
        }
        float phase = vSeed * 97.0;
        float age = max(0.0, uTime - vDistance * 0.22);
        float push = 1.0 - exp(-3.7 * age);
        float driftTime = mix(uTime, 0.0, uStill);
        float slow = driftTime * (0.49 + vSeed * 0.45) + phase;
        float roll = push * (sin(phase + 0.9) * 0.22 + sin(slow) * 0.061);
        float tilt = push * (cos(phase + 1.1) * 0.45 + cos(slow * 0.87) * 0.12);
        float yaw = push * (sin(phase * 0.79) * 0.56 + sin(slow * 1.12) * 0.10);
        vec3 p = vec3(aPosition - aCenter, 0.0);
        vec3 n = vec3(0.0, 0.0, 1.0);
        p.xy = turn(roll) * p.xy;
        p.yz = turn(tilt) * p.yz;
        p.xz = turn(yaw) * p.xz;
        n.yz = turn(tilt) * n.yz;
        n.xz = turn(yaw) * n.xz;

        vec2 sway = vec2(sin(slow * 0.81), cos(slow)) * span * 0.010 * (0.54 + vSeed);
        float scale = 1.0 / (1.0 - (p.z / span + aMotion.w * push) * 0.61);
        vec2 position = aCenter + p.xy * scale + (aMotion.xy + sway) * push;
        vNormal = n;
        vSurface = aSurface;
        vOpacity = smoothstep(0.035, 0.39, push);
        vec2 screen = position / uSize * vec2(2.0, -2.0) + vec2(-1.0, 1.0);
        #ifdef GLASS_BACKGROUND
            // Recover the original media coordinates through the tilted plane.
            gl_Position = vec4(screen / scale, 0.0, 1.0 / scale);
        #else
            gl_Position = vec4(screen, 0.0, 1.0);
        #endif
    }
`, c = (e) => `#version 300 es
    ${e}
    in vec2 vLocal;
    in vec3 vSurface;
    in float vOpacity;
    flat in vec3 vNormal;
    flat in float vSeed;
    flat in float vDistance;
    uniform float uTime;
    out vec4 color;
    #ifdef GLASS_BACKGROUND
        in vec2 vPoint;
        uniform sampler2D uTexture;
        uniform vec4 uCover;
        vec3 mediaColor() { return texture(uTexture, (vPoint - uCover.xy) * uCover.zw).rgb; }
    #endif

    void main() {
        #ifdef GLASS_BACKGROUND
            if (vSeed < -1.5) {
                float d = length(vLocal);
                float open = smoothstep(0.08, 0.48, uTime - d * 0.25);
                vec3 gap = mix(vec3(0.007, 0.011, 0.025), vec3(0.026, 0.042, 0.070), exp(-d * d * 7.0));
                color = vec4(mix(mediaColor(), gap, open), 1.0);
                return;
            }
        #endif
        if (vSeed < 0.0) {
            float d = length(vLocal) * 5.5;
            float flash = smoothstep(0.0, 0.032, uTime) * (1.0 - smoothstep(0.035, 0.28, uTime));
            float alpha = exp(-d * d * 5.0) * (1.0 - smoothstep(0.7, 1.0, d)) * flash * 0.85;
            color = vec4(vec3(0.73, 0.89, 1.0) * alpha, alpha);
            return;
        }
        // Two broad studio reflections and a fine chromatic line move with each facet's tilt.
        vec3 n = normalize(vNormal);
        float plane = dot(vLocal, vec2(0.48, -0.88)) + n.x * 0.34 + n.y * 0.22 + vSeed * 0.31;
        float soft = 1.0 - smoothstep(0.01, 0.14, abs(plane - 0.01));
        float blue = 1.0 - smoothstep(0.0, 0.075, abs(plane + 0.185));
        float spectral = 1.0 - smoothstep(0.002, 0.014, abs(plane - 0.103));
        float graze = 1.0 - n.z;
        float light = min(1.0, soft * 0.75 + blue * 0.42 + graze);
        vec3 ice = mix(vec3(0.32, 0.64, 0.75), vec3(0.59, 0.58, 0.90), vSeed);
        vec3 tint = mix(vec3(0.015, 0.047, 0.09), ice, light);
        tint = mix(tint, vec3(1.0, 0.77, 0.55), spectral * (0.22 + vSeed * 0.44));

        float bevel = vSurface.x;
        float cut = smoothstep(0.01, 0.70, bevel);
        float ridge = cut * (1.0 - smoothstep(0.86, 1.0, bevel));
        float edgeLight = vSurface.y * (0.44 + 0.46 * soft + 0.55 * spectral);
        float surge = exp(-22.0 * abs(vDistance - uTime * 1.65)) * (1.0 - smoothstep(0.18, 0.58, uTime)) * 0.63;
        vec3 silver = mix(ice, vec3(0.95, 0.98, 1.0), min(1.0, edgeLight + 0.28 + surge));
        vec3 edge = mix(vec3(0.043, 0.095, 0.14), silver, clamp(ridge + edgeLight * 0.23, 0.0, 1.0));
        #ifdef GLASS_BACKGROUND
            vec3 picture = mediaColor() * (0.83 + n.z * 0.17);
            tint = mix(picture + ice * (soft * 0.10 + blue * 0.035 + spectral * 0.065), edge, cut * 0.79);
            float alpha = 1.0;
        #else
            tint = mix(tint, edge, cut);
            float bodyAlpha = 0.18 + light * 0.22 + spectral * 0.08;
            float alpha = mix(bodyAlpha, 0.26 + ridge * (0.43 + 0.27 * edgeLight + surge), cut);
        #endif
        alpha = clamp(alpha, 0.0, 1.0) * vSurface.z * vOpacity;
        color = vec4(tint * alpha, alpha);
    }
`, l = (e, t, n) => ({
	x: e.x + Math.cos(t) * n,
	y: e.y + Math.sin(t) * n
}), u = (e, t) => Math.hypot(t.x - e.x, t.y - e.y), d = [
	-3.11,
	-2.76,
	-2.4,
	-1.91,
	-1.45,
	-1.1,
	-.57,
	-.08,
	.31,
	.84,
	1.27,
	1.81,
	2.2,
	2.65
], f = {
	small: {
		rays: 24,
		separation: .73,
		rings: [
			[
				.035,
				.075,
				.22
			],
			[
				.12,
				.19,
				.4
			],
			[
				.23,
				.32,
				.65
			],
			[
				.35,
				.44,
				.86
			]
		]
	},
	medium: {
		rays: 0,
		separation: 1,
		rings: [[
			.045,
			.113,
			1
		], [
			.2,
			.4,
			.72
		]]
	},
	large: {
		rays: 7,
		separation: 1.07,
		rings: [[
			.09,
			.17,
			.45
		]]
	}
};
function p(r, a, o = null) {
	let s = o !== null, { rays: c, separation: p, rings: m } = f[o ?? "medium"], h = i("scene-shattered-glass"), g = (e, t) => e + (t - e) * h(), _ = Math.min(r, a), v = {
		x: r * .5,
		y: a * .5
	}, y = [], b = [];
	function x(e, t, n) {
		let r = y.length / 11;
		for (let [r, i] of [
			[-1, -1],
			[1, -1],
			[1, 1],
			[-1, 1]
		]) y.push(v.x + r * e, v.y + i * t, v.x, v.y, 0, 0, n, 0, 0, 0, 0);
		b.push(r, r + 1, r + 2, r, r + 2, r + 3);
	}
	s && x(v.x, v.y, -2);
	function S(e, t) {
		let n = e.reduce((t, n) => ({
			x: t.x + n.x / e.length,
			y: t.y + n.y / e.length
		}), {
			x: 0,
			y: 0
		}), r = Math.atan2(n.y - v.y, n.x - v.x), i = _ * (t === "dust" ? g(.07, .22) : t === "core" ? g(.1, .21) : g(.026, .095)) * p, a = l(n, r + g(-.3, .3), i), o = [
			a.x - n.x,
			a.y - n.y,
			h(),
			g(-.14, .17)
		], s = e.map((t, n) => {
			let r = e[(n + 1) % e.length], i = Math.max(.001, u(t, r));
			return {
				x: (t.y - r.y) / i,
				y: (r.x - t.x) / i
			};
		}), c = Math.min(2.25, ...s.map((t, r) => Math.abs(t.x * (n.x - e[r].x) + t.y * (n.y - e[r].y)) * .62)), d = s.map((e, t) => {
			let n = s[(t + s.length - 1) % s.length], r = Math.max(.22, 1 + e.x * n.x + e.y * n.y);
			return {
				x: (e.x + n.x) / r,
				y: (e.y + n.y) / r
			};
		}), f = e.map((e, t) => ({
			x: e.x + d[t].x * c,
			y: e.y + d[t].y * c
		})), m = e.map((e, t) => ({
			x: e.x - d[t].x * 1.45,
			y: e.y - d[t].y * 1.45
		})), x = (e, t, r, i) => {
			let a = y.length / 11;
			return y.push(e.x, e.y, n.x, n.y, ...o, t, r, i), a;
		}, S = x(n, 0, 0, 1);
		for (let t = 0; t < e.length; t++) {
			let n = (t + 1) % e.length, r = e[t], i = e[n], a = i.x - r.x, o = i.y - r.y, s = Math.abs(a * .84 + o * .54) / Math.max(.001, Math.hypot(a, o)), c = x(f[t], 0, s, 1), l = x(f[n], 0, s, 1), u = x(r, .78, s, 1), d = x(i, .78, s, 1), p = x(m[t], 1, s, 0), h = x(m[n], 1, s, 0);
			b.push(S, c, l, c, u, l, l, u, d, u, p, d, d, p, h);
		}
	}
	let C = d;
	if (c) {
		let e = Math.PI * 2 / c;
		C = Array.from({ length: c }, (t, n) => -Math.PI + (n + g(.15, .79)) * e);
	}
	if (s) {
		let e = Math.atan2(a, r), t = [
			e - Math.PI,
			-e,
			e,
			Math.PI - e
		];
		C = [...C.filter((e) => t.every((t) => Math.abs(t - e) > .12)), ...t].sort((e, t) => e - t);
	}
	let w = C.map((e) => {
		let t = Math.abs(Math.cos(e)), n = Math.abs(Math.sin(e)), r = Math.min(v.x / t, v.y / n), i = m.map(([t, n, i], a) => {
			let s = o === "small" ? .047 : a === 0 ? .08 : .1;
			return l(v, e + g(-s, s), Math.min(r * i, _ * g(t, n)));
		}), a = s ? l(v, e, r) : l(v, e + g(-.035, .035), r * g(.88, 1.13));
		return [...i, a];
	});
	for (let e = 0; e < w.length; e++) {
		let t = w[e], n = w[(e + 1) % w.length];
		S([
			v,
			t[0],
			n[0]
		], "core");
		for (let r = 1; r < t.length; r++) {
			let i = t[r - 1], a = n[r - 1], s = t[r], c = n[r];
			(o === "large" ? e % 4 != 1 : (r + e) % 3 == 0) ? S([
				i,
				s,
				c,
				a
			], "pane") : e % 2 == 0 ? (S([
				i,
				s,
				c
			], "pane"), S([
				i,
				c,
				a
			], "pane")) : (S([
				i,
				s,
				a
			], "pane"), S([
				a,
				s,
				c
			], "pane"));
		}
	}
	for (let e = 0; e < 24; e++) {
		let e = g(0, Math.PI * 2), t = l(v, e, _ * g(.008, .12)), n = _ * g(.004, .019);
		S([
			l(t, e, n),
			l(t, e + 2.73, n * g(.56, .91)),
			l(t, e - 1.9, n * g(.18, .62))
		], "dust");
	}
	x(_ * .18, _ * .18, -1);
	let T = new e({
		data: new Float32Array(y),
		usage: t.VERTEX
	}), E = (e, t) => ({
		buffer: T,
		format: e,
		stride: 44,
		offset: t
	});
	return new n({
		attributes: {
			aPosition: E("float32x2", 0),
			aCenter: E("float32x2", 8),
			aMotion: E("float32x4", 16),
			aSurface: E("float32x3", 32)
		},
		indexBuffer: new Uint16Array(b)
	});
}
function m(e) {
	let t = e ? "#define GLASS_BACKGROUND" : "";
	return {
		vertex: s(t),
		fragment: c(t),
		name: e ? "vn-glass-background" : "vn-glass-shards",
		preferredFragmentPrecision: "highp"
	};
}
var h = class extends o {
	constructor() {
		super(m(!1), { uStill: {
			value: 0,
			type: "f32"
		} }, (e, t) => p(e, t));
	}
	setAppearance(e, t) {
		let n = +!!t;
		this.uniforms.uStill.value = n, this.values && (this.values.uStill = n);
	}
}, g = class extends a {
	layout;
	meshLayout;
	shardSize;
	async init(e, t, n) {
		await super.init(e, t, n, {
			...m(!0),
			uniforms: {
				uTime: {
					value: 0,
					type: "f32"
				},
				uStill: {
					value: 0,
					type: "f32"
				}
			}
		});
	}
	resize(e) {
		super.resize(e), this.layout = e, this.meshLayout = null;
	}
	render(e, t, n) {
		if (this.meshLayout !== this.layout || this.shardSize !== n) {
			let { width: e, height: t } = this.layout, i = p(e, t, n);
			this.clearGeometry(), this.stage.addChild(new r({
				geometry: i,
				shader: this.shader
			})), this.meshLayout = this.layout, this.shardSize = n;
		}
		this.uniforms.uTime = e, this.uniforms.uStill = +!!t, super.render();
	}
};
export { g as GlassBackgroundMesh, h as GlassShardsSurface };
