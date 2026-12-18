import { t as e } from "./pixi-background-quad-D86OKwCD.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/peephole-pixi-mesh.ts
var t = .6, n = .65, r = "#version 300 es\n    in vec2 vPoint;\n    uniform sampler2D uTexture;\n    uniform vec2 uSize;\n    uniform vec4 uCover;\n    uniform float uRadius;\n    uniform float uReach;\n    out vec4 color;\n\n    const float BARREL = 0.8;\n    const float RING = 0.075;\n\n    float hash(vec2 p) {\n        p = fract(p * vec2(123.34, 456.21));\n        p += dot(p, p + 45.32);\n        return fract(p.x * p.y);\n    }\n\n    vec4 photo(vec2 point) {\n        vec2 clamped = clamp(point, vec2(0.0), uSize);\n        return texture(uTexture, (clamped - uCover.xy) * uCover.zw);\n    }\n\n    void main() {\n        vec2 offset = vPoint - 0.5 * uSize;\n        float len = length(offset);\n        float r = len / uRadius;\n        vec2 dir = offset / max(len, 0.0001);\n        float edge = 1.5 / uRadius;\n\n        // Fisheye: the middle is magnified and the picture is squeezed toward the rim.\n        float rr = min(r, 1.0);\n        float reach = uReach * rr * (1.0 + BARREL * rr * rr) / (1.0 + BARREL);\n        vec2 at = 0.5 * uSize + dir * reach;\n        float spread = 1.0 + 0.045 * rr * rr;\n        float soft = 0.012 * uRadius * rr * rr;\n        vec3 lens = vec3(\n            photo(0.5 * uSize + dir * reach * spread).r,\n            (photo(at - dir * soft).g + photo(at).g * 2.0 + photo(at + dir * soft).g) * 0.25,\n            photo(0.5 * uSize + dir * reach / spread).b);\n\n        float luma = dot(lens, vec3(0.2126, 0.7152, 0.0722));\n        lens = mix(lens, vec3(luma), 0.18) * vec3(0.94, 1.0, 1.04);\n        lens = (lens - 0.5) * 0.94 + 0.5;\n        lens *= 1.0 - 0.7 * smoothstep(0.5, 1.0, rr);\n        float glare = max(0.0, dot(dir, normalize(vec2(-0.6, -0.8))));\n        lens += smoothstep(0.55, 0.98, rr) * pow(glare, 2.0) * 0.12;\n        lens += (hash(vPoint) - 0.5) * 0.02;\n\n        // The door is dark painted wood lit from above; the lens sits in a brass ring.\n        float height = vPoint.y / uSize.y;\n        vec3 door = mix(vec3(0.105, 0.088, 0.075), vec3(0.055, 0.046, 0.04), height);\n        door *= 0.85 + 0.15 * smoothstep(1.6, 1.0, r);\n        door += (hash(floor(vPoint * 0.5)) - 0.5) * 0.02;\n        door += (sin(vPoint.x * 0.045 + hash(vec2(floor(vPoint.x * 0.08), 1.0)) * 6.0) * 0.5 + 0.5) * 0.012;\n        door *= 0.55 + 0.45 * smoothstep(1.0, 1.0 + RING * 3.0, r);\n\n        float t = clamp((r - 1.0) / RING, 0.0, 1.0);\n        float bevel = sin(t * 3.14159);\n        float lit = 0.5 + 0.5 * dot(dir, normalize(vec2(-0.5, -0.85)));\n        vec3 brass = mix(vec3(0.12, 0.095, 0.06), vec3(0.62, 0.5, 0.3), bevel * (0.25 + 0.75 * lit));\n\n        vec3 outside = mix(brass, door, smoothstep(1.0 + RING - edge, 1.0 + RING + edge, r));\n        vec3 c = mix(lens, outside, smoothstep(1.0 - edge, 1.0 + edge, r));\n        color = vec4(clamp(c, 0.0, 1.0), 1.0);\n    }\n", i = class extends e {
	async init(e, t, n) {
		await super.init(e, t, n, {
			fragment: r,
			name: "vn-peephole",
			uniforms: {
				uRadius: {
					value: 1,
					type: "f32"
				},
				uReach: {
					value: 1,
					type: "f32"
				}
			}
		});
	}
	resize(e) {
		super.resize(e);
		let r = Math.min(e.width, e.height);
		this.uniforms.uRadius = r * t, this.uniforms.uReach = r * n;
	}
};
export { i as PeepholePixiMesh };
