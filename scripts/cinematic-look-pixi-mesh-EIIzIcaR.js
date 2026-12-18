import { t as e } from "./pixi-background-quad-D86OKwCD.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/cinematic-look-pixi-mesh.ts
var t = "#version 300 es\n    in vec2 vPoint;\n    uniform sampler2D uTexture;\n    uniform vec2 uSize;\n    uniform vec4 uCover;\n    uniform float uPhase;\n    uniform float uEclipse;\n    uniform float uSun;\n    uniform float uMode;\n    uniform float uTime;\n    uniform vec3 uWaterTint;\n    uniform vec3 uMirrorTint;\n    out vec4 color;\n\n    vec4 photo(vec2 p) { return texture(uTexture, (p - uCover.xy) * uCover.zw); }\n    float luminance(vec3 rgb) { return dot(rgb, vec3(0.2126, 0.7152, 0.0722)); }\n\n    vec4 mirrorWorld() {\n        vec2 uv = vPoint / uSize;\n        float travel = smoothstep(0.0, 1.0, uPhase);\n        float wave = sin(uv.y * 9.0 + travel * 5.0) * 0.040 + sin(uv.y * 19.0 - travel * 6.0) * 0.014;\n        float distance = uv.x - mix(-0.21, 1.21, travel) + wave + (uv.y - 0.5) * 0.15;\n        float width = min(uSize.x, uSize.y) * 0.052;\n        float edge = distance * uSize.x / width;\n        float turned = 1.0 - smoothstep(-0.22, 0.24, edge);\n        float glass = 1.0 - smoothstep(0.0, 1.5, abs(edge));\n        vec2 bend = vec2(sin(edge * 2.1), cos(uv.y * 15.0 + travel * 8.0) * 0.35) * glass * width * 0.59;\n        vec4 source = photo(vPoint + bend);\n        if (turned > 0.0) {\n            // A faint, offset second reflection gives hard edges depth in the silver image.\n            vec4 ghost = photo(vPoint + bend + vec2(0.44, -0.17) * width);\n            float silver = luminance(mix(source.rgb, ghost.rgb, 0.26));\n            vec3 reflected = silver * vec3(0.78, 0.96, 1.13) + vec3(0.015, 0.045, 0.074) * source.a;\n            source.rgb = mix(source.rgb, reflected * uMirrorTint, turned);\n        }\n        float seam = 1.0 - smoothstep(0.022, 0.099, abs(edge));\n        float echo = 1.0 - smoothstep(0.021, 0.068, abs(edge + 0.45));\n        float gleam = 0.70 + 0.30 * sin(uv.y * 13.0 - travel * 7.0);\n        source.rgb += vec3(0.47, 0.81, 1.0) * uMirrorTint * (0.48 * seam + 0.16 * echo + 0.15 * glass) * gleam * source.a;\n        return source;\n    }\n\n    vec3 withSun(vec4 source, float travel) {\n        float reveal = uMode == 1.0 ? 1.0 : smoothstep(0.0, 0.12, uPhase);\n        vec2 p = (vPoint - uSize * vec2(0.83, 0.21)) / min(uSize.x, uSize.y);\n        float r = length(p);\n        float radius = 0.092;\n        float edge = max(fwidth(r), 0.001);\n        float disk = 1.0 - smoothstep(radius - edge, radius + edge, r);\n        float crossing = uMode == 1.0 ? travel : smoothstep(0.06, 0.96, travel);\n        float moonOffset = mix(2.15 * radius, 0.0, crossing);\n        float moon = 1.0 - smoothstep(radius - edge, radius + edge, length(p + vec2(moonOffset, 0.0)) - 0.003);\n        float sunlight = 1.0 - smoothstep(0.0, radius, r);\n        vec3 solarDisk = mix(vec3(1.0, 0.72, 0.33), vec3(1.0, 0.98, 0.80), sunlight);\n        vec3 diskColor = mix(solarDisk, vec3(0.023, 0.026, 0.051), moon);\n        vec3 rgb = mix(source.rgb, diskColor * source.a, disk * reveal);\n\n        float corona = smoothstep(0.48, 1.0, crossing);\n        float ring = exp(-abs(r - radius) * 310.0);\n        float glow = exp(-max(0.0, r - radius) * 25.0) * (1.0 - disk);\n        float upperLeft = smoothstep(-0.45, 0.86, dot(p / max(r, 0.0001), vec2(-0.65, -0.76)));\n        float halo = mix(0.24, 0.11, corona) + upperLeft * 0.24;\n        rgb += vec3(1.0, 0.59, 0.24) * glow * halo * reveal * source.a;\n        rgb += vec3(1.0, 0.83, 0.54) * ring * mix(0.25, 0.63 + upperLeft * 0.42, corona) * reveal * source.a;\n        return rgb;\n    }\n\n    vec4 eclipse() {\n        vec2 uv = vPoint / uSize;\n        vec4 source = photo(vPoint);\n        // Give the sun time to appear and hold before the shadow begins to move.\n        float travel = uMode == 1.0 ? uPhase : smoothstep(uSun > 0.0 ? 0.18 : 0.0, 1.0, uPhase);\n        float arc = uv.y + uv.x * 0.34 + (uv.x - 0.58) * (uv.x - 0.58) * 0.32;\n        float shadow = 1.0 - smoothstep(-0.28, 0.28, arc - mix(-0.3, 1.8, travel));\n        float gray = luminance(source.rgb);\n        vec3 night = mix(vec3(gray), source.rgb, 0.37) * vec3(0.37, 0.50, 0.72)\n            + vec3(0.026, 0.04, 0.081) * source.a;\n        source.rgb = mix(source.rgb, night, shadow);\n\n        if (uSun > 0.0) source.rgb = withSun(source, travel);\n        return source;\n    }\n\n    vec4 flood() {\n        vec4 source = photo(vPoint);\n        if (uPhase <= 0.0) return source;\n        vec2 uv = vPoint / uSize;\n        float wave = sin(uv.x * 17.0 + uTime * 1.5) * 0.006\n            + sin(uv.x * 39.0 - uTime * 2.1) * 0.002;\n        float depth = uv.y - (1.0 - uPhase + wave);\n        vec2 ripple = vec2(sin(uv.y * 63.0 + uv.x * 12.0 - uTime * 2.0),\n            cos(uv.x * 38.0 + uv.y * 32.0 + uTime * 1.6));\n        vec4 submerged = photo(clamp(vPoint + ripple * min(uSize.x, uSize.y) * 0.009, vec2(0.0), uSize));\n        float murk = smoothstep(0.0, 0.64, depth);\n        float caustics = pow(0.5 + 0.5 * sin(uv.x * 52.0 + uv.y * 18.0 + ripple.x * 1.6), 7.0);\n        vec3 waterGrade = vec3(0.35) + uWaterTint * 0.90;\n        submerged.rgb = submerged.rgb * waterGrade * mix(1.0, 0.61, murk)\n            + uWaterTint * submerged.a * 0.24\n            + uWaterTint * caustics * exp(-max(0.0, depth) * 9.0) * submerged.a * 0.16;\n        float water = uPhase >= 1.0 ? 1.0 : smoothstep(-0.002, 0.003, depth);\n        float edge = exp(-abs(depth) * 430.0) * (1.0 - smoothstep(0.975, 1.0, uPhase)) * smoothstep(0.0, 0.02, uPhase);\n        vec4 result = mix(source, submerged, water);\n        result.rgb += mix(uWaterTint, vec3(1.0), 0.22) * edge * result.a * (0.43 + 0.25 * ripple.y);\n        return result;\n    }\n\n    void main() {\n        vec4 source = uMode == 2.0 ? flood() : (uEclipse > 0.0 ? eclipse() : mirrorWorld());\n        color = vec4(min(source.rgb, vec3(source.a)), source.a);\n    }\n", n = class extends e {
	async init(e, n, r) {
		await super.init(e, n, r, {
			fragment: t,
			name: "vn-cinematic-look",
			uniforms: {
				uPhase: {
					value: 0,
					type: "f32"
				},
				uEclipse: {
					value: 0,
					type: "f32"
				},
				uSun: {
					value: 0,
					type: "f32"
				},
				uMode: {
					value: 0,
					type: "f32"
				},
				uTime: {
					value: 0,
					type: "f32"
				},
				uWaterTint: {
					value: /* @__PURE__ */ new Float32Array(3),
					type: "vec3<f32>"
				},
				uMirrorTint: {
					value: new Float32Array([
						1,
						1,
						1
					]),
					type: "vec3<f32>"
				}
			}
		});
	}
	render(e, t, n, r) {
		this.uniforms.uPhase = e, this.uniforms.uEclipse = +!!t, this.uniforms.uSun = +!!n, r && this.uniforms.uMirrorTint.set(r), super.render();
	}
	renderAdjustable(e, t, n, r) {
		this.uniforms.uMode = e ? 2 : 1, this.uniforms.uTime = n, e && this.uniforms.uWaterTint.set(r), this.render(t, !e, !e);
	}
};
export { n as CinematicLookPixiMesh };
