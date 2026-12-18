import { t as e } from "./pixi-background-quad-D86OKwCD.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/old-tv-pixi-mesh.ts
var t = "#version 300 es\n    in vec2 vPoint;\n    uniform sampler2D uTexture;\n    uniform vec2 uSize;\n    uniform vec4 uCover;\n    uniform vec4 uBox;\n    uniform float uShape;\n    uniform float uCurve;\n    uniform float uMono;\n    uniform float uAberration;\n    uniform float uSoft;\n    uniform float uJitter;\n    uniform float uNoise;\n    uniform float uTime;\n    out vec4 color;\n\n    float hash(vec2 p) {\n        p = fract(p * vec2(123.34, 456.21));\n        p += dot(p, p + 45.32);\n        return fract(p.x * p.y);\n    }\n\n    vec4 photo(vec2 q) {\n        vec2 point = (clamp(q, -1.0, 1.0) * 0.5 + 0.5) * uSize;\n        return texture(uTexture, (point - uCover.xy) * uCover.zw);\n    }\n\n    vec4 tap(vec2 q) {\n        if (uSoft <= 0.0) return photo(q);\n        vec2 s = vec2(uSoft * 2.0 / uBox.z, 0.0);\n        return (photo(q - s) + 2.0 * photo(q) + photo(q + s)) * 0.25;\n    }\n\n    void main() {\n        // The middle of each glass edge shows the middle of the picture edge; the picture bows toward the corners.\n        vec2 screen = (vPoint - uBox.xy) / uBox.zw * 2.0 - 1.0;\n        vec2 q = screen * (1.0 + uCurve * screen.yx * screen.yx);\n\n        if (uJitter > 0.0) {\n            float row = floor(vPoint.y / 2.0);\n            float tick = floor(uTime * 24.0);\n            float height = vPoint.y / uSize.y;\n            float tear = 1.0 - smoothstep(0.0, 0.06, abs(height - fract(uTime * 0.07)));\n            float fit = step(0.9, hash(vec2(floor(uTime * 5.0), 3.0)));\n            float sway = sin(height * 38.0 + uTime * 2.3) * 0.35;\n            float burst = (hash(vec2(row, tick)) - 0.5) * 2.0;\n            q.x += (sway + burst * (0.25 + tear * 3.0 + fit * 2.0)) * uJitter * 2.0 / uBox.z;\n        }\n\n        // The glass is a superellipse that the picture fills completely.\n        vec2 side = pow(abs(screen), vec2(uShape));\n        float reach = pow(side.x + side.y, 1.0 / uShape);\n        float inside = 1.0 - smoothstep(1.0 - 2.0 / min(uBox.z, uBox.w), 1.0, reach);\n\n        vec4 center = tap(q);\n        vec3 rgb = center.rgb;\n        if (uAberration > 0.0) {\n            vec2 shift = q * uAberration * (0.4 + dot(q, q));\n            rgb = vec3(tap(q - shift).r, center.g, tap(q + shift).b);\n        }\n\n        float alpha = center.a;\n        vec3 c = rgb / max(alpha, 0.0001);\n        float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));\n        c = mix(c, vec3(luma) * vec3(0.92, 0.98, 1.06), uMono);\n        c = (c - 0.5) * (1.04 + 0.1 * uMono) + 0.515;\n        c += (hash(vPoint + fract(uTime) * 61.0) - 0.5) * uNoise;\n        // Convex glass: the picture darkens toward the rim and catches a highlight on the upper left.\n        float rim = smoothstep(0.7, 1.0, reach);\n        c *= 1.0 - 0.32 * rim;\n        c += smoothstep(0.9, 1.0, reach) * 0.1 * max(0.0, dot(normalize(screen + 0.0001), vec2(-0.6, -0.8)));\n        c = clamp(c, 0.0, 1.0);\n        color = vec4(c * alpha * inside, mix(1.0, alpha, inside));\n    }\n", n = {
	all: {
		curve: .16,
		aberration: .002,
		soft: .5
	},
	mono: {
		curve: .22,
		mono: 1,
		soft: 1.2
	},
	weak: {
		curve: .16,
		aberration: .004,
		soft: .8,
		jitter: 3,
		noise: .05
	}
}, r = class extends e {
	still;
	async init(e, n, r) {
		await super.init(e, n, r, {
			fragment: t,
			name: "vn-old-tv",
			uniforms: {
				uBox: {
					value: /* @__PURE__ */ new Float32Array(4),
					type: "vec4<f32>"
				},
				uShape: {
					value: 6,
					type: "f32"
				},
				uCurve: {
					value: 0,
					type: "f32"
				},
				uMono: {
					value: 0,
					type: "f32"
				},
				uAberration: {
					value: 0,
					type: "f32"
				},
				uSoft: {
					value: 0,
					type: "f32"
				},
				uJitter: {
					value: 0,
					type: "f32"
				},
				uNoise: {
					value: 0,
					type: "f32"
				},
				uTime: {
					value: 0,
					type: "f32"
				}
			}
		});
	}
	resize(e, { variant: t, still: r, box: i, shape: a }) {
		super.resize(e), this.uniforms.uBox.set(i), this.uniforms.uShape = a;
		let o = n[t] ?? n.all;
		this.still = r, Object.assign(this.uniforms, {
			uCurve: o.curve,
			uMono: o.mono ?? 0,
			uAberration: o.aberration ?? 0,
			uSoft: o.soft,
			uJitter: r ? 0 : o.jitter ?? 0,
			uNoise: r ? 0 : o.noise ?? 0
		});
	}
	render(e) {
		this.uniforms.uTime = this.still ? 0 : e % 997, super.render();
	}
};
export { r as OldTvPixiMesh };
