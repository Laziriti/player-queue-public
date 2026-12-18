import { t as e } from "./pixi-background-quad-D86OKwCD.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/stained-glass-pixi-mesh.ts
var t = "#version 300 es\n    in vec2 vPoint;\n    uniform sampler2D uTexture;\n    uniform vec2 uSize;\n    uniform vec4 uCover;\n    uniform float uTime;\n    out vec4 color;\n\n    vec3 paneColor(vec2 pane) {\n        float id = mod(pane.x * 2.0 + pane.y * 3.0 + floor((pane.x - pane.y) * 0.5), 7.0);\n        if (id < 1.0) return vec3(1.0, 0.10, 0.26);\n        if (id < 2.0) return vec3(1.0, 0.56, 0.14);\n        if (id < 3.0) return vec3(0.33, 0.25, 1.0);\n        if (id < 4.0) return vec3(0.18, 0.73, 1.0);\n        if (id < 5.0) return vec3(0.17, 0.86, 0.59);\n        if (id < 6.0) return vec3(0.76, 0.23, 0.74);\n        return vec3(1.0, 0.83, 0.39);\n    }\n\n    void main() {\n        vec4 source = texture(uTexture, (vPoint - uCover.xy) * uCover.zw);\n        vec2 uv = vPoint / uSize;\n        float sway = sin(uTime * 0.25);\n        vec2 p = uv - vec2(0.38 + 0.075 * sway, 0.64 + 0.042 * sin(uTime * 0.20));\n        p.x *= uSize.x / uSize.y;\n        // The bands fan out and flatten toward the foreground.\n        p.x = (p.x - 0.64 * p.y) / (1.0 + 0.55 * p.y);\n        p.y *= 1.0 - 0.30 * smoothstep(0.55, 1.0, uv.y);\n        float beam = 1.0 - smoothstep(0.48, 1.04, length(p / vec2(0.77, 0.66)));\n\n        vec2 ripple = vec2(sin(p.y * 30.0 + p.x * 12.0), sin(p.x * 29.0 - p.y * 17.0)) * 0.015;\n        vec2 glass = vec2(p.x + p.y * 1.18, p.x - p.y * 1.18) / 0.235 + ripple;\n        vec2 pane = floor(glass);\n        vec2 tile = fract(glass);\n        vec2 margin = min(tile, 1.0 - tile);\n        float lead = min(margin.x, margin.y);\n        float softness = mix(0.045, 0.091, smoothstep(0.15, 0.95, uv.y));\n        float clearPane = smoothstep(0.012, softness, lead);\n        float facets = 0.90 + 0.10 * smoothstep(0.88, 1.06, tile.x + tile.y);\n\n        vec3 tint = paneColor(pane);\n        float luma = dot(source.rgb, vec3(0.2126, 0.7152, 0.0722)) / max(source.a, 0.0001);\n        float light = beam * clearPane * facets * (0.27 + 0.35 * luma);\n        vec3 rgb = source.rgb * (1.0 + beam * clearPane * 0.10) + tint * light * source.a;\n        color = vec4(min(rgb, vec3(source.a)), source.a);\n    }\n", n = class extends e {
	async init(e, n, r) {
		await super.init(e, n, r, {
			fragment: t,
			name: "vn-stained-glass",
			uniforms: { uTime: {
				value: 0,
				type: "f32"
			} }
		});
	}
	render(e) {
		this.uniforms.uTime = e, super.render();
	}
};
export { n as StainedGlassPixiMesh };
