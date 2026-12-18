import { a as e, i as t, n, r } from "./pixi-ghost-trails-BKAtyx1s.js";
import { t as i } from "./easing-clG9C_9h.js";
import { n as a } from "./animation-readiness-lBpNrbgR.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/canvas/card-sprites.ts
var o = 5 / 7, s = 80, c = s / o, l = {
	spades: {
		color: "#202531",
		shape: "M0 -9 C3 -5 9 -2 9 2 C9 7 3 8 1 4 Q1 7 4 9 H-4 Q-1 7 -1 4 C-3 8 -9 7 -9 2 C-9 -2 -3 -5 0 -9Z"
	},
	hearts: {
		color: "#a92032",
		shape: "M0 9 C-3 5 -9 1 -9 -4 C-9 -9 -3 -11 0 -6 C3 -11 9 -9 9 -4 C9 1 3 5 0 9Z"
	},
	clubs: {
		color: "#202531",
		shape: "M0 -9 C5 -9 7 -4 4 0 C8 -2 12 3 8 7 C6 9 2 8 1 5 Q1 8 4 9 H-4 Q-1 8 -1 5 C-2 8 -6 9 -8 7 C-12 3 -8 -2 -4 0 C-7 -4 -5 -9 0 -9Z"
	},
	diamonds: {
		color: "#a92032",
		shape: "M0 -10 L8 0 0 10 -8 0Z"
	}
}, u = [
	"J",
	"Q",
	"K"
], d = [
	"A",
	"2",
	"3",
	"4",
	"5",
	"6",
	"7",
	"8",
	"9",
	"10",
	...u
], f = Object.keys(l), p = [...f.flatMap((e) => d.map((t) => `${t}:${e}`)), ...f.flatMap((e) => u.map((t) => `${t}:${e}:alternate`))], m = [40, 56], h = [[26, 26], [54, 26]], g = [[26, 56], [54, 56]], _ = [[26, 86], [54, 86]], v = {
	2: [[40, 26], [40, 86]],
	3: [
		[40, 26],
		m,
		[40, 86]
	],
	4: [...h, ..._],
	5: [
		...h,
		m,
		..._
	],
	6: [
		...h,
		...g,
		..._
	],
	7: [
		...h,
		[40, 41],
		...g,
		..._
	],
	8: [
		...h,
		[40, 41],
		...g,
		[40, 71],
		..._
	],
	9: [
		...h,
		[26, 46],
		[54, 46],
		m,
		[26, 66],
		[54, 66],
		..._
	],
	10: [
		...h,
		[40, 36],
		[26, 46],
		[54, 46],
		[26, 66],
		[54, 66],
		[40, 76],
		..._
	]
}, y = /* @__PURE__ */ new Map(), b;
function x() {
	let e = new OffscreenCanvas(160, 224), t = e.getContext("2d");
	return t.scale(e.width / s, e.height / c), t.beginPath(), t.roundRect(1, 1, 78, 110, 5), t.fillStyle = "#fff8e9", t.fill(), t.strokeStyle = "#a29581", t.stroke(), t;
}
function S(e, t, n, r, i, a = !1) {
	e.save(), e.translate(n, r), a && e.rotate(Math.PI), e.scale(i, i), e.fill(new Path2D(t.shape)), e.restore();
}
function C(e, t, n) {
	e.fillStyle = n.color, e.font = "bold 16px Georgia, serif", e.textAlign = "center", e.fillText(t, 11, 19, 16), S(e, n, 11, 28, .39);
}
var w = {
	J: "M23 39 Q25 26 39 28 L45 31 Q54 19 58 22 Q55 34 47 37 L25 40Z",
	Q: "M24 37 L23 28 31 32 35 25 40 31 47 24 51 35 47 39Z",
	K: "M24 36 L22 25 30 30 35 23 41 30 51 24 48 37Z"
};
function T(e, t, n, r) {
	e.save(), r && (e.translate(s, 0), e.scale(-1, 1)), e.fillStyle = r ? "#c1d5ca" : "#f2d795", e.fillRect(18, 19, 44, 37), e.fillStyle = n.color, e.fill(new Path2D("M18 56 L23 50 32 46 45 45 57 50 62 56Z")), e.fillStyle = "#e4ac73", e.fill(new Path2D("M31 33 H45 L46 40 41 44 40 47 H34 L33 43 29 40Z")), e.fillStyle = r ? "#512734" : "#23374e", e.fill(new Path2D(w[t])), e.fillRect(25, 36, 22, 2), e.fillRect(38, 39, 3, 1.4), t === "K" && e.fill(new Path2D("M33 42 L42 43 40 48 35 48Z")), e.fillStyle = r ? "#bc9d5b" : "#e9bc57", e.fill(new Path2D("M21 56 L31 48 35 49 29 56Z M45 56 L42 47 46 46 53 56Z")), e.fillStyle = "#fff8e9", S(e, n, 38, 52, .29), e.restore();
}
function ee(e, t, n, r) {
	T(e, t, n, r), e.save(), e.translate(s, c), e.rotate(Math.PI), T(e, t, n, r), e.restore(), e.strokeStyle = "#69494b", e.strokeRect(18, 19, 44, 74);
}
function E(e, t, n) {
	C(e, t, n), e.save(), e.translate(s, c), e.rotate(Math.PI), C(e, t, n), e.restore();
}
function D(e, t, n) {
	if (e.fillStyle = n.color, t === "A") S(e, n, ...m, 1.62);
	else for (let [r, i] of v[t]) S(e, n, r, i, .67, i > 56);
}
function O(e, t, n) {
	let r = x();
	return E(r, e, t), u.includes(e) ? ee(r, e, t, n) : D(r, e, t), r.canvas;
}
function te() {
	let e = x();
	e.beginPath(), e.roundRect(5, 5, 70, 102, 4), e.fillStyle = "#862339", e.fill(), e.save(), e.clip(), e.beginPath();
	for (let t = -120; t < 200; t += 8) e.moveTo(t, 0), e.lineTo(t + 120, 120), e.moveTo(t, 0), e.lineTo(t - 120, 120);
	return e.strokeStyle = "#bd6474", e.stroke(), e.restore(), e.strokeStyle = "#f1cbb0", e.strokeRect(8, 8, 64, 96), e.translate(s / 2, c / 2), e.fillStyle = "#862339", e.fill(new Path2D("M0 -37 L25 0 0 37 -25 0Z")), e.stroke(new Path2D("M0 -35 L23 0 0 35 -23 0Z")), e.fillStyle = "#f1cbb0", e.fill(new Path2D("M0 -23 Q2 -6 13 0 Q2 6 0 23 Q-2 6 -13 0 Q-2 -6 0 -23Z")), e.canvas;
}
function ne(e) {
	if (!y.has(e)) {
		let [t, n, r] = e.split(":");
		b ??= te(), y.set(e, [O(t, l[n], r === "alternate"), b]);
	}
	return y.get(e);
}
// scripts/visual-dialog/visual-effects/atmosphere/systems/canvas/ghosts.ts
var re = {
	A: "M -450 790 C 170 790 890 725 1410 550 C 1840 405 2140 175 2420 30",
	B: "M -450 745 C 160 770 890 705 1420 520 C 1850 370 2150 160 2420 10",
	C: "M -450 815 C 190 815 900 755 1430 565 C 1840 418 2150 190 2420 65",
	D: "M -450 770 C 180 795 910 685 1430 515 C 1840 380 2130 140 2420 -10"
}, k = 64, A = {
	w: 48,
	h: 78,
	left: -39.84,
	top: -39
}, ie = (e, t) => {
	let n = 1 - t;
	return [0, 1].map((r) => n ** 3 * e[0][r] + 3 * n * n * t * e[1][r] + 3 * n * t * t * e[2][r] + t ** 3 * e[3][r]);
};
function ae(e) {
	let t = e.match(/-?[\d.]+/g).map(Number), n = [
		[t[0], t[1]],
		[t[2], t[3]],
		[t[4], t[5]],
		[t[6], t[7]]
	], r = [
		n[3],
		[t[8], t[9]],
		[t[10], t[11]],
		[t[12], t[13]]
	], i = [];
	for (let e of [n, r]) for (let t = 0; t <= 4e3; t++) i.push(ie(e, t / 4e3));
	let a = [0];
	for (let e = 1; e < i.length; e++) a.push(a[e - 1] + Math.hypot(i[e][0] - i[e - 1][0], i[e][1] - i[e - 1][1]));
	let o = a.at(-1), s = /* @__PURE__ */ new Float32Array(65), c = /* @__PURE__ */ new Float32Array(65), l = /* @__PURE__ */ new Float32Array(65), u = 0;
	for (let e = 0; e <= k; e++) {
		let t = o * e / k;
		for (; u < a.length - 2 && a[u + 1] < t;) u++;
		let n = (t - a[u]) / (a[u + 1] - a[u] || 1);
		s[e] = i[u][0] + (i[u + 1][0] - i[u][0]) * n, c[e] = i[u][1] + (i[u + 1][1] - i[u][1]) * n;
		let r = Math.max(u - 20, 0), d = Math.min(u + 21, i.length - 1);
		l[e] = Math.atan2(i[d][1] - i[r][1], i[d][0] - i[r][0]);
	}
	return {
		x: s,
		y: c,
		ang: l
	};
}
var oe = null, se = () => oe ??= Object.fromEntries(Object.entries(re).map(([e, t]) => [e, ae(t)])), ce = (e) => Math.min(1, e / .1, (1 - e) / .13), j = (e) => e - Math.floor(e), le = .9, M = 8, N = {
	x: 0,
	y: 0,
	perspective: 1
};
function ue(e, t, n, r) {
	let i = t * k, a = Math.min(63, Math.floor(i)), o = i - a, s = r.W / 1920, c = r.H / 1080;
	N.x = (e.x[a] + (e.x[a + 1] - e.x[a]) * o) * s, N.y = (e.y[a] + (e.y[a + 1] - e.y[a]) * o + n * 1e3 - 500) * c;
	let l = e.ang[a] + (e.ang[a + 1] - e.ang[a]) * o;
	return Math.atan2(Math.sin(l) * c, Math.cos(l) * s);
}
function de(e, t, n, r) {
	let i = (e - .5) * 2.04, a = Math.tan(i), o = Math.hypot(1, a), s = r.W * (.46 + n * .07), c = (t - .5) * 1.02, l = .19 + n * .09, u = e * 6 + n * 7;
	N.x = r.W * .5 + a * s, N.y = r.H * (.5 + c * o - l * (o - 1) + Math.sin(u) * .024), N.perspective = o;
	let d = r.H * ((c - l) * a * o + .024 * 6 / 2.04 * Math.cos(u));
	return Math.atan2(d, s * o * o);
}
var fe = class {
	vapor;
	abort;
	ready;
	heads;
	constructor(e) {
		this.vapor = n({ gradient: {
			type: "radial",
			shape: "ellipse",
			at: [.65, .5],
			stops: [
				[0, "#d0d9e261"],
				[.35, "#a8b7c534"],
				[.73, "transparent"]
			]
		} }, 570, 105, 24, 1), this.heads = [], this.abort = new AbortController(), this.ready = Promise.all(e.map(async (e, t) => {
			try {
				let n = await fetch(e, { signal: this.abort.signal });
				if (!n.ok) return;
				let r = await createImageBitmap(await n.blob());
				this.abort.signal.aborted ? r.close() : this.heads[t] = r;
			} catch {}
		}));
	}
	destroy() {
		this.stopLoading();
		for (let e of this.heads) e?.close();
	}
	stopLoading() {
		this.abort.abort();
	}
}, pe = class {
	inside;
	lane;
	orbit;
	path;
	constructor(e, t, n) {
		this.inside = n === "vortex_center", this.lane = j(.44 + e * .61803398875), this.orbit = j(.71 + e * .41421356237), this.path = this.inside ? null : se()["ABCD"[(t - 1) % 4]];
	}
	sample(e, t) {
		return this.inside ? de(e, this.lane, this.orbit, t) : ue(this.path, e, this.lane, t);
	}
}, me = class extends pe {
	sprites;
	duration;
	phase;
	constructor(e, t, n) {
		super(e, e + 1, n), this.sprites = t, this.duration = 12 + e * .35, this.phase = .35 + e * .23;
	}
	draw(e, t) {
		let n = this.sprites.vapor;
		for (let r = 0; r < 2; r++) {
			let i = j(t.t / this.duration + this.phase + r * .5), a = this.sample(i, t), o = t.res * (t.scale ?? 1) * Math.min(t.W / 1920, t.H / 1080) * (this.inside ? N.perspective : 1), s = Math.cos(a) * o, c = Math.sin(a) * o;
			e.setTransform(s, c, -c, s, N.x * t.res, N.y * t.res), e.globalAlpha = .3 * ce(i), e.drawImage(n.canvas, -456 - n.padX, -52.5 - n.padY, n.canvas.width, n.canvas.height);
		}
	}
}, he = class extends pe {
	sprites;
	headIndex;
	phase;
	size;
	brightness;
	duration;
	constructor(e, t, n, r, { variant: i, capacity: a }) {
		if (super(e, t, i), this.sprites = r, this.headIndex = n, this.phase = j(.37 + e * .75487766625), this.size = .72 + this.orbit * .85, this.brightness = .47 + this.orbit * .49, this.duration = 12 - this.orbit * 4.5, this.inside) {
			let t = e % M, n = Math.floor(e / M), r = Math.ceil((a - t) / M), i = n * 11 % r, o = (this.orbit - .5) * .64, s = j(.44 + n * .61803398875 + t * .41421356237);
			this.lane = (t + s) / M, this.phase = (i + .5 + o) / r + t * .61803398875, this.duration = 4.2 + j(.13 + t * .61803398875) * 2.4;
		}
	}
	draw(e, t) {
		let n = j(t.t / this.duration + this.phase), r = this.sample(n, t), { x: i, y: a } = N, o = ce(n) * this.brightness, s = (t.scale ?? 1) * Math.max(.6, Math.min(t.W / 1920, t.H / 1080)), c = this.size * s * (this.inside ? N.perspective : 1), l = 90 * c;
		if (i < -l || o < .004 || i > t.W + l && (this.sample(Math.max(0, n - le / this.duration), t), N.x > t.W + l)) return;
		this.drawTrail(e.ghostTrails, t, n, s);
		let u = this.sprites.heads[this.headIndex];
		if (!u) return;
		let d = t.res, f = Math.cos(r), p = Math.sin(r), m = d * c;
		e.setTransform(-p * m, f * m, -f * m, -p * m, (i - (f + p * c) * 15.84) * d, (a + (f * c - p) * 15.84) * d), e.globalAlpha = o;
		let h = Math.min(A.w / u.width, A.h / u.height), g = u.width * h, _ = u.height * h;
		e.drawImage(u, A.left + (A.w - g) / 2, A.top + (A.h - _) / 2, g, _);
	}
	drawTrail(e, t, n, r) {
		let { data: i } = e, a = t.res, o = e.add();
		for (let e = 0; e < 17; e++) {
			let s = e / 16, c = Math.max(0, n - s * le / this.duration), l = this.sample(c, t), u = this.size * r * (this.inside ? N.perspective : 1), d = (14 + 12 * Math.sin(s * Math.PI) - 11 * s) * u, f = -Math.sin(l) * d, p = Math.cos(l) * d, m = ce(c) * this.brightness;
			for (let e = -1; e <= 1; e += 2) i[o++] = (N.x + f * e) * a, i[o++] = (N.y + p * e) * a, i[o++] = s, i[o++] = e, i[o++] = m;
		}
	}
}, P = Math.PI * 2, F = Math.PI / 180;
function ge({ distance: e, cycles: t, span: n, brake: r, tilt: i, edge: a }, o, s, c, l) {
	let u = P * t * (.75 + s.ph2 * .5), d = P * s.ph, f = d + u * o, p = Math.sin(f), m = Math.cos(f);
	l.x = n * (p - Math.sin(d)), l.y = e * c.vh * (o - r * (Math.sin(2 * f) - Math.sin(2 * d)) / (2 * u)), l.rotation = i * F * p, l.width = a + (1 - a) * m * m;
}
function _e({ height: e, range: t, lift: n, current: r }, i, a, o, s) {
	let c = 1.6, l = c * o.t + a.left * .12, u = l - c * i * (o.override || a.duration);
	s.x = r * (Math.cos(u) - Math.cos(l));
	let d = (e + t * a.ph2) * (i + n * i * (1 - i));
	s.y = -o.vh * d + r * .35 * (Math.sin(u) - Math.sin(l));
}
function ve(e, t, n, r, i) {
	let a = t * (3 + n.ph2 * 1.5) + n.ph2, o = Math.floor(a), s = a - o, c = Math.min(1, s / .75), l = c * c * (3 - 2 * c), u = 4 * l * (1 - l), d = P * n.ph + o * 2.4, f = Math.cos(d), p = Math.cos(d + 2.4), m = Math.sin(d * 1.17), h = Math.sin((d + 2.4) * 1.17);
	i.x = (38 + Math.abs(n.drift) * .64) * (f + (p - f) * l - (h - m) * u * .26), i.y = (24 + Math.abs(n.driftY) * .64) * (m + (h - m) * l + (p - f) * u * .26);
	let g = Math.max(0, 1 - Math.abs(s - .84) / .15);
	i.opacity = .37 + .63 * g * g;
}
function ye({ side: e, amp: t, cycles: n }, r, i, a, o) {
	let s = i.drift ?? 0, c = i.driftY ?? 0, l = Math.hypot(s, c) || 1, u = -c / l, d = s / l, f = P * (n * r + i.ph), p = t * (.8 + .4 * i.ph2), m = p * Math.sin(f), h = p * P * n * Math.cos(f);
	o.x = s * r + u * m, o.y = c * r + d * m;
	let g = s + u * h, _ = c + d * h, v = Math.min(3, Math.max(.7, l / (a.override || i.duration) / (i.w * .9))), y = a.t * v + i.ph;
	o.frame = y, e ? (o.rotation = Math.max(-.45, Math.min(.45, Math.atan2(s < 0 ? -_ : _, Math.abs(g)))) + .03 * Math.sin(P * y), o.width = s < 0 ? -1 : 1) : o.rotation = Math.atan2(_, g) + .09 * Math.sin(P * y);
}
var I = (e) => {
	let t = Math.sin(e * 127.1 + 311.7) * 43758.5453;
	return t - Math.floor(t);
};
function L(e, t, n, r) {
	let i = P * I(e * 1.7 + t.ph * 91), a = .35 + .65 * I(e * 3.1 + t.ph2 * 57);
	return [n * a * Math.cos(i), r * a * Math.sin(i)];
}
function be({ side: e, swarm: t, legs: n, move: r, rx: i, ry: a, rate: o }, s, c, l, u) {
	let d, f, p;
	if (t) {
		let e = l.t * (.8 + .4 * c.ph2) + c.ph * 40;
		u.x = i * (Math.sin(e * 1.3) + .55 * Math.sin(e * 2.9 + 1.7)), u.y = a * (Math.sin(e * 1.9 + .6) + .55 * Math.sin(e * 3.7)), d = i * (1.3 * Math.cos(e * 1.3) + 1.6 * Math.cos(e * 2.9 + 1.7)), f = a * (1.9 * Math.cos(e * 1.9 + .6) + 2 * Math.cos(e * 3.7)), p = Math.atan2(f, d);
	} else {
		let e = s * n + c.ph2 * 3, t = Math.floor(e), o = e - t, l = Math.min(1, o / r), m = l * l * (3 - 2 * l), [h, g] = L(t, c, i, a), [_, v] = L(t + 1, c, i, a);
		u.x = h + (_ - h) * m, u.y = g + (v - g) * m;
		let y = Math.atan2(v - g, _ - h), [b, x] = L(t - 1, c, i, a), S = Math.atan2(g - x, h - b), C = Math.min(1, o / Math.max(.05, r * .35));
		p = S + Math.atan2(Math.sin(y - S), Math.cos(y - S)) * C, d = Math.cos(p), f = Math.sin(p);
	}
	u.frame = l.t * o + c.ph, e ? (u.rotation = Math.max(-.5, Math.min(.5, Math.atan2(d < 0 ? -f : f, Math.abs(d)))) * .6, u.width = Math.cos(p) < 0 ? -1 : 1) : u.rotation = p;
}
function xe({ mode: e, spin: t, tumble: n, angle: r, reach: i, arc: a }, o, s, c, l) {
	l.frame = t ? c.t * t * (.7 + .6 * s.ph2) + s.ph : 0;
	let u = r * F, d = n ? P * (c.t * n * (.75 + .5 * I(s.ph * 91)) * (I(s.ph2 * 57) < .5 ? -1 : 1) + s.ph2) : 0;
	if (e === "hover") {
		let e = c.t * .55 + s.ph * 40;
		l.x = 30 * Math.sin(e * .37) + 12 * Math.sin(e * .91 + 1.3), l.y = 22 * Math.sin(e * .29 + .8) + 9 * Math.sin(e * 1.13), l.rotation = n ? d : u - Math.PI / 2 + (s.ph2 - .5) * 1.5 + .1 * Math.sin(e * .6);
		return;
	}
	let f = u + (e === "fall" ? Math.PI / 2 : 0) + (s.ph2 - .5) * (e === "fall" ? .3 : .12), p = i * Math.hypot(c.W, c.H), m = Math.cos(f), h = Math.sin(f), g = a * c.vh * 4 * o * (1 - o);
	if (l.x = p * (o - .5) * m + g * h, l.y = p * (o - .5) * h - g * m, n) {
		l.rotation = d;
		return;
	}
	let _ = a * c.vh * 4 * (1 - 2 * o);
	l.rotation = Math.atan2(p * h - _ * m, p * m + _ * h) + (e === "fall" ? .14 * Math.sin(P * (o * 2.3 + s.ph)) : 0);
}
function Se({ wobble: e }, t, n, r, i) {
	let a = Math.min(1, n.w / 14), o = P * ((3 + 2 * n.ph2) * t + n.ph);
	i.x = e * a * a * Math.min(1, t * 5) * Math.sin(o);
}
function Ce({ span: e, cycles: t, tilt: n }, r, i, a, o) {
	let s = P * i.ph, c = s + P * t * (.85 + .3 * i.ph2) * r;
	o.x = e * (Math.sin(c) - Math.sin(s)), o.rotation = n * F * Math.cos(c);
}
function we({ shift: e, lift: t }, n, r, i, a) {
	let o = i.t, s = P * (o / 3.71 - n * .62 + r.top * .013) + 1.25 * Math.sin(o * .51 + r.top * .019), c = P * (o / 5.89 - n * .73 - r.top * .011) + .9 * Math.sin(o * .67 - r.top * .024), l = .68 * Math.cos(s) + .32 * Math.cos(c), u = (.5 + .5 * l) ** 4, d = Math.sin(Math.PI * n);
	a.x = e * i.vw * d * (.68 * Math.sin(s) + .32 * Math.sin(c));
	let f = t * i.vh, p = Math.min(r.top, 100 - r.top) * i.H / 100;
	a.y = Math.min(1, p / (Math.abs(r.driftY) + f)) * (n * r.driftY + f * d * l), a.width = 1 + .8 * u, a.opacity = .73 + .65 * u;
}
function Te(e, t, n, r, i) {
	let a = P * (n.ph + t * (.8 + n.ph2 * 2.2)), o = Math.sin(a), s = n.ph < .5 ? -1 : 1;
	i.x = (13 + 20 * n.ph2) * (o - Math.sin(P * n.ph)), i.y = r.vh * (110 * t + 2.1 * Math.sin(Math.PI * t) * Math.cos(a)), i.rotation = P * n.ph + F * (s * (80 + 440 * n.ph2) * t + (27 + 45 * n.ph2) * o), i.width = .62 + .38 * Math.cos(a + n.ph2) ** 2;
}
function Ee(e, t, n, r, i) {
	let a = P * (n.ph + t * (1.2 + n.ph2));
	i.frame = n.ph2 + t * (4 + n.ph * 2);
	let o = P * i.frame;
	i.x = (t - .5) * n.drift + 32 * Math.sin(a) - n.w / 2, i.y = (.5 - t) * n.driftY + 5 * Math.sin(o) + 10 * Math.cos(a) - n.h / 2, i.rotation = .55 * Math.cos(a) + .13 * Math.sin(o) + n.drift / 240;
}
function De({ turns: e, sway: t }, n, r, i, a) {
	let o = P * (r.ph2 + n * e * (.75 + .5 * r.ph)), s = Math.cos(o);
	a.width = Math.max(.035, Math.abs(s)), a.frame = s < 0 ? .5 : 0, a.rotation = t * Math.sin(o);
}
function Oe({ angle: e, reach: t, sweep: n }, r, i, a, o) {
	let s = Math.min(1, r / (.32 + .13 * i.ph)), c = e + (i.ph2 - .5) * .43, l = t * Math.hypot(a.W, a.H) * (.84 + .32 * i.ph), u = l / (i.w * a.scale), d = (i.ph2 < .5 ? -1 : 1) * Math.min(n * (.66 + .68 * i.ph), .72 * u), f = l / d, p = c + d * (s * (.78 + .22 * s) - .5);
	o.x = f * (Math.sin(p) - Math.sin(c)) - i.w / 2, o.y = f * (Math.cos(c) - Math.cos(p)) - i.h / 2, o.rotation = p, o.frame = s, o.curvature = d / u, o.pathLength = u;
	let m = Math.min(1, s / .07, (1 - s) / .16);
	o.opacity = m * m * (3 - 2 * m);
}
var ke = {
	flutter: ge,
	updraft: _e,
	firefly: ve,
	swim: ye,
	insect: be,
	weapon: xe,
	bubble: Se,
	balloon: Ce,
	sandGust: we,
	ash: Te,
	spore: Ee,
	card: De,
	meteor: Oe
};
function Ae(e, t, n, r, i) {
	ke[e.type](e, t, n, r, i);
}
var R = 64, je = 2, z = Math.PI * 2, B = 28, Me = .84, Ne = {
	koi_orange: {
		back: "#d9561f",
		belly: "#f2a15a",
		fin: "rgba(245,140,70,0.72)",
		patches: [
			{
				s: .26,
				y: .1,
				rx: .12,
				ry: .9,
				c: "#fff1dc"
			},
			{
				s: .56,
				y: -.15,
				rx: .15,
				ry: .8,
				c: "#fff1dc"
			},
			{
				s: .4,
				y: .45,
				rx: .07,
				ry: .35,
				c: "#1e1b1a"
			}
		]
	},
	koi_white: {
		back: "#f1ece2",
		belly: "#ffffff",
		fin: "rgba(255,255,255,0.7)",
		patches: [
			{
				s: .2,
				y: .05,
				rx: .13,
				ry: .85,
				c: "#e0472b"
			},
			{
				s: .5,
				y: -.1,
				rx: .14,
				ry: .75,
				c: "#e0472b"
			},
			{
				s: .66,
				y: .3,
				rx: .06,
				ry: .3,
				c: "#26211f"
			}
		]
	},
	koi_gold: {
		back: "#e8b43c",
		belly: "#fbe3a0",
		fin: "rgba(255,214,110,0.7)",
		patches: [{
			s: .34,
			y: -.1,
			rx: .16,
			ry: .75,
			c: "#d9561f"
		}, {
			s: .7,
			y: .2,
			rx: .07,
			ry: .4,
			c: "#f6f0e4"
		}]
	},
	goldfish: {
		back: "#f2761c",
		belly: "#ffc27a",
		fin: "rgba(255,150,60,0.62)",
		patches: [{
			s: .3,
			y: -.5,
			rx: .2,
			ry: .4,
			c: "#ff9a3c"
		}]
	},
	minnow: {
		back: "#5f7d78",
		belly: "#e8f0ec",
		fin: "rgba(205,222,214,0.5)",
		patches: [{
			s: .46,
			y: -.05,
			rx: .4,
			ry: .2,
			c: "#2e4b47"
		}]
	},
	tropical: {
		back: "#2b8bd6",
		belly: "#8ddcf2",
		fin: "rgba(255,205,60,0.78)",
		patches: [{
			s: .3,
			y: 0,
			rx: .035,
			ry: 1.3,
			c: "#ffd23c"
		}, {
			s: .52,
			y: 0,
			rx: .035,
			ry: 1.3,
			c: "#ffd23c"
		}]
	}
};
function Pe(e, t) {
	return typeof OffscreenCanvas < "u" ? new OffscreenCanvas(e, t) : Object.assign(document.createElement("canvas"), {
		width: e,
		height: t
	});
}
function V(e, t) {
	let n = (e) => Math.round(Math.max(0, Math.min(255, t < 0 ? e * (1 + t) : e + (255 - e) * t))), r = parseInt(e.slice(1), 16);
	return `rgb(${n(r >> 16)},${n(r >> 8 & 255)},${n(r & 255)})`;
}
function H(e, t) {
	let n = Math.min(1, e / Me);
	return t * (.15 * n + .85 * Math.sin(Math.PI * n ** .62) ** .7);
}
function Fe(e, t, n, r) {
	let i = t === "side", a = i ? 9 : 13, o = R * (i ? .215 : .19), s = (e) => ({
		x: 153 - e * 146,
		y: R / 2 + a * e ** 1.7 * Math.sin(r - 2.6 * e)
	}), c = (e, t) => {
		let n = s(Math.max(0, e - .012)), r = s(Math.min(1, e + .012)), i = r.x - n.x, a = r.y - n.y, o = Math.hypot(i, a) || 1, c = s(e);
		return {
			x: c.x - a / o * t,
			y: c.y + i / o * t
		};
	}, l = (t, n = !0) => {
		e.beginPath(), t.forEach(([t, n], r) => {
			let i = c(t, n);
			r ? e.lineTo(i.x, i.y) : e.moveTo(i.x, i.y);
		}), n && e.closePath();
	}, u = [];
	for (let e = 0; e <= B; e++) {
		let t = e / B * .9;
		u.push([t, H(t, o)]);
	}
	for (let e = B; e >= 0; e--) {
		let t = e / B * .9;
		u.push([t, -H(t, o)]);
	}
	let d = n.fin;
	if (e.fillStyle = d, l([
		[.84, .16 * o],
		[.93, .55 * o],
		[1, 1.25 * o],
		[.955, .35 * o],
		[.915, 0],
		[.955, -.35 * o],
		[1, -1.25 * o],
		[.93, -.55 * o],
		[.84, -.16 * o]
	]), e.fill(), i) e.fillStyle = d, l([
		[.3, 0],
		[.36, .95],
		[.44, .8],
		[.6, 0]
	].map(([e, t]) => [e, H(e, o) - 1 + t * o])), e.fill(), l([
		[.62, 0],
		[.7, .55],
		[.78, 0]
	].map(([e, t]) => [e, -(H(e, o) - 1 + t * o)])), e.fill();
	else {
		e.fillStyle = d;
		for (let t of [1, -1]) {
			let n = 1 + .2 * Math.sin(r + (t > 0 ? 0 : Math.PI * .5));
			l([
				[.52, t * (H(.52, o) - 1)],
				[.6, t * (H(.6, o) + .55 * o * n)],
				[.66, t * (H(.66, o) - 1)]
			]), e.fill();
		}
	}
	let f = e.createLinearGradient(0, R / 2 - o, 0, R / 2 + o);
	i ? (f.addColorStop(0, V(n.back, -.18)), f.addColorStop(.5, n.back), f.addColorStop(1, n.belly)) : (f.addColorStop(0, V(n.back, -.22)), f.addColorStop(.5, V(n.back, .12)), f.addColorStop(1, V(n.back, -.22))), l(u), e.fillStyle = f, e.fill(), e.save(), l(u), e.clip();
	for (let t of n.patches ?? []) {
		let n = c(t.s, -t.y * H(t.s, o));
		e.fillStyle = t.c, e.beginPath(), e.ellipse(n.x, n.y, t.rx * 146, Math.max(1.5, t.ry * H(t.s, o)), 0, 0, z), e.fill();
	}
	e.strokeStyle = "rgba(255,255,255,0.2)", e.lineWidth = i ? 2.4 : 2, e.lineCap = "round";
	let p = i ? .45 : 0;
	if (l(Array.from({ length: 14 }, (e, t) => {
		let n = .12 + t * .05;
		return [n, p * H(n, o)];
	}), !1), e.stroke(), e.restore(), l(u), e.strokeStyle = "rgba(0,0,0,0.2)", e.lineWidth = 1, e.stroke(), e.fillStyle = d, i) {
		let t = c(.22, -.35 * H(.22, o));
		e.save(), e.translate(t.x, t.y), e.rotate(.5 + .28 * Math.sin(r)), e.beginPath(), e.ellipse(-10.22, 0, 146 * .09, o * .3, 0, 0, z), e.fill(), e.restore();
	} else for (let t of [1, -1]) {
		let n = 1 + .25 * Math.sin(r + (t > 0 ? Math.PI : 0));
		l([
			[.2, t * (H(.2, o) - 1)],
			[.3, t * (H(.3, o) + .8 * o * n)],
			[.35, t * (H(.35, o) - 1)]
		]), e.fill();
	}
	e.strokeStyle = "rgba(0,0,0,0.22)", e.lineWidth = 1, l([
		[.21, H(.21, o) * .85],
		[.235, 0],
		[.21, -H(.21, o) * .85]
	], !1), e.stroke(), e.fillStyle = "#14110f";
	let m = i ? [.3] : [.62, -.62];
	for (let t of m) {
		let n = c(.1, t * H(.1, o));
		e.beginPath(), e.arc(n.x, n.y, o * (i ? .2 : .15), 0, z), e.fill(), e.fillStyle = "rgba(255,255,255,0.7)", e.fillRect(n.x + .3, n.y - o * .12, 1.2, 1.2), e.fillStyle = "#14110f";
	}
}
var Ie = /* @__PURE__ */ new Map();
function Le(e, t) {
	let n = Ne[t], r = `${e}|${t}`, i = Ie.get(r);
	return i || (i = Array.from({ length: 8 }, (t, r) => {
		let i = Pe(320, 128), a = i.getContext("2d");
		if (!a || !("scale" in a)) throw Error("Particle sprite canvas unavailable");
		return a.scale(je, je), Fe(a, e, n, z * r / 8), "transferToImageBitmap" in i ? i.transferToImageBitmap() : i;
	}), Ie.set(r, i)), i;
}
var Re = 32, ze = 3, U = Math.PI * 2, Be = {
	midge: {
		kind: "midge",
		body: "#241f1c",
		wing: "rgba(225,235,245,0.4)",
		size: 10
	},
	mosquito: {
		kind: "mosquito",
		body: "#4a4036",
		wing: "rgba(225,235,245,0.38)",
		size: 14
	},
	fly: {
		kind: "fly",
		body: "#1b1d1c",
		wing: "rgba(205,225,235,0.45)",
		size: 12,
		eye: "#8e2a22"
	}
};
function Ve(e, t) {
	return typeof OffscreenCanvas < "u" ? new OffscreenCanvas(e, t) : Object.assign(document.createElement("canvas"), {
		width: e,
		height: t
	});
}
function He(e, t, n, r, i, a, o, s) {
	let c = .55 + .45 * Math.sin(a);
	e.fillStyle = t.wing;
	for (let t of n ? [-1, 1] : [1]) e.save(), e.translate(r, i), e.rotate(n ? t * (.5 + .7 * c) : .35 + .9 * c), e.beginPath(), e.ellipse(-o * .45, 0, o * .55, s * (n ? 1 : .8), 0, 0, U), e.fill(), e.restore();
}
function Ue(e, t, n, r) {
	let i = t === "top", a = Re / 2 + (i ? 0 : 3), o = n.size;
	if (e.lineCap = "round", e.strokeStyle = n.body, n.kind === "midge") He(e, n, i, 26, a - +!i, r, o * 1.5, o * .34), e.fillStyle = n.body, e.beginPath(), e.ellipse(26, a, o * .55, o * .24, 0, 0, U), e.fill(), e.beginPath(), e.arc(26 + o * .5, a, o * .2, 0, U), e.fill();
	else if (n.kind === "mosquito") {
		He(e, n, i, 26 + o * .15, a - (i ? 0 : 1.5), r, o * 1.15, o * .19), e.lineWidth = 1.3, e.beginPath(), e.moveTo(26 - o * .5, a), e.quadraticCurveTo(26 - o * .1, a + (i ? 0 : .8), 26 + o * .32, a), e.stroke(), e.fillStyle = n.body, e.beginPath(), e.ellipse(26 - o * .25, a, o * .4, o * .09, 0, 0, U), e.fill(), e.beginPath(), e.ellipse(26 + o * .18, a, o * .2, o * .12, 0, 0, U), e.fill(), e.beginPath(), e.arc(26 + o * .4, a, o * .1, 0, U), e.fill(), e.lineWidth = .7, e.beginPath(), e.moveTo(26 + o * .5, a), e.lineTo(26 + o * .78, a + (i ? 0 : 1.5)), e.stroke(), e.lineWidth = .55;
		for (let t = 0; t < 3; t++) {
			let n = (t - 1) * .16 * o;
			for (let t of i ? [-1, 1] : [1]) e.beginPath(), e.moveTo(26 + o * .15 + n, a), e.lineTo(26 + o * .05 + n * 1.6 - o * .2, a + t * (i ? o * .5 : o * .6)), e.stroke();
		}
	} else {
		if (He(e, n, i, 26 - o * .05, a - (i ? 0 : o * .12), r, o * 1.05, o * .3), e.fillStyle = n.body, e.beginPath(), e.ellipse(26 - o * .18, a, o * .46, o * .26, 0, 0, U), e.fill(), e.beginPath(), e.ellipse(26 + o * .22, a, o * .22, o * .2, 0, 0, U), e.fill(), "eye" in n && (e.fillStyle = n.eye), i) for (let t of [-1, 1]) e.beginPath(), e.ellipse(26 + o * .33, a + t * o * .14, o * .12, o * .1, 0, 0, U), e.fill();
		else e.beginPath(), e.ellipse(26 + o * .3, a - o * .04, o * .14, o * .13, 0, 0, U), e.fill();
		e.fillStyle = "rgba(255,255,255,0.22)", e.beginPath(), e.ellipse(26 - o * .22, a - o * .1, o * .22, o * .07, 0, 0, U), e.fill(), e.lineWidth = .7;
		for (let t = 0; t < 3; t++) for (let n of i ? [-1, 1] : [1]) e.beginPath(), e.moveTo(26 + o * (.05 - t * .14), a + o * .2 * n), e.lineTo(26 + o * (-.05 - t * .16), a + o * .5 * n), e.stroke();
	}
}
var We = /* @__PURE__ */ new Map();
function Ge(e, t) {
	let n = `${e}|${t}`, r = We.get(n);
	if (!r) {
		let i = Be[t];
		r = Array.from({ length: 4 }, (t, n) => {
			let r = Ve(144, 96), a = r.getContext("2d");
			if (!a || !("scale" in a)) throw Error("Particle sprite canvas unavailable");
			return a.scale(ze, ze), Ue(a, e, i, U * n / 4), "transferToImageBitmap" in r ? r.transferToImageBitmap() : r;
		}), We.set(n, r);
	}
	return r;
}
var W = 2, G = Math.PI * 2, K = {
	sword: [192, 64],
	arrow: [192, 48],
	spear: [224, 48],
	dagger: [128, 48],
	axe: [160, 96]
}, Ke = .8, qe = {
	sword_steel: {
		kind: "sword",
		blade: "#c9d1d9",
		edge: "#f5f8fb",
		dark: "#5d6772",
		guard: "#8a6a3a",
		grip: "#3a2a22",
		pommel: "#9a7a44"
	},
	sword_iron: {
		kind: "sword",
		blade: "#8d949b",
		edge: "#cfd5da",
		dark: "#444b52",
		guard: "#5a4a3a",
		grip: "#2b2420",
		pommel: "#6b5a46"
	},
	sword_magic: {
		kind: "sword",
		blade: "#7aa6ff",
		edge: "#e4f0ff",
		dark: "#2c3f8f",
		guard: "#4a3a8a",
		grip: "#22204a",
		pommel: "#8fb4ff",
		glow: "rgba(110,160,255,0.95)",
		rune: "#d8ecff"
	},
	sword_legend: {
		kind: "sword",
		blade: "#fff0c4",
		edge: "#ffffff",
		dark: "#c79a3a",
		guard: "#e2b13c",
		grip: "#6a1f2a",
		pommel: "#ffd86a",
		glow: "rgba(255,200,80,0.95)",
		rune: "#fff6d0",
		gem: "#ff3b5c"
	},
	arrow_wood: {
		kind: "arrow",
		shaft: "#a97c50",
		dark: "#6b4a2a",
		head: "#b8c0c8",
		vane: "#e8e0cf",
		nock: "#5a3a22"
	},
	arrow_magic: {
		kind: "arrow",
		shaft: "#6c4fb8",
		dark: "#3a2a80",
		head: "#9fd0ff",
		vane: "#7ad7ff",
		nock: "#2c2060",
		glow: "rgba(120,180,255,0.95)"
	},
	arrow_golden: {
		kind: "arrow",
		shaft: "#e2b13c",
		dark: "#a8761c",
		head: "#fff0c4",
		vane: "#ffffff",
		nock: "#8a5a1c",
		glow: "rgba(255,200,80,0.95)"
	},
	spear_wood: {
		kind: "spear",
		shaft: "#9a6f45",
		dark: "#5f4126",
		head: "#c4ccd4",
		cloth: "#a32b2b",
		ring: "#7a5a2e"
	},
	spear_magic: {
		kind: "spear",
		shaft: "#5a4aa8",
		dark: "#2c2468",
		head: "#9fd0ff",
		cloth: "#5fd0ff",
		ring: "#8fb4ff",
		glow: "rgba(120,180,255,0.95)"
	},
	spear_golden: {
		kind: "spear",
		shaft: "#e2b13c",
		dark: "#a8761c",
		head: "#fff0c4",
		cloth: "#d6203c",
		ring: "#ffd86a",
		glow: "rgba(255,200,80,0.95)"
	},
	dagger_steel: {
		kind: "dagger",
		blade: "#bcc5cd",
		edge: "#f2f6fa",
		dark: "#566069",
		guard: "#7a5c34",
		grip: "#33261f",
		pommel: "#8a6c3c"
	},
	dagger_magic: {
		kind: "dagger",
		blade: "#8a7aff",
		edge: "#e8e2ff",
		dark: "#3a2c9a",
		guard: "#3a2c7a",
		grip: "#1f1a44",
		pommel: "#a99cff",
		glow: "rgba(150,130,255,0.95)"
	},
	dagger_legend: {
		kind: "dagger",
		blade: "#ffe9b0",
		edge: "#ffffff",
		dark: "#c79a3a",
		guard: "#e2b13c",
		grip: "#6a1f2a",
		pommel: "#ffd86a",
		glow: "rgba(255,200,80,0.95)",
		gem: "#ff3b5c"
	},
	axe_iron: {
		kind: "axe",
		blade: "#9aa2aa",
		edge: "#e6ebef",
		dark: "#4a5158",
		haft: "#7a5636",
		band: "#5a4a3a"
	},
	axe_magic: {
		kind: "axe",
		blade: "#6f9cff",
		edge: "#e4f0ff",
		dark: "#2c3f8f",
		haft: "#3a3070",
		band: "#8fb4ff",
		glow: "rgba(110,160,255,0.95)"
	},
	axe_legend: {
		kind: "axe",
		blade: "#ffe9b0",
		edge: "#ffffff",
		dark: "#c79a3a",
		haft: "#6a1f2a",
		band: "#ffd86a",
		glow: "rgba(255,200,80,0.95)",
		gem: "#ff3b5c"
	}
};
function Je(e, t) {
	return typeof OffscreenCanvas < "u" ? new OffscreenCanvas(e, t) : Object.assign(document.createElement("canvas"), {
		width: e,
		height: t
	});
}
var q = (e) => -.4 + .85 * (.5 + .5 * Math.cos(e - Ke));
function Ye(e, t, n) {
	let [, r] = K.sword, i = r / 2, a = Math.abs(Math.cos(n)), o = t.glow, s = o ? 16 : 0, c = (e) => {
		let t = (e - 48) / 134, n = t < .78 ? 9 - 2 * t : 7.4 * (1 - (t - .78) / .22) ** .9;
		return Math.max(0, n) * a + (n > 0 ? 1.1 : 0);
	}, l = Array.from({ length: 28 }, (e, t) => 48 + t * 134 / 27), u = (e) => l.map((t) => [t, i + e * c(t)]);
	o && (e.shadowColor = o, e.shadowBlur = s);
	for (let [r, a] of [[-1, n + 1.1], [1, n - 1.1]]) e.fillStyle = V(t.blade, q(a)), e.beginPath(), e.moveTo(48, i), u(r).forEach(([t, n]) => e.lineTo(t, n)), e.lineTo(182, i), e.closePath(), e.fill();
	e.shadowBlur = 0, e.shadowColor = "transparent", e.lineCap = "round", e.strokeStyle = t.dark, e.globalAlpha = .55, e.lineWidth = .7 + 1.1 * a, e.beginPath(), e.moveTo(56, i), e.lineTo(148, i), e.stroke(), e.globalAlpha = .55 + .45 * a, e.strokeStyle = t.edge, e.lineWidth = .9;
	for (let t of [-1, 1]) e.beginPath(), u(t).forEach(([t, n], r) => r ? e.lineTo(t, n) : e.moveTo(t, n)), e.stroke();
	if (t.rune) {
		e.globalAlpha = a * a, e.strokeStyle = t.rune, e.shadowColor = t.glow, e.shadowBlur = 10, e.lineWidth = 1.1;
		for (let t = 66; t < 140; t += 14) e.beginPath(), e.moveTo(t, i - 2.6 * a), e.lineTo(t + 4, i + 2.6 * a), e.moveTo(t + 4, i - 2.6 * a), e.lineTo(t, i + 2.6 * a), e.stroke();
		e.shadowBlur = 0;
	}
	e.globalAlpha = 1;
	let d = e.createLinearGradient(0, i - 3.4, 0, i + 3.4);
	d.addColorStop(0, V(t.grip, .3)), d.addColorStop(.5, V(t.grip, 0)), d.addColorStop(1, V(t.grip, -.45)), e.fillStyle = d, e.fillRect(12, i - 3.4, 31, 6.8), e.strokeStyle = V(t.grip, -.6), e.lineWidth = 1;
	for (let t = 15; t < 42; t += 4.5) e.beginPath(), e.moveTo(t, i - 3.4), e.lineTo(t + 2.6, i + 3.4), e.stroke();
	let f = 2.6 + 13 * a, p = e.createLinearGradient(0, i - f, 0, i + f);
	p.addColorStop(0, V(t.guard, q(n + 1.1))), p.addColorStop(1, V(t.guard, q(n - 1.1))), o && (e.shadowColor = o, e.shadowBlur = s * .6), e.fillStyle = p, e.beginPath(), e.roundRect(41, i - f, 8, f * 2, 2.5), e.fill(), e.beginPath(), e.arc(45, i - f, 3.1, 0, G), e.arc(45, i + f, 3.1, 0, G), e.fill(), e.shadowBlur = 0, e.shadowColor = "transparent", t.gem && (e.fillStyle = t.gem, e.shadowColor = t.gem, e.shadowBlur = 10, e.beginPath(), e.arc(45, i, 2.6, 0, G), e.fill(), e.shadowBlur = 0);
	let m = e.createRadialGradient(6.2, i - 2, 1, 8.5, i, 6);
	m.addColorStop(0, V(t.pommel, .55)), m.addColorStop(1, V(t.pommel, -.4)), e.fillStyle = m, e.beginPath(), e.arc(8.5, i, 5.4, 0, G), e.fill();
}
function Xe(e, t, n) {
	let [, r] = K.arrow, i = r / 2, a = t.glow;
	a && (e.shadowColor = a, e.shadowBlur = 14);
	let o = [
		0,
		1,
		2
	].map((e) => {
		let t = n + e * G / 3;
		return {
			y: 9.5 * Math.cos(t),
			z: Math.sin(t),
			a: t
		};
	}).sort((e, t) => e.z - t.z), s = ({ y: n, z: r, a }) => {
		e.fillStyle = V(t.vane, q(a) * (.55 + .45 * Math.abs(Math.cos(a)))), e.beginPath(), e.moveTo(19, i), e.lineTo(16, i + n), e.lineTo(48, i + n * .55), e.lineTo(62, i), e.closePath(), e.fill(), e.strokeStyle = V(t.vane, -.35), e.globalAlpha = .5, e.lineWidth = .7, e.stroke(), e.globalAlpha = 1;
	};
	for (let e of o) e.z < 0 && s(e);
	let c = e.createLinearGradient(0, i - 2, 0, i + 2);
	c.addColorStop(0, V(t.shaft, .4)), c.addColorStop(.45, V(t.shaft, 0)), c.addColorStop(1, V(t.dark, -.1)), e.fillStyle = c, e.fillRect(14, i - 1.9, 140, 3.8), e.fillStyle = t.nock, e.beginPath(), e.roundRect(8, i - 2.4, 9, 4.8, 1.8), e.fill();
	for (let e of o) e.z >= 0 && s(e);
	let l = 2.2 + 3.6 * Math.abs(Math.cos(n));
	for (let [r, a] of [[-1, n + 1.1], [1, n - 1.1]]) e.fillStyle = V(t.head, q(a)), e.beginPath(), e.moveTo(150, i), e.lineTo(158, i + r * l), e.lineTo(184, i), e.closePath(), e.fill();
	e.shadowBlur = 0, e.shadowColor = "transparent", e.strokeStyle = V(t.head, .6), e.globalAlpha = .6, e.lineWidth = .7, e.beginPath(), e.moveTo(152, i), e.lineTo(182, i), e.stroke(), e.globalAlpha = 1;
}
function Ze(e, t, n, r, i, a, o) {
	for (let [s, c] of [[-1, n + 1.1], [1, n - 1.1]]) e.fillStyle = V(t, q(c)), e.beginPath(), e.moveTo(i[0], r), i.forEach((t) => e.lineTo(t, r + s * a(t))), e.lineTo(o, r), e.closePath(), e.fill();
}
var Qe = (e, t, n = 24) => Array.from({ length: n }, (r, i) => e + i * (t - e) / (n - 1));
function $e(e, t, n) {
	let [, r] = K.dagger, i = r / 2, a = Math.abs(Math.cos(n)), o = (e) => {
		let t = (e - 40) / 84, n = t < .7 ? 5.2 - .6 * t : 4.8 * (1 - (t - .7) / .3) ** .9;
		return Math.max(0, n) * a + (n > 0 ? .9 : 0);
	};
	t.glow && (e.shadowColor = t.glow, e.shadowBlur = 14), Ze(e, t.blade, n, i, Qe(40, 124), o, 124), e.shadowBlur = 0, e.shadowColor = "transparent", e.lineCap = "round", e.strokeStyle = t.dark, e.globalAlpha = .5, e.lineWidth = .6 + .9 * a, e.beginPath(), e.moveTo(44, i), e.lineTo(100, i), e.stroke(), e.globalAlpha = .55 + .45 * a, e.strokeStyle = t.edge, e.lineWidth = .8;
	for (let t of [-1, 1]) e.beginPath(), Qe(40, 124).forEach((n, r) => r ? e.lineTo(n, i + t * o(n)) : e.moveTo(n, i + t * o(n))), e.stroke();
	e.globalAlpha = 1;
	let s = e.createLinearGradient(0, i - 2.8, 0, i + 2.8);
	s.addColorStop(0, V(t.grip, .3)), s.addColorStop(.5, t.grip), s.addColorStop(1, V(t.grip, -.45)), e.fillStyle = s, e.fillRect(13, i - 2.8, 22, 5.6), e.strokeStyle = V(t.grip, -.6), e.lineWidth = .9;
	for (let t = 16; t < 34; t += 3.8) e.beginPath(), e.moveTo(t, i - 2.8), e.lineTo(t + 2.2, i + 2.8), e.stroke();
	let c = 2.2 + 8 * a, l = e.createLinearGradient(0, i - c, 0, i + c);
	l.addColorStop(0, V(t.guard, q(n + 1.1))), l.addColorStop(1, V(t.guard, q(n - 1.1))), e.fillStyle = l, e.beginPath(), e.roundRect(34, i - c, 6, c * 2, 2), e.fill(), t.gem && (e.fillStyle = t.gem, e.shadowColor = t.gem, e.shadowBlur = 8, e.beginPath(), e.arc(37, i, 1.9, 0, G), e.fill(), e.shadowBlur = 0);
	let u = e.createRadialGradient(7, i - 1.6, .8, 9, i, 5);
	u.addColorStop(0, V(t.pommel, .55)), u.addColorStop(1, V(t.pommel, -.4)), e.fillStyle = u, e.beginPath(), e.arc(9, i, 4.4, 0, G), e.fill();
}
function et(e, t, n) {
	let [, r] = K.spear, i = r / 2, a = Math.abs(Math.cos(n));
	t.glow && (e.shadowColor = t.glow, e.shadowBlur = 14);
	let o = e.createLinearGradient(0, i - 2.2, 0, i + 2.2);
	o.addColorStop(0, V(t.shaft, .4)), o.addColorStop(.45, t.shaft), o.addColorStop(1, V(t.dark, -.1)), e.fillStyle = o, e.fillRect(8, i - 2.1, 170, 4.2), e.strokeStyle = V(t.dark, -.3), e.lineWidth = .9;
	for (let t = 86; t < 122; t += 4) e.beginPath(), e.moveTo(t, i - 2.1), e.lineTo(t + 2, i + 2.1), e.stroke();
	e.fillStyle = V(t.ring, -.2), e.beginPath(), e.moveTo(10, i - 2.6), e.lineTo(2, i), e.lineTo(10, i + 2.6), e.closePath(), e.fill();
	let s = 10 * Math.cos(n), c = 2.2 * Math.sin(n * 2 + 1);
	e.fillStyle = V(t.cloth, q(n) * .9), e.beginPath(), e.moveTo(166, i), e.quadraticCurveTo(148, i + s * .55 + c, 126, i + s), e.quadraticCurveTo(142, i + s * .15 - c, 156, i), e.closePath(), e.fill(), e.fillStyle = t.ring, e.beginPath(), e.roundRect(164, i - 3.4, 9, 6.8, 2), e.fill(), Ze(e, t.head, n, i, Qe(174, 222), (e) => {
		let t = (e - 174) / 48, n = t < .3 ? 3 + 5.5 * (t / .3) ** .7 : 8.5 * (1 - (t - .3) / .7) ** .85;
		return Math.max(0, n) * a + +(n > 0);
	}, 222), e.shadowBlur = 0, e.shadowColor = "transparent", e.strokeStyle = V(t.head, .6), e.globalAlpha = .55 + .45 * a, e.lineWidth = .8, e.beginPath(), e.moveTo(176, i), e.lineTo(220, i), e.stroke(), e.globalAlpha = 1;
}
function tt(e, t, n) {
	let [, r] = K.axe, i = r / 2, a = Math.cos(n);
	t.glow && (e.shadowColor = t.glow, e.shadowBlur = 14);
	let o = e.createLinearGradient(0, i - 2.6, 0, i + 2.6);
	o.addColorStop(0, V(t.haft, .4)), o.addColorStop(.45, t.haft), o.addColorStop(1, V(t.haft, -.5)), e.fillStyle = o, e.fillRect(8, i - 2.6, 128, 5.2), e.strokeStyle = V(t.haft, -.65), e.lineWidth = 1;
	for (let t = 14; t < 54; t += 4.2) e.beginPath(), e.moveTo(t, i - 2.6), e.lineTo(t + 2.4, i + 2.6), e.stroke();
	e.fillStyle = t.band, e.fillRect(56, i - 3, 3, 6), e.beginPath(), e.moveTo(134, i - 2.6), e.lineTo(154, i), e.lineTo(134, i + 2.6), e.closePath(), e.fill();
	let s = (e, t) => [e, i - t * a], c = (t, n, r, a) => {
		let [o, c] = s(92 - a * 4, t * 38 * n), [l, u] = s(136 + a * 8, t * 38 * n * .95), [d, f] = s(114 + a * 6, t * 38 * n * 1.45);
		return e.fillStyle = r, e.beginPath(), e.moveTo(100, i), e.lineTo(o, c), e.quadraticCurveTo(d, f, l, u), e.lineTo(128, i), e.closePath(), e.fill(), [
			o,
			c,
			d,
			f,
			l,
			u
		];
	};
	c(-1, .28, V(t.dark, q(n + Math.PI) * .5), 0);
	let l = e.createLinearGradient(0, i, 0, i - 38 * a);
	l.addColorStop(0, V(t.blade, q(n) - .25)), l.addColorStop(1, V(t.blade, q(n) + .1));
	let [u, d, f, p, m, h] = c(1, .95, l, 1);
	e.shadowBlur = 0, e.shadowColor = "transparent", e.strokeStyle = t.edge, e.globalAlpha = .5 + .5 * Math.abs(a), e.lineWidth = 1.3, e.lineCap = "round", e.beginPath(), e.moveTo(u, d), e.quadraticCurveTo(f, p, m, h), e.stroke(), e.globalAlpha = 1;
	let g = e.createLinearGradient(0, i - 5, 0, i + 5);
	g.addColorStop(0, V(t.blade, .3)), g.addColorStop(1, V(t.dark, -.2)), e.fillStyle = g, e.beginPath(), e.roundRect(96, i - 5.2, 36, 10.4, 3), e.fill(), t.gem && (e.fillStyle = t.gem, e.shadowColor = t.gem, e.shadowBlur = 8, e.beginPath(), e.arc(114, i, 2.4, 0, G), e.fill(), e.shadowBlur = 0);
}
var nt = {
	sword: Ye,
	arrow: Xe,
	dagger: $e,
	spear: et,
	axe: tt
}, rt = /* @__PURE__ */ new Map();
function it(e, t) {
	let n = rt.get(t);
	if (!n) {
		let e = qe[t], [r, i] = K[e.kind];
		n = Array.from({ length: 48 }, (t, n) => {
			let a = Je(r * W, i * W), o = a.getContext("2d");
			if (!o || !("scale" in o)) throw Error("Particle sprite canvas unavailable");
			return o.scale(W, W), nt[e.kind](o, e, G * n / 48), "transferToImageBitmap" in a ? a.transferToImageBitmap() : a;
		}), rt.set(t, n);
	}
	return n;
}
// scripts/visual-dialog/visual-effects/atmosphere/systems/canvas/spore-sprites.ts
var at = Math.PI * 2, ot = 48, J = 72, st = /* @__PURE__ */ new Map();
function Y(e, t, n, r, i, a) {
	e.beginPath(), e.ellipse(t, n, r, i, 0, 0, at), e.fillStyle = a, e.fill();
}
function ct(e, t, n) {
	let r = at * n, i = (.5 - .5 * Math.cos(r)) ** 4, a = t ? "#acff94" : "#73ffec", o = t ? "#34e8ac" : "#c08aff", s = e.createRadialGradient(0, 0, 0, 0, 0, 44);
	s.addColorStop(0, a), s.addColorStop(.35, o + "68"), s.addColorStop(1, o + "00"), e.globalAlpha = .62 + .38 * i, Y(e, 0, 0, 44, 44, s);
	for (let t = -2; t <= 2; t++) {
		let n = r + t * 1.7, s = t * (11 + i * 4) + 7 * Math.sin(n), c = 46 - t * t * 6 + 4 * Math.cos(n);
		e.beginPath(), e.moveTo(t * 3, 5), e.bezierCurveTo(t * 14, 14, s - 14 * Math.cos(n), c - 10, s, c), e.bezierCurveTo(s - 14 * Math.cos(n) - 3, c - 10, t * 14 - 4, 14, t * 3 - 5, 5), e.fillStyle = t % 2 ? a : o, e.fill(), Y(e, s, c, 1.65, 1.65, a);
	}
	for (let t = -3; t <= 3; t++) {
		let i = (n + .64 - Math.abs(t) * .05) % 1, s = t * .7 + .18 * Math.sin(r + t), c = 10 + (39 - Math.abs(t % 3) * 6) * i * (2 - i);
		e.globalAlpha = Math.sin(Math.PI * i), Y(e, c * Math.sin(s), -c * Math.cos(s), 2.4, 2.4, t % 2 ? a : o);
	}
	e.globalAlpha = 1, e.scale(1 - .17 * i, 1 + .1 * i);
	let c = e.createRadialGradient(0, 0, 2, 0, 0, 17);
	c.addColorStop(0, "#041023"), c.addColorStop(.62, t ? "#0c4343" : "#352353"), c.addColorStop(1, o);
	for (let n = 0; n < (t ? 8 : 5); n++) {
		e.save(), e.rotate(n * at / (t ? 8 : 5) + .25 * Math.sin(r));
		let a = (t ? 19 : 23) + 4 * i;
		e.beginPath(), e.moveTo(-8, -5), e.quadraticCurveTo(-8, -14, 3, -a), e.quadraticCurveTo(0, -14, 8, -5), e.fillStyle = c, e.fill(), e.restore();
	}
	Y(e, 0, 0, 15, 15, c), Y(e, 0, 0, 10, 10, "#051225"), Y(e, 0, 0, 8, 4 + 5 * i, a), t ? Y(e, 1.6 * Math.sin(r), 0, 2.3, 6 + 3 * i, "#041121") : Y(e, 0, 0, 4, 3 + 3 * i, "#efffff"), Y(e, -5, -6, 2, 1.6, "#ffffff");
}
function lt(e, t) {
	if (!st.has(t)) {
		let e = Array.from({ length: ot }, (e, n) => {
			let r = typeof OffscreenCanvas < "u" ? new OffscreenCanvas(J, J) : Object.assign(document.createElement("canvas"), {
				width: J,
				height: J
			}), i = r.getContext("2d");
			if (!i || !("scale" in i)) throw Error("Particle sprite canvas unavailable");
			return i.translate(J / 2, J / 2), i.scale(J / 112, J / 112), ct(i, t === "iris", n / ot), "transferToImageBitmap" in r ? r.transferToImageBitmap() : r;
		});
		st.set(t, e);
	}
	return st.get(t);
}
// scripts/visual-dialog/visual-effects/atmosphere/systems/canvas/creature-sprites.ts
var ut = {
	spore: lt,
	fish: Le,
	insect: Ge,
	weapon: it,
	card: (e, t) => ne(t),
	worldCard: (e, { face: t, back: n }, r) => {
		let [i, a] = ne("A:spades");
		return [r[t] ?? r[n] ?? i, r[n] ?? a];
	}
};
function dt(e, t, n, r) {
	if (e === "worldCard" && typeof n != "string") return ut.worldCard(t, n, r);
	if (e === "worldCard" || typeof n != "string") throw TypeError("Invalid creature palette");
	return ut[e](t, n);
}
// scripts/visual-dialog/visual-effects/atmosphere/systems/canvas/renderer.ts
var ft = Math.PI / 180, pt = Math.PI * 2, mt = {
	x: 0,
	y: 0,
	rotation: 0,
	width: 1,
	opacity: 1,
	frame: 0,
	curvature: 0,
	pathLength: 0
};
function ht(e, t, n) {
	let r = Math.cos(Math.PI * (e.cycles * t + n));
	return e.min + (1 - e.min) * r * r;
}
var gt = [
	"drift",
	"driftY",
	"rot",
	"rise",
	"vh",
	"vw",
	"px"
];
function X(e) {
	let t = e.length, n = {
		...Object.fromEntries(gt.map((e) => [e, new Float32Array(t)])),
		n: t,
		t: new Float32Array(t),
		ease: e.map((e) => e[2] ?? null),
		anyEase: e.some((e) => e[2])
	};
	return e.forEach(([e, t], r) => {
		if (n.t[r] = e, typeof t == "number") n.px[r] = t;
		else for (let e of gt) n[e][r] = t[e] ?? 0;
	}), n;
}
function _t(e, t, n, r, i) {
	return e.drift[t] * (n.drift ?? 0) + e.driftY[t] * (n.driftY ?? 0) + e.rot[t] * (n.rotation ?? 0) + e.rise[t] * (n.rise ?? 0) * r + e.vh[t] * r + e.vw[t] * i + e.px[t];
}
function Z(e, t, n, r, a) {
	let { n: o, t: s } = e, c = 0;
	for (; c < o - 1 && t > s[c + 1];) c++;
	let l = _t(e, c, n, r, a);
	if (c === o - 1 || t <= s[c]) return l;
	let u = (t - s[c]) / (s[c + 1] - s[c]), d = e.ease[c];
	return e.anyEase && d && (u = i(d, u)), l + (_t(e, c + 1, n, r, a) - l) * u;
}
var vt = [
	0,
	40,
	100,
	180,
	290,
	420,
	570,
	740,
	930,
	1140,
	1370
], yt = [
	0,
	.25,
	.4,
	.5,
	.6,
	.65,
	.7,
	.75,
	.8,
	.85,
	.9
], bt = 2, xt = .5, Q = .05, $ = 2400, St = 120, Ct = 26, wt = (e, t) => {
	let n = Math.min(e.length - 2, Math.floor(t));
	return e[n] + (e[n + 1] - e[n]) * (t - n);
}, Tt = class {
	target;
	level;
	gustTarget;
	gustAmt;
	seen;
	hist;
	step;
	vx;
	now;
	constructor(e, t = !0) {
		this.target = e, this.level = e, this.gustTarget = +!!t, this.gustAmt = this.gustTarget, this.seen = e !== 0, this.hist = new Float64Array($), this.step = 0, this.vx = this.velocity(0), this.now = 0;
	}
	setTarget(e, t = !0) {
		this.target = e, this.gustTarget = +!!t, e && (this.seen = !0);
	}
	velocity(e) {
		let t = Math.abs(this.level);
		if (t < 1e-4) return 0;
		let n = 1 + this.gustAmt * wt(yt, t) * (.6 * Math.sin(e * 2 * Math.PI / 7) + .4 * Math.sin(e * 2 * Math.PI / 13 + 1.3));
		return Math.sign(this.level) * wt(vt, t) * n;
	}
	advance(e) {
		let t = Math.floor(e / Q) + 1, n = bt * Q;
		for (; this.step < t;) this.step++, this.level += Math.max(-.1, Math.min(n, this.target - this.level)), this.gustAmt += Math.max(-.5 * Q, Math.min(xt * Q, this.gustTarget - this.gustAmt)), this.vx = this.velocity(this.step * Q), this.hist[this.step % $] = this.hist[(this.step - 1) % $] + this.vx * Q;
		this.now = this.at(e);
	}
	at(e) {
		let t = Math.max(0, e) / Q, n = Math.floor(t), r = this.hist[n % $];
		return r + (this.hist[(n + 1) % $] - r) * (t - n);
	}
}, Et = /* @__PURE__ */ new Map();
function Dt(e) {
	let t = Et.get(e);
	return t || Et.set(e, t = fetch(e).then((e) => {
		if (!e.ok) throw Error("Particle image request failed");
		return e.blob();
	}).then(createImageBitmap).catch(() => (Et.delete(e), null))), t;
}
var Ot = class {
	res;
	x;
	y;
	r;
	s;
	sx;
	ry;
	o;
	sway;
	flip;
	flight;
	plain;
	variants;
	stages;
	unitSize;
	puffs;
	puffPeriod;
	meteor;
	windTilt;
	bitmaps;
	frames;
	isImage;
	cache;
	constructor(e, t, n) {
		this.res = t;
		let i = e.sprite ?? {}, a = e.motion;
		this.x = X(a.x ?? [[0, 0]]), this.y = X(a.y ?? [[0, 0]]), this.r = X(a.r ?? [[0, 0]]), this.s = X(a.s ?? [[0, 1]]), this.sx = X(a.sx ?? [[0, 1]]), this.ry = X(a.ry ?? [[0, 0]]), this.o = X(a.o), this.sway = a.sway ?? null, this.flip = a.flip ?? null, this.flight = a.flight ?? null;
		let o = (e, t) => e.n === 1 && e.px[0] === t && gt.every((t) => t === "px" || e[t][0] === 0);
		this.plain = o(this.r, 0) && o(this.s, 1) && o(this.sx, 1) && o(this.ry, 0) && !this.flip, this.variants = i.palette ?? [i], this.stages = i.stages ?? null, this.unitSize = i.unit ?? null, this.puffs = i.puff ? r(i.puff) : null, this.puffPeriod = i.puff?.period, this.meteor = e.meteor, this.windTilt = !!e.windTilt, this.cache = /* @__PURE__ */ new Map();
		let s = e.creature;
		this.bitmaps = (e.images ?? []).map((e) => n.get(e)), this.frames = s ? s.palettes.map((e) => dt(s.kind, s.view ?? "", e, this.bitmaps)) : null, this.isImage = !!e.images?.length;
	}
	spriteFor(n, r, i, a, o = 0) {
		let s = (i - 1) % this.variants.length, c = this.variants[s], l = a === void 0 ? c : {
			...c,
			...this.stages[a]
		}, u = this.unitSize, d = u || this.isImage ? 0 : o;
		d && (l = {
			...l,
			blur: (l.blur ?? 0) + d
		});
		let f = u ? u[0] : Math.max(.5, Math.round(n * 2) / 2), p = u ? u[1] : Math.max(.5, Math.round(r * 2) / 2), m = `${s}|${a}|${d}|${f}x${p}`, h = this.cache.get(m);
		return h || this.cache.set(m, h = u ? e(l, f, p, this.res) : t(l, f, p, this.res)), h;
	}
}, kt = class {
	kind;
	p;
	depth;
	cycle;
	entered;
	exited;
	puffFrames;
	stageSprites;
	stageU;
	sprite;
	c0;
	s0;
	constructor(e, t) {
		this.kind = e, this.p = t;
		let n = t.idx ?? 1;
		this.depth = t.dd ?? 0, this.cycle = -1, this.entered = !1, this.exited = !1, e.puffs ? this.puffFrames = e.puffs.loops[(n - 1) % e.puffs.loops.length] : e.stages ? (this.stageSprites = e.stages.map((r, i) => e.spriteFor(t.w, t.h, n, i, t.xb)), this.stageU = e.stages.map((e) => e.u)) : e.isImage || e.frames || e.meteor || (this.sprite = e.spriteFor(t.w, t.h, n, void 0, t.xb));
		let r = (t.rot ?? 0) * ft;
		this.c0 = Math.cos(r), this.s0 = Math.sin(r);
	}
	draw(e, t) {
		let { kind: n, p: r } = this, i = t.override || r.duration, a = t.t + (r.startPhase === void 0 ? -r.delay : r.startPhase * i);
		if (a < 0) return;
		let o = a % i / i;
		if (!t.wrap) {
			let e = Math.floor(a / i);
			if (e !== this.cycle && (this.cycle = e, this.entered = !1, this.exited = !1), this.exited) return;
		}
		let s = Z(n.o, o, r, t.vh, t.vw), c = n.flight ? mt : null;
		if (c && n.flight && (c.x = c.y = c.rotation = 0, c.width = c.opacity = 1, c.frame = 0, Ae(n.flight, o, r, t, c), s *= c.opacity), t.wrap && s <= .003) return;
		let l = this.sprite, u = null;
		if (n.frames) {
			let e = n.frames[(r.img ?? 0) % n.frames.length];
			u = e[Math.floor((c.frame % 1 + 1) % 1 * e.length)];
		} else if (n.isImage) {
			if (u = n.bitmaps[r.img ?? 0], !u) return;
		} else if (this.stageSprites && this.stageU) {
			let e = 0;
			for (let t = 1; t < this.stageU.length; t++) Math.abs(this.stageU[t] - o) < Math.abs(this.stageU[e] - o) && (e = t);
			l = this.stageSprites[e];
		}
		let d = Z(n.x, o, r, t.vh, t.vw) + (c?.x ?? 0);
		n.sway && (d += n.sway.amp * Math.sin(pt * (n.sway.cycles * o + (r.ph ?? 0))));
		let f = Z(n.y, o, r, t.vh, t.vw) + (c?.y ?? 0), p = r.left / 100 * t.W, m = r.top === void 0 ? t.H - r.bottom / 100 * t.H - r.h : r.top / 100 * t.H, { c0: h, s0: g } = this, _ = h, v = g, y = -g, b = h, x = t.wind, S = !!r.wk && x.seen, C = S && n.windTilt ? -Math.atan(x.vx * r.wk / (110 * t.vh / i)) : 0;
		if (!n.plain || C || c?.rotation) {
			let e = n.plain ? 0 : Z(n.r, o, r, t.vh, t.vw) * ft, i = n.plain ? 1 : Z(n.s, o, r, t.vh, t.vw), a = n.plain ? 1 : Z(n.sx, o, r, t.vh, t.vw) * Math.cos(Z(n.ry, o, r, t.vh, t.vw) * ft) * (n.flip ? ht(n.flip, o, r.ph2 ?? 0) : 1), s = Math.atan2(g, h) + e + C + (c?.rotation ?? 0), l = Math.cos(s) * i, u = Math.sin(s) * i;
			_ = l * a, v = u * a, y = -u, b = l;
		}
		c && (_ *= c.width, v *= c.width);
		let w = t.res, T = p + r.w / 2 + h * d - g * f, ee = m + r.h / 2 + g * d + h * f;
		if (S && (T += (x.now - x.at(t.t - o * i)) * r.wk, t.wrap)) {
			let e = t.W + 240;
			T = ((T + St) % e + e) % e - St;
		}
		if (r.pd && (T -= t.look.x * Ct * r.pd, ee -= t.look.y * Ct * r.pd), !t.wrap) {
			let e = n.meteor ? r.w * .83 : r.w / 2 * (l ? l.canvas.width / (w * l.w) : 1), i = r.h / 2 * (l ? l.canvas.height / (w * l.h) : 1), a = (Math.abs(_) * e + Math.abs(y) * i) * t.scale;
			if (T + a <= 0 || T - a >= t.W) {
				this.exited = this.entered;
				return;
			}
			if (this.entered = !0, s <= .003) return;
		}
		let E = w * t.scale;
		if (e.setTransform(_ * E, v * E, y * E, b * E, T * w, ee * w), e.globalAlpha = r.alpha === void 0 ? s : s * r.alpha, n.meteor) {
			e.drawMeteor(r.w, r.h, c, r.ph2, n.meteor === "comet");
			return;
		}
		if (this.puffFrames) {
			let t = .85 + (r.ph2 ?? 0) * .3, a = o * i / n.puffPeriod * t + (r.ph ?? 0), s = this.puffFrames.length, c = a % 1 * s, l = Math.floor(c);
			e.drawPuff(n.puffs.canvas, this.puffFrames[l], this.puffFrames[(l + 1) % s], c - l, -r.w / 2, -r.h / 2, r.w, r.h);
			return;
		}
		if (u) {
			let t = Math.min(r.w / u.width, r.h / u.height), n = u.width * t, i = u.height * t;
			e.drawImage(u, -n / 2, -i / 2, n, i);
			return;
		}
		if (!l) return;
		let D = r.w / l.w, O = r.h / l.h;
		e.drawImage(l.canvas, -r.w / 2 - l.padX * D, -r.h / 2 - l.padY * O, l.canvas.width / w * D, l.canvas.height / w * O);
	}
}, At = (e) => typeof requestAnimationFrame == "function" ? requestAnimationFrame(e) : setTimeout(() => e(performance.now()), 16), jt = (e) => typeof cancelAnimationFrame == "function" ? cancelAnimationFrame(e) : clearTimeout(e), Mt = class {
	start;
	tempo;
	elapsed;
	constructor(e, t) {
		this.start = e, this.tempo = t, this.elapsed = 0;
	}
	timeAt(e) {
		return this.elapsed + (e - this.start) * this.tempo / 1e3;
	}
	setTempo(e, t) {
		this.elapsed = this.timeAt(t), this.start = t, this.tempo = e;
	}
}, Nt = class {
	reply;
	id;
	frozen;
	layers;
	pending;
	ghosts;
	images;
	kinds;
	items;
	scene;
	clock;
	wind;
	look;
	res;
	scale;
	override;
	vh;
	vw;
	wrap;
	warm;
	constructor(e = () => {}) {
		this.reply = e, this.layers = {}, this.id = 0, this.frozen = !1;
	}
	handle(e) {
		if (e.type === "destroy") return this.#f();
		if (this.pending) this.pending.messages.push(e);
		else switch (e.type) {
			case "init": return this.#e(e);
			case "resize": return this.#s(e.layer, e.W, e.H, e.vh, e.vw);
			case "res": return this.#o(e.res);
			case "items": return this.#i(e.from, e.added);
			case "override":
				this.override = e.seconds || 0;
				return;
			case "wind":
				this.wind?.setTarget(e.level || 0, e.gusts !== !1);
				return;
			case "solid-texture":
				for (let { ctx: t } of Object.values(this.layers)) t.setSolidTexture(e.enabled);
				return;
			case "tint":
				for (let { ctx: t } of Object.values(this.layers)) t.setTint(e.color, e.strength);
				return;
			case "scale":
				this.scale = e.scale;
				return;
			case "tempo":
				this.clock?.setTempo(e.tempo, performance.now());
				return;
			case "look":
				this.look && (this.look.tx = e.x, this.look.ty = e.y);
				return;
			case "freeze": return this.#u(e.ms);
		}
	}
	async #e(e) {
		let t = this.pending = {
			messages: [],
			abort: new AbortController()
		}, n = /* @__PURE__ */ new Map();
		try {
			let r = this.#t(e.scene, t.abort.signal), { PixiParticleSurface: i } = await import("./pixi-particle-surface-CsNFgCx-.js");
			for (let [r, a] of Object.entries(e.canvases)) {
				if (this.pending !== t) return;
				let o = new i(e.solidTexture);
				if (n.set(r, o), await o.init(a, () => {
					(this.pending === t || this.layers[r]?.ctx === o) && this.#d("Particle WebGL context lost", !0);
				}), o.context.isContextLost()) throw Error("Particle WebGL context lost during startup");
			}
			let a = await r;
			if (this.pending !== t) return;
			this.images = a, this.#n(e, n);
		} catch (e) {
			this.pending === t && this.#d(e instanceof Error ? e.message : String(e));
			return;
		} finally {
			for (let e of n.values()) e.destroy();
		}
		this.pending = null;
		for (let e of t.messages) this.handle(e);
	}
	async #t(e, t) {
		let n = new Set(Object.values(e.kinds).flatMap((e) => e.images ?? [])), r = /* @__PURE__ */ new Map(), i = [...n].map(async (e) => {
			let t = await Dt(e);
			t && r.set(e, t);
		}), o = e.ghost && (this.ghosts = new fe(e.ghost.images));
		return await a(Promise.all([...i, o?.ready]), {
			signal: t,
			timeout: 3e3
		}), o?.stopLoading(), new Map(r);
	}
	#n(e, t) {
		this.res = e.res, this.scale = e.scale ?? 1, this.vh = e.vh, this.vw = e.vw, this.override = e.override || 0, this.scene = e.scene, this.wrap = e.wrap !== !1, this.wind = new Tt(e.wind || 0, e.gusts !== !1), this.look = {
			x: 0,
			y: 0,
			tx: 0,
			ty: 0
		};
		for (let [n, r] of t) this.layers[n] = {
			ctx: r,
			items: [],
			W: 0,
			H: 0
		}, t.delete(n), this.#s(n, e.sizes[n].W, e.sizes[n].H, e.vh, e.vw), r.setTint(e.tintColor, e.tintStrength);
		this.#r(), this.#l(0), this.clock = new Mt(performance.now(), e.tempo ?? 1), this.reply({
			type: "ready",
			backend: "pixi"
		}), this.frozen || this.#c();
	}
	#r() {
		let { scene: e, res: t } = this;
		this.kinds = Object.fromEntries(Object.entries(e.kinds).map(([e, n]) => [e, new Ot(n, t, this.images)])), this.items = [];
		for (let e of Object.values(this.layers)) e.ctx.resetTextures();
		this.#a(0), this.warm = Object.values(this.kinds).flatMap((e) => e.puffs ? [e.puffs] : e.frames ? Array.from(new Set(e.frames.flat()), (e) => ({ canvas: e })) : [...e.cache.values()]);
		for (let e of [...this.images.values(), ...this.ghosts?.heads ?? []]) e && this.warm.push({ canvas: e });
	}
	#i(e, t) {
		this.scene.items.length = e, this.scene.items.push(...t), this.#a(e);
	}
	#a(e) {
		let { ghost: t, items: n } = this.scene;
		this.items.length = e;
		for (let r = e; r < n.length; r++) {
			let e = n[r];
			if (e.t === "s") this.items.push(new kt(this.kinds[e.k], e.p));
			else if (!t || !this.ghosts) throw Error("Missing ghost settings");
			else e.t === "v" ? this.items.push(new me(e.n, this.ghosts, t.variant)) : this.items.push(new he(e.n, e.pos, e.head, this.ghosts, t));
		}
		let r = Object.values(this.layers), i = r.map((e) => e.souls);
		for (let e of r) e.items = [], e.souls = 0;
		for (let [e, t] of this.items.entries()) {
			let { l: r, t: i } = n[e], a = this.layers[r] ?? this.layers.back;
			a.items.push(t), i === "g" && (a.souls = (a.souls ?? 0) + 1);
		}
		for (let [e, t] of r.entries()) i[e] !== t.souls && t.ctx.setGhostTrailCapacity(t.souls ?? 0), t.items.some((e) => e.depth) && t.items.sort((e, t) => (e.depth ?? 0) - (t.depth ?? 0));
	}
	#o(e) {
		if (e && e !== this.res && this.scene) {
			this.res = e;
			for (let [e, t] of Object.entries(this.layers)) this.#s(e, t.W, t.H);
			this.#r();
		}
	}
	#s(e, t, n, r, i) {
		r && (this.vh = r), i && (this.vw = i);
		let a = this.layers[e];
		if (!a) return;
		a.W = t, a.H = n;
		let o = Math.round(t * this.res), s = Math.round(n * this.res);
		a.ctx.resize(o, s);
	}
	#c() {
		let e = 0, t = 0, n = 0, r = performance.now(), i = () => {
			this.id = At(i);
			let a = performance.now();
			this.#l(this.clock.timeAt(a));
			let o = performance.now() - a;
			e++, t += o, n = Math.max(n, o), a - r >= 1e3 && (this.reply({
				type: "stats",
				fps: e * 1e3 / (a - r),
				ms: t / e,
				worst: n
			}), e = 0, t = 0, n = 0, r = a);
		};
		this.id = At(i);
	}
	#l(e) {
		this.wind.advance(e);
		let t = this.look;
		t.x += (t.tx - t.x) * .1, t.y += (t.ty - t.y) * .1;
		for (let n of Object.values(this.layers)) {
			let { ctx: r, W: i, H: a } = n;
			if (r.setTransform(1, 0, 0, 1, 0, 0), r.clearRect(), !i || !a) continue;
			let o = {
				t: e,
				W: i,
				H: a,
				vh: this.vh,
				vw: this.vw,
				res: this.res,
				scale: this.scale,
				override: this.override,
				wind: this.wind,
				wrap: this.wrap,
				look: t
			};
			for (let e of n.items) e.draw(r, o);
			if (this.warm) {
				r.setTransform(1, 0, 0, 1, 0, 0), r.globalAlpha = .02;
				for (let e of this.warm) r.drawImage(e.canvas, 0, 0, 1, 1);
			}
			r.globalAlpha = 1, r.present();
		}
		this.warm && Object.values(this.layers).some(({ W: e, H: t }) => e && t) && (this.warm = null);
	}
	#u(e) {
		jt(this.id), this.id = 0, this.frozen = !0, this.#l(e / 1e3), this.reply({ type: "frozen" });
	}
	#d(e, t = !1) {
		this.#f(), this.reply({
			type: "render-failed",
			reason: e,
			contextLost: t
		});
	}
	#f() {
		this.pending?.abort.abort(), this.pending = null, jt(this.id), this.id = 0;
		for (let e of Object.values(this.layers)) e.ctx.destroy();
		this.layers = {}, this.ghosts?.destroy(), this.ghosts = null;
	}
};
export { o as n, p as r, Nt as t };
