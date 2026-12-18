import { GlProgram as e, Mesh as t, Shader as n, UniformGroup as r } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
import { n as i, r as a } from "./pixi-background-quad-D86OKwCD.js";
import { t as o } from "./rupture-geometry-0u3TuR6s.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/space-rupture/rupture-space.ts
var s = "\nvec3 starLayer(vec2 p, float cellPx, float threshold, float seedOffset, float spikes) {\n    vec2 grid = p / (cellPx * pixelSize * 1.18);\n    vec2 base = floor(grid);\n    vec3 sum = vec3(0.0);\n    // Neighbouring cells contribute too, so a halo can cross a cell border without being clipped to a square.\n    for (int j = -1; j <= 1; j++) {\n        for (int i = -1; i <= 1; i++) {\n            vec2 cell = base + vec2(float(i), float(j));\n            float s = hash(cell + seedOffset);\n            if (s < threshold) continue;\n            vec2 position = vec2(hash(cell + 3.1 + seedOffset), hash(cell + 16.2 + seedOffset)) * 0.7 + 0.15;\n            vec2 d = (cell + position - grid) * cellPx;\n            float magnitude = pow((s - threshold) / (1.0 - threshold), 3.2);\n            float r = length(d);\n            float sigma = min(0.45 + magnitude * 2.4, cellPx * 0.22);\n            float core = exp(-r * r / (0.28 + magnitude * 1.5));\n            float halo = exp(-r * r / (2.0 * sigma * sigma)) * magnitude * 0.55;\n            float reach = cellPx * 0.30;\n            float cross = spikes * smoothstep(0.35, 0.9, magnitude)\n                * (exp(-abs(d.y) * 2.4 - abs(d.x) / reach) + exp(-abs(d.x) * 2.4 - abs(d.y) / reach)) * 0.55\n                * (1.0 - smoothstep(0.55, 0.95, r / cellPx));\n            float twinkle = 0.84 + 0.16 * sin(uTime * (0.6 + hash(cell + 9.0) * 1.6) + s * 60.0);\n            vec3 tint = mix(vec3(0.62, 0.76, 1.0), vec3(1.0, 0.82, 0.66), hash(cell + 7.7 + seedOffset));\n            sum += tint * (core * (0.35 + magnitude * 1.8) + halo + cross) * twinkle;\n        }\n    }\n    return sum;\n}\n\nvec3 spaceStars(vec2 p) {\n    vec3 sum = starLayer(p * 1.0 + vec2(uTime * 0.0016, 0.0), 9.0, 0.80, 0.0, 0.0) * 0.55;\n    sum += starLayer(p * 0.86 + vec2(uTime * 0.0042, 0.0) + 5.3, 17.0, 0.86, 31.0, 0.0) * 0.9;\n    sum += starLayer(p * 0.72 + vec2(uTime * 0.0090, 0.0) + 2.7, 31.0, 0.93, 57.0, 1.0) * 1.4;\n    return sum;\n}\n\n// shade: empty-space colour, body: nebula mass, hot: lit cores and filaments.\nvec3 deepSpace(vec2 p, vec3 shade, vec3 body, vec3 hot, float seed) {\n    vec2 a = p * vec2(4.6, 6.2) + vec2(uTime * 0.0045, uTime * 0.0018) + seed;\n    vec2 w = a + vec2(fbm(a * 0.9), fbm(a * 0.9 + 4.2)) * 1.9;\n    float cloud = fbm(w);\n    float mass = smoothstep(0.28, 0.58, cloud);\n    float core = pow(smoothstep(0.44, 0.78, fbm(w * 1.7 + 9.0)), 2.0) * mass;\n    float lane = smoothstep(0.50, 0.72, fbm(w * 2.3 - 3.0));\n    float filament = pow(1.0 - abs(2.0 * fbm(w * 4.6 + 1.7) - 1.0), 7.0);\n    float grain = fbm(p * 38.0 + seed) - 0.5;\n    vec3 color = shade * (0.8 + 0.4 * cloud);\n    color += body * pow(mass, 1.1) * (1.55 + grain * 1.1);\n    color += hot * core * 2.3;\n    color += hot * filament * mass * 0.9;\n    color *= 1.0 - lane * 0.50 * mass;\n    return color;\n}\n\nvec3 riftTone(vec3 color, vec2 pixel) {\n    color = 1.0 - exp(-color * 1.9);\n    return color + (hash(pixel) - 0.5) / 120.0;\n}\n", c = (e) => `#version 300 es
precision highp float;
in vec2 vPoint;
uniform vec2 uSize;
uniform float uTime;
uniform float uCut;
uniform float uOpen;
uniform float uImpact;
uniform vec4 uDimensions;
const int uVariant = ${e};
out vec4 outColor;

${o}

float pixelSize;

void paint(inout vec4 scene, vec3 color, float alpha) {
    alpha = clamp(alpha, 0.0, 1.0);
    scene = vec4(clamp(color, 0.0, 1.0) * alpha, alpha) + scene * (1.0 - alpha);
}

float cover(float distance) {
    return 1.0 - smoothstep(-pixelSize, pixelSize, distance);
}

float hair(float distance, float thickness) {
    return cover(abs(distance) - thickness);
}

float bloom(float distance, float falloff) {
    return exp(-abs(distance) * falloff);
}

float segment(vec2 p, vec2 a, vec2 b) {
    vec2 ab = b - a;
    return length(p - a - ab * clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0));
}

float mist(vec2 p) {
    return noise(p) * 0.57 + noise(turn(0.82) * p * 2.08 + 2.3) * 0.29 + noise(p * 4.5 - 3.7) * 0.14;
}

// Eight octaves keep the interior sharp at any opening; coordinates are fixed to the screen, not to the lips.
float fbm(vec2 p) {
    float sum = 0.0, amp = 0.5;
    mat2 spin = turn(0.5);
    for (int i = 0; i < 7; i++) {
        sum += noise(p) * amp;
        p = spin * p * 2.03 + 11.7;
        amp *= 0.5;
    }
    return sum;
}

// Square units (one unit = ruptureUnit pixels) so stars stay round while q is stretched along the cut.
vec2 iso;

${s}

void drawMaw(inout vec4 scene, vec2 q, float x, float taper, vec2 edges, float inward, float interior, float visible) {
    const vec3 iris = vec3(0.43, 0.26, 0.71);
    const vec3 fuchsia = vec3(0.79, 0.46, 0.77);
    const vec3 cold = vec3(0.67, 0.76, 0.98);
    float skin = mist(q * vec2(13.0, 37.0) + vec2(-uTime * 0.19, uTime * 0.11));
    float shadow = bloom(inward + 0.009, 11.0) * taper;
    paint(scene, vec3(0.045, 0.020, 0.09), shadow * (0.58 + skin * 0.35) * visible);
    float bruising = bloom(inward + 0.028, 29.0) * taper * (1.0 - interior);
    paint(scene, iris, bruising * (0.17 + skin * 0.37) * visible);

    // The throat is deep space in screen units: opening the maw reveals more of it instead of stretching it.
    if (interior * visible > 0.002) {
    vec3 hollow = deepSpace(iso, vec3(0.010, 0.006, 0.026), vec3(0.20, 0.075, 0.38), vec3(0.78, 0.42, 0.92), 3.0);
    hollow += vec3(0.20, 0.34, 0.80) * pow(max(fbm(iso * vec2(1.6, 2.2) + 20.0) - 0.52, 0.0) * 3.0, 2.0) * 0.28;
    hollow *= 0.42 + 0.58 * smoothstep(0.0, 0.07, abs(inward));
    hollow += iris * bloom(inward, 42.0) * 0.34;
    paint(scene, riftTone(hollow, vPoint), interior * visible);
    paint(scene, riftTone(spaceStars(iso) * vec3(1.0, 0.94, 1.0), vPoint), interior * visible * smoothstep(0.004, 0.05, abs(inward)));
    }

    float ridge = bloom(inward + 0.002, 52.0);
    float rag = bloom(inward + (0.013 + skin * 0.018) * taper, 134.0);
    float fiber = pow(clamp(noise(vec2(x * 68.0, q.y * 88.0 - uTime * 0.6)), 0.0, 1.0), 3.0);
    vec3 rim = mix(fuchsia, cold, smoothstep(0.37, 0.83, skin));
    paint(scene, rim, (ridge * 0.39 + rag * (0.14 + fiber * 0.44)) * visible);
    paint(scene, vec3(0.96, 0.88, 1.0), hair(inward, 0.00105) * (0.43 + skin * 0.53) * visible);

    float side = q.y < mix(edges.x, edges.y, 0.5) ? -1.0 : 1.0;
    float ribbon = inward + (0.041 + 0.028 * sin(x * 5.4 - side + uTime * 0.43)) * taper;
    float gaps = smoothstep(0.49, 0.73, sin(x * 19.0 - side * 3.0 + skin * 3.2 + uTime * 0.53));
    paint(scene, mix(iris, rim, 0.40), bloom(ribbon, 173.0) * taper * gaps * 0.53 * visible);

    // Short strands run along the outside of the split, then peel away from the rim.
    float seam = -inward - (0.010 + 0.027 * skin + 0.020 * sin(x * 8.6 + side * 2.1)) * taper;
    float streak = bloom(seam, 153.0) * smoothstep(0.38, 0.78, sin(x * 11.0 + side * 4.7 + skin * 5.0));
    paint(scene, cold, streak * taper * uOpen * (1.0 - interior) * visible * 0.49);
}

void mawTails(inout vec4 scene, vec2 q) {
    float side = q.x >= 0.0 ? 1.0 : -1.0;
    vec2 p = vec2(abs(q.x), q.y * side);
    float hook = segment(p, vec2(0.483, -0.038), vec2(0.566, -0.022));
    hook = min(hook, segment(p, vec2(0.566, -0.022), vec2(0.613, -0.052)));
    hook = min(hook, segment(p, vec2(0.613, -0.052), vec2(0.679, -0.035)));
    float echo = segment(p, vec2(0.526, 0.034), vec2(0.588, 0.046));
    echo = min(echo, segment(p, vec2(0.588, 0.046), vec2(0.638, 0.075)));
    float fade = uOpen * (1.0 - smoothstep(0.52, 0.684, p.x));
    paint(scene, vec3(0.63, 0.36, 0.81), (bloom(hook, 146.0) + bloom(echo, 205.0) * 0.65) * fade * 0.36);
    paint(scene, vec3(0.92, 0.64, 0.92), (hair(hook, 0.00058) + hair(echo, 0.00039) * 0.59) * fade * 0.86);
}

// Side fissures grow out of the lip and reuse the rift's own language: dark groove, ice glow, white hairline.
vec2 fissure(vec2 q, vec2 screenScale, float x, float side, float len, float lean, float seed) {
    len *= uOpen;
    if (len < 0.004 || abs(q.x - x) * screenScale.x > len * (abs(lean) + 0.7) + 0.02) return vec2(0.0);
    vec2 edges = ruptureEdges(x / ruptureSpan(1), 1, uOpen * uDimensions.y, uTime);
    vec2 r = (q - vec2(x, side < 0.0 ? edges.x : edges.y)) * screenScale;
    float s = r.y * side;
    if (s < -0.004 || s > len * 1.02) return vec2(0.0);
    float t = clamp(s / len, 0.0, 1.0);
    float path = lean * s + rough(t * 8.0 + seed, seed) * len * 0.30 * smoothstep(0.0, 0.25, t);
    float d = abs(r.x - path);
    float core = cover(d - mix(0.0017, 0.00008, pow(t, 0.8)));
    float glow = bloom(d, 190.0) * (1.0 - t) * (1.0 - t);

    float tf = 0.42;
    float s0 = len * tf;
    float x0 = lean * s0 + rough(tf * 8.0 + seed, seed) * len * 0.30 * smoothstep(0.0, 0.25, tf);
    vec2 rf = vec2(r.x - x0, s - s0);
    float flen = len * 0.52;
    if (rf.y > 0.0 && rf.y < flen) {
        float u = rf.y / flen;
        float pathF = -lean * 1.35 * rf.y + rough(u * 7.0 + seed * 2.0, seed + 5.0) * flen * 0.35 * smoothstep(0.0, 0.25, u);
        float df = abs(rf.x - pathF);
        core = max(core, cover(df - mix(0.0011, 0.00006, pow(u, 0.8))));
        glow = max(glow, bloom(df, 230.0) * (1.0 - u) * (1.0 - u) * 0.8);
    }
    return vec2(core, glow) * smoothstep(0.0, 0.08, uOpen);
}

void fractureDetails(inout vec4 scene, vec2 q, float interior, float visible) {
    if (uOpen <= 0.001) return;
    vec2 scale = ruptureScale(uSize, 1, uDimensions.x);
    vec2 screenScale = scale / scale.y;
    vec2 f = fissure(q, screenScale, -0.46, -1.0, 0.115, -0.55, 2.4);
    f = max(f, fissure(q, screenScale, -0.30, 1.0, 0.150, -0.62, 8.1));
    f = max(f, fissure(q, screenScale, -0.10, -1.0, 0.170, 0.50, 1.8));
    f = max(f, fissure(q, screenScale, 0.14, 1.0, 0.130, 0.42, 21.1));
    f = max(f, fissure(q, screenScale, 0.29, -1.0, 0.150, 0.46, 11.3));
    f = max(f, fissure(q, screenScale, 0.48, 1.0, 0.095, 0.38, 16.5));
    float strength = visible * (1.0 - interior);
    paint(scene, vec3(0.015, 0.026, 0.046), f.x * strength * 0.9);
    paint(scene, vec3(0.53, 0.75, 1.0), f.y * strength * 0.55);
    paint(scene, vec3(0.88, 0.98, 1.0), f.x * strength * 0.42);
}

void drawFracture(inout vec4 scene, vec2 q, float x, float taper, float inward, float interior, float visible) {
    const vec3 ice = vec3(0.53, 0.75, 1.0);
    float distance = abs(inward);
    float rift = bloom(inward + 0.009, 35.0) * taper;
    paint(scene, vec3(0.038, 0.060, 0.123), rift * 0.44 * visible);
    // The void is deep space seen through the cut: its detail does not scale with the opening.
    if (interior * visible > 0.002) {
    vec3 voidColor = deepSpace(iso, vec3(0.006, 0.010, 0.030), vec3(0.06, 0.16, 0.42), vec3(0.45, 0.72, 1.0), 11.0);
    voidColor += vec3(0.30, 0.16, 0.55) * pow(max(fbm(iso * vec2(1.8, 2.4) + 40.0) - 0.54, 0.0) * 3.0, 2.0) * 0.28;
    voidColor *= 0.45 + 0.55 * smoothstep(0.0, 0.05, distance);
    voidColor += vec3(0.16, 0.30, 0.62) * exp(-distance * 36.0) * 0.5;
    paint(scene, riftTone(voidColor, vPoint), interior * visible);
    paint(scene, riftTone(spaceStars(iso), vPoint), interior * visible * smoothstep(0.003, 0.04, distance));
    }
    fractureDetails(scene, q, interior, visible);
    float light = smoothstep(0.37, 0.79, noise(vec2(x * 24.0, -uTime * 0.65)));
    paint(scene, ice, exp(-distance * 73.0) * (0.32 + light * 0.51) * visible);
    paint(scene, vec3(0.88, 0.98, 1.0), hair(distance, 0.00115) * visible * (0.60 + light * 0.36));
}


float jadeRidge(float x, float d) {
    float freq = 0.85 + d * 1.5;
    float mass = fbm(vec2(x * freq + d * 13.0, d * 5.0)) - 0.38;
    float crag = pow(1.0 - abs(2.0 * fbm(vec2(x * freq * 2.4 + d * 7.0, d * 2.0 + 1.0)) - 1.0), 3.0);
    return 0.06 - d * 0.20 + mass * (0.46 - 0.08 * d) + crag * (0.045 + 0.03 * d);
}

// A fixed far landscape in screen units: atmospheric layers lit from the sun, so a wide cut reveals more of the valley.
vec3 jadeVista(vec2 q, float x, vec2 edges) {
    vec2 s = vec2(iso.x, -iso.y) * 2.0 + vec2(0.0, 0.03);
    s.x += 0.06 * sin(uTime * 0.17);
    vec3 haze = vec3(0.86, 0.90, 0.72);
    vec3 sky = mix(vec3(0.99, 0.80, 0.50), vec3(0.24, 0.55, 0.56), smoothstep(-0.25, 0.75, s.y));
    vec2 ds = s - vec2(-0.95, 0.16);
    float sd = length(ds);
    float rays = pow(fbm(vec2(atan(ds.y, ds.x) * 4.0 + uTime * 0.015, 3.0)), 2.2);
    sky += vec3(1.0, 0.84, 0.52) * (exp(-sd * 1.9) * 0.62 + rays * exp(-sd * 1.3) * 0.42);
    sky = mix(sky, vec3(1.0, 0.98, 0.86), 1.0 - smoothstep(0.075, 0.095, sd));
    float cloud = fbm(vec2(s.x * 1.3 + uTime * 0.008, s.y * 5.5 + 2.0));
    sky = mix(sky, vec3(1.0, 0.92, 0.76), smoothstep(0.52, 0.78, cloud) * smoothstep(-0.30, 0.12, s.y) * 0.38);
    float aa = pixelSize * 2.0;
    vec3 color = sky;
    for (int layer = 0; layer < 5; layer++) {
        float d = float(layer) / 4.0;
        float h = jadeRidge(s.x, d);
        float slope = (jadeRidge(s.x + 0.012, d) - jadeRidge(s.x - 0.012, d)) / 0.024;
        float body = 1.0 - smoothstep(-aa, aa, s.y - h);
        float below = max(h - s.y, 0.0);
        vec3 rock = mix(vec3(0.58, 0.76, 0.68), vec3(0.035, 0.125, 0.145), pow(d, 0.8));
        float strata = fbm(vec2(s.x * 6.0 + d * 9.0, s.y * 9.0 + d * 4.0));
        float fine = fbm(vec2(s.x * 34.0 + d * 11.0, s.y * 34.0));
        rock *= 0.80 + 0.40 * strata + (fine - 0.5) * 0.20;
        rock *= 1.0 - smoothstep(0.0, 0.5, below) * 0.30 * (0.6 + 0.4 * strata);
        float lit = mix(clamp(0.5 + slope * 0.85, 0.0, 1.0), 0.42 + 0.3 * strata, 1.0 - exp(-below * 55.0));
        rock = rock * (0.60 + 0.80 * lit) + vec3(1.0, 0.78, 0.46) * lit * lit * 0.20 * (1.0 - d * 0.55);
        rock += vec3(1.0, 0.86, 0.58) * exp(-abs(s.y - h) * 110.0) * 0.30 * (0.4 + lit) * (1.0 - d * 0.5);
        float veil = (1.0 - d) * 0.50 + exp(-below * 5.0) * 0.30 * (0.5 + fbm(vec2(s.x * 3.0 + d * 5.0, s.y * 3.0)));
        rock = mix(rock, haze, clamp(veil, 0.0, 0.85));
        color = mix(color, rock, body);
        float glow = exp(-max(s.y - h, 0.0) * 13.0) * (1.0 - body) * 0.20 * (0.5 + fbm(vec2(s.x * 2.6 + d * 3.0, 1.0)));
        color = mix(color, haze, glow);
    }
    return color;
}

void drawJade(inout vec4 scene, vec2 q, float x, float taper, vec2 edges, float inward, float interior, float visible) {
    const vec3 amber = vec3(0.98, 0.69, 0.28);
    const vec3 jade = vec3(0.27, 0.81, 0.68);
    float drift = mist(q * vec2(12.0, 22.0) + vec2(-uTime * 0.26, uTime * 0.15));
    float shelf = bloom(inward + 0.029, 24.0) * taper * (1.0 - interior);
    paint(scene, vec3(0.044, 0.22, 0.23), shelf * 0.58 * visible);
    paint(scene, jade, shelf * (0.12 + drift * 0.54) * visible);
    if (interior > 0.0) paint(scene, jadeVista(q, x, edges), interior * visible);
    float petal = inward + (0.031 + sin(x * 8.0 + uTime * 0.43) * 0.021) * taper;
    float brushed = smoothstep(0.27, 0.78, drift);
    paint(scene, jade, bloom(petal, 56.0) * brushed * taper * visible * 0.74);
    float solder = bloom(inward, 39.0) * (0.43 + drift * 0.26);
    paint(scene, mix(amber, jade, brushed * 0.70), solder * visible);
    paint(scene, vec3(1.0, 0.90, 0.60), hair(inward, 0.00155) * visible * (0.65 + drift * 0.31));
}

void main() {
    vec2 q = ruptureLocal(vPoint, uSize, uVariant, uDimensions.x);
    pixelSize = 0.85 / ruptureUnit(uSize);
    iso = q * ruptureScale(uSize, uVariant, uDimensions.x) / ruptureUnit(uSize);
    float span = ruptureSpan(uVariant);
    float fadeEdge = 0.34 + max(0.0, uDimensions.y - 1.0) * 0.17;
    if (abs(q.x) > span + 0.22 || abs(q.y) > fadeEdge + 0.12) discard;
    float x = q.x / span;
    float taper = ruptureTaper(x);
    vec2 edges = ruptureEdges(x, uVariant, uOpen * uDimensions.y, uTime);
    float inward = min(q.y - edges.x, edges.y - q.y);
    float inside = cover(-inward) * cover(abs(q.x) - span) * smoothstep(0.05, 0.20, uOpen);
    float lead = uCut * 2.16 - 1.08;
    float lengthFade = 1.0 - smoothstep(0.79, 1.045, abs(x));
    float visible = (1.0 - smoothstep(lead - 0.048, lead + 0.053, x)) * lengthFade * smoothstep(0.0, 0.10, uCut);
    vec4 scene = vec4(0.0);
    if (uVariant == 0) {
        drawMaw(scene, q, x, taper, edges, inward, inside, visible);
        if (abs(x) > 0.76) mawTails(scene, q);
    } else if (uVariant == 1) drawFracture(scene, q, x, taper, inward, inside, visible);
    else drawJade(scene, q, x, taper, edges, inward, inside, visible);

    vec3 sparkColor = uVariant == 0 ? vec3(0.89, 0.70, 0.96) : uVariant == 1 ? vec3(0.78, 0.90, 1.0) : vec3(1.0, 0.82, 0.42);
    vec2 tip = q - vec2(lead * span, ruptureTrace(lead, uVariant));
    float flare = exp(-abs(tip.x) * 30.0 - abs(tip.y) * 147.0) + exp(-length(tip) * 48.0);
    paint(scene, sparkColor, flare * (1.0 - uCut) * smoothstep(0.0, 0.10, uCut) * (0.52 + uImpact * 0.48));
    outColor = scene * (1.0 - smoothstep(fadeEdge, fadeEdge + 0.12, abs(q.y)));
}
`, l = class {
	uniforms;
	shader;
	mesh;
	constructor(o, s) {
		this.uniforms = new r({
			uSize: {
				value: /* @__PURE__ */ new Float32Array(2),
				type: "vec2<f32>"
			},
			uTime: {
				value: 0,
				type: "f32"
			},
			uCut: {
				value: 0,
				type: "f32"
			},
			uOpen: {
				value: 0,
				type: "f32"
			},
			uImpact: {
				value: 0,
				type: "f32"
			},
			uDimensions: {
				value: /* @__PURE__ */ new Float32Array(4),
				type: "vec4<f32>"
			}
		}), this.shader = new n({
			glProgram: e.from({
				vertex: a,
				fragment: c(s),
				name: `vn-space-rupture-${s}`
			}),
			resources: { rupture: this.uniforms }
		}), this.mesh = new t({
			geometry: i(),
			shader: this.shader
		}), o.addChild(this.mesh);
	}
	render(e, { time: t, cut: n, open: r, impact: i }, { span: a, opening: o, offset: s, tilt: c }) {
		let l = this.uniforms.uniforms;
		l.uSize[0] = e.renderer.width, l.uSize[1] = e.renderer.height, l.uTime = t, l.uCut = n, l.uOpen = r, l.uImpact = i, l.uDimensions[0] = a, l.uDimensions[1] = o, l.uDimensions[2] = s, l.uDimensions[3] = c, e.present();
	}
	destroy() {
		this.mesh.geometry.destroy(!0), this.mesh.destroy(), this.shader.destroy();
	}
};
export { l as SpaceRuptureMesh };
