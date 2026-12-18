import { t as e } from "./pixi-background-quad-D86OKwCD.js";
import { t } from "./easing-clG9C_9h.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/drunk-pixi-mesh.ts
var n = "#version 300 es\n    in vec2 vPoint;\n    uniform sampler2D uTexture;\n    uniform vec2 uSize;\n    uniform vec4 uCover;\n    uniform vec3 uGhostA;\n    uniform vec3 uGhostB;\n    uniform float uBlur;\n    out vec4 color;\n\n    vec4 samplePhoto(vec2 p) {\n        if (any(lessThan(p, vec2(0.0))) || any(greaterThan(p, uSize))) return vec4(0.0);\n        return texture(uTexture, (p - uCover.xy) * uCover.zw);\n    }\n    vec4 over(vec4 top, vec4 bottom) { return top + bottom * (1.0 - top.a); }\n    void main() {\n        vec4 base = samplePhoto(vPoint);\n        vec4 a = samplePhoto(vPoint - uGhostA.xy) * uGhostA.z;\n        vec2 p = vPoint - uGhostB.xy;\n        float radius = uBlur * 1.414213562;\n        vec4 b = samplePhoto(p) * 0.25;\n        b += 0.125 * (samplePhoto(p + vec2(radius, 0.0)) + samplePhoto(p - vec2(radius, 0.0))\n            + samplePhoto(p + vec2(0.0, radius)) + samplePhoto(p - vec2(0.0, radius)));\n        b += 0.0625 * (samplePhoto(p + vec2(radius, radius)) + samplePhoto(p - vec2(radius, radius))\n            + samplePhoto(p + vec2(radius, -radius)) + samplePhoto(p + vec2(-radius, radius)));\n        vec4 result = over(b * uGhostB.z, over(a, base));\n        vec3 rgb = result.rgb / max(result.a, 0.0001);\n        rgb = clamp(mix(vec3(dot(rgb, vec3(0.213, 0.715, 0.072))), rgb, 1.1), 0.0, 1.0);\n        rgb = clamp((rgb - 0.5) * 1.04 + 0.5, 0.0, 1.0);\n        color = vec4(rgb * result.a, result.a);\n    }\n", r = [
	.42,
	0,
	.58,
	1
], i = [
	[
		0,
		0,
		0,
		0
	],
	[
		.25,
		-1,
		.4,
		1
	],
	[
		.5,
		.6,
		-.5,
		.6
	],
	[
		.75,
		1,
		.3,
		1
	],
	[
		1,
		0,
		0,
		0
	]
], a = [
	[
		0,
		0,
		0,
		0
	],
	[
		.3,
		.8,
		-.6,
		1.2
	],
	[
		.55,
		-1.2,
		.5,
		.5
	],
	[
		.8,
		.4,
		0,
		1.2
	],
	[
		1,
		0,
		0,
		0
	]
];
function o(e, n, i, a) {
	let o = i.findIndex((e) => n < e[0]), s = i[o - 1], c = i[o], l = t(r, (n - s[0]) / (c[0] - s[0]));
	for (let t = 0; t < 3; t++) e[t] = a[t] * (s[t + 1] + (c[t + 1] - s[t + 1]) * l);
}
var s = class extends e {
	amplitudes;
	async init(e, t, r) {
		await super.init(e, t, r, {
			fragment: n,
			name: "vn-drunk",
			uniforms: {
				uGhostA: {
					value: /* @__PURE__ */ new Float32Array(3),
					type: "vec3<f32>"
				},
				uGhostB: {
					value: /* @__PURE__ */ new Float32Array(3),
					type: "vec3<f32>"
				},
				uBlur: {
					value: 0,
					type: "f32"
				}
			}
		});
	}
	resize(e, t) {
		super.resize(e), this.amplitudes = t, this.uniforms.uBlur = t[3];
	}
	render(e) {
		o(this.uniforms.uGhostA, e % 8.3 / 8.3, i, this.amplitudes), o(this.uniforms.uGhostB, e % 11.9 / 11.9, a, this.amplitudes), super.render();
	}
};
export { s as DrunkPixiMesh };
