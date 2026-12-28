import { r as e } from "./math-gmytRFiT.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/canvas/sprites.ts
function t(e, t = !1) {
	let n = e.getContext("2d", { willReadFrequently: t });
	if (!n || !("scale" in n)) throw Error("Particle canvas unavailable");
	return n;
}
var n = Math.SQRT2, r = (e) => e < 0 ? 0 : e > 1 ? 1 : e, i = (e, t) => (e % t + t) % t;
function a(e, t) {
	let n = Math.max(1, Math.ceil(e)), r = Math.max(1, Math.ceil(t));
	return typeof OffscreenCanvas < "u" ? new OffscreenCanvas(n, r) : Object.assign(document.createElement("canvas"), {
		width: n,
		height: r
	});
}
function o(e) {
	return "transferToImageBitmap" in e ? e.transferToImageBitmap() : e;
}
function s(e, t) {
	let n = (e) => Math.round(Math.max(0, Math.min(255, t < 0 ? e * (1 + t) : e + (255 - e) * t))), r = parseInt(e.slice(1), 16);
	return `rgb(${n(r >> 16)},${n(r >> 8 & 255)},${n(r & 255)})`;
}
function c(e, n, r, i, s) {
	return Array.from({ length: i }, (c, l) => {
		let u = a(e * r, n * r), d = t(u);
		return d.scale(r, r), s(d, Math.PI * 2 * l / i), o(u);
	});
}
var l = /* @__PURE__ */ new WeakMap();
function u(e) {
	let n = l.get(e);
	if (n) return n;
	let r = a(e.width, e.height), i = t(r, !0);
	i.drawImage(e, 0, 0);
	let s = i.getImageData(0, 0, r.width, r.height), c = s.data;
	for (let e = 3; e < c.length; e += 4) c[e] = c[e] >= 16 ? 255 : 0;
	i.putImageData(s, 0, 0);
	let u = o(r);
	return l.set(e, u), u;
}
var d = null, f = /* @__PURE__ */ new Map();
function p(e) {
	let n = f.get(e);
	if (n) return n;
	if (d ??= t(a(1, 1), !0), d.clearRect(0, 0, 1, 1), d.fillStyle = "#000", d.fillStyle = e, e === "transparent") n = [
		0,
		0,
		0,
		0
	];
	else {
		d.fillRect(0, 0, 1, 1);
		let t = d.getImageData(0, 0, 1, 1).data;
		n = [
			t[0],
			t[1],
			t[2],
			t[3] / 255
		];
		let r = /\/\s*([\d.]+%?)\s*\)|rgba?\([^)]*,\s*([\d.]+)\s*\)/.exec(e);
		if (r) {
			let e = r[1] ?? r[2];
			n[3] = e.endsWith("%") ? parseFloat(e) / 100 : parseFloat(e);
		}
	}
	return f.set(e, n), n;
}
function m(e) {
	let t = e.map(([e, t]) => {
		let [n, r, i, a] = p(t);
		return {
			pos: e,
			r: n * a,
			g: r * a,
			b: i * a,
			a
		};
	});
	return (e) => {
		if (e <= t[0].pos) return t[0];
		for (let n = 1; n < t.length; n++) {
			let r = t[n];
			if (e <= r.pos) {
				let i = t[n - 1], a = r.pos === i.pos ? 1 : (e - i.pos) / (r.pos - i.pos);
				return {
					r: i.r + (r.r - i.r) * a,
					g: i.g + (r.g - i.g) * a,
					b: i.b + (r.b - i.b) * a,
					a: i.a + (r.a - i.a) * a
				};
			}
		}
		return t[t.length - 1];
	};
}
function h(e, t, n, i, a, o, s, c, l) {
	if (n <= 0 || i <= 0) return 0;
	if (s) return r(.5 + (1 - Math.hypot((e - a) / (n / 2), (t - o) / (i / 2))) * Math.min(n, i) / 2 * l);
	if (c > 0) {
		let s = Math.min(c, n / 2, i / 2), u = Math.abs(e - a) - (n / 2 - s), d = Math.abs(t - o) - (i / 2 - s);
		return r(.5 - (Math.hypot(Math.max(u, 0), Math.max(d, 0)) + Math.min(Math.max(u, d), 0) - s) * l);
	}
	return r(.5 + Math.min(e - (a - n / 2), a + n / 2 - e, t - (o - i / 2), o + i / 2 - t) * l);
}
function g(e, t, n, r, i, a, o) {
	e.beginPath(), a ? e.ellipse(t + r / 2, n + i / 2, r / 2, i / 2, 0, 0, Math.PI * 2) : o > 0 && e.roundRect ? e.roundRect(t, n, r, i, o) : e.rect(t, n, r, i);
}
function _(e, o, s, c) {
	let { gradient: l, round: u = !0, radius: d = 0, border: f = null } = c, g = Math.max(1, Math.ceil(e * s)), _ = Math.max(1, Math.ceil(o * s)), v = a(g, _), y = t(v), b = y.createImageData(g, _), x = b.data;
	if (!l) throw Error("Missing sprite gradient");
	let S = m(l.stops), C = f?.width ?? 0, w = f ? p(f.color) : null, T = Math.max(.01, e - 2 * C), E = Math.max(.01, o - 2 * C), D = .5, O = .5, k = 1, A = 1;
	if (l.type === "radial") {
		[D, O] = l.at ?? [.5, .5];
		let e = Math.max(D, 1 - D) * T, t = Math.max(O, 1 - O) * E;
		l.shape === "ellipse" ? (k = e * n, A = t * n) : k = A = Math.hypot(e, t);
	}
	let j = Math.max(0, d - C);
	for (let t = 0; t < _; t++) {
		let n = (t + .5) / s;
		for (let a = 0; a < g; a++) {
			let c = (a + .5) / s, f = h(c, n, e, o, e / 2, o / 2, u, d, s);
			if (f === 0) continue;
			let p = C ? i(c - C, T) : c, m = C ? i(n - C, E) : n, _ = S(l.type === "radial" ? Math.hypot((p - D * T) / k, (m - O * E) / A) : m / E), v = _.r, y = _.g, b = _.b, M = _.a;
			if (C && w) {
				let t = h(c, n, e - 2 * C, o - 2 * C, e / 2, o / 2, u, j, s), i = w[3] * r(f - t);
				v = w[0] * i + v * (1 - i), y = w[1] * i + y * (1 - i), b = w[2] * i + b * (1 - i), M = i + M * (1 - i);
			}
			if (M *= f, v *= f, y *= f, b *= f, M <= 0) continue;
			let N = (t * g + a) * 4;
			x[N] = Math.min(255, v / M + .5), x[N + 1] = Math.min(255, y / M + .5), x[N + 2] = Math.min(255, b / M + .5), x[N + 3] = M * 255 + .5;
		}
	}
	return y.putImageData(b, 0, 0), v;
}
function v(e, t, n) {
	let r = Math.imul(e, 374761393) ^ Math.imul(t, 668265263) ^ Math.imul(n, 0x7fffffff);
	return r = Math.imul(r ^ r >>> 13, 0x4bf19f61), ((r ^ r >>> 16) >>> 0) / 4294967296;
}
function y(e, t, n) {
	let r = Math.floor(e), i = Math.floor(t), a = e - r, o = t - i, s = a * a * (3 - 2 * a), c = o * o * (3 - 2 * o), l = v(r, i, n), u = v(r + 1, i, n), d = v(r, i + 1, n), f = v(r + 1, i + 1, n);
	return l + (u - l) * s + (d - l) * c + (l - u - d + f) * s * c;
}
function b(t, n, r, i, a) {
	let { color: o, alpha: s, frequency: c, threshold: l, softness: u, curl: d } = r, f = Math.cos(a) * d, p = Math.sin(a) * d;
	t.fill(0);
	for (let r = 0; r < n; r++) {
		let m = (r + .5) / n * 2 - 1, h = Math.sin(a + m * 3.7 + i) * d * .18, g = .84 + .14 * m;
		for (let a = 0; a < n; a++) {
			let d = (a + .5) / n * 2 - 1, _ = Math.hypot((d - h) / g, m);
			if (_ >= 1) continue;
			let v = (1 - e(.32, 1, _)) * (1 - e(.86, 1, Math.abs(d))), b = d * c, x = m * c, S = y(b + 7.3 + f, x + p, i + 99) - .5, C = y(b - p, x + 3.1 + f, i + 131) - .5, w = b + S * 1.85 + f * .32, T = x + C * 1.85 + p * .5, E = .57 * y(w, T, i) + .27 * y(w * 2.08 - p, T * 2.08, i + 31) + .16 * y(w * 4.13, T * 4.13 + f, i + 62), D = e(l, l + u, E + v * .11) * v * s;
			if (D <= .002) continue;
			let O = .76 + .27 * E + .19 * (1 - m), k = (r * n + a) * 4;
			t[k] = o[0] * O, t[k + 1] = o[1] * O, t[k + 2] = o[2] * O, t[k + 3] = D * 255;
		}
	}
}
var x = /* @__PURE__ */ new WeakMap();
function S(e) {
	let n = x.get(e);
	if (n) return n;
	let r = [8, 29], i = a(768, 2304 * r.length / 8), s = t(i), c = s.createImageData(96, 96), l = r.map((t, n) => Array.from({ length: 24 }, (r, i) => {
		let a = n * 24 + i, o = a % 8 * 96, l = Math.floor(a / 8) * 96;
		return b(c.data, 96, e, t, i * 2 * Math.PI / 24), s.putImageData(c, o, l), {
			x: o,
			y: l,
			width: 96,
			height: 96
		};
	})), u = {
		canvas: o(i),
		loops: l
	};
	return x.set(e, u), u;
}
function C(e, n, r) {
	let i = a(e.width + r * 2, e.height + r * 2), o = t(i);
	return "filter" in o && (o.filter = n), o.drawImage(e, r, r), "filter" in o && (o.filter = "none"), i;
}
function w(e, n, r, i) {
	let s = e.round ?? !0, c = e.radius ?? 0, l = _(n, r, i, e), u = e.blur ?? 0, d = e.hue ?? 0, f = Array.isArray(e.glow) ? e.glow : e.glow ? [e.glow] : [], p = f.reduce((e, t) => Math.max(e, t.blur), 0), m = Math.ceil(p * 1.6 + u * 3);
	if (!m && !d) return {
		canvas: o(l),
		padX: 0,
		padY: 0,
		w: n,
		h: r
	};
	let h = m * i, v = a(l.width + h * 2, l.height + h * 2), y = t(v);
	for (let e of [...f].reverse()) {
		let n = a(l.width, l.height), r = t(n);
		r.fillStyle = e.color, g(r, 0, 0, n.width, n.height, s, c * i), r.fill();
		let o = C(n, `blur(${e.blur / 2 * i}px)`, h), u = t(o);
		u.globalCompositeOperation = "destination-out", g(u, h, h, l.width, l.height, s, c * i), u.fill(), y.drawImage(o, 0, 0);
	}
	y.drawImage(l, h, h);
	let b = [u ? `blur(${u * i}px)` : "", d ? `hue-rotate(${d}deg)` : ""].filter(Boolean).join(" ");
	if (!b) return {
		canvas: o(v),
		padX: m,
		padY: m,
		w: n,
		h: r
	};
	let x = a(v.width, v.height), S = t(x);
	return "filter" in S && (S.filter = b), S.drawImage(v, 0, 0), {
		canvas: o(x),
		padX: m,
		padY: m,
		w: n,
		h: r
	};
}
function T(e, t, n, r) {
	return w({
		...e,
		blur: 0,
		glow: null
	}, t, n, r);
}
function E(e, t, n, r, i) {
	return w({
		...e,
		blur: r
	}, t, n, i);
}
// scripts/visual-dialog/visual-effects/atmosphere/systems/canvas/pixi-ghost-trails.ts
var D = "#version 300 es\n    in vec2 aPosition;\n    in vec2 aTrail;\n    in float aAlpha;\n    uniform mat3 uProjectionMatrix;\n    uniform mat3 uWorldTransformMatrix;\n    out vec2 vTrail;\n    out float vAlpha;\n\n    void main() {\n        vec3 projected = uProjectionMatrix * uWorldTransformMatrix * vec3(aPosition, 1.0);\n        gl_Position = vec4(projected.xy, 0.0, 1.0);\n        vTrail = aTrail;\n        vAlpha = aAlpha;\n    }\n", O = "#version 300 es\n    precision mediump float;\n    in vec2 vTrail;\n    in float vAlpha;\n    out vec4 color;\n\n    void main() {\n        float age = vTrail.x;\n        float wave = sin(age * 23.0) * 0.16 * age;\n        float across = abs(vTrail.y - wave);\n        float veil = 1.0 - smoothstep(0.03, 0.92, across);\n        float core = 1.0 - smoothstep(0.02, 0.35, across);\n        float fade = (1.0 - age) * (1.0 - age);\n        float alpha = (veil * 0.33 + core * 0.45) * fade * vAlpha;\n        vec3 tint = mix(vec3(0.36, 0.64, 0.76), vec3(0.84, 0.95, 1.0), core);\n        color = vec4(tint * alpha, alpha);\n    }\n", k = 34, A = 170, j = 96, M = class {
	data;
	geometry;
	shader;
	mesh;
	used;
	indices;
	vertices;
	constructor(e, t) {
		let { Buffer: n, BufferUsage: r, Geometry: i, Mesh: a, Shader: o } = e;
		this.used = 0, this.data = new Float32Array(t * A), this.indices = new Uint16Array(t * j);
		for (let e = 0; e < t; e++) for (let t = 0; t < 16; t++) {
			let n = e * k + t * 2;
			this.indices.set([
				n,
				n + 1,
				n + 2,
				n + 1,
				n + 3,
				n + 2
			], e * j + t * 6);
		}
		this.vertices = new n({
			data: this.data,
			usage: r.VERTEX | r.COPY_DST
		});
		let s = (e, t) => ({
			buffer: this.vertices,
			format: e,
			offset: t * 4,
			stride: 20
		});
		this.geometry = new i({
			attributes: {
				aPosition: s("float32x2", 0),
				aTrail: s("float32x2", 2),
				aAlpha: s("float32", 4)
			},
			indexBuffer: this.indices
		}), this.shader = o.from({ gl: {
			vertex: D,
			fragment: O,
			name: "vn-ghost-trails"
		} }), this.mesh = new a({
			geometry: this.geometry,
			shader: this.shader
		});
	}
	add() {
		let e = this.used;
		return this.used += A, e;
	}
	upload() {
		if (this.mesh.visible = this.used > 0, !this.used) return;
		let e = this.used / A * j, t = this.geometry.indexBuffer;
		t.data.length !== e && (t.data = this.indices.subarray(0, e)), this.vertices.setDataWithSize(this.data, this.used, !0);
	}
	destroy() {
		this.mesh.removeFromParent(), this.mesh.destroy(), this.geometry.destroy(!0), this.shader.destroy();
	}
};
export { c as a, u as c, w as i, E as n, T as o, S as r, s, M as t };
