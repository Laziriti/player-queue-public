import { t as e } from "./pixi-background-quad-D86OKwCD.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/vhs-pixi-mesh.ts
var t = "#version 300 es\n    in vec2 vPoint;\n    uniform sampler2D uTexture;\n    uniform vec4 uCover;\n    uniform float uShift;\n    uniform float uNight;\n    out vec4 color;\n\n    vec3 nightVision(vec3 rgb) {\n        const vec3 luma = vec3(0.2126, 0.7152, 0.0722);\n        float grey = dot(rgb, luma);\n        vec3 sepia = grey * vec3(1.351, 1.203, 0.937);\n        rgb = clamp(mix(vec3(grey), sepia, 0.9), 0.0, 1.0);\n        float l = dot(rgb, vec3(0.213, 0.715, 0.072));\n        const float c = 0.309016994, s = 0.951056516; // 72 degrees\n        vec3 rotated = l + c * (rgb - l) + s * vec3(\n            dot(rgb, vec3(-0.213, -0.715, 0.928)),\n            dot(rgb, vec3(0.143, 0.140, -0.283)),\n            dot(rgb, vec3(-0.787, 0.715, 0.072))\n        );\n        rgb = clamp(rotated, 0.0, 1.0);\n        rgb = clamp(mix(vec3(dot(rgb, luma)), rgb, 1.7), 0.0, 1.0);\n        rgb = clamp(rgb * 1.1, 0.0, 1.0);\n        return clamp((rgb - 0.5) * 1.35 + 0.5, 0.0, 1.0);\n    }\n\n    void main() {\n        vec2 uv = (vPoint - uCover.xy) * uCover.zw;\n        if (uNight > 0.5) {\n            vec4 source = texture(uTexture, uv);\n            color = vec4(nightVision(source.rgb / max(source.a, 0.0001)) * source.a, source.a);\n        } else {\n            vec2 shift = vec2(uShift * uCover.z, 0.0);\n            vec4 red = texture(uTexture, uv - shift);\n            vec4 cyan = texture(uTexture, uv + shift);\n            color = vec4(red.r, cyan.gb, max(red.a, cyan.a));\n        }\n    }\n", n = class extends e {
	variant;
	from;
	target;
	shiftedAt;
	async init(e, n, r) {
		await super.init(e, n, r, {
			fragment: t,
			name: "vn-vhs",
			uniforms: {
				uShift: {
					value: 0,
					type: "f32"
				},
				uNight: {
					value: 0,
					type: "f32"
				}
			}
		});
	}
	resize(e, t) {
		super.resize(e), this.variant = t, this.uniforms.uNight = Number(t === "night");
	}
	render(e, t) {
		let n = this.variant === "chewed", r = t ? n ? 14 : 12 : n ? 7 : 3;
		this.target !== r && (this.from = this.target === void 0 ? r : this.uniforms.uShift, this.target = r, this.shiftedAt = e);
		let i = Math.min(1, (e - this.shiftedAt) / 50);
		this.uniforms.uShift = this.from + (r - this.from) * i, super.render();
	}
};
export { n as VhsPixiMesh };
