import { Container as e, GlProgram as t, Mesh as n, Shader as r, UniformGroup as i } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
import { n as a, r as o } from "./pixi-background-quad-D86OKwCD.js";
import { t as s } from "./vn-lights-Qi-5XwAP.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/light-layer-mesh.ts
var c = "#version 300 es\nprecision highp float;\nin vec2 vPoint;\nuniform float uTime;\nuniform float uCount;\nuniform float uShade;\nuniform float uMode;\nuniform vec4 uA[25];   // x, y (pixels), radius (pixels), direction (radians)\nuniform vec4 uB[25];   // colour, intensity\nuniform vec4 uC[25];   // softness, core, flicker, half-angle (radians, 0 = full circle)\nuniform vec4 uD[25];   // colour enabled, stable animation seed\nuniform vec4 uE[25];   // animation index, speed, amount\nout vec4 outColor;\n\nfloat flicker(float t, float i) {\n    float s = 0.5 * sin(t * 11.0 + i * 5.3) + 0.3 * sin(t * 23.7 + i * 2.1) + 0.2 * sin(t * 47.3 + i * 7.7);\n    return 0.5 + 0.5 * s;\n}\n\nfloat hash(vec2 p) {\n    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);\n}\n\nfloat valueNoise(vec2 p) {\n    vec2 i = floor(p);\n    vec2 f = fract(p);\n    f = f * f * (3.0 - 2.0 * f);\n    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);\n}\n\nvec3 hueRotate(vec3 color, float angle) {\n    vec3 k = vec3(0.57735027);\n    return color * cos(angle) + cross(k, color) * sin(angle) + k * dot(k, color) * (1.0 - cos(angle));\n}\n\nvoid main() {\n    vec3 rgb = vec3(0.0);\n    float alpha = 0.0;\n    float unlit = 1.0;\n    vec3 veil = vec3(1.0);\n    for (int i = 0; i < 25; i++) {\n        if (float(i) >= uCount) break;\n        vec4 a = uA[i];\n        vec4 b = uB[i];\n        vec4 c = uC[i];\n        float draws = uD[i].x;\n        vec4 e = uE[i];\n        int kind = int(e.x + 0.5);\n        float amt = e.z;\n        float seed = uD[i].y;\n        float ph = uTime * mix(0.1, 1.5, e.y) * 6.2831853 + seed * 1.7;\n        float radius = a.z;\n        float rot = a.w;\n        float boost = 1.0;\n        vec3 color = b.rgb;\n        vec2 sway = vec2(0.0);\n        if (kind == 1) {\n            float s = sin(ph);\n            radius *= 1.0 + 0.25 * amt * s;\n            boost = 1.0 - 0.4 * amt * (0.5 - 0.5 * s);\n        } else if (kind == 2) {\n            float fl = flicker(ph * 0.3, seed + 3.0);\n            radius *= 1.0 + 0.28 * amt * (fl - 0.5);\n            boost = 1.0 - 0.35 * amt * (1.0 - fl);\n            rot += 0.2 * amt * (fl - 0.5);\n            sway = vec2(flicker(ph * 0.21, seed + 9.0) - 0.5, flicker(ph * 0.27, seed + 13.0) - 0.5) * 0.12 * amt * radius;\n        } else if (kind == 4) {\n            color = mix(b.rgb, hueRotate(b.rgb, ph), clamp(amt * 2.0, 0.0, 1.0));\n        } else if (kind == 5 && c.w > 0.0) {\n            rot += ph;\n        }\n        vec2 d = vPoint - a.xy - sway;\n        // At one radius the core is below 1e-10, even at full strength.\n        float reach = max(radius, 1.0);\n        if (dot(d, d) >= reach * reach) continue;\n        float dist = length(d);\n        float r = dist / max(radius, 1.0);\n        float shape = 1.0 - smoothstep(mix(0.9, 0.0, c.x), 1.0, r);\n        shape *= shape;\n        if (kind == 3) {\n            shape *= 1.0 - 0.7 * amt * (0.5 + 0.5 * sin(r * 11.0 - ph));\n        } else if (kind == 5 && c.w == 0.0) {\n            shape *= mix(1.0, 2.0 * pow(0.5 + 0.5 * cos(atan(d.y, d.x) - ph), 2.0), amt);\n        } else if (kind == 6) {\n            vec2 q = d / max(radius, 1.0) * 2.5 + vec2(ph * 0.12, -ph * 0.08);\n            float n = 0.6 * valueNoise(q) + 0.4 * valueNoise(q * 2.3 + 7.0);\n            shape *= clamp(1.0 - amt + amt * n * 1.8, 0.0, 1.0);\n        } else if (kind == 7) {\n            float ray = 0.5 + 0.5 * sin(atan(d.y, d.x) * 14.0 + ph * 0.4);\n            shape *= mix(1.0, ray * ray * 2.0, amt);\n        }\n        if (c.w > 0.0) {\n            vec2 dir = vec2(-sin(rot), cos(rot));\n            float angle = acos(clamp(dot(d, dir) / max(dist, 0.001), -1.0, 1.0));\n            float penumbra = mix(0.05, 0.85, c.x) * min(c.w, 3.14159265 - c.w);\n            shape *= 1.0 - smoothstep(c.w - penumbra, c.w, angle);\n        }\n        float flick = 1.0 - c.z * 0.65 * flicker(uTime, seed);\n        float core = c.y * exp(-pow(dist / (radius * 0.14), 1.6));\n        float lit = clamp(shape * b.w * boost + core, 0.0, 1.0) * flick * draws;\n        if (uMode > 1.5) {\n            veil *= mix(vec3(1.0), color, lit);\n        } else if (uMode > 0.5) {\n            rgb += color * lit;\n        } else {\n            rgb = rgb * (1.0 - lit) + color * lit;\n            alpha += lit * (1.0 - alpha);\n        }\n        unlit *= 1.0 - clamp(shape * flick, 0.0, 1.0);\n    }\n    if (uMode > 1.5) {\n        outColor = vec4(veil, 1.0);\n        return;\n    }\n    if (uMode > 0.5) {\n        rgb = min(rgb, 1.0);\n        outColor = vec4(rgb, max(rgb.r, max(rgb.g, rgb.b)));\n        return;\n    }\n    float dark = uShade * unlit;\n    outColor = vec4(rgb, alpha + dark * (1.0 - alpha));\n}\n", l = {
	mix: 0,
	add: 1,
	dark: 2
}, u = (e) => [
	1,
	3,
	5
].map((t) => parseInt(e.slice(t, t + 2), 16) / 255);
function d(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) t = t * 31 + e.charCodeAt(n) & 65535;
	return t / 2048;
}
var f = class {
	#e = null;
	uniforms;
	shader;
	mesh;
	stage = new e();
	constructor() {
		this.uniforms = new i({
			uSize: {
				value: /* @__PURE__ */ new Float32Array(2),
				type: "vec2<f32>"
			},
			uTime: {
				value: 0,
				type: "f32"
			},
			uCount: {
				value: 0,
				type: "f32"
			},
			uShade: {
				value: 0,
				type: "f32"
			},
			uMode: {
				value: 0,
				type: "f32"
			},
			uA: {
				value: /* @__PURE__ */ new Float32Array(100),
				type: "vec4<f32>",
				size: 25
			},
			uB: {
				value: /* @__PURE__ */ new Float32Array(100),
				type: "vec4<f32>",
				size: 25
			},
			uC: {
				value: /* @__PURE__ */ new Float32Array(100),
				type: "vec4<f32>",
				size: 25
			},
			uD: {
				value: /* @__PURE__ */ new Float32Array(100),
				type: "vec4<f32>",
				size: 25
			},
			uE: {
				value: /* @__PURE__ */ new Float32Array(100),
				type: "vec4<f32>",
				size: 25
			}
		}), this.shader = new r({
			glProgram: t.from({
				vertex: o,
				fragment: c,
				name: "vn-light-layer"
			}),
			resources: { lights: this.uniforms }
		}), this.mesh = new n({
			geometry: a(),
			shader: this.shader
		}), this.stage.addChild(this.mesh);
	}
	render(e, t, n, r, i, a) {
		(r !== this.#e || t !== this.uniforms.uniforms.uSize[0] || n !== this.uniforms.uniforms.uSize[1]) && (this.#e = r, this.#t(t, n, r, a)), this.uniforms.uniforms.uTime = i, e.render({
			container: this.stage,
			clear: !0
		});
	}
	#t(e, t, n, r) {
		let { uniforms: i } = this.uniforms;
		i.uSize[0] = e, i.uSize[1] = t, i.uCount = n.length, i.uMode = l[r], i.uShade = r === "mix" ? Math.max(0, ...n.map((e) => e.shade)) / 100 : 0, n.forEach((n, a) => {
			let [o, c, l] = u(n.color);
			i.uA.set([
				n.x / 100 * e,
				n.y / 100 * t,
				n.width / 200 * e,
				n.rotation * Math.PI / 180
			], a * 4), i.uB.set([
				o,
				c,
				l,
				n.intensity / 100
			], a * 4), i.uC.set([
				n.softness / 100,
				n.core / 100,
				n.flicker / 100,
				n.angle < 360 ? n.angle * Math.PI / 360 : 0
			], a * 4), i.uD.set([
				+(r !== "mix" || n.mode === "mix"),
				d(n.id),
				0,
				0
			], a * 4), i.uE.set([
				s.indexOf(n.animation),
				n.speed / 100,
				n.amount / 100,
				0
			], a * 4);
		});
	}
	destroy() {
		this.mesh.geometry.destroy(!0), this.mesh.destroy(), this.shader.destroy(), this.stage.destroy();
	}
};
export { f as LightLayerMesh };
