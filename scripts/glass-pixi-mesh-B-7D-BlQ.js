import { Buffer as e, BufferUsage as t, Geometry as n } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
import { t as r } from "./glass-surface-M26H0Cr-.js";
import { t as i } from "./seeded-random-CpAovJlZ.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/glass/glass-layout.ts
var a = Math.PI * 2, o = (e, t, n) => ({
	x: e.x + Math.cos(t) * n,
	y: e.y + Math.sin(t) * n
}), s = (e, t, n) => ({
	x: e.x + (t.x - e.x) * n,
	y: e.y + (t.y - e.y) * n
});
function c(e, t) {
	let n = i("scene-glass"), r = (e, t) => e + n() * (t - e), c = i("scene-glass-extension"), l = Math.min(e, t), u = {
		x: e * .36,
		y: t * .39
	}, d = [], f = [], p = [
		-3.04,
		-2.65,
		-2.02,
		-1.75,
		-1.15,
		-.39,
		-.14,
		.38,
		.91,
		1.43,
		1.86,
		2.58
	].map((i, a) => {
		let s = i + r(-.085, .085), f = Math.cos(s), p = Math.sin(s), m = Math.min(((f > 0 ? e : 0) - u.x) / f, ((p > 0 ? t : 0) - u.y) / p) * ([
			1,
			4,
			6,
			9
		].includes(a) ? r(1.03, 1.14) : r(.51, .9)), h = [
			r(.008, .024),
			r(.05, .095),
			r(.113, .184),
			r(.22, .305)
		], g = h.map((e) => o(u, s + r(-.08, .08), l * e)), _ = [u, ...g], v = [0, ...h], y = h.at(-1) * l, b = Math.max(y + l * .075, m), x = Math.min(28, Math.ceil((b - y) / (l * .105))), S = l * r(-.055, .055), C = l * r(-.048, .048);
		for (let e = 1; e <= x; e++) {
			let t = e / x, i = y + (b - y) * t, a = S * t + C * Math.sin(t * Math.PI), c = o(u, s + (a + l * r(-.026, .026)) / i, i), f = h.at(-1) + (1 - h.at(-1)) * t;
			if (e < x && (e === 1 || n() < .42)) {
				let e = s + (n() < .5 ? -1 : 1) * r(.26, .65), t = l * r(.038, .123), i = o(c, e, t * .53);
				d.push({
					points: [
						c,
						i,
						o(i, e + r(-.32, .32), t * .47)
					],
					growth: [
						f,
						f + t / l * .53,
						f + t / l
					],
					width: r(.7, 1.1),
					light: r(.65, .91),
					tip: 0
				});
			}
			_.push(c), v.push(f);
		}
		let w = _.at(-1), T = _.at(-2), E = Math.atan2(w.y - T.y, w.x - T.x);
		for (let e = 1; e <= 4; e++) {
			E += (c() - .5) * .55, w = o(w, E, l * (.065 + c() * .045));
			let t = 1 + e * .14;
			if (_.push(w), v.push(t), e % 2 == a % 2) {
				let e = E + (c() < .5 ? -1 : 1) * (.35 + c() * .45), n = o(w, e, l * .045);
				d.push({
					points: [
						w,
						n,
						o(n, e + .23, l * .049)
					],
					growth: [
						t,
						t + .085,
						t + .16
					],
					width: .87,
					light: .74,
					tip: 0
				});
			}
		}
		return d.push({
			points: _,
			growth: v,
			width: r(1.1, 2.2),
			light: r(.8, 1.23),
			tip: 0
		}), g;
	});
	for (let e = 0; e < p.length; e++) {
		let t = p[e], i = p[(e + 1) % p.length], a;
		for (let o = 0; o < t.length; o++) {
			let c = t[o], l = i[o], p = s(s(c, l, r(.32, .72)), u, r(-.19, .2));
			if (o === 3 && [
				0,
				2,
				4,
				7,
				8,
				11
			].includes(e)) {
				let e = s(p, l, r(.16, .67));
				d.push({
					points: [
						c,
						p,
						e
					],
					width: r(.6, 1.1),
					light: .72,
					tip: 0
				});
				continue;
			}
			let m = [
				c,
				p,
				l
			];
			d.push({
				points: m,
				width: r(.72, 1.44),
				light: r(.74, 1.25),
				tip: 1
			});
			let h = a ? [...m, ...a.toReversed()] : [u, ...m];
			if (f.push({
				points: h,
				light: r(.4, 1),
				cool: n() < .79,
				inner: o === 0
			}), o === 1 || o === 2 && e % 3 == 0) {
				let e = s(c, p, r(.35, .86)), t = s(a[1], s(c, i[o - 1], .65), r(.35, .78)), n = s(s(e, t, .51), l, r(.07, .31));
				d.push({
					points: [
						e,
						n,
						t
					],
					width: r(.52, .83),
					light: .98,
					tip: 0
				});
			}
			a = m;
		}
	}
	return {
		impact: u,
		span: l,
		cracks: d,
		faces: f,
		chips: Array.from({ length: 42 }, (e, t) => {
			let n = t < 9, i = r(0, a), s = o(u, i, l * r(.005, .025)), c = l * (n ? r(.01, .026) : r(.0018, .006)), d = [
				o(s, i, c),
				o(s, i + 2.55, c * r(.45, .88)),
				o(s, i - 1.93, c * r(.3, .82))
			], f = o(s, i, l * r(.09, .35));
			return {
				origin: s,
				shape: d,
				velocity: [f.x - s.x, f.y - s.y],
				spin: r(-6, 6),
				life: r(n ? .87 : .4, 1.3),
				light: r(n ? .66 : .34, .95),
				cool: t % 6 != 0
			};
		})
	};
}
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/glass/glass-pixi-mesh.ts
var l = "#version 300 es\n    in vec2 aPosition;\n    in vec4 aColor;\n    in vec2 aOrigin;\n    in vec4 aFlight;\n    in float aGrowth;\n    uniform vec2 uSize;\n    uniform vec3 uImpact;\n    uniform float uTime;\n    out vec4 vColor;\n    out float vGrowth;\n\n    void main() {\n        vec2 position = aPosition;\n        float alpha = aColor.a;\n        float life = aFlight.w;\n        if (life > 0.0) {\n            float age = clamp(uTime / life, 0.0, 1.0);\n            float spin = aFlight.z * age;\n            vec2 local = position - aOrigin;\n            position = aOrigin + mat2(cos(spin), sin(spin), -sin(spin), cos(spin)) * local;\n            position += aFlight.xy * age + vec2(0.0, uImpact.z * 0.16 * age * age);\n            alpha *= smoothstep(0.0, 0.08, age) * (1.0 - smoothstep(0.32, 1.0, age));\n            alpha *= 0.54 + 0.46 * abs(cos(spin + life * 9.0));\n        } else if (life < 0.0) {\n            alpha *= smoothstep(0.0, 0.035, uTime) * (1.0 - smoothstep(0.035, 0.22, uTime));\n        } else {\n            float reach = min(3.0, length(position - uImpact.xy) / uImpact.z);\n            alpha *= smoothstep(reach * 0.105, reach * 0.105 + 0.075, uTime);\n        }\n        vColor = vec4(aColor.rgb * alpha, alpha);\n        vGrowth = aGrowth;\n        gl_Position = vec4(position / uSize * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);\n    }\n", u = "#version 300 es\n    in vec4 vColor;\n    in float vGrowth;\n    uniform float uCrackReach;\n    out vec4 color;\n    void main() {\n        float tip = 1.0 - smoothstep(uCrackReach - 0.075, uCrackReach, vGrowth);\n        color = vColor * tip;\n    }\n";
function d(e, t) {
	let n = t.x - e.x, r = t.y - e.y, i = Math.hypot(n, r) || 1;
	return {
		x: -r / i,
		y: n / i
	};
}
function f(r, i, { uImpact: a }) {
	let { impact: o, span: s, cracks: l, faces: u, chips: f } = c(r, i), p = [], m = [], h = (e) => Math.hypot(e.x - o.x, e.y - o.y) / s, g = (e, t, n = 0, r = [
		0,
		0,
		0,
		0
	], i = o) => {
		let a = p.length / 13;
		return p.push(e.x, e.y, ...t, i.x, i.y, ...r, n), a;
	}, _ = Math.max(.65, Math.min(1.65, s / 720));
	for (let { points: e, light: t, cool: n, inner: r } of u) {
		let i = e.reduce((t, n) => ({
			x: t.x + n.x / e.length,
			y: t.y + n.y / e.length
		}), {
			x: 0,
			y: 0
		}), a = n ? [
			.57,
			.81,
			.97
		] : [
			.97,
			.78,
			.58
		], o = g(i, r ? [
			.017,
			.04,
			.065,
			.72
		] : [...a, .035 * t], h(i)), s = e.map((e, n) => {
			if (r && n === 0) return g(e, [
				.012,
				.028,
				.05,
				.83
			]);
			let i = (n % 3 == 1 ? .19 : .028) * t;
			return g(e, [...a, r ? .75 * t : i], h(e));
		});
		for (let e = 0; e < s.length; e++) m.push(o, s[e], s[(e + 1) % s.length]);
	}
	for (let { points: e, width: t, light: n, tip: r, growth: i } of l) {
		let a = e.slice(1).map((t, n) => d(e[n], t)), o = [
			[
				-4.2,
				[
					.36,
					.66,
					1
				],
				0
			],
			[
				-1.5,
				[
					.44,
					.73,
					1
				],
				.13
			],
			[
				-.83,
				[
					.17,
					.32,
					.5
				],
				.53
			],
			[
				-.34,
				[
					.02,
					.05,
					.09
				],
				.85
			],
			[
				.18,
				[
					.39,
					.61,
					.76
				],
				.54
			],
			[
				.6,
				[
					.9,
					.97,
					1
				],
				1
			],
			[
				1.04,
				[
					.59,
					.81,
					.98
				],
				.47
			],
			[
				1.6,
				[
					.47,
					.74,
					.98
				],
				.1
			],
			[
				3.8,
				[
					.36,
					.66,
					1
				],
				0
			]
		];
		e.forEach((s, c) => {
			let l = a[Math.max(0, c - 1)], u = a[Math.min(c, a.length - 1)], d = Math.max(.62, 1 + l.x * u.x + l.y * u.y), f = h(s), p = c === e.length - 1 ? r : 1, v = .53 + .47 * Math.exp(-4.2 * f), y = Math.max(.78, _ * t * v) * (.06 + .94 * p), b = .6 + .4 * Math.abs(u.x * .52 - u.y * .85), x = o.map(([e, t, r]) => {
				let a = e * y / d;
				return g({
					x: s.x + (l.x + u.x) * a,
					y: s.y + (l.y + u.y) * a
				}, [...t, Math.min(1, r * n * b * p)], i?.[c] ?? f);
			});
			if (c !== 0) for (let e = 1; e < x.length; e++) {
				let t = x[e - 1], n = x[e], r = x.length;
				m.push(t - r, n - r, t, t, n - r, n);
			}
		});
	}
	let v = g(o, [
		.89,
		.96,
		1,
		.84
	], 0, [
		0,
		0,
		0,
		-1
	]), y = Array.from({ length: 24 }, (e, t) => {
		let n = t / 24 * Math.PI * 2;
		return g({
			x: o.x + Math.cos(n) * s * .13,
			y: o.y + Math.sin(n) * s * .09
		}, [
			.43,
			.72,
			1,
			0
		], 0, [
			0,
			0,
			0,
			-1
		]);
	});
	y.forEach((e, t) => m.push(v, e, y[(t + 1) % y.length]));
	for (let { origin: e, shape: t, velocity: n, spin: r, life: i, light: a, cool: o } of f) {
		let s = [
			...n,
			r,
			i
		], c = o ? [
			.85,
			.96,
			1,
			a
		] : [
			1,
			.89,
			.71,
			a
		], l = g(e, [
			.28,
			.51,
			.72,
			a * .1
		], 0, s, e), u = t.map((t, n) => g(t, n === 2 ? [
			.43,
			.68,
			.84,
			a * .64
		] : c, 0, s, e));
		for (let e = 0; e < u.length; e++) m.push(l, u[e], u[(e + 1) % u.length]);
	}
	let b = new e({
		data: new Float32Array(p),
		usage: t.VERTEX
	}), x = (e, t) => ({
		buffer: b,
		format: e,
		stride: 52,
		offset: t
	});
	return a.set([
		o.x,
		o.y,
		s
	]), new n({
		attributes: {
			aPosition: x("float32x2", 0),
			aColor: x("float32x4", 8),
			aOrigin: x("float32x2", 24),
			aFlight: x("float32x4", 32),
			aGrowth: x("float32", 48)
		},
		indexBuffer: new Uint16Array(m)
	});
}
var p = class extends r {
	constructor() {
		super({
			vertex: l,
			fragment: u,
			name: "vn-glass-crack"
		}, {
			uImpact: {
				value: /* @__PURE__ */ new Float32Array(3),
				type: "vec3<f32>"
			},
			uCrackReach: {
				value: 1,
				type: "f32"
			}
		}, f);
	}
	setAppearance(e) {
		let t = e <= 50 ? .13 + .87 * e / 50 : 1 + .66 * (e - 50) / 50;
		this.uniforms.uCrackReach.value = t, this.values && (this.values.uCrackReach = t);
	}
};
export { p as GlassCrackSurface };
