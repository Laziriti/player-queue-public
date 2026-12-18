import { Container as e, Geometry as t, GlProgram as n, Mesh as r, Shader as i, Sprite as a, Texture as o, UniformGroup as s } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/astral-streams.ts
var c = [
	[
		.2,
		-.42,
		.115,
		5.8,
		.2,
		.62
	],
	[
		.4,
		-.31,
		.175,
		5,
		1.7,
		.42
	],
	[
		.69,
		.48,
		.15,
		5.9,
		1.2,
		.53
	],
	[
		.88,
		.65,
		.12,
		6.8,
		2.2,
		.37
	]
], l = 80, u = "#version 300 es\n    in vec2 aPosition;\n    in vec4 aCurve;\n    in vec2 aFlow;\n    uniform vec2 uSize;\n    uniform vec2 uPointer;\n    uniform float uTime;\n    out vec2 vRibbon;\n    flat out vec2 vFlow;\n\n    void main() {\n        float x = aPosition.x;\n        float bend = x * aCurve.w + aFlow.x + uTime * 0.15;\n        float ripple = x * 12.7 - aFlow.x - uTime * 0.21;\n        float y = aCurve.x + aCurve.y * (x - 0.5) + aCurve.z * sin(bend) + 0.027 * sin(ripple);\n        float slope = aCurve.y + aCurve.z * aCurve.w * cos(bend) + 0.343 * cos(ripple);\n        vec2 normal = normalize(vec2(-slope * uSize.y, uSize.x));\n        float distance = 12.0 * aPosition.y;\n        vec2 pixel = vec2(x, y) * uSize + normal * distance + uPointer * vec2(13.0, 9.0);\n        vec2 clip = pixel / uSize * 2.0 - 1.0;\n        gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);\n        vRibbon = vec2(x, distance);\n        vFlow = aFlow;\n    }\n", d = "#version 300 es\n    precision highp float;\n    uniform float uTime;\n    in vec2 vRibbon;\n    flat in vec2 vFlow;\n    out vec4 color;\n\n    void main() {\n        float x = vRibbon.x;\n        float distance = abs(vRibbon.y);\n        float pixel = max(0.25, 0.65 * fwidth(vRibbon.y));\n        float glint = 0.50 + 0.50 * cos(7.5 * x - uTime * 0.76 + vFlow.x * 3.0);\n        glint = pow(glint, 5.0);\n        float fade = 0.38 + 0.62 * smoothstep(-0.35, 0.82, sin(x * 9.0 + vFlow.x + uTime * 0.23));\n        float core = 1.0 - smoothstep(0.42 - pixel, 0.42 + pixel, distance);\n        float edge = 1.0 - smoothstep(0.1, 3.1, distance);\n        float halo = 1.0 - smoothstep(0.5, 12.0, distance);\n        float alpha = vFlow.y * fade * (core * (0.36 + glint * 0.61) + edge * 0.22 + halo * halo * 0.10);\n        vec3 tint = mix(vec3(0.52, 0.72, 0.90), vec3(0.95, 0.98, 1.0), max(core, glint * edge));\n        color = vec4(tint * alpha, alpha);\n    }\n";
function f() {
	let e = [], n = [], r = [], i = [];
	for (let t of c) {
		let [a, o, s, c, u, d] = t, f = e.length / 2;
		for (let t = 0; t <= l; t++) {
			let p = -.12 + t * 1.24 / l;
			if (e.push(p, -1, p, 1), n.push(a, o, s, c, a, o, s, c), r.push(u, d, u, d), t === l) continue;
			let m = f + t * 2;
			i.push(m, m + 1, m + 2, m + 2, m + 1, m + 3);
		}
	}
	return new t({
		attributes: {
			aPosition: {
				buffer: new Float32Array(e),
				format: "float32x2"
			},
			aCurve: {
				buffer: new Float32Array(n),
				format: "float32x4"
			},
			aFlow: {
				buffer: new Float32Array(r),
				format: "float32x2"
			}
		},
		indexBuffer: new Uint16Array(i)
	});
}
var p = class {
	group;
	shader;
	mesh;
	constructor(e) {
		this.group = new s({
			uSize: {
				value: /* @__PURE__ */ new Float32Array(2),
				type: "vec2<f32>"
			},
			uPointer: {
				value: /* @__PURE__ */ new Float32Array(2),
				type: "vec2<f32>"
			},
			uTime: {
				value: 0,
				type: "f32"
			}
		}), this.shader = new i({
			glProgram: n.from({
				vertex: u,
				fragment: d,
				name: "vn-astral-streams"
			}),
			resources: { streams: this.group }
		}), this.mesh = e.addChild(new r({
			geometry: f(),
			shader: this.shader
		}));
	}
	update(e, t, n, { x: r, y: i }) {
		let { uniforms: a } = this.group;
		a.uSize[0] = e, a.uSize[1] = t, a.uPointer[0] = r, a.uPointer[1] = i, a.uTime = n;
	}
	destroy() {
		this.mesh.geometry.destroy(!0), this.mesh.destroy(), this.shader.destroy();
	}
}, m = 18, h = [
	108,
	84,
	48
], g = [
	0xd4e4f1,
	0x9fcee3,
	0xc1aacd,
	0xb7c9e4
], _ = [
	0xe3edff,
	0xffffff,
	0xb5e0fb,
	0xe7dfff
];
function v(e, t, n, r, i) {
	let a = e.createRadialGradient(t, n, 0, t, n, r);
	for (let [e, t] of i) a.addColorStop(e, `rgba(255,255,255,${t})`);
	e.fillStyle = a, e.fillRect(t - r, n - r, r * 2, r * 2);
}
function y() {
	let e = document.createElement("canvas");
	e.width = e.height = 192;
	let t = e.getContext("2d"), n = [
		[0, .68],
		[.4, .37],
		[.78, .065],
		[1, 0]
	];
	return v(t, 93, 96, 82, n), v(t, 64, 85, 59, n), v(t, 127, 112, 60, n), o.from(e);
}
function b() {
	let e = document.createElement("canvas");
	return e.width = e.height = 48, v(e.getContext("2d"), 24, 24, 23, [
		[0, 1],
		[.19, .96],
		[.32, .43],
		[.48, .085],
		[1, 0]
	]), o.from(e);
}
function x(e, t, n) {
	let r = e.addChild(new a(t));
	return r.anchor.set(.5), r.tint = n, r;
}
var S = () => Math.random() * Math.PI * 2, C = (e) => e - Math.floor(e), w = class {
	root;
	cloudLayer;
	cloudTexture;
	starTexture;
	clouds;
	starLayers;
	streams;
	constructor(t) {
		this.root = t.addChild(new e()), this.cloudLayer = this.root.addChild(new e()), this.cloudTexture = y(), this.starTexture = b(), this.clouds = Array.from({ length: m }, (e, t) => {
			let n = x(this.cloudLayer, this.cloudTexture, g[t % g.length]);
			return n.blendMode = "screen", {
				sprite: n,
				x: (t % 6 + Math.random()) / 6,
				y: (Math.floor(t / 6) + Math.random()) / 3,
				phase: S(),
				size: .38 + .41 * Math.random(),
				opacity: .08 + .07 * Math.random()
			};
		}), this.starLayers = h.map((t, n) => {
			let r = this.root.addChild(new e());
			return {
				layer: r,
				stars: Array.from({ length: t }, (e, t) => ({
					sprite: x(r, this.starTexture, _[t % _.length]),
					x: Math.random(),
					y: Math.random(),
					phase: S(),
					tempo: .49 + 1.2 * Math.random(),
					size: (2.8 + n * 1.6) * (.63 + .78 * Math.random()),
					opacity: (.52 + .2 * n) * (.62 + .36 * Math.random())
				}))
			};
		}), this.streams = new p(this.root);
	}
	render(e, t, n) {
		let { width: r, height: i, dpr: a } = e;
		this.root.scale.set(a), this.cloudLayer.position.set(n.x * 7, n.y * 5);
		for (let { sprite: e, x: n, y: a, phase: o, size: s, opacity: c } of this.clouds) e.position.set(r * (n + .037 * Math.sin(t * .105 + o)), i * (a + .07 * Math.cos(t * .072 + o))), e.width = i * s * 1.6, e.height = i * s * .62, e.rotation = -.33 + .42 * Math.sin(o + t * .055), e.alpha = c * (.84 + .16 * Math.sin(t * .27 + o));
		for (let [e, { layer: a, stars: o }] of this.starLayers.entries()) {
			a.position.set(n.x * (5 + e * 10), n.y * (3 + e * 7));
			for (let n of o) {
				let { sprite: a, x: o, y: s, phase: c, tempo: l, size: u, opacity: d } = n, f = Math.sin(t * l + c), p = .0012 + .0017 * e, m = C(o + t * p), h = C(s - t * p * .62 + Math.sin(t * .093 + c) * .008);
				a.position.set(m * (r + 62) - 31, h * (i + 46) - 23), a.width = a.height = u * (1 + .12 * f), a.alpha = d * (.72 + .28 * f);
			}
		}
		this.streams.update(r, i, t, n), e.present();
	}
	destroy() {
		this.streams.destroy(), this.root.destroy({ children: !0 }), this.cloudTexture.destroy(!0), this.starTexture.destroy(!0);
	}
};
export { w as AstralScene };
