import { CanvasSource as e, ColorMatrixFilter as t, Container as n, FillGradient as r, Graphics as i, Mesh as a, MeshGeometry as o, Shader as s, Sprite as c, Texture as l } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
import { i as u } from "./config-B8AgLP9H.js";
import { t as d } from "./seeded-random-CpAovJlZ.js";
import { i as f, r as p } from "./portrait-surface-DN2zhmwH.js";
// scripts/visual-dialog/visual-effects/crack-geometry.ts
var m = (e) => (e() + e() + e() - 1.5) * 2;
function h(e, t = 5) {
	let n = [];
	for (let r = 0; r < e.length - 1; r++) {
		let i = e[Math.max(0, r - 1)], a = e[r], o = e[r + 1], s = e[Math.min(e.length - 1, r + 2)];
		for (let e = 0; e < t; e++) {
			let r = e / t, c = r * r, l = c * r;
			n.push({
				t: 0,
				w: 0,
				x: .5 * (2 * a.x + (-i.x + o.x) * r + (2 * i.x - 5 * a.x + 4 * o.x - s.x) * c + (-i.x + 3 * a.x - 3 * o.x + s.x) * l),
				y: .5 * (2 * a.y + (-i.y + o.y) * r + (2 * i.y - 5 * a.y + 4 * o.y - s.y) * c + (-i.y + 3 * a.y - 3 * o.y + s.y) * l)
			});
		}
	}
	n.push({
		t: 0,
		w: 0,
		x: e[e.length - 1].x,
		y: e[e.length - 1].y
	});
	let r = n.length - 1;
	return n.forEach((e, t) => {
		e.t = r ? t / r : 0;
	}), n;
}
function g(e, t, n) {
	let r = [{
		x: t.x,
		y: t.y,
		ang: t.angle
	}], i = t.angle, a = 0;
	for (let n = 0; n < t.steps; n++) {
		a = a * .55 + m(e) * .3 * (t.wobble ?? 1), i += a;
		let n = t.step * (.7 + e() * .6), o = r[r.length - 1], s = o.x + Math.cos(i) * n, c = o.y + Math.sin(i) * n;
		if (r.push({
			x: s,
			y: c,
			ang: i
		}), t.bounds && (s < -60 || c < -60 || s > t.bounds.w + 60 || c > t.bounds.h + 60)) break;
	}
	if (r.length < 2) return;
	let o = h(r);
	for (let e of o) e.w = Math.max(.5, t.width * (1 - e.t) ** .55);
	if (n.push({
		pts: o,
		depth: t.depth,
		width: t.width,
		hair: t.hair === !0
	}), !t.hair) for (let i = 1; i < r.length - 1; i++) {
		let a = i / (r.length - 1), o = Math.max(.5, t.width * (1 - a) ** .55), s = r.length - 1 - i;
		if (t.depth < t.maxDepth && e() < .34 * (t.branch ?? 1) * .62 ** t.depth) {
			let a = e() < .5 ? -1 : 1;
			g(e, {
				...t,
				x: r[i].x,
				y: r[i].y,
				angle: r[i].ang + a * (.4 + e() * .55),
				steps: Math.max(2, Math.floor(s * (.35 + e() * .35))),
				width: o * .62,
				depth: t.depth + 1
			}, n);
		} else e() < .2 && g(e, {
			...t,
			x: r[i].x,
			y: r[i].y,
			angle: r[i].ang + (e() < .5 ? -1 : 1) * (.5 + e() * .8),
			steps: 1 + Math.floor(e() * 3),
			step: t.step * .55,
			width: 1,
			depth: t.depth + 1,
			hair: !0
		}, n);
	}
}
function _(e, t) {
	let n = t.step ?? 44, r = [];
	return g(e, {
		x: t.x,
		y: t.y,
		angle: t.angle,
		steps: Math.max(3, Math.round(t.length / n)),
		step: n,
		width: t.width,
		depth: 0,
		maxDepth: t.maxDepth ?? 3,
		bounds: t.bounds ?? null,
		wobble: t.wobble ?? 1,
		branch: t.branch ?? 1
	}, r), { branches: r };
}
function v(e, t) {
	if (e.hair) return null;
	let { pts: n } = e, r = [], i = [];
	for (let e = 0; e < n.length; e++) {
		let a = n[Math.max(0, e - 1)], o = n[Math.min(n.length - 1, e + 1)], s = o.x - a.x, c = o.y - a.y, l = Math.hypot(s, c) || 1, u = -c / l, d = s / l, f = n[e].w / 2, p = 1 + (t() - .5) * .55, m = 1 + (t() - .5) * .55;
		r.push({
			x: n[e].x + u * f * p,
			y: n[e].y + d * f * p
		}), i.push({
			x: n[e].x - u * f * m,
			y: n[e].y - d * f * m
		});
	}
	let a = n[n.length - 1], o = [
		...r,
		{
			x: a.x,
			y: a.y
		},
		...i.reverse()
	], s = 0;
	for (let e = 0; e < o.length; e++) {
		let t = o[e], n = o[(e + 1) % o.length];
		s += t.x * n.y - n.x * t.y;
	}
	return s < 0 ? o.reverse() : o;
}
function y(e, t = 0, n = 0, r = !0) {
	return e.map((e, r) => `${r ? "L" : "M"}${(e.x - t).toFixed(1)} ${(e.y - n).toFixed(1)}`).join("") + (r ? "Z" : "");
}
// scripts/visual-dialog/visual-effects/character-fx/construct-kit.ts
var b = Math.PI * 2, x = class {
	texture;
	constructor() {
		let t = new OffscreenCanvas(128, 128), n = t.getContext("2d"), r = n.createRadialGradient(64, 64, 0, 64, 64, 64);
		for (let [e, t] of [
			[0, 1],
			[.16, .6],
			[.4, .23],
			[.7, .055],
			[1, 0]
		]) r.addColorStop(e, `rgba(255,255,255,${t})`);
		n.fillStyle = r, n.fillRect(0, 0, 128, 128), this.texture = new l({ source: new e({ resource: t }) });
	}
	sprite(e, t, n = 1) {
		let r = new c(this.texture);
		return r.anchor.set(.5), r.tint = e, r.blendMode = "add", r.alpha = n, this.resize(r, t), r;
	}
	resize(e, t) {
		e.width = e.height = t * 2;
	}
	destroy() {
		this.texture.destroy(!0);
	}
};
function S(e, t, r) {
	let i = e.addChild(new n()), a = t.addChild(new n());
	return {
		rear: i,
		near: a,
		place({ width: e, height: t }) {
			for (let n of [i, a]) n.position.set(e * .5, t * r), n.scale.set(e / 200, Math.min(e, t) / 200);
		}
	};
}
function C(e, t, r) {
	return [e.near, e.rear].map((e) => {
		let i = e.addChild(new n({ rotation: t }));
		return i.scale.y = r, i;
	});
}
function w(e, t, n, r, i) {
	return e.moveTo(t * Math.cos(n), t * Math.sin(n)).arc(0, 0, t, n, r).stroke(i);
}
function T(e, t, n, r) {
	let i = Math.sin(r), a = t[i >= 0 ? 0 : 1];
	return e.parent !== a && a.addChild(e), e.position.set(n * Math.cos(r), n * i), i;
}
var E = (e) => Math.min(1, Math.max(0, e));
function D(e, t) {
	let n = /* @__PURE__ */ new Float32Array(257), r = e, i = 0;
	for (let a = 1; a <= 256; a++) {
		let o = a * b / 256, s = e * Math.cos(o), c = t * Math.sin(o);
		n[a] = n[a - 1] + Math.hypot(s - r, c - i), r = s, i = c;
	}
	return (r) => {
		let i = (r % 1 + 1) % 1 * n[256], a = 0, o = 256;
		for (; o - a > 1;) {
			let e = a + o >> 1;
			n[e] <= i ? a = e : o = e;
		}
		let s = (a + (i - n[a]) / (n[o] - n[a])) * b / 256;
		return [
			Math.cos(s) * e,
			Math.sin(s) * t,
			s < Math.PI
		];
	};
}
// scripts/visual-dialog/visual-effects/character-fx/crystal-3d.ts
var O = Math.PI * 2, k = ([e, t, n]) => {
	let r = Math.hypot(e, t, n);
	return [
		e / r,
		t / r,
		n / r
	];
}, A = k([
	-.45,
	-.62,
	.64
]), j = k([
	A[0],
	A[1],
	A[2] + 1
]), ee = {
	shadow: 2755154,
	mid: 0x9a40f0,
	bright: 0xf2bcff,
	edge: 0xffe3ff
}, te = {
	shadow: 662080,
	mid: 4884188,
	bright: 0xd6f2ff,
	edge: 0xeaf8ff
}, ne = {
	shadow: 394253,
	mid: 2826072,
	bright: 0xc9b8ff,
	edge: 0xd9ccff
};
function M(e, t, n) {
	let r = 0;
	for (let i of [
		16,
		8,
		0
	]) {
		let a = e >> i & 255, o = t >> i & 255;
		r |= Math.round(a + (o - a) * n) << i;
	}
	return r;
}
var N = (e, t) => [
	e[0] - t[0],
	e[1] - t[1],
	e[2] - t[2]
], P = (e, t) => [
	e[1] * t[2] - e[2] * t[1],
	e[2] * t[0] - e[0] * t[2],
	e[0] * t[1] - e[1] * t[0]
], F = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2], re = {
	crystal: {
		sides: 6,
		radius: .27,
		upper: -.38,
		lower: .52,
		top: -1.1,
		bottom: .95,
		squash: 1,
		lean: 0
	},
	needle: {
		sides: 6,
		radius: .15,
		upper: -.75,
		lower: .6,
		top: -1.35,
		bottom: 1.05,
		squash: 1,
		lean: .06
	},
	blade: {
		sides: 4,
		radius: .34,
		upper: -.25,
		lower: .3,
		top: -1.05,
		bottom: .8,
		squash: .38,
		lean: .18
	},
	stub: {
		sides: 5,
		radius: .4,
		upper: -.45,
		lower: .3,
		top: null,
		bottom: .85,
		squash: .85,
		lean: -.1
	}
};
function I(e, t) {
	let n = d(`psionic-crystal|${e}|${t}`), { sides: r, radius: i, upper: a, lower: o, top: s, bottom: c, squash: l, lean: u } = re[e], f = [], p = n() * O / r, m = Array.from({ length: r }, (e, t) => [p + t * O / r + (n() - .5) * .3, .78 + n() * .44]), h = (e, t) => {
		let r = f.length;
		for (let [r, a] of m) {
			let o = r + (n() - .5) * .08, s = i * t * a * (.94 + n() * .12);
			f.push([
				Math.cos(o) * s,
				e + (n() - .5) * .08,
				Math.sin(o) * s
			]);
		}
		return r;
	}, g = h(a, 1), _ = h(o, .85 + n() * .3), v = [], y = (e, t, i = !1) => {
		let a = (t) => e + t % r;
		if (t === null) {
			v.push(Array.from({ length: r }, (e, t) => a(i ? r - t : t)));
			return;
		}
		let o = f.push([
			(n() - .5) * .1,
			t + (n() - .5) * .15,
			(n() - .5) * .1
		]) - 1;
		for (let e = 0; e < r; e++) v.push([
			o,
			a(e + 1),
			a(e)
		]);
	};
	y(g, s);
	for (let e = 0; e < r; e++) v.push([
		g + e,
		g + (e + 1) % r,
		_ + (e + 1) % r,
		_ + e
	]);
	y(_, c);
	for (let e of f) e[0] += e[1] * u, e[2] *= l;
	let b = f.map((e) => e[1]), x = f.reduce((e, t) => e.map((e, n) => e + t[n] / f.length), [
		0,
		0,
		0
	]), S = v.map((e) => {
		let [t, n, r] = e.map((e) => f[e]), i = e.reduce((t, n) => t.map((t, r) => t + f[n][r] / e.length), [
			0,
			0,
			0
		]);
		return F(P(N(n, t), N(r, t)), N(i, x)) < 0 ? e.toReversed() : e;
	}), C = /* @__PURE__ */ new Map();
	return S.forEach((e, t) => e.forEach((n, r) => {
		let i = e[(r + 1) % e.length], a = n < i ? `${n}|${i}` : `${i}|${n}`;
		C.has(a) || C.set(a, {
			from: n,
			to: i,
			faces: []
		}), C.get(a).faces.push(t);
	})), {
		vertices: f,
		faces: S,
		tints: S.map(() => (n() - .5) * .2),
		edges: [...C.values()],
		extent: Math.max(...b) - Math.min(...b)
	};
}
function ie(e, t, n) {
	let r = Math.cos(e), i = Math.sin(e), a = Math.cos(t), o = Math.sin(t), s = Math.cos(n), c = Math.sin(n);
	return ([e, t, n]) => {
		let l = e * r + n * i, u = -e * i + n * r, d = t * a - u * o, f = t * o + u * a;
		return [
			l * s - d * c,
			l * c + d * s,
			f
		];
	};
}
function L(e, t, n, r, i, a, o = 0, s = ee) {
	let { shadow: c, mid: l, bright: u, edge: d } = s, f = n / t.extent, p = ie(r, i, a), m = t.vertices.map(p), h = t.faces.map((e, n) => {
		let r = e.map((e) => m[e]), i = k(P(N(r[1], r[0]), N(r[2], r[0])));
		return {
			points: r,
			normal: i,
			front: i[2] > 0,
			tint: t.tints[n],
			depth: r.reduce((e, t) => e + t[2], 0) / r.length
		};
	}), g = Math.min(1.4, Math.max(.6, n * .01)), _ = M(u, d, .5);
	e.clear();
	for (let t of h.toSorted((e, t) => e.depth - t.depth)) {
		let n = t.points.flatMap(([e, t]) => [e * f, t * f]);
		if (!t.front) {
			e.poly(n).fill({
				color: M(c, l, .3),
				alpha: .3
			});
			continue;
		}
		let r = Math.min(1, Math.max(0, .12 + .88 * Math.max(0, F(t.normal, A)) ** 1.35 + t.tint + .22 * o)), i = r < .6 ? M(c, l, r / .6) : M(l, u, (r - .6) / .4 * .7);
		if (e.poly(n).fill({
			color: i,
			alpha: .94
		}).stroke({
			color: i,
			width: .8,
			alpha: .94,
			join: "round"
		}), t.points.length === 4) {
			let [n, a, o, s] = t.points, c = .14 + (t.tint + .1) * .8, l = (e, t) => [0, 1].map((r) => ((n[r] + (a[r] - n[r]) * e) * (1 - t) + (s[r] + (o[r] - s[r]) * e) * t) * f);
			e.poly([
				l(c + .06, .06),
				l(c + .12, .22),
				l(c + .12, .72),
				l(c + .06, .94),
				l(c, .72),
				l(c, .22)
			].flat()).fill({
				color: M(i, d, .6),
				alpha: .12 + .3 * r
			});
		}
		let a = Math.max(0, F(t.normal, j)) ** 34;
		a > .04 && e.poly(n).fill({
			color: M(0xffffff, d, .25),
			alpha: Math.min(.7, a)
		});
	}
	for (let { from: n, to: r, faces: i } of t.edges) {
		let [t, a] = i.map((e) => h[e]);
		if (!t.front && !a.front) continue;
		let o = t.front !== a.front, s = o ? 0 : Math.max(0, F(k([
			0,
			1,
			2
		].map((e) => t.normal[e] + a.normal[e])), j)) ** 10;
		e.moveTo(m[n][0] * f, m[n][1] * f).lineTo(m[r][0] * f, m[r][1] * f).stroke(o ? {
			color: _,
			width: g,
			alpha: .5,
			cap: "round"
		} : {
			color: d,
			width: g,
			alpha: .04 + .55 * s,
			cap: "round"
		});
	}
}
// scripts/visual-dialog/visual-effects/character-fx/portrait-archmage.ts
var ae = 1e3, oe = 6, R = (e) => e * Math.PI / 180, z = [
	["crystal", 1],
	["needle", .85],
	["blade", .7]
];
function se(e, t) {
	let n = e ? 0xc5abfa : 0xa5ccff, r = new i().circle(0, 0, 82).stroke({
		color: n,
		width: 22,
		alpha: .06
	}).circle(0, 0, 94).circle(0, 0, 70).stroke({
		color: n,
		width: 1
	});
	for (let e = 0; e < 40; e++) {
		let t = e * b / 40;
		r.moveTo(65 * Math.cos(t), 65 * Math.sin(t)).arc(0, 0, 65, t, t + .027).stroke({
			color: n,
			width: 1.6,
			alpha: .72
		});
	}
	for (let e = 0; e < 16; e++) {
		let i = e * b / 16, a = Math.cos(i), o = Math.sin(i);
		for (let i of t[e % t.length]) {
			for (let e = 0; e < i.length; e += 2) {
				let t = i[e], n = i[e + 1] - 82;
				e === 0 ? r.moveTo(t * a - n * o, t * o + n * a) : r.lineTo(t * a - n * o, t * o + n * a);
			}
			r.stroke({
				color: n,
				width: 1.25
			});
		}
	}
	return r.moveTo(0, -94).arc(0, 0, 94, -Math.PI / 2, 0).stroke({
		color: 0xeffaff,
		width: 2.5
	}), r;
}
function ce(e, t, r) {
	let a = new x(), o = [0, 1].map((t) => {
		let i = e.addChild(new n({ rotation: R(t ? 32 : -28) }));
		return i.scale.y = t ? .5 : .56, i.addChild(se(t, r));
	}), s = z.map(([e], t) => I(e, t)), c = z.map(() => {
		let t = e.addChild(new n()), r = Array.from({ length: oe }, () => t.addChild(a.sprite(8370431, 6))), o = t.addChild(new n());
		return {
			holder: t,
			trail: r,
			halo: o.addChild(a.sprite(7320319, 40, .55)),
			body: o,
			gem: o.addChild(new i())
		};
	}), l = {
		x: 0,
		y: 0,
		rx: 1,
		ry: 1,
		color: [
			.5,
			.72,
			1
		],
		amount: 0
	}, u, d, f, p = !1, m = -1e400;
	return {
		light: l,
		rings: o,
		setActive(e, { now: t, motion: n }) {
			e && !p && n && (m = t), e && n || (m = -1e400), p = e;
		},
		update(n) {
			let { seconds: r, now: i, active: a, width: p, height: h, viewportWidth: g } = n, _ = E(1 - (i - m) / ae) ** 2;
			(d !== p || f !== h) && (u = D(p * .6, h * .15), d = p, f = h), o.forEach((e, t) => {
				e.parent.position.set(.5 * p, (t ? .13 : .03) * h + .7 * p), e.scale.set(p * 1.4 / 200), e.rotation = r * (t ? -b / 44 : b / 36), e.alpha = .72 + .25 * _;
			});
			let v = Math.min(60, Math.max(30, g * .034));
			c.forEach((n, i) => {
				let a = (r + 2) / 24 + i / 3, [o, c, l] = u(a), d = l ? t : e;
				n.holder.parent !== d && d.addChild(n.holder);
				let f = Math.cos((r + 2.7 * i) * b / 8), m = v * z[i][1] * (1 + .18 * c / (h * .15));
				n.body.position.set(.5 * p + o, .38 * h + c - 3 * f), L(n.gem, s[i], m, r * (.55 + .2 * i) * (i === 1 ? -1 : 1) + i * 2, .35 * Math.sin(r * .6 + i * 2) - R(8) * f, .3 * Math.sin(r * .45 + i * 1.7), _, te), n.halo.scale.set(m * .9 * 2 / 128 * (1 + .4 * _)), n.trail.forEach((e, t) => {
					let [n, r] = u(a - (t + 1) * .0035), i = 1 - (t + 1) / 7;
					e.position.set(.5 * p + n, .38 * h + r - 3 * f), e.scale.set(m * .22 * i * 2 / 128 * 2), e.alpha = .5 * i ** 1.6;
				});
			}), l.x = .5 * p, l.y = .4 * h, l.rx = .7 * p, l.ry = .42 * h, l.amount = (a ? .42 : .2) + .3 * _;
		},
		destroy() {
			a.destroy();
		}
	};
}
// scripts/visual-dialog/visual-effects/character-fx/portrait-astral.ts
var le = 16, ue = 7, de = 1100, fe = [
	{
		tilt: -.42,
		depth: .3,
		radius: 134,
		color: 7653887,
		hot: 0xe6f8ff,
		period: 10,
		offset: .12
	},
	{
		tilt: .38,
		depth: .27,
		radius: 120,
		color: 0xc09bff,
		hot: 0xf3e8ff,
		period: -13,
		offset: .46
	},
	{
		tilt: .04,
		depth: .22,
		radius: 104,
		color: 0xffd98a,
		hot: 0xfff4d6,
		period: 17,
		offset: .75
	}
];
function B(e, t, n) {
	let r = t * 2 / 128;
	e.scale.set(r, r / n);
}
function pe() {
	return new i().poly([
		0,
		-14,
		2.2,
		-2.2,
		14,
		0,
		2.2,
		2.2,
		0,
		14,
		-2.2,
		2.2,
		-14,
		0,
		-2.2,
		-2.2
	]).fill({
		color: 0xffffff,
		alpha: .92
	});
}
function me(e, t) {
	let r = new x(), a = S(e, t, .52), o = d("astral-orbits"), s = fe.map((e) => {
		let { tilt: t, depth: s, radius: c, color: l, hot: u } = e, d = C(a, t, s), f = d.map((e, t) => {
			let n = e.addChild(new i()), r = t * Math.PI, a = r + Math.PI;
			w(n, c, r, a, {
				color: l,
				width: 8,
				alpha: .08
			}), w(n, c, r, a, {
				color: l,
				width: 2.8,
				alpha: .2
			}), w(n, c, r, a, {
				color: u,
				width: 1.1,
				alpha: .62
			});
			for (let e = 0; e < 18; e++) {
				let t = r + (e + .5) * Math.PI / 18;
				n.moveTo((c - 3.5) * Math.cos(t), (c - 3.5) * Math.sin(t)).lineTo((c + 3.5) * Math.cos(t), (c + 3.5) * Math.sin(t));
			}
			return n.stroke({
				color: u,
				width: .8,
				alpha: .38
			}), n;
		}), p = d[0].addChild(new n()), m = p.addChild(r.sprite(l, 34, .75));
		p.addChild(r.sprite(u, 11, .95));
		let h = p.addChild(pe()), g = Array.from({ length: le }, () => d[0].addChild(r.sprite(l, 8, .5))), _ = Array.from({ length: ue }, () => ({
			sprite: d[0].addChild(r.sprite(u, 4, .5)),
			angle: o() * b,
			rate: .5 + o() * 1.1,
			drift: (o() - .5) * 20,
			size: 2.2 + o() * 2.6,
			twinkle: 2 + o() * 3
		}));
		return {
			...e,
			surfaces: d,
			tracks: f,
			body: p,
			halo: m,
			flare: h,
			comet: g,
			dust: _
		};
	}), c = {
		x: 0,
		y: 0,
		rx: 1,
		ry: 1,
		color: [
			.55,
			.75,
			1
		],
		amount: 0
	}, l = !1, u = -1e400;
	return {
		light: c,
		setActive(e, { now: t, motion: n }) {
			e && !l && n && (u = t), e && n || (u = -1e400), l = e;
		},
		update(e) {
			a.place(e);
			let { seconds: t, now: n, active: r, width: i, height: o } = e, l = E(1 - (n - u) / de) ** 2, d = r ? 1 : .62;
			for (let e of s) {
				let { radius: n, period: r, offset: i, depth: a, surfaces: o, tracks: s, body: c, halo: u, flare: f, comet: p, dust: m } = e, h = Math.sign(r), g = (t / r + i) * b;
				s[0].alpha = d * (.9 + .1 * l), s[1].alpha = d * .5;
				let _ = .85 + .3 * T(c, o, n, g);
				c.scale.set(_, _ / a), u.scale.set((1 + .5 * l) * 34 * 2 / 128), c.alpha = d, f.rotation = g * 2, f.scale.set(.55 + .5 * l), p.forEach((e, t) => {
					let r = g - (t + 1) * .052 * h, i = T(e, o, n, r), s = 1 - (t + 1) / 17;
					B(e, 9 * s * (.8 + .3 * i), a), e.alpha = d * (.55 + .25 * l) * s ** 1.4 * (.6 + .4 * (i + 1) / 2);
				}), m.forEach((e) => {
					let i = e.angle + t * b / r * e.rate, s = T(e.sprite, o, n + e.drift, i);
					B(e.sprite, e.size * (.8 + .3 * s), a), e.sprite.alpha = d * (.25 + .3 * Math.sin(t * e.twinkle + e.angle)) * (.6 + .4 * (s + 1) / 2);
				});
			}
			c.x = .5 * i, c.y = .5 * o, c.rx = .75 * i, c.ry = .4 * o, c.amount = (r ? .5 : .25) + .3 * l;
		},
		destroy() {
			r.destroy();
		}
	};
}
// scripts/visual-dialog/visual-effects/character-fx/portrait-seal.ts
var V = 0xff3f66, H = 0xff9fb0, U = 0xffe6dc, W = 1705228, he = 900;
function ge(e, t, n, r, i) {
	for (let a = 0; a < r; a++) {
		let o = a * b / r, s = Math.cos(o), c = Math.sin(o);
		for (let r of t[a % t.length]) {
			for (let t = 0; t < r.length; t += 2) {
				let a = r[t] * i, o = r[t + 1] * i - n;
				t === 0 ? e.moveTo(a * s - o * c, a * c + o * s) : e.lineTo(a * s - o * c, a * c + o * s);
			}
			e.stroke({
				color: H,
				width: 1.25,
				alpha: .85,
				cap: "round",
				join: "round"
			});
		}
	}
}
function _e(e, t) {
	let r = new n(), a = t.sprite(V, 122, .26), o = t.sprite(0xff6b88, 52, .3), s = new i().circle(0, 0, 100).fill({
		color: W,
		alpha: .26
	}), c = new i();
	for (let [e, t, n] of [[
		97,
		14,
		.05
	], [
		97,
		6,
		.12
	]]) c.circle(0, 0, e).stroke({
		color: V,
		width: t,
		alpha: n
	});
	for (let [e, t, n, r] of [
		[
			100,
			1.7,
			.92,
			H
		],
		[
			92,
			.8,
			.55,
			H
		],
		[
			70,
			1,
			.7,
			H
		],
		[
			63,
			.8,
			.4,
			H
		]
	]) c.circle(0, 0, e).stroke({
		color: r,
		width: t,
		alpha: n
	});
	for (let e = 0; e < 72; e++) {
		let t = e * b / 72, n = e % 6 == 0 ? 9 : 4.5;
		c.moveTo(92 * Math.cos(t), 92 * Math.sin(t)).lineTo((92 - n) * Math.cos(t), (92 - n) * Math.sin(t)), (e % 6 == 5 || e === 71) && c.stroke({
			color: H,
			width: .9,
			alpha: .6
		});
	}
	let l = new n(), u = new i();
	ge(u, e, 80, 16, 1.25), l.addChild(u);
	for (let e = 0; e < 4; e++) {
		let t = e * b / 4, n = new i().poly([
			0,
			-6,
			4.2,
			0,
			0,
			6,
			-4.2,
			0
		]).fill(U).stroke({
			color: W,
			width: 1.6
		});
		n.position.set(100 * Math.cos(t), 100 * Math.sin(t)), n.rotation = t + Math.PI / 2, l.addChild(n);
	}
	let d = new i();
	w(d, 100, -.5, .1, {
		color: U,
		width: 3.2,
		alpha: .95,
		cap: "round"
	}), w(d, 100, -1.1, .1, {
		color: H,
		width: 7,
		alpha: .22,
		cap: "round"
	});
	let f = new n(), p = new i(), m = Array.from({ length: 8 }, (e, t) => [62 * Math.cos(t * b / 8 - Math.PI / 2), 62 * Math.sin(t * b / 8 - Math.PI / 2)]);
	for (let [e, t, n] of [[
		6,
		.08,
		V
	], [
		1.5,
		.9,
		H
	]]) {
		for (let e = 0; e <= 8; e++) {
			let [t, n] = m[e * 3 % 8];
			e === 0 ? p.moveTo(t, n) : p.lineTo(t, n);
		}
		p.stroke({
			color: n,
			width: e,
			alpha: t,
			join: "miter"
		});
	}
	p.poly(m.flat()).stroke({
		color: H,
		width: .9,
		alpha: .5
	}), p.circle(0, 0, 30).stroke({
		color: H,
		width: 1,
		alpha: .75
	}), p.circle(0, 0, 19).stroke({
		color: V,
		width: 3,
		alpha: .35
	}), p.poly([
		0,
		-11,
		7,
		0,
		0,
		11,
		-7,
		0
	]).fill(U).stroke({
		color: W,
		width: 1.4
	}), f.addChild(p);
	let h = [0, 1].map(() => new i().circle(0, 0, 100).stroke({
		color: U,
		width: 2.6
	}).circle(0, 0, 100).stroke({
		color: V,
		width: 9,
		alpha: .3
	}));
	return r.addChild(a, s, c, l, d, f, o, ...h), {
		root: r,
		ring: l,
		scanner: d,
		star: f,
		closing: h,
		halo: a,
		core: o
	};
}
function ve(e, t) {
	let n = new i().roundRect(-12, -7, 24, 14, 2.5).fill({
		color: W,
		alpha: .9
	}).stroke({
		color: U,
		width: 1.1,
		alpha: .9
	});
	for (let r of t[e % t.length]) {
		n.moveTo(r[0] * 1.05, r[1] * 1.05);
		for (let e = 2; e < r.length; e += 2) n.lineTo(r[e] * 1.05, r[e + 1] * 1.05);
		n.stroke({
			color: H,
			width: .9,
			cap: "round",
			join: "round"
		});
	}
	return n;
}
function G(e, t, n, { ratio: r, radius: a, tilt: o, depth: s, period: c, count: l }) {
	let u = S(e, t, r), d = C(u, o, s), f = d.map((e, t) => {
		let n = t * Math.PI, r = n + Math.PI, o = e.addChild(new i());
		return w(o, a, n, r, {
			color: W,
			width: 12,
			alpha: .5
		}), w(o, a, n, r, {
			color: V,
			width: 20,
			alpha: .1
		}), w(o, a, n, r, {
			color: V,
			width: 8,
			alpha: .3
		}), w(o, a, n, r, {
			color: H,
			width: 3.4,
			alpha: .55
		}), w(o, a, n, r, {
			color: U,
			width: 1.8,
			alpha: .98
		}), w(o, a + 6, n, r, {
			color: H,
			width: .7,
			alpha: .5
		}), w(o, a - 6, n, r, {
			color: H,
			width: .7,
			alpha: .5
		}), o;
	}), p = Array.from({ length: l }, (e, t) => d[0].addChild(ve(t, n)));
	return {
		layers: u,
		update(e, t, n) {
			u.place(e), d.forEach((e) => {
				e.scale.x = t, e.scale.y = s * t;
			}), f[0].alpha = e.active ? .9 + .1 * n : .78, f[1].alpha = e.active ? .55 + .2 * n : .5;
			let r = e.seconds * b / c;
			p.forEach((t, n) => {
				let i = r + n * b / l, o = T(t, d, a, i);
				t.rotation = i + Math.PI / 2, t.alpha = (e.active ? .82 : .6) + .18 * o;
			});
		}
	};
}
function ye(e, t, n) {
	let r = new x(), i = _e(n, r);
	e.addChild(i.root);
	let a = [G(e, t, n, {
		ratio: .49,
		radius: 88,
		tilt: -.07,
		depth: .25,
		period: 27,
		count: 6
	}), G(e, t, n, {
		ratio: .65,
		radius: 82,
		tilt: .08,
		depth: .23,
		period: -35,
		count: 5
	})], o = {
		x: 0,
		y: 0,
		rx: 1,
		ry: 1,
		color: [
			1,
			.26,
			.4
		],
		amount: 0
	}, s = !1, c = -1e400;
	return {
		light: o,
		setActive(e, { now: t, motion: n }) {
			e && !s && n && (c = t), e && n || (c = -1e400), s = e;
		},
		update(e) {
			let { seconds: t, now: n, active: r, width: s, height: l } = e, u = E(1 - (n - c) / he), d = u * u, f = (r ? 1 : 1.05) + .013 * Math.sin(t * b / 4.3) + .15 * d;
			i.root.position.set(.5 * s, .44 * l), i.root.scale.set(.72 * s / 100 * (1 + .012 * Math.sin(t * b / 6))), i.root.alpha = r ? 1 : .86, i.ring.rotation = t * b / 72, i.scanner.rotation = i.ring.rotation * 2 + t * b / 11, i.star.rotation = -t * b / 48 + .9 * d, i.halo.alpha = .24 + .22 * d + .03 * Math.sin(t * b / 3.7), i.core.alpha = .26 + .5 * d, i.closing.forEach((e, t) => {
				let n = E((1 - u) * 1.25 - t * .22), r = 1 - (1 - n) ** 3;
				e.visible = u > 0 && n > 0 && n < 1, e.scale.set(1 - .5 * r), e.alpha = .9 * (1 - n) ** 1.3;
			}), a.forEach((t) => t.update(e, f, d)), o.x = .5 * s, o.y = .56 * l, o.rx = .7 * s, o.ry = .42 * l, o.amount = r ? .85 + .4 * d : .4;
		},
		destroy() {
			r.destroy();
		}
	};
}
// scripts/visual-dialog/visual-effects/character-fx/portrait-psionic.ts
var K = 9.5, q = 2.5, be = 5, xe = .055, Se = 0xe9a8ff, J = 0xc45cff, Ce = 8007376, Y = [
	[
		"needle",
		2.5,
		.05,
		0,
		.46,
		-.35,
		1.55,
		.9
	],
	[
		"crystal",
		3.1,
		-.037,
		.19,
		.42,
		.28,
		1.15,
		-.7
	],
	[
		"blade",
		2.2,
		.064,
		.38,
		.54,
		.55,
		1.2,
		.5
	],
	[
		"stub",
		3.4,
		-.03,
		.55,
		.38,
		-.12,
		.8,
		1.1
	],
	[
		"crystal",
		2.8,
		.044,
		.71,
		.5,
		.12,
		.72,
		-.9
	],
	[
		"needle",
		3.25,
		-.047,
		.88,
		.44,
		-.5,
		.85,
		.8
	],
	[
		"blade",
		2.65,
		-.058,
		.3,
		.48,
		.35,
		.58,
		1.3
	],
	[
		"stub",
		3,
		.04,
		.62,
		.4,
		-.25,
		.46,
		-1.2
	],
	[
		"crystal",
		2.35,
		-.045,
		.8,
		.52,
		.45,
		.42,
		1
	]
], we = [
	[.9, 1],
	[.925, .62],
	[.4, .32]
];
function Te(e) {
	return e < .6 ? 0 : e < .87 ? ((e - .6) / .27) ** 2.2 : e < .93 ? 1 - (e - .87) / .06 * 1.35 : -.35 * (1 - (e - .93) / .07);
}
var Ee = (e) => 1 - (1 - e) ** 3;
function De() {
	let e = new i();
	e.circle(0, 0, 100).stroke({
		color: J,
		width: .8,
		alpha: .3
	});
	for (let [t, n] of [
		[0, .9],
		[1.15, 2.2],
		[2.5, 3.1],
		[3.45, 4.6],
		[4.9, 6.1]
	]) w(e, 100, t, n, {
		color: J,
		width: 7,
		alpha: .16,
		cap: "round"
	}), w(e, 100, t, n, {
		color: Se,
		width: 1.8,
		alpha: .95,
		cap: "round"
	});
	return e;
}
function Oe(e, t) {
	let r = new x(), a = r.sprite(J, 100, .3), o = r.sprite(Ce, 100, .2);
	e.addChild(o, a);
	let s = we.map(() => e.addChild(De())), c = Y.map(([e], t) => I(e, t)), l = Y.map(() => {
		let t = new n(), a = Array.from({ length: be }, () => t.addChild(r.sprite(J, 10))), o = t.addChild(new n()), s = o.addChild(r.sprite(J, 40, .6)), c = o.addChild(new i());
		return e.addChild(t), {
			holder: t,
			trail: a,
			body: o,
			halo: s,
			gem: c
		};
	}), u = {
		x: 0,
		y: 0,
		rx: 1,
		ry: 1,
		color: [
			.9,
			.42,
			1
		],
		amount: 0
	}, d = (e, t, n, r, i) => {
		let [, a, o, s, c, l] = e, u = Te((t / K % 1 + 1) % 1), d = (s + o * t) * b, f = i * a * (u >= 0 ? 1 - .36 * u : 1 - 1.1 * u), p = Math.cos(d) * f, m = Math.sin(d) * f * c, h = Math.cos(l), g = Math.sin(l);
		return [
			n + p * h - m * g,
			r + p * g + m * h,
			Math.sin(d)
		];
	};
	return {
		light: u,
		padding(e, t) {
			return [Math.ceil(e * .23 + 28), Math.ceil(Math.max(e * .15 + t * .08 + 16, e * .56 - t * .11 + 14))];
		},
		update(n) {
			let { seconds: i, active: f, width: p, height: m, image: h = [
				0,
				0,
				p,
				m
			] } = n, g = h[2] > 0, _ = g ? h[0] : 0, v = g ? h[1] : 0, y = g ? h[2] : p, x = g ? h[3] : m, S = Math.min(y, x * .72) * .185, C = _ + y / 2, w = v + x * .115, T = i / K, E = Te(T % 1), D = Math.max(0, E);
			a.position.set(C, w), o.position.set(C, w), r.resize(a, S * (3.1 + .5 * D)), r.resize(o, S * 5), a.alpha = .24 + .06 * Math.sin(i * b / 4) + .42 * D, o.alpha = .14 + .14 * D, s.forEach((e, t) => {
				let [n, r] = we[t], i = ((T - n) % 1 + 1) % 1 * K;
				if (e.visible = i < q, !e.visible) return;
				let a = i / q;
				e.position.set(C, w), e.scale.set(S * (1.3 + 2.4 * Ee(a)) / 100), e.scale.y *= .8, e.rotation = t * 1.7 + a * (t % 2 ? -.5 : .5), e.alpha = r * (1 - a) ** 1.6 * Math.min(1, a * 14);
			}), l.forEach((n, a) => {
				let o = Y[a], [s, l, u] = d(o, i, C, w + S * .45, S), f = u >= 0 ? t : e;
				n.holder.parent !== f && f.addChild(n.holder);
				let p = S * o[6] * (1 + .2 * u), m = Math.sin(i * b / 5.5 + a * 1.3) * S * .06;
				n.body.position.set(s, l + m), L(n.gem, c[a], p, i * o[7] + a * 1.9, .5 * Math.sin(i * .6 + a * 2) + o[5] * .5, .35 * Math.sin(i * .45 + a * 1.7) - o[5] * .4, D), n.halo.alpha = .4 + .35 * D, r.resize(n.halo, S * o[6] * (1.1 + .4 * D)), n.trail.forEach((e, t) => {
					let [n, a] = d(o, i - (t + 1) * xe, C, w + S * .45, S), s = 1 - (t + 1) / 6;
					e.position.set(n, a + m), e.alpha = .5 * s ** 1.7 * (.55 + .45 * (u + 1) / 2), r.resize(e, S * o[6] * .3 * s + 1.5);
				});
			}), u.x = C, u.y = w + S * 1.4, u.rx = .8 * p, u.ry = .42 * m, u.amount = (f ? .6 : .3) + .3 * D + (E < 0 ? -E * .7 : 0);
		},
		destroy() {
			r.destroy();
		}
	};
}
// scripts/visual-dialog/visual-effects/character-fx/portrait-rift.ts
var ke = 900, X = (e) => e * Math.PI / 180, Z = [
	[
		-.12,
		.12,
		0,
		0,
		1,
		"blade"
	],
	[
		1.05,
		.22,
		27,
		3,
		.8,
		"needle"
	],
	[
		.14,
		-.08,
		-28,
		6,
		.9,
		"blade"
	],
	[
		.81,
		-.04,
		48,
		4,
		.7,
		"stub"
	]
];
function Ae(e, t, n) {
	let r = 0;
	for (let i of [
		16,
		8,
		0
	]) {
		let a = e >> i & 255, o = t >> i & 255;
		r |= Math.round(a + (o - a) * n) << i;
	}
	return r;
}
function je(e) {
	let t = new x(), r = d("reality-rift"), a = e.addChild(new n()), o = a.addChild(t.sprite(8150271, 150, .2)), s = Array.from({ length: 2 }, () => a.addChild(new i().circle(0, 0, 100).stroke({
		color: 0x9f8cc3,
		width: 1
	}))), c = a.addChild(new i().circle(0, 0, 100).stroke({
		color: 0xd5e8ff,
		width: 1.6
	})), l = a.addChild(new i().circle(0, 0, 104).fill({
		color: 9333475,
		alpha: .17
	}));
	for (let e = 0; e <= 16; e++) l.circle(e * .16, e * .16, 100 - e * 3.8).fill(Ae(3155012, 263436, e / 16));
	let u = a.addChild(new n());
	u.mask = a.addChild(new i().circle(0, 0, 100).fill(0xffffff));
	let f = Array.from({ length: 16 }, () => ({
		sprite: u.addChild(t.sprite(0xcfc4ff, 3, .6)),
		angle: r() * b,
		radius: 12 + r() * 78,
		rate: (.2 + r() * .5) * (r() < .5 ? -1 : 1),
		size: 1.6 + r() * 2.4,
		twinkle: 1 + r() * 3
	})), p = a.addChild(new i());
	for (let e = 0; e < 48; e++) {
		let t = e * b / 48, n = Ae(3679827, 0xd5e8ff, (.5 + .5 * Math.cos(t * 2)) ** 2);
		p.arc(0, 0, 100, t, t + b / 48 + .002).stroke({
			color: n,
			width: 1.35
		});
	}
	let m = Z.map(([, , , , , e], t) => I(e, t)), h = Z.map(() => e.addChild(new i())), g = {
		x: 0,
		y: 0,
		rx: 1,
		ry: 1,
		color: [
			.66,
			.58,
			1
		],
		amount: 0
	}, _ = !1, v = -1e400;
	return {
		light: g,
		setActive(e, { now: t, motion: n }) {
			e && !_ && n && (v = t), e && n || (v = -1e400), _ = e;
		},
		update(e) {
			let { seconds: t, now: n, active: r, width: i, height: l, viewportWidth: u } = e, d = E(1 - (n - v) / ke), _ = d * d, y = .5 * i, x = -.07 * l + .56 * i, S = 1.12 * i / 200;
			a.position.set(y, x), a.scale.set(S), o.alpha = .16 + .05 * Math.sin(t * b / 7) + .3 * _, p.rotation = t * b / 26, p.alpha = .85 + .15 * _, s.forEach((e, n) => {
				let r = (t / 10 + n * .5) % 1;
				e.scale.set(.95 + .32 * r), e.alpha = .48 * Math.sin(Math.PI * r) * (1 - r);
			}), c.visible = d > 0, c.scale.set(1 + .2 * (1 - d)), c.alpha = .8 * _, f.forEach((e) => {
				let n = e.angle + t * e.rate * .25;
				e.sprite.position.set(Math.cos(n) * e.radius, Math.sin(n) * e.radius * .9), e.sprite.scale.set(e.size * 2 / 128 * 2), e.sprite.alpha = .25 + .4 * (.5 + .5 * Math.sin(t * e.twinkle + e.angle));
			});
			let C = Math.min(46, Math.max(24, u * .028));
			h.forEach((e, n) => {
				let [a, o, s, c, u] = Z[n], d = Math.cos((t + c) * b / 9);
				e.position.set(a * i, o * l - 3 * d), e.alpha = r ? 1 : .8, L(e, m[n], C * u, t * (.35 + n * .11) * (n % 2 ? -1 : 1) + n, X(s * .5) + .25 * Math.sin(t * .5 + n), X(s) - X(8) * d, _, ne);
			}), g.x = y, g.y = x, g.rx = .75 * i, g.ry = .5 * l, g.amount = (r ? .34 : .16) + .3 * _;
		},
		destroy() {
			t.destroy();
		}
	};
}
// scripts/visual-dialog/visual-effects/character-fx/portrait-wraps.ts
function Me(e, t, n) {
	let r = S(e, t, .55), a = C(r, -.17, .37), o = 0x9b8eff, s = 0xc5c6ff, c = a.map((e, t) => {
		let n = t * Math.PI, r = n + Math.PI, a = e.addChild(new i());
		w(a, 119, n, r, {
			color: o,
			width: 28,
			alpha: .055
		}), w(a, 119, n, r, {
			color: o,
			width: 20,
			alpha: .14
		}), w(a, 131, n, r, {
			color: o,
			width: 5,
			alpha: .17
		}), w(a, 131, n, r, {
			color: s,
			width: 1.35,
			alpha: .82
		}), w(a, 107, n, r, {
			color: s,
			width: 1.4,
			alpha: .62
		});
		for (let e = 0; e < 20; e++) {
			let t = n + (e + .22) * Math.PI / 20;
			w(a, 136, t, t + .045, {
				color: s,
				width: 2,
				alpha: .48
			});
		}
		return a;
	}), l = Array.from({ length: 24 }, (e, t) => {
		let r = new i();
		a[0].addChild(r);
		for (let e of n[t % n.length]) {
			r.moveTo(e[0] * 1.5, e[1] * 1.5);
			for (let t = 2; t < e.length; t += 2) r.lineTo(e[t] * 1.5, e[t + 1] * 1.5);
			r.stroke({
				color: 0xe1e8ff,
				width: 1.75,
				cap: "round",
				join: "round"
			});
		}
		return r;
	}), u = Array.from({ length: 12 }, (e, t) => {
		let n = new i().ellipse(0, 0, 8, 7).fill({
			color: o,
			alpha: .32
		}).ellipse(0, 0, 5.5 - t * .18, 3.4 - t * .14).fill(0xe9f9ff);
		return a[0].addChild(n), n;
	}), d = {
		x: 0,
		y: 0,
		rx: 1,
		ry: 1,
		color: [
			.6,
			.55,
			1
		],
		amount: 0
	}, f = !1, p = -1e400;
	return {
		light: d,
		setActive(e, { now: t, motion: n }) {
			e && !f && n && (p = t), e && n || (p = -1e400), f = e;
		},
		update(e) {
			r.place(e);
			let t = e.seconds * b / 23, n = Math.max(0, 1 - (e.now - p) / 1100);
			Object.assign(d, {
				x: .5 * e.width,
				y: .55 * e.height,
				rx: .75 * e.width,
				ry: .3 * e.height,
				amount: (e.active ? .4 : .2) + .3 * n
			}), c[0].alpha = e.active ? .88 + .12 * n : .68, c[1].alpha = e.active ? .57 + .21 * n : .44, l.forEach((n, r) => {
				let i = t + b * r / l.length, o = T(n, a, 119, i);
				n.rotation = i + Math.PI / 2, n.alpha = (e.active ? .82 : .62) + .18 * o;
			}), u.forEach((e, t) => {
				if (e.visible = n > 0, !e.visible) return;
				let r = (1 - n) * b * 1.14 - t * .046 - .17, i = T(e, a, 131, r);
				e.rotation = r + Math.PI / 2, e.alpha = n * (1 - t / u.length) * (.84 + .16 * i);
			});
		}
	};
}
function Ne(e, t, n, r, i) {
	return e === "archmage" ? t === "rune_circle" ? Me(n, r, i) : ce(n, r, i) : e === "astral_orbits" ? me(n, r) : e === "binding_seal" ? ye(n, r, i) : e === "psionic" ? Oe(n, r) : e === "reality_rift" ? je(n) : null;
}
// scripts/visual-dialog/visual-effects/character-fx/portrait-constructs.ts
var Pe = Math.PI * 2, Fe = /* @__PURE__ */ new Set(["arcane", "orbs"]), Ie = {
	arcane: [
		.5,
		.55,
		.95
	],
	orbs: [
		.45,
		.72,
		1
	],
	"orbs:elements": [
		1,
		.66,
		.4
	],
	"orbs:void": [
		.62,
		.42,
		1
	]
}, Le = {
	mana: [
		[
			0xd5f8ff,
			4956123,
			1252944
		],
		[
			0xece1ff,
			9268444,
			2429764
		],
		[
			0xd5f8ff,
			4634813,
			1061432
		]
	],
	elements: [
		[
			0xfff0b4,
			0xe97632,
			6362916
		],
		[
			0xe2fbff,
			4365782,
			1257058
		],
		[
			0xe6ffbd,
			7448935,
			1522226
		]
	]
};
function Q(e) {
	return Fe.has(e) || e === "archmage" || e === "psionic" || e === "reality_rift" || e === "astral_orbits" || e === "binding_seal";
}
var Re = [
	[
		-.5,
		-.5,
		-.5
	],
	[
		.5,
		-.5,
		-.5
	],
	[
		.5,
		.5,
		-.5
	],
	[
		-.5,
		.5,
		-.5
	],
	[
		-.5,
		-.5,
		.5
	],
	[
		.5,
		-.5,
		.5
	],
	[
		.5,
		.5,
		.5
	],
	[
		-.5,
		.5,
		.5
	]
], ze = [
	[[
		0,
		3,
		2,
		1
	], 1514544],
	[[
		4,
		5,
		6,
		7
	], 1975097],
	[[
		0,
		4,
		7,
		3
	], 1120302],
	[[
		1,
		2,
		6,
		5
	], 3685232],
	[[
		0,
		1,
		5,
		4
	], 6577304],
	[[
		3,
		7,
		6,
		2
	], 1053481]
];
function Be(e, t, n) {
	let [r, i] = [Math.cos(.42 + n), Math.sin(.42 + n)], [a, o] = [Math.cos(.61 + n * .87), Math.sin(.61 + n * .87)], [s, c] = [Math.cos(.21 + n * .42), Math.sin(.21 + n * .42)], l = Re.map(([e, n, l]) => {
		let u = e * a + l * o, d = l * a - e * o, f = n * r - d * i, p = d * r + n * i, m = t / (1 - p * t / 600);
		return [
			(u * s - f * c) * m,
			(f * s + u * c) * m,
			p
		];
	});
	e.clear();
	for (let [t, n] of ze) {
		let [r, i, a, o] = t.map((e) => l[e]);
		(i[0] - r[0]) * (a[1] - r[1]) - (i[1] - r[1]) * (a[0] - r[0]) <= 0 || e.poly([
			r[0],
			r[1],
			i[0],
			i[1],
			a[0],
			a[1],
			o[0],
			o[1]
		]).fill(n).stroke({
			color: 0xaedaff,
			width: .9,
			alpha: .88
		});
	}
}
function Ve(e, t, n) {
	let a = t === "void", [o, s, c] = a ? [
		0xe2dcff,
		9990894,
		591641
	] : (Le[t] ?? Le.mana)[e], l = `#${s.toString(16).padStart(6, "0")}`, u = new r({
		type: "radial",
		textureSize: 64,
		colorStops: [
			{
				offset: 0,
				color: `${l}66`
			},
			{
				offset: .62,
				color: `${l}66`
			},
			{
				offset: .86,
				color: `${l}20`
			},
			{
				offset: 1,
				color: `${l}00`
			}
		]
	}), d = new r({
		type: "radial",
		textureSize: 64,
		center: a ? {
			x: .53,
			y: .54
		} : {
			x: .38,
			y: .34
		},
		outerCenter: a ? void 0 : {
			x: .5,
			y: .5
		},
		colorStops: a ? [
			{
				offset: 0,
				color: 197643
			},
			{
				offset: .62,
				color: c
			},
			{
				offset: .84,
				color: 3482196
			},
			{
				offset: .96,
				color: s
			},
			{
				offset: 1,
				color: o
			}
		] : [
			{
				offset: 0,
				color: 0xffffff
			},
			{
				offset: .16,
				color: o
			},
			{
				offset: .56,
				color: s
			},
			{
				offset: 1,
				color: c
			}
		]
	});
	return n.push(u, d), new i().circle(0, 0, 72).fill(u).circle(0, 0, 50).fill(d);
}
var He = [
	[[
		-3,
		-5,
		0,
		5,
		3,
		-5
	], [
		-4,
		0,
		4,
		0
	]],
	[[
		-4,
		4,
		-4,
		-4,
		4,
		4,
		4,
		-4
	]],
	[[
		0,
		-5,
		0,
		5
	], [
		-4,
		-2,
		0,
		2,
		4,
		-2
	]],
	[[
		-4,
		0,
		0,
		-5,
		4,
		0,
		0,
		5,
		-4,
		0
	]]
], Ue = class {
	base;
	variant;
	back;
	front;
	ownLight;
	gradients = [];
	wrap;
	objects = [];
	palette;
	filter;
	orbit;
	w;
	h;
	constructor(e, t) {
		this.base = e, this.variant = t, this.back = new n(), this.front = new n(), this.ownLight = {
			x: 0,
			y: 0,
			rx: 1,
			ry: 1,
			amount: 0,
			color: Ie[`${e}:${t}`] ?? Ie[e] ?? [
				0,
				0,
				0
			]
		}, this.wrap = Ne(e, t, this.back, this.front, He), this.wrap || Fe.has(e) && (this.objects = Array.from({ length: 3 }, (n, r) => e === "arcane" ? new i() : Ve(r, t, this.gradients)), this.back.addChild(...this.objects));
	}
	update(e) {
		let { seconds: t, transitioning: n, active: r, width: i, height: a, padX: o, padY: s, viewportWidth: c } = e;
		if (this.back.visible = this.front.visible = !n, this.wrap?.setActive?.(r && !n, e), n) return;
		let { x: l = 0, y: u = 0, size: d = 1, rgb: f } = e.options ?? {}, [, p, m, h] = e.image ?? [
			0,
			0,
			i,
			a
		], g = i / 2, _ = this.base === "psionic" || this.base === "reality_rift" ? p + h * .115 : a * .4;
		for (let e of [this.back, this.front]) e.position.set(o + l * m + g * (1 - d), s + u * h + _ * (1 - d)), e.scale.set(d);
		this.setPalette(f, e.options?.strength), this.back.alpha = this.front.alpha = r ? 1 : .72, this.wrap ? this.wrap.update(e) : (this.updateOrbit(t, i, a, c), Object.assign(this.ownLight, {
			x: .5 * i,
			y: .4 * a,
			rx: .7 * i,
			ry: .4 * a,
			amount: r ? .3 : .15
		}));
	}
	setPalette(e, n) {
		if (this.palette !== e) {
			if (this.palette = e, e) {
				this.filter ??= new t(), this.filter.alpha = n;
				let r = (e) => {
					let t = .14 + 1.36 * e;
					return [
						.3 * t,
						.52 * t,
						.18 * t,
						0,
						0
					];
				};
				this.filter.matrix = [
					...r(e[0]),
					...r(e[1]),
					...r(e[2]),
					0,
					0,
					0,
					1,
					0
				];
			}
			this.back.filters = this.front.filters = e && this.filter ? [this.filter] : null;
		}
	}
	updateOrbit(e, t, n, r) {
		let i = this.base === "arcane", a = Math.min(42, Math.max(22, r * .027));
		(this.w !== t || this.h !== n) && (this.orbit = D(t * (i ? .58 : .6), n * (i ? .12 : .15)), this.w = t, this.h = n), this.objects.forEach((r, o) => {
			let [s, c, l] = this.orbit((e + 2) / 24 + o / 3), u = l ? this.front : this.back;
			if (r.parent !== u && u.addChild(r), r.position.set(.5 * t + s, (i ? .43 : .38) * n + c), i) {
				let t = Math.max(15, a * [
					1,
					.79,
					.65
				][o]), n = this.variant === "floating" ? 0 : (e + 6 * o) * Pe / (13 + 4 * o) * (o === 1 ? -1 : 1);
				(r.spin !== n || r.length !== t) && (Be(r, t, n), r.spin = n, r.length = t);
			} else {
				let e = this.base === "orbs" ? 1 + .18 * c / (n * .15) : 1;
				r.scale.set(a / 100 * e);
			}
		});
	}
	get light() {
		return this.wrap?.light ?? this.ownLight;
	}
	padding(e, t) {
		return this.wrap?.padding?.(e, t) ?? [Math.ceil(e * .23 + 28), Math.ceil(e * .15 + t * .08 + 16)];
	}
	destroy() {
		this.filter?.destroy(), this.wrap?.destroy?.();
		for (let e of this.gradients) e.destroy();
	}
}, We = "#version 300 es\n    in vec2 aPosition;\n    uniform vec2 uSurface;\n    uniform vec2 uPadding;\n    uniform vec4 uPlacement;\n    out vec2 vPoint;\n    void main() {\n        vPoint = aPosition * uSurface - uPadding;\n        vec2 clip = aPosition * vec2(2.0, -2.0) + vec2(-1.0, 1.0);\n        gl_Position = vec4(clip * uPlacement.xy + uPlacement.zw, 0.0, 1.0);\n    }\n", Ge = "#version 300 es\n    in vec2 vPoint;\n    uniform sampler2D uTexture;\n    uniform vec2 uSize;\n    uniform vec4 uImage;\n    uniform float uTime;\n    uniform float uGlow;\n    uniform vec4 uAccent;\n    uniform vec4 uAdjust;\n    #define AMOUNT uAdjust.w\n\n    vec3 accent(vec3 original) { return mix(original, uAccent.rgb, uAccent.a); }\n    vec3 highlight(vec3 original) { return mix(original, mix(uAccent.rgb, vec3(1), .65), uAccent.a); }\n    vec3 materialTint(vec3 original) {\n        float l = dot(original, vec3(.2126, .7152, .0722));\n        vec3 tone = mix(uAccent.rgb * (l * 1.65), vec3(1), smoothstep(.57, 1.1, l));\n        return mix(original, tone, .8 * uAccent.a);\n    }\n    uniform float uDecorations;\n    uniform float uMotion;\n    uniform float uLite;\n    uniform float uVariant;\n    uniform float uOpacity;\n    out vec4 color;\n\n    const float TAU = 6.2831853;\n    float wave(float period) { return 0.5 - 0.5 * cos(TAU * uTime / period); }\n    vec2 imageUV(vec2 p) { return (p - uImage.xy) / uImage.zw; }\n    vec4 portrait(vec2 p) {\n        vec2 uv = imageUV(p);\n        if (any(lessThan(uv, vec2(0))) || any(greaterThan(uv, vec2(1)))) return vec4(0);\n        return texture(uTexture, uv);\n    }\n    vec3 rgb(vec4 c) { return c.rgb / max(c.a, 0.0001); }\n    vec4 paint(vec3 c, float a) {\n        a = clamp(a, 0.0, 1.0);\n        return vec4(clamp(c, 0.0, 1.0) * a, a);\n    }\n    vec4 over(vec4 front, vec4 back) { return front + (1.0 - front.a) * back; }\n    float lightness(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }\n    vec3 contrast(vec3 c, float amount) { return (c - 0.5) * amount + 0.5; }\n    vec3 saturation(vec3 c, float amount) { return mix(vec3(lightness(c)), c, amount); }\n    vec3 sepia(vec3 c, float amount) {\n        vec3 warm = vec3(dot(c, vec3(.393,.769,.189)), dot(c, vec3(.349,.686,.168)), dot(c, vec3(.272,.534,.131)));\n        return mix(c, warm, amount);\n    }\n    vec3 duotone(vec3 c, vec3 shadow, vec3 highlight) {\n        return mix(shadow, highlight, clamp(lightness(c), 0.0, 1.0));\n    }\n    vec3 screenColor(vec3 c, vec3 light) { return 1.0 - (1.0 - c) * (1.0 - light); }\n    vec2 rotate(vec2 p, float a) {\n        float s = sin(a), c = cos(a);\n        return vec2(c * p.x - s * p.y, s * p.x + c * p.y);\n    }\n    float hash(vec2 p) {\n        vec3 q = fract(p.xyx * .1031);\n        q += dot(q, q.yzx + 33.33);\n        return fract((q.x + q.y) * q.z);\n    }\n    float noise(vec2 p) {\n        vec2 i = floor(p), f = fract(p);\n        f = f * f * (3.0 - 2.0 * f);\n        return mix(mix(hash(i), hash(i + vec2(1,0)), f.x),\n                   mix(hash(i + vec2(0,1)), hash(i + 1.0), f.x), f.y);\n    }\n    float cloud(vec2 p) { return .59 * noise(p) + .29 * noise(p * 2.08) + .12 * noise(p * 4.31); }\n    float ellipse(vec2 p, vec2 center, vec2 radius) {\n        return 1.0 - smoothstep(0.0, 1.0, length((p - center) / radius));\n    }\n    // A padded, downsampled alpha texture would require another render pass.\n    // The mip levels of the original provide a smooth silhouette with four taps.\n    float softTap(vec2 p, float lod) {\n        vec2 uv = imageUV(p);\n        vec2 outside = max(-uv, uv - 1.0) * uImage.zw;\n        float spread = exp2(lod) / (float(textureSize(uTexture, 0).x) / uImage.z);\n        float edge = 1.0 - smoothstep(0.0, spread, max(outside.x, outside.y));\n        return textureLod(uTexture, clamp(uv, 0.0, 1.0), lod).a * edge;\n    }\n    float glow(vec2 p, float radius) {\n        float lod = max(0.0, log2(radius * float(textureSize(uTexture, 0).x) / uImage.z));\n        vec2 r = vec2(radius * .68, 0);\n        return .25 * (softTap(p + r, lod) + softTap(p - r, lod)\n                    + softTap(p + r.yx, lod) + softTap(p - r.yx, lod));\n    }\n    vec4 aura(vec4 figure, vec2 p, vec3 tint, float radius, float strength) {\n        return over(figure, paint(tint, glow(p, radius) * strength * uGlow));\n    }\n    // An opaque texel at the crop boundary continues off-frame.\n    float cropEdge(vec2 uv) {\n        vec2 inset = min(uv,1.0-uv) * uImage.zw;\n        float atCrop = 1.0 - smoothstep(0.0,2.5,min(inset.x,inset.y));\n        return atCrop * textureLod(uTexture,clamp(uv,0.0,1.0),0.0).a;\n    }\n", Ke = "\n    vec3 stoneMaterial(vec2 p, vec4 src, int finish) {\n        vec2 surface = p - uImage.xy;\n        float l = lightness(rgb(src));\n        float tone = smoothstep(.03,.96,l);\n        vec2 uv = imageUV(p);\n        vec2 tap = vec2(2.4,3.2) / uImage.zw;\n        float lod = log2(max(1.0,float(textureSize(uTexture,0).x) * 1.8 / uImage.z));\n        vec4 gradient = textureLod(uTexture,uv+tap,lod) - textureLod(uTexture,uv-tap,lod);\n        float relief = (lightness(gradient.rgb) + .15 * gradient.a) * AMOUNT;\n        if (finish == 2) {\n            float gray = mix(.16,.87,tone) + clamp(relief,-.3,.3) * .20;\n            if (uDecorations > 0.0) {\n                vec2 strata = rotate(surface,.55) / vec2(21,63);\n                float seam = abs(sin(strata.x + 4.0 * cloud(strata)));\n                float vein = 1.0 - smoothstep(.02,.14,seam);\n                gray -= vein * (.06 + .10 * tone);\n                // A fixed light catches raised details in the source, like a statue under a lamp.\n                float reflection = smoothstep(.05,.36,relief) * mix(.55,1.0,tone);\n                gray = mix(gray,.98,reflection * .45);\n            }\n            return vec3(gray);\n        }\n        vec3 c = mix(vec3(.19,.18,.17),vec3(.75,.73,.68),tone);\n        if (uDecorations > 0.0) {\n            float grain = noise(surface * .57);\n            float strata = cloud(rotate(surface,.30) / vec2(35,13));\n            float pits = smoothstep(.61,.86,noise(surface * .91));\n            c += ((grain - .5) * .13 + (strata - .5) * .24 - pits * .12) * AMOUNT;\n            if (finish == 1) {\n                float growth = cloud(surface / 24.0 + vec2(2.6,5.1));\n                float shelter = (1.0 - l) * .14 + clamp(relief,-.1,.32) * .32;\n                float moss = smoothstep(.57,.76,growth + shelter + .07 * uv.y + .10 * (grain - .5));\n                vec3 mossTint = mix(vec3(.14,.19,.075),vec3(.52,.60,.23),tone * .70 + grain * .30);\n                c = mix(c,mossTint,moss * .92);\n            }\n        }\n        return c + clamp(relief,-.34,.34) * .33;\n    }\n", qe = {
	plain: "return portrait(p);",
	lit: "\n        vec4 src = portrait(p);\n        if (uDecorations == 0.0 || uLightColor.a <= 0.0 || src.a <= 0.0) return src;\n        float unit = clamp(uSize.x / 260.0, .7, 1.6);\n        vec2 tight = vec2(3.0 * unit, 0), wide = vec2(10.0 * unit, 0);\n        float inside = .25 * (portrait(p + tight).a + portrait(p - tight).a\n                            + portrait(p + tight.yx).a + portrait(p - tight.yx).a);\n        float around = .25 * (portrait(p + wide).a + portrait(p - wide).a\n                            + portrait(p + wide.yx).a + portrait(p - wide.yx).a);\n        float cut = 1.0 - cropEdge(imageUV(p));\n        float reach = 1.0 - smoothstep(0.0, 1.0, length((p - uLight.xy) / uLight.zw));\n        vec3 light = accent(uLightColor.rgb) * uLightColor.a * reach * ((1.0 - inside) * 1.5 + (1.0 - around) * .45) * cut;\n        return paint(screenColor(rgb(src), light), src.a);\n    ",
	hologram: "\n        float phase = fract(uTime / 6.0);\n        float flicker = (step(.18, phase) - step(.195, phase))\n                      + (step(.417, phase) - step(.425, phase))\n                      + .55 * (step(.79, phase) - step(.80, phase));\n        if (VARIANT == 2) flicker = 0.0;\n        p.x += 3.0 * flicker;\n        vec4 src = portrait(p);\n        vec3 tint = VARIANT == 1 ? vec3(.32, 1, .18) : vec3(.24, .80, 1);\n        tint = accent(tint);\n        vec3 c = duotone(contrast(rgb(src), 1.16), tint * .05, tint * 1.54);\n        float scan = 1.0 - smoothstep(.18, .36, fract(p.y / 3.0));\n        float y = p.y / uSize.y;\n        float band = 1.0 - smoothstep(.0, .11, abs(y - mix(-.12, 1.12, fract(uTime / 3.6))));\n        c = screenColor(c * (1.0 - .42 * scan * AMOUNT * uDecorations), tint * band * .28 * uDecorations);\n        return aura(paint(c, src.a * (.94 - .47 * flicker)), p, tint * .78, 11.0, .87);\n    ",
	shadow: "\n        vec4 src = portrait(p);\n        vec3 purple = accent(vec3(.39, .14, .73));\n        float pulse = .63 + .32 * wave(5.0);\n        vec4 base = paint(purple, glow(p, 20.0) * pulse * AMOUNT * 1.28 * uGlow);\n        if (VARIANT == 1 && uDecorations > .0) {\n            vec2 v = p / uSize;\n            float mask = ellipse(v, vec2(.5,.46), vec2(.75,.73));\n            vec2 flow = p / vec2(26,56) + vec2(0,uTime * .85);\n            float smoke = smoothstep(.28, .72, cloud(flow));\n            base = over(paint(purple * .68, mask * smoke * .95 * AMOUNT * uGlow), base);\n            float darkCore = smoothstep(.52,.84,cloud(flow + .3));\n            base = over(paint(purple * .15, mask * darkCore * .8), base);\n        }\n        return over(paint(vec3(.012,.003,.025), src.a), base);\n    ",
	ghost: "\n        float lift = wave(7.0);\n        p.y += 9.0 * lift * AMOUNT;\n        vec4 src = portrait(p);\n        vec3 frost = accent(vec3(.65,.85,1));\n        vec3 c = mix(saturation(rgb(src), .39), duotone(rgb(src), vec3(.06,.16,.20), frost * 1.26), .54);\n        vec4 back = paint(frost, glow(p, 15.0) * .46 * uGlow);\n        if (uDecorations > .0) {\n            if (VARIANT == 1) {\n                back = over(paint(frost, glow(p + vec2(0,10), 8.0) * .33 * uGlow), back);\n                back = over(paint(frost, glow(p + vec2(0,31), 21.0) * .28 * uGlow), back);\n            } else {\n                float phase = fract(uTime / 4.5);\n                vec2 center = uSize * vec2(.5, .78);\n                vec2 echo = center + (p - center + vec2(0,14.0 * phase)) / (1.0 + .08 * phase);\n                back = over(paint(frost, glow(echo, 8.0) * sin(phase * 3.14159) * .42), back);\n            }\n        }\n        return over(paint(c, src.a * (.5 + .28 * lift)), back);\n    ",
	glitch: "\n        float phase = fract(uTime / 3.4);\n        float tick = floor(uTime * 26.0);\n        float burst = step(.84, phase) * (1.0 - step(.93, phase)) * uDecorations;\n        float rows = hash(vec2(floor(p.y / (uSize.y * .14)), tick));\n        float slip = burst * (rows - .5) * 28.0;\n        vec2 q = p + vec2(slip, .0);\n        vec4 src = portrait(q);\n        vec2 shift = vec2(1.5 + burst * 4.5, 0) * AMOUNT;\n        vec4 cyan = paint(accent(vec3(0,.88,1)), portrait(q + shift).a * (.35 + burst * .45));\n        vec4 red = paint(vec3(1,0,.24), portrait(q - shift).a * (.35 + burst * .45));\n        vec3 c = mix(rgb(src), rgb(src).bgr, burst * step(.63, rows) * .48);\n        return over(paint(c, src.a), over(cyan, red));\n    ",
	fire: "\n        vec4 src = portrait(p);\n        vec3 c = rgb(src);\n        vec3 orange = accent(vec3(1,.28,.035));\n        float pulse = wave(2.3);\n        bool charred = VARIANT == 2;\n        float halo = glow(p, 12.0);\n        vec4 back = paint(orange, halo * AMOUNT * (charred ? .14 : .54) * uGlow);\n        if (VARIANT == 0) {\n            c = saturation(sepia(c,.35),1.35) * vec3(1.12,1.03,.94);\n            if (uDecorations > 0.0) {\n                // Read the silhouette below this pixel to keep the flames rooted to the figure.\n                float flame = cloud(p / vec2(10,26) + vec2(.22 * sin(uTime * 1.7), uTime * 2.6));\n                float rise = 8.0 + 30.0 * smoothstep(.31,.77,flame);\n                float plume = glow(p + vec2(0,rise), 6.0);\n                float tongue = smoothstep(.25,.65,plume) * smoothstep(.33,.69,flame);\n                float core = smoothstep(.16,.72,halo) * smoothstep(.28,.72,flame);\n                vec3 hot = mix(orange,highlight(vec3(1,.91,.48)),core);\n                back = over(paint(hot,tongue * AMOUNT * .94 * uGlow),back);\n                if (src.a > 0.0) {\n                    float rim = clamp((src.a - glow(p,5.0)) * 1.5,0.0,1.0);\n                    c = screenColor(c,hot * (.12 + rim * (.40 + .28 * pulse)));\n                }\n            }\n        } else {\n            c = charred ? contrast(sepia(c,.4) * .36,1.23)\n                        : contrast(saturation(sepia(c,.62),1.42) * .74,1.28);\n            if (uDecorations > 0.0) {\n                if (src.a > 0.0) {\n                    float heat = abs(cloud(p / 34.0) - .47);\n                    float veins = 1.0 - smoothstep(.008,charred ? .032 : .054,heat);\n                    float gaps = smoothstep(charred ? .54 : .27,.77,noise(p / 17.0 + 2.0));\n                    float coal = noise(p / 2.0);\n                    c += (coal - .5) * (charred ? .18 : .08);\n                    c = screenColor(c,mix(orange,highlight(vec3(1,.78,.30)),veins * .68)\n                                      * veins * gaps * (.46 + .52 * wave(3.7)));\n                }\n                if (charred) {\n                    float smoke = cloud(p / vec2(18,39) + vec2(.5,uTime * .76));\n                    float plume = glow(p + vec2(0,29.0),19.0);\n                    back = over(paint(vec3(.42,.39,.36),plume * smoothstep(.28,.71,smoke) * .77 * uGlow),back);\n                }\n            }\n        }\n        if (src.a < .999 && uDecorations > 0.0) {\n            // Move a sparse, seeded grid upwards. The silhouette supplies the spawning area.\n            vec2 air = (p + vec2(sin(p.y * .07 + uTime * 1.4) * 4.0,uTime * 32.0)) / vec2(12,19);\n            vec2 cell = floor(air);\n            float seed = hash(cell);\n            if (seed > (charred ? .88 : .66)) {\n                vec2 offset = vec2(.23) + .54 * vec2(hash(cell + 8.7),hash(cell - 12.3));\n                float distanceToSpark = length((fract(air) - offset) * vec2(12,14));\n                float reach = glow(p + vec2(0,18.0 + 30.0 * seed),11.0);\n                float spark = (1.0 - smoothstep(.32,1.65,distanceToSpark)) * smoothstep(.10,.55,reach);\n                vec3 ember = mix(accent(vec3(1,.46,.13)),highlight(vec3(1,.88,.53)),wave(1.9 + seed));\n                back = over(paint(ember,spark * AMOUNT * uGlow),back);\n            }\n        }\n        return over(paint(c,src.a),back);\n    ",
	ice: "\n        vec4 src = portrait(p);\n        vec3 frost = vec3(.59,.85,1);\n        vec3 c = duotone(contrast(rgb(src),1.07), vec3(.014,.09,.16), vec3(.64,1.14,1.40));\n        float edge = glow(p, 2.3);\n        if (VARIANT == 0) {\n            c = mix(rgb(src), c, .57);\n        } else if (VARIANT == 1) {\n            frost = vec3(.72,.89,1);\n            float l = lightness(rgb(src));\n            c = mix(saturation(rgb(src), .20), vec3(.06,.17,.29) + l * vec3(.72,.86,.94), .82);\n            if (src.a > 0.0 && uDecorations > 0.0) {\n                float rim = clamp((src.a - glow(p, 7.0)) * 2.0, 0.0, 1.0);\n                vec2 grain = rotate(p,.45);\n                float rime = cloud(grain / vec2(26,43));\n                float frostCover = smoothstep(.43,.78,rime + .29 * rim);\n                float needles = noise(grain / vec2(1.4,4.3));\n                float iceDust = smoothstep(.51,.90,needles) * frostCover;\n                c = mix(c, frost, frostCover * .40 + rim * .26);\n                c = screenColor(c, vec3(.80,.94,1) * iceDust * .39);\n            }\n        } else if (src.a > 0.0) {\n            if (uDecorations > 0.0) {\n                float scale = max(18.0, min(uImage.z,uImage.w) * .23);\n                vec2 tile = rotate((p - uImage.xy) / scale,-.40) / vec2(1.0,1.60);\n                vec2 cell = floor(tile), local = fract(tile);\n                float nearest = 10.0, second = 10.0;\n                vec2 facet = vec2(0), other = vec2(0), id = cell;\n                // Jittered sites give each facet a different size and angle.\n                for (int y = -1; y <= 1; y++) {\n                    for (int x = -1; x <= 1; x++) {\n                        vec2 offset = vec2(float(x),float(y));\n                        vec2 key = cell + offset;\n                        vec2 site = offset + .19 + .62 * vec2(hash(key),hash(key + 19.7));\n                        vec2 delta = site - local;\n                        float distanceToSite = dot(delta,delta);\n                        if (distanceToSite < nearest) {\n                            second = nearest; other = facet;\n                            nearest = distanceToSite; facet = delta; id = key;\n                        } else if (distanceToSite < second) {\n                            second = distanceToSite; other = delta;\n                        }\n                    }\n                }\n                float boundary = (second - nearest) / max(.01, 2.0 * length(other - facet));\n                float face = hash(id + 6.3), angle = TAU * hash(id - 7.2);\n                vec2 slant = vec2(cos(angle),sin(angle));\n                vec2 refractedUV = imageUV(p + slant * scale * (.04 + .12 * face));\n                vec4 refracted = textureLod(uTexture,refractedUV,0.0);\n                if (any(lessThan(refractedUV,vec2(0))) || any(greaterThan(refractedUV,vec2(1)))) refracted = src;\n                vec3 figure = mix(rgb(src),rgb(refracted),.44 * refracted.a);\n                float l = lightness(figure);\n                vec3 tint = mix(vec3(.15,.74,.92),vec3(.52,.49,.94),face);\n                float plane = .67 + .58 * face - .46 * dot(facet,slant);\n                c = (vec3(.035,.09,.22) + l * vec3(.77,1.0,1.09)) * plane;\n                c += tint * (.10 + .14 * face);\n                float bevel = 1.0 - smoothstep(.012,.080,boundary);\n                float glint = pow(max(0.0,dot(slant,vec2(cos(uTime*.48),sin(uTime*.48)))),14.0);\n                c = screenColor(c,tint * glint * (.10 + .24 * bevel));\n                float lit = smoothstep(-.45,.62,dot(normalize(other - facet),vec2(-.77,-.64)));\n                c *= 1.0 - bevel * (1.0 - lit) * .35;\n                float line = 1.0 - smoothstep(.003,.023,boundary);\n                c = screenColor(c,mix(tint,vec3(.90,.99,1),lit) * (bevel * .18 + line * (.16 + .49 * lit)));\n            }\n        }\n        if (uDecorations > 0.0) {\n            float glint = hash(floor(p / 9.0));\n            float spark = step(.92, glint) * wave(2.7 + 3.1 * glint)\n                        * (1.0 - smoothstep(.04,.19,length(fract(p / 9.0)-.5)));\n            c = screenColor(c, frost * spark * (VARIANT == 1 ? .13 : .9));\n        }\n        float bloom = VARIANT == 2 ? .52 : .76;\n        return over(paint(mix(rgb(src),materialTint(c),AMOUNT),src.a), paint(accent(frost), AMOUNT * uGlow * (.35 * edge + bloom * glow(p,15.0))));\n    ",
	gold: "\n        vec4 src = portrait(p);\n        vec4 halo = paint(accent(vec3(1,.78,.22)), glow(p,8.0) * .20 * uGlow);\n        if (src.a <= 0.0) return halo;\n        float l = clamp(lightness(rgb(src)),0.0,1.0);\n\n        // A swollen silhouette gives solid volume: lit from the upper left, never darker than deep gold.\n        float texelsPerPx = float(textureSize(uTexture,0).x) / uImage.z;\n        float radius = max(7.0, uImage.z * .065);\n        float bulgeLod = max(0.0, log2(radius * texelsPerPx));\n        vec2 bx = vec2(radius,0), by = vec2(0,radius);\n        vec2 slope = vec2(softTap(p + bx,bulgeLod) - softTap(p - bx,bulgeLod),\n                          softTap(p + by,bulgeLod) - softTap(p - by,bulgeLod));\n        vec3 n = normalize(vec3(-1.3 * slope, 1.0));\n        vec3 toLight = normalize(vec3(-.45,-.60,.66));\n        float volume = dot(n,toLight) - toLight.z;\n        float spec = pow(max(0.0, dot(n, normalize(toLight + vec3(0,0,1)))), 36.0);\n\n        // The painted shading survives as engraving, compressed so no area turns to shadow.\n        float tone = mix(.28,.84,l) + .62 * volume + .30 * spec;\n        vec3 c = mix(vec3(.36,.235,.02),vec3(.88,.64,.05),smoothstep(.10,.50,tone));\n        c = mix(c,vec3(1,.82,.10),smoothstep(.46,.78,tone));\n        c = mix(c,vec3(1,.92,.40),smoothstep(.80,1.05,tone));\n        c = mix(c,vec3(1,.97,.70),smoothstep(1.05,1.30,tone));\n\n        // Sample across the light direction to pick out silhouette and raised details.\n        vec2 uv = imageUV(p);\n        vec2 tap = .012 * vec2(1,.65 * uImage.z / uImage.w);\n        float lod = log2(max(1.0,float(textureSize(uTexture,0).x) * .005));\n        vec4 gradient = textureLod(uTexture,uv + tap,lod) - textureLod(uTexture,uv - tap,lod);\n        float relief = lightness(gradient.rgb) + .25 * gradient.a;\n        float edge = smoothstep(.035,.31,relief);\n        float lit = smoothstep(.19,.74,l);\n        c = mix(c,vec3(1,.92,.52),edge * (.14 + .22 * lit));\n\n        float reflection = uv.x - .36 * (uv.y - .5) + .15 * (l - .5) + .30 * relief;\n        float key = 1.0 - smoothstep(.014,.105,abs(reflection - .36));\n        c = mix(c,vec3(1,.95,.62),key * (.10 + .40 * lit));\n\n        float pos = mix(-.45,1.45,smoothstep(.08,.63,fract(uTime / 6.2)));\n        float sweep = abs(reflection - pos);\n        float shine = (1.0 - smoothstep(.008,.11,sweep)) * (.09 + .20 * lit)\n                    + (1.0 - smoothstep(.003,.026,sweep)) * (.06 + .24 * lit + .26 * edge);\n        c = mix(c,vec3(1,.97,.74),min(1.0, shine * AMOUNT) * uDecorations * uMotion);\n        return over(paint(materialTint(c),src.a),halo);\n    ",
	stone: "\n        vec4 src = portrait(p);\n        vec3 c = src.a > 0.0 ? materialTint(stoneMaterial(p,src,VARIANT)) : vec3(0);\n        return aura(paint(c,src.a),p-vec2(0,2),vec3(0),5.0,.66);\n    ",
	cracked: "\n        vec4 src = portrait(p);\n        vec3 c = vec3(0);\n        if (src.a > 0.0) {\n            c = materialTint(stoneMaterial(p,src,0));\n            if (uDecorations > 0.0) {\n                vec4 cracks = texture(uCracks, p / uSize);\n                c = c * (1.0 - cracks.a) + cracks.rgb;\n            }\n        }\n        return aura(paint(c,src.a),p-vec2(0,2),vec3(0),5.0,.66);\n    ",
	xray: "\n        vec4 src = portrait(p);\n        // Match the original CSS negative, including the 165-degree rotation of the sepia tint.\n        float exposure = AMOUNT * .9 * clamp(1.1 - 1.2 * lightness(rgb(src)),0.0,1.0);\n        vec3 tint = clamp(sepia(vec3(exposure),1.0),0.0,1.0);\n        mat3 hue = mat3(-.6023,.4558,.2151, 1.2206,.4759,1.5907, .3817,.0683,-.8057);\n        vec3 c = saturation(clamp(hue * tint,0.0,1.0),.9);\n        vec4 back = paint(accent(vec3(.67,.90,1)),uGlow * (.44 * glow(p,4.0) + .75 * glow(p,12.0)));\n        return over(paint(materialTint(c),src.a),back) * (.90 + .10 * wave(5.0));\n    ",
	memory: "\n        vec4 src = portrait(p);\n        vec3 c = materialTint(contrast(sepia(rgb(src),.9 * AMOUNT),.9) * 1.10);\n        return aura(paint(c,src.a),p,accent(vec3(.96,.80,.48)),20.0,(.55 + .22 * wave(6.0)) * uDecorations);\n    ",
	old_film: "\n        vec2 jitter = vec2(0);\n        if (uMotion > .5 && uDecorations > 0.0) {\n            float tick = floor(uTime * 8.0);\n            jitter = (vec2(hash(vec2(tick,1.0)),hash(vec2(tick,2.0))) - .5) * vec2(1.2,.8);\n        }\n        p += jitter;\n        vec4 src = portrait(p);\n        vec2 uv = imageUV(p);\n        // Old film: soft focus, darker edges, gate jitter, grain and scratches.\n        vec4 soft = textureLod(uTexture,clamp(uv,0.0,1.0),1.6);\n        vec3 c = contrast(sepia(mix(rgb(src),rgb(soft),.35),.9),.9) * 1.10;\n        float faded = smoothstep(.2,1.0,length((uv - vec2(.5,.45)) * vec2(1.25,1.0)));\n        c = mix(c, c * vec3(.62,.50,.38) + vec3(.05,.03,.01), faded * .6);\n        c *= .95 + .05 * hash(vec2(floor(uTime * 12.0),5.0)) * uMotion;\n        c += (hash(floor(p) + floor(uTime * 9.0) * .73) - .5) * .14 * AMOUNT * uDecorations;\n        float scratch = step(.992,hash(vec2(floor(p.x),floor(uTime * 3.0))));\n        c += vec3(.35,.30,.20) * scratch * .5 * uDecorations;\n        c = materialTint(c);\n        return aura(paint(c,src.a),p,accent(vec3(.96,.80,.48)),20.0,(.55 + .22 * wave(6.0)) * uDecorations);\n    ",
	dream: "\n        vec4 src = portrait(p);\n        vec3 c = mix(rgb(src),duotone(rgb(src),vec3(.08,.15,.25),vec3(.67,.97,1.15)),.54) * 1.12;\n        return aura(paint(mix(c,materialTint(c),.5),src.a),p,accent(vec3(.52,.70,1)),22.0,AMOUNT * (.62 + .22 * wave(6.8)) * uDecorations);\n    ",
	noir: "\n        vec4 src = portrait(p);\n        float c = ((lightness(rgb(src)) - .5) * 1.65 * AMOUNT + .5) * .90;\n        float grain = hash(floor(p) + floor(uTime * 12.0) * .37);\n        float scratches = step(.994,hash(vec2(floor(p.x),floor(uTime * 4.0))));\n        c += ((grain - .5) * .12 + .18 * scratches) * uDecorations;\n        return aura(paint(materialTint(vec3(c)),src.a),p,vec3(0),6.0,.9);\n    ",
	neon: "\n        vec4 src = portrait(p);\n        vec3 tint = VARIANT == 0 ? vec3(1,.31,.85) : VARIANT == 1 ? vec3(.243,.91,1) : vec3(.71,1,.23);\n        vec3 glowTint = VARIANT == 2 ? vec3(1,.94,.23) : mix(tint,vec3(.24,.65,1),.44);\n        vec2 r = vec2(1.8,0) * AMOUNT;\n        float outline = max(max(portrait(p+r).a,portrait(p-r).a),max(portrait(p+r.yx).a,portrait(p-r.yx).a));\n        vec2 d = vec2(1.25) * AMOUNT;\n        outline = max(outline, max(max(portrait(p+d).a,portrait(p-d).a),\n                                   max(portrait(p+d*vec2(1,-1)).a,portrait(p+d*vec2(-1,1)).a)));\n        float cropped = cropEdge(imageUV(p));\n        vec4 rim = paint(accent(tint),outline * (1.0 - cropped));\n        vec4 halo = paint(accent(glowTint),glow(p,7.0)*.75*uGlow * (1.0 - cropped));\n        return over(paint(contrast(rgb(src)*.14,1.2),src.a),over(rim,halo));\n    ",
	invisible: "\n        vec4 src = portrait(p);\n        vec4 base = aura(paint(contrast(rgb(src)*.7,.85),src.a),p,accent(vec3(.70,.88,1)),7.0,.85);\n        return base * AMOUNT * (.14 + .15 * wave(3.2));\n    ",
	rage: "\n        float phase = fract(uTime / 4.6);\n        float shaking = (step(.17,phase)-step(.24,phase)) + (step(.62,phase)-step(.72,phase));\n        shaking *= AMOUNT * uDecorations * step(.5,uGlow);\n        p += shaking * vec2(sin(uTime*113.0)*4.0,cos(uTime*197.0)*2.0);\n        vec4 src = portrait(p);\n        float pulse = wave(2.2);\n        // Keep skin and cloth recognisable; the anger sits in the edge light and the aura.\n        vec3 c = saturation(rgb(src),1.08+.18*pulse) * vec3(1.05,.93,.91);\n        float rim = clamp((src.a - glow(p,3.5)) * 1.6,0.0,1.0);\n        c = screenColor(c, accent(vec3(.95,.08,.04)) * rim * (.3 + .4 * pulse) * uDecorations);\n        vec3 deep = accent(vec3(.82,.03,.02)), hot = highlight(vec3(1,.36,.08));\n        vec4 back = paint(deep, glow(p,13.0) * (.5 + .22 * pulse) * uGlow);\n        if (uDecorations > 0.0) {\n            float lick = cloud(p / vec2(11,20) + vec2(0,uTime * 3.4));\n            float flare = smoothstep(.38,.74,lick);\n            float spike = glow(p + vec2(0,4.0 + 11.0 * flare),8.0) * flare;\n            back = over(paint(mix(deep,hot,flare * .6), spike * .55 * uGlow), back);\n        }\n        return over(paint(c,src.a),back);\n    ",
	possessed: "\n        vec4 src = portrait(p);\n        vec3 c = contrast(saturation(rgb(src),.6),1.25) * .61;\n        vec4 back = paint(mix(vec3(.24,.001,.02),uAccent.rgb*.4,uAccent.a),glow(p,15.0)*uGlow*(.72+.26*wave(5.0)));\n        if (uDecorations > 0.0) {\n            float smoke = cloud(p/vec2(31,47) + vec2(.2,uTime*.55));\n            float mask = ellipse(p/uSize,vec2(.5,.49),vec2(.67,.71));\n            back = over(paint(accent(vec3(.47,.013,.041)),AMOUNT * smoothstep(.30,.71,smoke)*mask*.92*uGlow),back);\n        }\n        return over(paint(c,src.a),back);\n    ",
	drunk: "\n        float sway = (2.0 * wave(VARIANT == 2 ? 3.4 : 4.2) - 1.0) * uMotion;\n        vec2 anchor = uSize * vec2(.5,1.0);\n        float amplitude = AMOUNT * (VARIANT == 0 ? 1.0 : VARIANT == 1 ? .44 : 1.95);\n        p = rotate(p-anchor,-.028*sway*amplitude) + anchor - vec2(4.0*sway*amplitude,0);\n        vec4 src = portrait(p);\n        vec3 c = saturation(sepia(rgb(src),.15),1.15);\n        if (uDecorations == 0.0 || uMotion == 0.0) return paint(c,src.a);\n        vec4 echo = portrait(p - vec2(sway * 6.0 * amplitude,uMotion * (VARIANT == 2 ? -sway*2.0 : 0.0)));\n        float amount = (VARIANT == 2 ? .51 : .30 * min(1.0,amplitude)) + .08*sway;\n        return over(paint(materialTint(saturation(sepia(rgb(echo),.18),1.17)),echo.a * amount),paint(c,src.a));\n    ",
	holy: "\n        vec4 src = portrait(p);\n        if (uDecorations == 0.0 || src.a >= 1.0) return src;\n        bool radiant = VARIANT == 1;\n        vec3 amber = accent(vec3(1,.66,.25));\n        vec3 warm = mix(vec3(1,.85,.55),mix(uAccent.rgb,vec3(1),.18),uAccent.a);\n        vec3 white = highlight(vec3(1,.98,.89));\n        vec2 head = p - vec2(uSize.x*.5,uImage.y + uImage.w*.11) - uAdjust.xy * uImage.zw;\n        float angle = atan(head.y,head.x);\n        float radius = min(uImage.z,uImage.w*.72) * .185 * uAdjust.z;\n        float distanceToRing = length(head) - radius;\n        float width = max(1.55,radius*.066);\n        float edge = distanceToRing / width;\n        float streak = .5 + .5 * cos(2.0*angle + .38);\n        float pulse = (.88 + .12 * wave(5.0)) * uGlow;\n        float core = exp(-1.9 * edge * edge);\n        float shoulder = exp(-.27 * edge * edge);\n        float spill = exp(-.033 * edge * edge);\n\n        vec2 uv = p/uSize;\n        float shaftWidth = abs(head.x) / (radius * 3.2);\n        float shaft = exp(-6.0 * shaftWidth * shaftWidth)\n                    * smoothstep(-.63,-.38,uv.y) * (1.0-smoothstep(-.04,.27,head.y/uImage.w));\n        vec4 back = paint(white,shaft * (.48 + .13 * wave(9.0)) * uGlow);\n        float rays = pow(.5 + .5*cos(9.0*(angle - TAU*uTime/80.0)),3.0);\n        float headLight = ellipse(head,vec2(0),vec2(radius*2.55,radius*2.95));\n        back = over(paint(warm,headLight * (.26 + .34*rays) * pulse),back);\n        back = over(paint(warm,glow(p,radiant ? 20.0 : 12.0) * (radiant ? .67 : .41) * uGlow),back);\n        if (radiant) {\n            vec2 chest = p - vec2(uSize.x*.5,uImage.y + uImage.w*.40);\n            float burst = pow(.5+.5*cos(15.0*(atan(chest.y,chest.x)+TAU*uTime/120.0)),4.0);\n            float bloom = ellipse(chest / uSize,vec2(0),vec2(1.05,.59));\n            back = over(paint(warm,bloom*(.40+.61*burst)*uGlow),back);\n        }\n        // A hot core and two falloffs give the ring a lit cross-section.\n        back = over(paint(amber,spill * (.26 + .13*streak) * pulse),back);\n        back = over(paint(warm,shoulder * (.45 + .24*streak) * pulse),back);\n        back = over(paint(white,core * (.83 + .17*streak) * pulse),back);\n        return over(src,back);\n    ",
	marionette: "\n        if (uDecorations == 0.0) return portrait(p);\n        float speaking = step(.5, uGlow);\n        float taut = mix(1.0 - smoothstep(0.0, .24, uCue), smoothstep(0.0, .15, uCue), speaking);\n        if (uMotion == 0.0) taut = speaking;\n        float pull = smoothstep(0.0, .19, uCue) * (1.0 - .68 * smoothstep(.19, .70, uCue));\n        float swayTime = max(0.0, uCue - .18);\n        float sway = sin(swayTime * 9.8) * exp(-swayTime * 2.8)\n                   * smoothstep(0.0, .13, swayTime) * (1.0 - smoothstep(1.42, 1.62, swayTime));\n        float angle = .019 * sway * speaking * uMotion;\n        vec2 pivot = uImage.xy + uImage.zw * uThreadCenter;\n        float lift = clamp(uImage.w * .022, 3.0, 9.0) * mix(.32 * taut, pull, speaking);\n        vec2 shift = vec2(sway * 2.5 * speaking, -lift) * uMotion;\n        vec4 src = portrait(pivot + rotate(p - pivot - shift, -angle));\n        if (src.a >= .999) return src;\n\n        float threads = 0.0, shadows = 0.0;\n        vec2 anchors[3] = vec2[3](uThreadLeft, uThreadCenter, uThreadRight);\n        for (int i = 0; i < 3; i++) {\n            vec2 point = uImage.xy + uImage.zw * anchors[i] + vec2(0, 2.0);\n            vec2 end = pivot + rotate(point - pivot, angle) + shift;\n            float side = float(i) - 1.0;\n            float topX = point.x + side * min(22.0, uImage.z * .10);\n            float t = clamp((p.y + uPadding.y) / max(1.0, end.y + uPadding.y), 0.0, 1.0);\n            float slack = (1.0 - taut) * (i == 1 ? -5.0 : side * 9.0);\n            float threadX = mix(topX, end.x, t) + 4.0 * t * (1.0 - t) * slack;\n            float distance = abs(p.x - threadX) / AMOUNT;\n            float span = 1.0 - smoothstep(end.y - .35, end.y + 1.2, p.y);\n            threads = max(threads, (1.0 - smoothstep(.18, .9, distance)) * span);\n            shadows = max(shadows, (1.0 - smoothstep(.5, 1.6, distance)) * span);\n        }\n        vec4 silk = over(paint(accent(vec3(.89, .81, .68)), threads * mix(.69, .93, taut)),\n                         paint(vec3(.17, .11, .085), shadows * .70));\n        return over(src, silk);\n    ",
	living_engraving: "\n        vec4 src = portrait(p);\n        vec2 uv = imageUV(p);\n        float bleed = noise(p * .36);\n        float tip = uv.y * .76 + uv.x * .24 + (bleed - .5) * .025;\n        float sweep = mix(-.08, 1.13, uCue);\n        float reveal = 1.0 - smoothstep(sweep - .025, sweep + .018, tip);\n\n        // The leading stroke follows the actual alpha edge of the figure.\n        vec2 d = vec2(mix(.82, 1.6, bleed), 0);\n        vec4 left = portrait(p - d), right = portrait(p + d);\n        vec4 up = portrait(p - d.yx), down = portrait(p + d.yx);\n        float innerAlpha = min(min(left.a, right.a), min(up.a, down.a));\n        float outerAlpha = max(max(left.a, right.a), max(up.a, down.a));\n        float contour = smoothstep(.08, .88, outerAlpha - innerAlpha);\n        float body = 1.0 - smoothstep(sweep - .105, sweep - .025, tip);\n        vec3 ink = accent(vec3(.135, .100, .085));\n        vec3 inkEdge = mix(ink, vec3(.78, .65, .49), .72 * (1.0 - src.a));\n        vec4 outline = paint(inkEdge, contour * reveal * .94);\n        if (src.a <= .001) return outline;\n\n        float tone = smoothstep(.045, .88, lightness(rgb(src)));\n        float tooth = noise(p * vec2(.30, 1.55)) * .58 + hash(floor(p * 1.6)) * .42;\n        vec3 paper = vec3(.956, .907, .797) + (tooth - .5) * mix(.06, .16, tone);\n        float warp = (noise(p * .09) - .5) * .95 + (bleed - .5) * .56;\n        float diagonals = abs(fract((p.x * .59 + p.y * .81 + warp) * AMOUNT / 4.2) - .5);\n        float crossings = abs(fract((p.x * -.78 + p.y * .63 + warp) * AMOUNT / 5.4) - .5);\n        float shadow = 1.0 - tone;\n        float hatch = (1.0 - smoothstep(.04 + shadow * .21, .12 + shadow * .21, diagonals))\n                    * smoothstep(.10, .51, shadow);\n        float crosshatch = (1.0 - smoothstep(.045 + shadow * .12, .13 + shadow * .12, crossings))\n                         * smoothstep(.49, .91, shadow);\n        float linework = smoothstep(.08, .29, max(abs(lightness(rgb(left)) - lightness(rgb(right))),\n                                                  abs(lightness(rgb(up)) - lightness(rgb(down)))))\n                       * innerAlpha;\n        vec3 printed = mix(paper, ink, shadow * .23);\n        printed = mix(printed, ink, max(max(hatch * .79, crosshatch * .74), linework * .56));\n        return over(outline, paint(printed, src.a * body));\n    ",
	vhs: "\n        vec4 src = portrait(p);\n        vec3 c = rgb(src);\n        if (uLite < .5) {\n            float phase = fract(uTime / 5.0);\n            float tear = (step(.4,phase)-step(.452,phase)) + .72*(step(.8,phase)-step(.854,phase));\n            float row = hash(vec2(floor((p.y - uTime*45.0) / 3.0),7.0));\n            float slip = (step(.91,row) - (1.0-step(.085,row))) * (1.2+tear*12.0);\n            vec2 q = p + vec2(slip,0);\n            vec2 offset = vec2(2.5 * AMOUNT,0);\n            vec4 red = portrait(q-offset), mid = portrait(q), blue = portrait(q+offset);\n            src.a = max(red.a,max(mid.a,blue.a));\n            c = vec3(red.r,mid.g,blue.b)/max(src.a,.0001);\n        }\n        float streak = 1.0-smoothstep(.0,.077,abs(p.y/uSize.y-mix(-.2,1.2,fract(uTime/2.6))));\n        float scan = 1.0-smoothstep(.15,.34,fract(p.y/3.0));\n        c = contrast(saturation(c,1.25),1.1)*1.04;\n        c = screenColor(c*(1.0-.28*scan*uDecorations*accent(vec3(1))),accent(vec3(1)) * streak*.2*uDecorations);\n        return paint(c,src.a);\n    "
};
function Je(e) {
	return `${Ge}\n${e === "stone" || e === "cracked" ? Ke : ""}\n${e === "cracked" ? "uniform sampler2D uCracks;" : ""}\n${e === "living_engraving" || e === "marionette" ? "uniform float uCue;" : ""}\n${e === "lit" ? "uniform vec4 uLight, uLightColor;" : ""}\n${e === "marionette" ? "\n        uniform vec2 uPadding;\n        uniform vec2 uThreadLeft, uThreadCenter, uThreadRight;" : ""}\n#define VARIANT int(uVariant)
        vec4 drawEffect(vec2 p) { ${qe[e]} }
        void main() { color = drawEffect(vPoint) * uOpacity; }
    `;
}
// scripts/visual-dialog/visual-effects/character-fx/portrait-mesh.ts
var Ye = /* @__PURE__ */ new Set([
	"cracked",
	"neon",
	"neon:cyan",
	"neon:acid",
	"stone",
	"stone:mossy",
	"stone:polished"
]), Xe = /* @__PURE__ */ new Set([
	"glitch",
	"vhs",
	"rage",
	"drunk"
]), Ze = 520, $ = 1800;
function Qe(e) {
	let t = new OffscreenCanvas(64, 64).getContext("2d");
	t.drawImage(e, 0, 0, 64, 64);
	let { data: n } = t.getImageData(0, 0, 64, 64), r = Array(64).fill(64), i = 64, a = 0;
	for (let e = 0; e < 64; e++) for (let t = 0; t < 64; t++) n[(e * 64 + t) * 4 + 3] < 128 || (r[t] = Math.min(r[t], e), i = Math.min(i, e), a = e);
	let o = i + (a - i) * .65, s = r.map((e, t) => t).filter((e) => r[e] <= o);
	return [
		.17,
		.5,
		.83
	].map((e) => {
		if (!s.length) return [e, .15];
		let t = s[0] + e * (s.at(-1) - s[0]), n = s.reduce((e, n) => Math.abs(n - t) < Math.abs(e - t) ? n : e);
		return [(n + .5) / 64, (r[n] + .5) / 64];
	});
}
var $e = class {
	canvas;
	source;
	openings;
	hairs;
	constructor(t) {
		let n = d(`crack|${t}`);
		this.openings = [], this.hairs = [];
		let r = 3 + Math.floor(n() * 2);
		for (let e = 0; e < r; e++) {
			let e = _(n, {
				x: 20 + n() * 60,
				y: 14 + n() * 140,
				angle: n() * Math.PI * 2,
				length: 60 + n() * 60,
				width: 2.6 + n() * 1.4,
				maxDepth: 2,
				step: 9,
				bounds: {
					w: 100,
					h: 200
				}
			});
			for (let t of e.branches) {
				let e = v(t, n);
				e ? this.openings.push(e) : this.hairs.push(t.pts);
			}
		}
		this.canvas = new OffscreenCanvas(1, 1), this.source = new e({ resource: this.canvas });
	}
	resize(e, t, n) {
		this.source.resize(Math.ceil(e * n), Math.ceil(t * n));
		let r = this.canvas.getContext("2d");
		r.setTransform(n, 0, 0, n, 0, 0), r.clearRect(0, 0, e, t), r.lineCap = r.lineJoin = "round";
		let i = (n, r) => new Path2D(n.map((n) => y(n.map(({ x: n, y: r }) => ({
			x: n * e / 100,
			y: r * t / 200
		})), 0, 0, r)).join("")), a = i(this.openings, !0), o = i(this.hairs, !1);
		r.lineWidth = 2.4, r.strokeStyle = "rgba(255,255,255,0.35)", r.stroke(a), r.stroke(o), r.lineWidth = 1.1, r.fillStyle = r.strokeStyle = "rgba(8,6,4,0.92)", r.stroke(o);
		for (let e of this.openings) r.fill(i([e], !0));
		this.source.update();
	}
}, et = class {
	base;
	animated;
	frameInterval;
	texture;
	shader;
	mesh;
	root;
	constructs;
	cracks;
	inactivePlaybackRate;
	uniforms;
	suspensionReady;
	cueStart;
	speaking;
	entering;
	constructor(e, t, r, i) {
		let c = i ? `${r}:${i}` : r;
		this.base = r === "holy_radiant" ? "holy" : r, this.animated = !Ye.has(c) && r !== "living_engraving" && r !== "marionette", this.frameInterval = Xe.has(r) ? 0 : 28;
		let l = Math.max(0, u[this.base]?.findIndex((e) => e.id === c) ?? 0);
		this.texture = new p(e, !Q(r));
		let d = {
			uTexture: this.texture.source,
			effect: {
				uSurface: {
					value: /* @__PURE__ */ new Float32Array(2),
					type: "vec2<f32>"
				},
				uSize: {
					value: /* @__PURE__ */ new Float32Array(2),
					type: "vec2<f32>"
				},
				uPadding: {
					value: /* @__PURE__ */ new Float32Array(2),
					type: "vec2<f32>"
				},
				uImage: {
					value: /* @__PURE__ */ new Float32Array(4),
					type: "vec4<f32>"
				},
				uTime: {
					value: 0,
					type: "f32"
				},
				uAccent: {
					value: /* @__PURE__ */ new Float32Array(4),
					type: "vec4<f32>"
				},
				uAdjust: {
					value: /* @__PURE__ */ new Float32Array(4),
					type: "vec4<f32>"
				},
				uGlow: {
					value: 1,
					type: "f32"
				},
				uDecorations: {
					value: 1,
					type: "f32"
				},
				uMotion: {
					value: 1,
					type: "f32"
				},
				uLite: {
					value: 0,
					type: "f32"
				},
				uVariant: {
					value: l,
					type: "f32"
				},
				...f()
			}
		};
		if (r === "cracked" && (this.cracks = new $e(t), d.uCracks = this.cracks.source), Q(r) && (d.effect.uLight = {
			value: /* @__PURE__ */ new Float32Array(4),
			type: "vec4<f32>"
		}, d.effect.uLightColor = {
			value: /* @__PURE__ */ new Float32Array(4),
			type: "vec4<f32>"
		}), (r === "living_engraving" || r === "marionette") && (d.effect.uCue = {
			value: 0,
			type: "f32"
		}), r === "marionette") for (let e of [
			"uThreadLeft",
			"uThreadCenter",
			"uThreadRight"
		]) d.effect[e] = {
			value: /* @__PURE__ */ new Float32Array(2),
			type: "vec2<f32>"
		};
		let m = Q(r) ? "lit" : this.base;
		this.shader = s.from({
			gl: {
				vertex: We,
				fragment: Je(m),
				name: `vn-portrait-${m}`,
				preferredFragmentPrecision: "highp"
			},
			resources: d
		}), this.uniforms = this.shader.resources.effect.uniforms, this.mesh = new a({
			geometry: new o({
				positions: new Float32Array([
					0,
					0,
					1,
					0,
					1,
					1,
					0,
					1
				]),
				indices: new Uint32Array([
					0,
					1,
					2,
					0,
					2,
					3
				])
			}),
			shader: this.shader
		}), this.root = new n(), m === "lit" ? (this.constructs = new Ue(r, i), this.inactivePlaybackRate = 1, this.root.addChild(this.constructs.back, this.mesh, this.constructs.front)) : this.root.addChild(this.mesh);
	}
	padding(e, t, { x: n, y: r, size: i }) {
		if (this.base === "holy" || this.constructs) {
			let [a, o] = this.constructs?.padding(e, t) ?? [e * .58, t * .63], s = Math.max(0, i - 1);
			return [Math.ceil(a + e * Math.abs(n) + s * (e / 2 + a)), Math.ceil(o + t * Math.abs(r) + s * (t / 2 + o))];
		}
		if (this.base === "fire") return [
			36,
			66,
			24
		];
		if (this.base === "ghost" || this.base === "shadow" || this.base === "possessed") return [Math.ceil(Math.max(40, e * .22)), Math.ceil(Math.max(60, t * .24))];
		if (this.base === "marionette") return [
			36,
			Math.max(36, Math.ceil(window.innerHeight * 1.12 - t)),
			16
		];
		if (this.base === "living_engraving") return [8, 8];
		let a = this.base === "xray" || Ye.has(this.base) ? 16 : 36;
		return [a, a];
	}
	resize(e) {
		let { width: t, height: n, padX: r, padY: i, resolution: a } = e;
		if (this.texture.resize(e, this.uniforms.uImage), this.base === "marionette" && !this.suspensionReady) {
			let [e, t, n] = Qe(this.texture.raster);
			this.uniforms.uThreadLeft.set(e), this.uniforms.uThreadCenter.set(t), this.uniforms.uThreadRight.set(n), this.suspensionReady = !0;
		}
		this.cracks?.resize(t, n, a), this.uniforms.uSize.set([t, n]), this.uniforms.uPadding.set([r, i]);
	}
	update(e) {
		let { seconds: t, active: n, transitioning: r, motion: i, dirty: a, lite: o } = e, s = this.animated, { x: c, y: l, size: u, amount: d, rgb: f } = e.options;
		if (this.uniforms.uAdjust.set([
			c,
			l,
			u,
			d
		]), this.uniforms.uAccent.set(f ? [...f, e.options.strength] : [
			0,
			0,
			0,
			0
		]), this.uniforms.uTime = t, this.uniforms.uGlow = n ? 1 : .45, this.uniforms.uDecorations = +!r, this.uniforms.uMotion = +!!i, this.uniforms.uLite = +!!o, this.constructs) {
			e.image = this.uniforms.uImage, this.constructs.update(e);
			let t = this.constructs.light;
			if (t) {
				let { back: n } = this.constructs;
				this.uniforms.uLight.set([
					n.x - e.padX + t.x * u,
					n.y - e.padY + t.y * u,
					t.rx * u,
					t.ry * u
				]), this.uniforms.uLightColor.set([...t.color, t.amount]);
			} else this.uniforms.uLightColor.fill(0);
		}
		if (this.base === "living_engraving" && ((this.cueStart == null || e.entering && !this.entering) && (this.cueStart = e.now), this.entering = e.entering, i || (this.cueStart = e.now - Ze), this.uniforms.uCue = Math.min(1, (e.now - this.cueStart) / Ze), this.animated = this.uniforms.uCue < 1), this.base === "marionette") {
			let t = n && !r;
			this.speaking !== t && (this.cueStart = t || this.speaking ? e.now : e.now - $, this.speaking = t), (!i || r) && (this.cueStart = e.now - $);
			let a = t ? $ : 240, o = e.now - this.cueStart;
			this.uniforms.uCue = Math.min(o, a) / 1e3, this.animated = o < a;
		}
		return a || i && (this.animated || s);
	}
	destroy() {
		this.mesh.geometry.destroy(!0), this.root.destroy({ children: !0 }), this.constructs?.destroy(), this.shader.destroy(), this.cracks?.source.destroy(), this.texture.destroy();
	}
};
export { et as PortraitMesh };
