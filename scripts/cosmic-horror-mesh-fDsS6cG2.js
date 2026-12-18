import { GlProgram as e, Mesh as t, Shader as n, UniformGroup as r } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
import { n as i, r as a } from "./pixi-background-quad-D86OKwCD.js";
import { t as o } from "./shader-noise-DYzmbQDo.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/cosmic-horror/cosmic-horror-fragment.ts
var s = `#version 300 es
precision highp float;
in vec2 vPoint;
uniform vec2 uSize;
uniform float uTime;
uniform float uArrival;
uniform float uAdjustment;
uniform int uVariant;
out vec4 outColor;

float pixel;

mat2 rotate(float a) {
    float c = cos(a), s = sin(a);
    return mat2(c, s, -s, c);
}

${o}

float cloud(vec2 p) {
    mat2 shear = mat2(1.76, -1.10, 1.10, 1.76);
    return 0.55 * noise(p) + 0.27 * noise(shear * p + 1.8)
        + 0.13 * noise(shear * shear * p - 8.4) + 0.05 * noise(p * 8.2);
}

void paint(inout vec4 scene, vec3 rgb, float alpha) {
    alpha = clamp(alpha, 0.0, 1.0);
    scene = vec4(clamp(rgb, 0.0, 1.0) * alpha, alpha) + scene * (1.0 - alpha);
}

float ink(float distance) {
    return 1.0 - smoothstep(-pixel, pixel, distance);
}

float trace(float distance, float width) {
    return ink(abs(distance) - width);
}

float film(vec2 p) {
    return hash(floor(p * uSize.y));
}

float stars(vec2 p, float density, float threshold) {
    vec2 f = p * density;
    vec2 cell = floor(f);
    float seed = hash(cell + 13.9);
    vec2 spot = vec2(hash(cell + 4.2), hash(cell + 7.6)) * 0.76 + 0.12;
    vec2 d = (fract(f) - spot) / density;
    float radius = mix(0.0004, 0.00145, seed * seed);
    float distance = length(d);
    float grain = 1.0 - smoothstep(radius * 0.24, radius + pixel, distance);
    float flare = exp(-min(abs(d.x), abs(d.y)) * 1750.0 - distance * 290.0);
    return step(threshold, seed) * (grain + step(0.989, seed) * flare * 0.42) * (0.55 + seed * 0.45);
}

void sky(inout vec4 scene, vec2 p, vec3 dark, vec3 light, float alpha) {
    vec2 q = rotate(-0.22) * p;
    float smear = cloud(q * vec2(3.2, 7.4) + vec2(uTime * 0.012, 3.4));
    float extinction = smoothstep(0.32, 0.73, smear);
    float grain = film(p) * 0.009;
    paint(scene, mix(dark, light, extinction * 0.64) + grain, alpha);
}

// The edge of a mass in the distance is visible. Its centre lies above the frame.
void silentHorizon(inout vec4 scene, vec2 p) {
    float shift = uAdjustment * uArrival;
    vec2 origin = vec2(0.53 + sin(uTime * 0.057) * 0.026, -0.77 - (1.0 - uArrival) * 0.33 + shift);
    vec2 q = (p - origin) * vec2(0.91, 1.0);
    float r = length(q);
    float angle = atan(q.y, q.x);
    float distortion = 0.026 * sin(angle * 4.1) + 0.009 * sin(angle * 12.0 + 2.4);
    float edge = r - 1.173 - distortion;
    float floorFalloff = 1.0 - smoothstep(0.49, 0.99, p.y);
    float rimFalloff = 1.0 - smoothstep(0.49, 0.99, p.y - max(0.0, shift));
    sky(scene, p, vec3(0.020, 0.030, 0.046), vec3(0.10, 0.138, 0.161), 0.86 * floorFalloff);

    vec2 strata = vec2(angle * 10.9, edge * 23.0);
    float silk = cloud(strata + vec2(uTime * 0.024, 5.2));
    float grit = noise(strata * 4.3 + 3.7);
    float mist = exp(-max(0.0, edge) * 13.0);
    float exposed = smoothstep(0.000, 0.021, edge) * rimFalloff;
    float basin = pow(silk, 2.9) * mist * (0.38 + grit * 0.62);
    vec3 ash = mix(vec3(0.24, 0.39, 0.47), vec3(0.77, 0.68, 0.51), smoothstep(0.18, 0.90, cos(angle - 1.22)));
    paint(scene, ash, exposed * basin * 0.77);
    vec2 lens = p + normalize(q) * exp(-abs(edge) * 6.9) * 0.071;
    float field = stars(lens, 49.0, 0.89) + 0.37 * stars(lens + vec2(3.7, 1.3), 82.0, 0.94);
    paint(scene, vec3(0.77, 0.80, 0.77), field * exposed * (0.41 + 0.27 * mist));

    vec3 silhouette = vec3(0.0045, 0.008, 0.013) + film(p) * 0.004;
    paint(scene, silhouette, (1.0 - smoothstep(-0.002, 0.006, edge)) * 0.987);
    float rough = 0.48 + 0.52 * noise(vec2(angle * 86.0, uTime * 0.068));
    float lip = exp(-abs(edge - 0.006) * 147.0);
    float echo = exp(-abs(edge - 0.046 - silk * 0.035) * 91.0);
    float torn = smoothstep(0.37, 0.91, silk * 0.70 + grit * 0.30);
    paint(scene, mix(ash, vec3(0.84, 0.85, 0.80), 0.34), lip * rough * rimFalloff * 0.49);
    paint(scene, ash, echo * torn * rimFalloff * 0.46);
    float secondEdge = length((p - vec2(0.24, -0.54 - (1.0 - uArrival) * 0.28 + shift)) * vec2(0.86, 1.05)) - 1.03;
    float stranded = exp(-abs(secondEdge + silk * 0.029) * 98.0) * smoothstep(0.26, 0.74, silk);
    paint(scene, vec3(0.44, 0.57, 0.55), stranded * exposed * 0.31);
}

float box(vec2 point, vec2 halfSize) {
    vec2 d = abs(point) - halfSize;
    return max(d.x, d.y);
}

float segment(vec2 p, vec2 a, vec2 b) {
    vec2 ab = b - a;
    return length(p - a - ab * clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0));
}

void impossibleFrame(inout vec4 scene, vec2 p, float depth, float index, float aspect) {
    if (depth >= 1.0) return;
    float near = depth * depth;
    float alternating = mod(index, 2.0) * 2.0 - 1.0;
    float drift = sin(uTime * 0.13 + index * 0.78);
    vec2 center = vec2(mix(-0.19, 0.04, depth) + drift * (0.011 + near * 0.063), 0.36 + near * 0.115);
    vec2 q = rotate(mix(-0.18, 0.11, depth) + alternating * (0.035 + near * 0.046)) * (p - center);
    q.x += q.y * (0.19 + alternating * 0.17 + near * 0.24);
    q.y += q.x * (0.067 + alternating * 0.08);
    vec2 halfSize = vec2(mix(0.043, min(1.23, aspect * 0.66), near), mix(0.024, 0.42, near));
    float depthFade = smoothstep(0.001, 0.17, depth) * (1.0 - smoothstep(0.78, 1.0, depth));
    float thickness = 0.006 + near * 0.047;
    vec2 lip = vec2(thickness * (0.68 + alternating * 0.56), -thickness * 1.38);
    float outer = box(q, halfSize);
    float rear = box(q - lip, halfSize + thickness * 0.48);
    float gap = box(q + lip * 0.48, halfSize - thickness * 0.88);
    float stone = ink(min(outer, rear)) * (1.0 - ink(gap));
    if (stone <= 0.0 && abs(outer) > thickness * 3.1) return;
    float breakage = smoothstep(0.35, 0.50, noise(vec2(q.x * (14.0 + index * 0.5), q.y * 18.0) + index * 5.1));
    float weight = (0.49 + 0.51 * breakage) * depthFade;
    float facing = smoothstep(-halfSize.y, halfSize.y, q.y) * 0.58
        + (1.0 - smoothstep(-halfSize.x, halfSize.x, q.x)) * 0.42;
    float nearFace = ink(outer) * (1.0 - ink(gap));
    float facet = smoothstep(-thickness * 0.78, thickness * 0.55, outer - rear);
    float interruption = smoothstep(0.33, 0.72, noise(q * 9.4 + index * 6.0));
    float striation = noise(q * vec2(72.0, 14.0) + index * 10.0);
    vec3 surface = mix(vec3(0.017, 0.021, 0.028), vec3(0.18, 0.21, 0.22),
        (0.41 + 0.59 * facing) * (0.38 + facet * 0.51 + striation * 0.11));
    paint(scene, vec3(0.008, 0.015, 0.019), nearFace * weight * 0.95);
    paint(scene, surface, stone * weight * (0.76 + facet * 0.21));
    float metallic = trace(rear, 0.0008 + near * 0.00140) * (0.28 + 0.72 * facing);
    float crease = trace(outer, 0.0006 + near * 0.00100) * (0.39 + 0.61 * (1.0 - facing));
    vec3 edge = mix(vec3(0.37, 0.54, 0.56), vec3(0.78, 0.71, 0.59), facing * 0.73);
    paint(scene, edge, (metallic * 0.76 + crease * 0.46) * weight * (0.62 + interruption * 0.38));
}

// Separate beams meet the far side at different points as the nested frames drift.
void impossibleDepth(inout vec4 scene, vec2 p, float aspect) {
    float floorFalloff = 1.0 - smoothstep(0.66, 1.02, p.y);
    sky(scene, p, vec3(0.013, 0.020, 0.028), vec3(0.096, 0.126, 0.143), floorFalloff * 0.86);
    float haze = cloud(p * vec2(4.7, 8.1) + vec2(5.9, -uTime * 0.017));
    vec2 vanishing = vec2(-0.20 + sin(uTime * 0.10) * 0.025, 0.35);
    float distance = length((p - vanishing) * vec2(1.0, 1.24));
    paint(scene, vec3(0.62, 0.72, 0.68), pow(haze, 2.3) * exp(-distance * 5.8) * 0.37);
    float field = stars(p, 57.0, 0.93) * floorFalloff;
    paint(scene, vec3(0.52, 0.65, 0.67), field * 0.39);
    float beamA = segment(p, vec2(-aspect * 0.61, 0.02), vanishing + vec2(0.099, 0.015));
    float beamB = segment(p, vec2(aspect * 0.69, 0.00), vanishing - vec2(0.092, 0.076));
    float beamC = segment(p, vec2(aspect * 0.55, 0.89), vanishing + vec2(0.23, -0.061));
    float beamD = segment(p, vec2(-aspect * 0.56, 0.88), vanishing + vec2(0.065, 0.051));
    float ribs = min(min(beamA, beamB), min(beamC, beamD));
    paint(scene, vec3(0.48, 0.57, 0.56), (trace(ribs, 0.0008) + exp(-ribs * 72.0) * 0.37) *
          (0.19 + haze * 0.34) * floorFalloff);
    float arrival = (1.0 - uArrival) * 0.19;
    float travel = uTime * 0.157;
    float offset = fract(travel) / 9.0;
    for (int i = 0; i < 9; i++) {
        float index = mod(float(i) - floor(travel), 24.0);
        float depth = (float(i) + 0.11) / 9.0 + offset - arrival;
        if (depth > 0.0) impossibleFrame(scene, p, depth, index, aspect);
    }
}

void dyingLight(inout vec4 scene, vec2 p, float aspect) {
    vec2 uv = vec2(p.x * 2.0 / aspect, p.y);
    float time = uTime;
    vec2 plane = rotate(0.32) * (p - vec2(-0.12, 0.35));
    float galaxy = cloud(plane * vec2(4.9, 11.1) + vec2(time * 0.017, 3.2));
    float ribbon = exp(-abs(plane.y + (galaxy - 0.5) * 0.20) * 5.6);
    float dustLane = exp(-abs(plane.y + 0.041) * 18.6) * pow(1.0 - galaxy, 2.9);
    float skyFade = 1.0 - smoothstep(0.64, 0.99, p.y);
    sky(scene, p, vec3(0.017, 0.021, 0.032), vec3(0.09, 0.122, 0.15), skyFade * 0.87);

    float withdrawal = smoothstep(0.9, 18.4, time);
    float fraction = mix(1.0, uAdjustment, withdrawal);
    float extent = clamp(min(fraction, 1.0 - fraction) * 8.0, 0.0, 1.0);
    // The waviness averages zero across the height, so the percentage sets the retained width.
    float ripple = (p.y - 0.5) * 0.42 + 0.10 * sin(p.y * 6.283185 + 1.54) + 0.045 * sin(p.y * 18.849556 + 2.8);
    float frontier = 2.0 * fraction - 1.0 + ripple * extent;
    float d = uv.x - frontier;
    float lit = smoothstep(0.0, 0.012, fraction);
    float dark = 1.0 - smoothstep(0.988, 1.0, fraction);
    float feather = mix(0.17, 1.0, extent);
    float remaining = lit * (1.0 - dark * smoothstep(-0.068 * feather, 0.014 * feather, d));
    float stream = ribbon * pow(galaxy, 1.75) * (1.0 - dustLane * 0.74);
    vec3 remnant = mix(vec3(0.29, 0.47, 0.52), vec3(0.60, 0.45, 0.34), smoothstep(-0.35, -0.01, d));
    paint(scene, remnant, stream * remaining * skyFade * 0.63);
    float field = stars(plane + vec2(0.09, time * 0.0013), 46.0, 0.78);
    float distance = stars(plane + vec2(8.3, -4.7), 92.0, 0.87) * 0.43;
    paint(scene, mix(vec3(0.77, 0.82, 0.81), vec3(0.89, 0.51, 0.30), smoothstep(-0.28, 0.024, d)),
          (field * (0.29 + ribbon * 0.61) + distance * ribbon) * remaining * skyFade);

    float silence = dark * mix(1.0, smoothstep(-0.014 * feather, 0.065 * feather, d), lit);
    vec3 shade = vec3(0.0055, 0.0085, 0.014) + film(p * 0.81) * 0.004;
    paint(scene, shade, silence * (0.94 - 0.64 * smoothstep(0.69, 1.02, p.y)));
    float embers = stars(plane - vec2(d * 0.17, 0.21), 41.0, 0.94) * exp(-abs(d + 0.047) * 12.5);
    paint(scene, vec3(0.69, 0.40, 0.29), embers * stream * skyFade * (1.0 - silence) * 0.71 * lit * dark);
    float lastGlow = exp(-abs(d + 0.025) * 85.0) * stream * skyFade;
    paint(scene, vec3(0.77, 0.49, 0.34), lastGlow * (0.11 + galaxy * 0.58) * lit * dark);
}

void main() {
    pixel = 0.81 / uSize.y;
    float aspect = uSize.x / uSize.y;
    vec2 p = (vPoint - vec2(uSize.x * 0.5, 0.0)) / uSize.y;
    vec4 scene = vec4(0.0);
    if (uVariant == 0) silentHorizon(scene, p);
    else if (uVariant == 1) impossibleDepth(scene, p, aspect);
    else dyingLight(scene, p, aspect);
    outColor = scene * uArrival;
}
`, c = [
	"all",
	"spiral",
	"extinction"
], l = class {
	uniforms;
	shader;
	mesh;
	constructor(o, l) {
		this.uniforms = new r({
			uSize: {
				value: /* @__PURE__ */ new Float32Array(2),
				type: "vec2<f32>"
			},
			uTime: {
				value: 0,
				type: "f32"
			},
			uArrival: {
				value: 0,
				type: "f32"
			},
			uAdjustment: {
				value: 0,
				type: "f32"
			},
			uVariant: {
				value: Math.max(0, c.indexOf(l)),
				type: "i32"
			}
		}), this.shader = new n({
			glProgram: e.from({
				vertex: a,
				fragment: s,
				name: "vn-cosmic-horror"
			}),
			resources: { cosmic: this.uniforms }
		}), this.mesh = new t({
			geometry: i(),
			shader: this.shader
		}), o.addChild(this.mesh);
	}
	render(e, t, n = 0) {
		let { uniforms: r } = this.uniforms;
		r.uSize[0] = e.renderer.width, r.uSize[1] = e.renderer.height, r.uTime = t, r.uAdjustment = n;
		let i = Math.min(1, t / 4.6);
		r.uArrival = i * i * (3 - 2 * i), e.present();
	}
	destroy() {
		this.mesh.geometry.destroy(!0), this.mesh.destroy(), this.shader.destroy();
	}
};
export { l as CosmicHorrorMesh };
