import { t as e } from "./pixi-background-quad-D86OKwCD.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/paper-map-pixi-mesh.ts
var t = "#version 300 es\n    in vec2 vPoint;\n    uniform sampler2D uTexture;\n    uniform vec2 uSize;\n    uniform vec4 uCover;\n    uniform float uPhase;\n    out vec4 color;\n\n    const vec3 luma = vec3(0.2126, 0.7152, 0.0722);\n    vec4 photo(vec2 p) { return texture(uTexture, (p - uCover.xy) * uCover.zw); }\n    float lightAt(vec2 p) {\n        vec4 sampleColor = photo(p);\n        return dot(sampleColor.rgb, luma) / max(sampleColor.a, 0.0001);\n    }\n    float hatch(float position, float width) {\n        float center = abs(fract(position) - 0.5);\n        return 1.0 - smoothstep(width, width + fwidth(position) * 0.6, center);\n    }\n\n    void main() {\n        vec4 source = photo(vPoint);\n        vec3 rgb = source.rgb / max(source.a, 0.0001);\n        float light = dot(rgb, luma);\n        vec2 uv = vPoint / uSize;\n        float stepSize = clamp(uSize.y / 460.0, 1.15, 2.4);\n        vec2 d = vec2(stepSize, 0.0);\n        vec4 neighbors = vec4(lightAt(vPoint - d.xy), lightAt(vPoint + d.xy),\n            lightAt(vPoint - d.yx), lightAt(vPoint + d.yx));\n        float tone = mix(light, dot(neighbors, vec4(0.25)), 0.32);\n        float gradient = length(neighbors.yw - neighbors.xz);\n        float outline = smoothstep(0.022, 0.115, gradient);\n\n        float shadow = 1.0 - smoothstep(0.18, 0.66, tone);\n        float spacing = clamp(uSize.y / 120.0, 4.0, 8.5);\n        vec2 p = vPoint / spacing;\n        float diagonal = hatch(p.x * 0.71 - p.y * 0.71 + sin(p.y * 0.39) * 0.13, 0.09);\n        float cross = hatch(p.x * 0.68 + p.y * 0.74 + sin(p.x * 0.63) * 0.10, 0.065);\n        float hatchInk = diagonal * shadow * 0.41 + cross * (1.0 - smoothstep(0.07, 0.29, tone)) * 0.29;\n        float ink = clamp(outline * 0.74 + hatchInk + shadow * 0.10, 0.0, 0.91);\n\n        vec2 fibers = floor(vPoint * vec2(1.0, 1.7));\n        float grain = fract(sin(dot(fibers, vec2(127.1, 311.7))) * 43758.5453) - 0.5;\n        float mottling = sin(uv.x * 47.0 + sin(uv.y * 28.0)) * sin(uv.y * 53.0 - uv.x * 36.0);\n        float edgeAge = smoothstep(0.31, 0.71, length((uv - 0.5) * vec2(1.06, 1.0)));\n        vec3 cream = vec3(0.96, 0.87, 0.70) + grain * 0.042 + mottling * 0.019;\n        cream -= vec3(0.10, 0.15, 0.19) * edgeAge;\n        vec3 paper = cream * (0.72 + 0.28 * smoothstep(0.10, 0.82, tone));\n        vec3 drawing = mix(paper, vec3(0.19, 0.105, 0.058), ink);\n\n        float bleach = smoothstep(0.0, 0.46, uPhase);\n        float develop = smoothstep(0.18, 0.90, uPhase);\n        vec3 warm = light * vec3(1.13, 0.99, 0.82);\n        rgb = mix(mix(rgb, warm, bleach), drawing, develop);\n        color = vec4(clamp(rgb, 0.0, 1.0) * source.a, source.a);\n    }\n", n = class extends e {
	async init(e, n, r) {
		await super.init(e, n, r, {
			fragment: t,
			name: "vn-paper-map",
			uniforms: { uPhase: {
				value: 0,
				type: "f32"
			} }
		});
	}
	render(e) {
		this.uniforms.uPhase = e, super.render();
	}
};
export { n as PaperMapPixiMesh };
