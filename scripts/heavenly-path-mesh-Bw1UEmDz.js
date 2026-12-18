import { GlProgram as e, Mesh as t, RenderTexture as n, Shader as r, Sprite as i, UniformGroup as a } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
import { r as o } from "./math-gmytRFiT.js";
import { n as s, r as c } from "./pixi-background-quad-D86OKwCD.js";
import { t as l } from "./shader-noise-DYzmbQDo.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/heavenly-path/heavenly-path-fragment.ts
var u = (e) => `#version 300 es
${e ? "#define LANDSCAPE" : ""}
precision highp float;
in vec2 vPoint;
uniform vec2 uSize;
uniform float uTime;
uniform float uOpening;
uniform float uLanding;
uniform float uArtScale;
uniform int uVariant;
out vec4 outColor;

const float TAU = 6.2831853;

${l}

float cloudNoise(vec2 p) {
    mat2 turn = mat2(1.7, 1.2, -1.2, 1.7);
    return 0.52 * noise(p) + 0.27 * noise(turn * p + 7.0)
         + 0.14 * noise(turn * turn * p + 3.1) + 0.07 * noise(p * 8.1);
}

// Each layer is composited in premultiplied form before handing it to Pixi.
void paint(inout vec4 dst, vec3 rgb, float alpha) {
    alpha = clamp(alpha, 0.0, 1.0);
    dst = vec4(clamp(rgb, 0.0, 1.0) * alpha, alpha) + dst * (1.0 - alpha);
}

float shape(float distance) {
    return 1.0 - smoothstep(-0.75, 0.75, distance * uSize.y);
}

float line(float distance, float width) {
    return shape(abs(distance) - width);
}

float segment(vec2 p, vec2 start, vec2 end) {
    vec2 span = end - start;
    return length(p - start - span * clamp(dot(p - start, span) / dot(span, span), 0.0, 1.0));
}

float stars(vec2 p, float scale, float t) {
    vec2 grid = p * scale;
    vec2 id = floor(grid);
    float seed = hash(id);
    vec2 offset = vec2(hash(id + 5.2), hash(id + 2.3)) * 0.66 + 0.17;
    vec2 star = (fract(grid) - offset) / scale;
    float size = mix(0.00055, 0.0025, seed * seed);
    float pulse = 0.64 + 0.36 * sin(t * (0.7 + seed) + seed * 51.0);
    float point = 1.0 - smoothstep(size * 0.3, size + 0.65 / uSize.y, length(star));
    float glint = exp(-min(abs(star.x), abs(star.y)) * 1900.0 - length(star) * 340.0);
    return step(0.66, seed) * (point + step(0.95, seed) * glint * 0.55) * pulse;
}

void cloudBank(inout vec4 dst, vec2 p, float level, float drift, vec3 shadow, vec3 light, float opacity) {
    if (p.y < level - 0.33 || p.y > level + 0.35 || abs(p.x) >= 1.14) return;
    vec2 flow = vec2(p.x * 4.5 + drift, p.y * 8.2 + level * 9.3);
    float density = cloudNoise(flow);
    float banks = 0.26 * smoothstep(0.13, 0.64, abs(p.x));
    float profile = density + banks - 0.53 + (p.y - level) * 2.55;
    float body = smoothstep(-0.07, 0.16, profile);
    float rim = exp(-abs(profile - 0.045) * 11.0);
    float diffuse = clamp(1.15 - density * 1.45 + rim * 0.62, 0.0, 1.0);
    float edgeFade = 1.0 - smoothstep(0.42, 1.14, abs(p.x));
    float verticalFade = 1.0 - smoothstep(level + 0.075, level + 0.35, p.y);
    paint(dst, mix(shadow, light, diffuse), body * edgeFade * verticalFade * opacity);
}

void sky(inout vec4 dst, vec2 p, vec2 center, vec3 dark, vec3 haze, vec3 light) {
    vec2 q = p - center;
    float radius = length(q * vec2(1.0, 1.22));
    float aperture = smoothstep(0.055, 0.92, uOpening);
    float shell = exp(-radius * 3.0);
    float curtain = 1.0 - smoothstep(0.21 + aperture * 0.38, 0.50 + aperture * 0.63, radius);
    float bands = cloudNoise(p * vec2(3.0, 5.0) + vec2(uTime * 0.018, 1.2));
    vec3 dusk = mix(dark, haze, clamp(shell * 0.82 + bands * 0.25, 0.0, 1.0));
    float floorFade = 1.0 - smoothstep(0.64, 1.09, p.y);
    paint(dst, dusk, curtain * floorFade * (0.91 + shell * 0.08) * aperture);

    float angle = atan(q.y + 0.00001, q.x);
    float rays = pow(0.5 + 0.5 * sin(angle * 19.0 + sin(angle * 8.0) + uTime * 0.16), 6.0);
    rays += 0.5 * pow(0.5 + 0.5 * cos(angle * 35.0 - uTime * 0.20), 9.0);
    paint(dst, light, (0.31 * exp(-radius * 9.0) + rays * 0.25 * shell) * aperture);
    paint(dst, light, stars(p + vec2(0.04, uTime * 0.004), 48.0, uTime) * curtain * aperture * 0.7);
}

float pathBend(float depth, bool suspended) {
    if (uVariant == 0) return 0.0;
    return sin(depth * (suspended ? 6.85 : 4.6)) * depth * (suspended ? 0.22 : 0.115);
}

void stairway(inout vec4 dst, vec2 p, vec3 light) {
    float depth = (p.y - uLanding) / (1.0 - uLanding);
    if (depth < 0.0 || depth > 1.0) return;
    bool angel = uVariant == 0;
    bool portal = uVariant == 1;
    bool suspended = uVariant == 2;
    // Project each slab from its own interval. Its tread widens toward its front edge,
    // then the vertical riser keeps that width until the bevel or gap to the next slab.
    float index = log(1.0 + depth * 8.0) * 9.5;
    float slab = floor(index);
    float tread = fract(index);
    float back = (exp(slab / 9.5) - 1.0) / 8.0;
    float front = (exp((slab + 1.0) / 9.5) - 1.0) / 8.0;
    float riser = suspended ? 0.64 : 0.68;
    float bottom = suspended ? 0.85 : 1.0;
    float level = mix(back, front, min(tread / riser, 1.0));
    float innerWidth = angel ? uArtScale * 142.0 : portal ? 0.057 : uArtScale * 77.0;
    float span = innerWidth + level * (suspended ? 0.195 : 0.31);
    float x = p.x - pathBend(level, suspended);
    float edge = abs(x);
    float pixelTread = 76.0 / ((1.0 + depth * 8.0) * (1.0 - uLanding) * uSize.y);
    float end = 1.0 - smoothstep(bottom - pixelTread * 0.55, bottom + pixelTread * 0.55, tread);
    float corner = max(0.0, abs(tread - bottom * 0.5) - bottom * 0.36) * span * 0.29;
    float distance = span - edge - corner;
    if (distance < -0.026) return;
    float reveal = 1.0 - smoothstep(-0.022, 0.046, depth - smoothstep(0.25, 1.0, uOpening) * 1.09);
    float opacity = reveal * (1.0 - smoothstep(0.84, 1.025, depth));
    float wave = exp(-abs(depth - fract(uTime * 0.17) * 1.2) * 19.0);
    float top = 1.0 - smoothstep(riser - pixelTread * 0.50, riser + pixelTread * 0.50, tread);
    float lip = 1.0 - smoothstep(pixelTread * 0.55, pixelTread * 1.65 + 0.024, abs(tread - riser));

    vec3 topStone = angel ? vec3(0.77, 0.66, 0.59) : portal ? vec3(0.23, 0.26, 0.50) : vec3(0.43, 0.59, 0.54);
    vec3 frontStone = angel ? vec3(0.34, 0.25, 0.29) : portal ? vec3(0.11, 0.10, 0.28) : vec3(0.17, 0.33, 0.33);
    vec3 metal = angel ? vec3(0.95, 0.77, 0.51) : portal ? vec3(0.52, 0.67, 0.96) : vec3(0.76, 0.75, 0.49);
    float cloudy = noise(vec2(x * 23.0, (slab + tread) * 1.46));
    float veinNoise = noise(vec2(x * 52.0 - tread * 1.2, slab * 4.3 + tread * 6.3));
    float vein = smoothstep(0.77, 0.93, sin((x * 35.0 + tread * 0.8 + cloudy * 2.7 + veinNoise * 0.42) * TAU));
    vec3 topFace = topStone * (0.77 + 0.22 * cloudy + 0.10 * veinNoise);
    topFace = mix(topFace, metal, vein * 0.17 + wave * 0.20);
    vec3 frontFace = frontStone * (0.73 + 0.22 * cloudy + 0.26 * (1.0 - tread));

    float shoulder = min(span * 0.16, 0.023);
    float rail = distance - shoulder;
    float shoulderShade = smoothstep(0.0, shoulder, distance);
    float inlay = line(rail, span * 0.012) * top;
    float pinstripe = line(rail + shoulder * 0.39, span * 0.0065) * top;
    float tileWidth = span * 0.41;
    float tileJoint = line((abs(fract(x / tileWidth + 0.5) - 0.5) * tileWidth), 0.00054) * top;
    float seal = edge / (span * 0.085) + abs(tread - riser * 0.53) / 0.175;
    float medallion = (1.0 - smoothstep(0.10, 0.26, abs(seal - 0.89))) * top;
    vec3 stone = mix(frontFace, topFace, top) * mix(0.69, 1.0, shoulderShade);
    stone = mix(stone, stone * 0.67, tileJoint * shoulderShade * (1.0 - medallion));
    stone = mix(stone, metal, clamp(inlay * 0.85 + pinstripe * 0.56 + medallion * 0.74 + lip * 0.52, 0.0, 1.0));
    paint(dst, light, exp(-abs(distance) * 155.0) * end * opacity * (portal ? 0.29 + wave * 0.16 : 0.17));
    paint(dst, stone, shape(-distance) * end * opacity);
}

void gateLight(inout vec4 dst, vec2 p, vec3 gold, vec3 light, float open) {
    vec2 q = p - vec2(0.0, uLanding - 221.0 * uArtScale);
    if (abs(q.x) > 0.20 || abs(q.y) > 0.22) return;
    float arch = length(vec2(q.x, min(q.y, 0.0))) - 143.0 * uArtScale;
    float doorway = shape(arch) * shape(q.y - 191.0 * uArtScale);
    vec2 lightPoint = q - vec2(0.0, 0.021);
    float horizon = exp(-abs(lightPoint.y) * 23.0);
    float ray = exp(-abs(q.x) / (0.004 + open * 0.055) - abs(lightPoint.y) * 8.0);
    float clouds = cloudNoise(q * vec2(27.0, 48.0) + vec2(uTime * 0.092, -uTime * 0.065));
    float emission = clamp(horizon * 0.19 + ray * 0.60 + clouds * 0.26 + open * 0.12, 0.0, 1.0);
    vec3 air = mix(vec3(0.64, 0.45, 0.35), vec3(0.86, 0.65, 0.41), smoothstep(-0.075, 0.11, q.y));
    paint(dst, gold, exp(-abs(arch) * 32.0 - abs(q.y - 0.023) * 13.0) * open * 0.46);
    paint(dst, mix(air, light, emission), doorway);
    float sun = length(lightPoint);
    paint(dst, vec3(1.0, 0.98, 0.87), doorway * (exp(-sun * 54.0) * 0.71 + shape(sun - 0.008)));
    paint(dst, light, stars(q, 79.0, uTime) * doorway * 0.64);
}

void astralPortal(inout vec4 dst, vec2 q, vec3 blue, vec3 light, float open) {
    q /= mix(0.24, 1.0, open);
    float r = length(q);
    float a = atan(q.y + 0.00001, q.x);
    float whirl = a * 4.0 + r * 93.0 + uTime * 1.24;
    float interior = shape(r - 0.091);
    float nebula = cloudNoise(q * 41.0 + vec2(uTime * 0.11, -uTime * 0.08));
    vec3 iris = mix(vec3(0.043, 0.025, 0.19), vec3(0.47, 0.30, 0.89), nebula);
    iris += blue * pow(0.5 + 0.5 * sin(whirl + nebula * 3.0), 6.0) * 0.30;
    paint(dst, mix(iris, light, exp(-r * 42.0) * 0.75), interior);
    paint(dst, light, stars(q * 1.9 - vec2(uTime * 0.004), 79.0, uTime) * interior);

    float rim = r - (0.092 + 0.0017 * sin(a * 24.0 + uTime * 1.7));
    float orbit = r - 0.123;
    float rosette = r - (0.12 + 0.017 * cos(a * 8.0 - uTime * 0.46));
    float runes = smoothstep(0.95, 0.99, cos(a * 32.0 + uTime * 0.65)) * line(r - 0.110, 0.004);
    float beads = smoothstep(0.965, 0.995, cos(a * 8.0 - uTime * 0.46)) * line(r - 0.140, 0.004);
    paint(dst, blue, exp(-abs(rim) * 78.0) * 0.52 + exp(-abs(orbit) * 36.0) * 0.20);
    paint(dst, mix(blue, light, 0.46), line(orbit, 0.0011) + line(rosette, 0.00065) + runes * 0.76);
    paint(dst, light, line(rim, 0.00165) * (0.69 + 0.31 * sin(a * 17.0 - uTime * 2.1)) + beads);
    vec2 crown = q - vec2(0.0, -0.153);
    paint(dst, light, exp(-abs(crown.x) * 270.0 - abs(crown.y) * 58.0) * 0.86
                     + exp(-abs(crown.x) * 68.0 - abs(crown.y) * 310.0) * 0.68);
}

void peaks(inout vec4 dst, vec2 q, vec2 summit, float scale, vec3 shadow, vec3 jade) {
    q = (q - summit) / scale;
    if (abs(q.x) > 1.5 || q.y < -0.3 || q.y > 2.2) return;
    float rough = noise(q * 9.0 + 4.5) * 0.20 + noise(q * 25.0) * 0.09;
    float crest = abs(q.x + sin(q.y * 4.5) * 0.07) * 1.8 + rough - 0.13;
    float mask = smoothstep(crest, crest + 0.035, q.y) * (1.0 - smoothstep(0.72, 1.64, q.y));
    float striae = noise(vec2((q.x + q.y * 0.15) * 22.0, q.y * 3.0));
    float lit = smoothstep(-0.55, 0.20, q.x) * (0.40 + striae * 0.54);
    paint(dst, mix(shadow, jade, lit), mask * 0.91);
}

void pavilionIsland(inout vec4 dst, vec2 p, vec3 jade, vec3 light) {
    vec2 moonPoint = vec2(p.x, p.y - (uLanding - 226.0 * uArtScale));
    float moon = length(moonPoint);
    paint(dst, jade, exp(-abs(moon - 0.104) * 40.0) * 0.55);
    paint(dst, light, shape(moon - 0.104) * 0.38 + line(moon - 0.104, 0.0012) * 0.78);

    vec2 rock = (p - vec2(0.0, uLanding - 6.0 * uArtScale)) / uArtScale;
    if (abs(rock.x) > 235.0 || rock.y < -6.0 || rock.y > 450.0) return;
    float faults = noise(vec2((rock.x + 0.21 * rock.y) * 0.065, rock.y * 0.009));
    float face = noise(vec2(rock.x * 0.103, rock.y * 0.063));
    float edge = abs(rock.x + rock.y * 0.22) + rock.y * 0.55 - 199.0;
    edge += (faults - 0.5) * 25.0 + (face - 0.5) * 10.0;
    float island = max(edge, -rock.y);
    float depth = 1.0 - smoothstep(134.0, 309.0, rock.y);
    vec3 cliff = mix(vec3(0.13, 0.25, 0.30), vec3(0.46, 0.58, 0.51), faults * 0.60 + face * 0.32);
    paint(dst, cliff, shape(island * uArtScale) * depth);
    vec2 falls = rock - vec2(-143.0, 3.0);
    float buckle = falls.y * falls.y * 0.00027 + sin(falls.y * 0.054) * 1.4;
    float stream = abs(falls.x + buckle);
    float waterfall = smoothstep(-2.0, 11.0, falls.y) * (1.0 - smoothstep(155.0, 395.0, falls.y));
    float ripples = 0.32 + 0.68 * noise(vec2(falls.x * 0.28, falls.y * 0.089 - uTime * 3.2));
    paint(dst, jade, exp(-stream * 0.089) * waterfall * 0.72);
    paint(dst, light, line(stream * uArtScale, (2.2 + falls.y * 0.007) * uArtScale) * waterfall * ripples);
}

void sword(inout vec4 dst, vec2 p, vec2 tip, vec2 dir, vec3 jade, vec3 light) {
    vec2 q = p - tip;
    float along = dot(q, dir);
    float across = abs(dot(q, vec2(-dir.y, dir.x)));
    float blade = max(max(along, -along - 0.044), across - min(-along * 0.16, 0.0034));
    float trail = exp(-across * 480.0) * smoothstep(-0.24, -0.045, along) * (1.0 - smoothstep(-0.05, 0.0, along));
    float hilt = line(along + 0.045, 0.0015) * shape(across - 0.0065);
    paint(dst, jade, trail * 0.61 + exp(-length(q) * 65.0) * 0.43);
    paint(dst, light, shape(blade) * 0.88 + hilt);
}

void main() {
    bool angel = uVariant == 0;
    bool portal = uVariant == 1;
    vec3 dark = angel ? vec3(0.24, 0.24, 0.43) : portal ? vec3(0.075, 0.068, 0.26) : vec3(0.10, 0.29, 0.36);
    vec3 haze = angel ? vec3(0.83, 0.65, 0.61) : portal ? vec3(0.43, 0.35, 0.83) : vec3(0.47, 0.76, 0.70);
    vec3 tint = angel ? vec3(0.98, 0.69, 0.33) : portal ? vec3(0.46, 0.63, 1.0) : vec3(0.44, 0.91, 0.79);
    vec3 light = angel ? vec3(1.0, 0.94, 0.73) : portal ? vec3(0.84, 0.86, 1.0) : vec3(1.0, 0.96, 0.75);
    // Use viewport height for both axes so doors and rings keep their proportions.
    vec2 p = (vPoint - vec2(uSize.x * 0.5, 0.0)) / uSize.y;
    vec2 center = vec2(0.0, portal ? 0.282 : 0.270);
    vec2 q = p - center;
    float open = smoothstep(0.13, 0.78, uOpening);
    vec4 scene = vec4(0.0);
#ifdef LANDSCAPE
    sky(scene, p, center, dark, haze, light);
    cloudBank(scene, p, 0.43, -uTime * 0.050, dark, mix(haze, light, 0.52), 0.88);
    if (uVariant == 2) {
        peaks(scene, q, vec2(-0.48, 0.062), 0.22, vec3(0.13, 0.28, 0.35), haze);
        peaks(scene, q, vec2(0.42, -0.03), 0.19, vec3(0.12, 0.27, 0.34), haze);
        peaks(scene, q, vec2(-0.30, 0.15), 0.15, vec3(0.15, 0.34, 0.39), haze);
        peaks(scene, q, vec2(0.58, 0.21), 0.28, vec3(0.09, 0.23, 0.30), haze);
    }
    cloudBank(scene, p, 0.63, 5.7 + uTime * 0.035, dark, mix(haze, light, 0.52), 0.88);
    if (uVariant == 2) pavilionIsland(scene, p, tint, light);
    cloudBank(scene, p, 0.85, 11.0 - uTime * 0.088, mix(dark, haze, 0.3), light, 0.66);
    paint(scene, light, stars(p * vec2(0.76, 1.0) + vec2(0.3, uTime * 0.025), 33.0, uTime) *
                  (1.0 - smoothstep(0.22, 0.82, length(q))) * 0.95);
#else
    stairway(scene, p, light);
    if (angel) {
        gateLight(scene, p, tint, light, open);
    } else if (portal) {
        if (length(q) < 0.31) astralPortal(scene, q, tint, light, open);
    } else {
        float flight = fract(uTime * 0.071 + 0.38);
        float echo = fract(uTime * 0.086 + 0.61);
        sword(scene, p, vec2(-0.92 + flight * 1.62, 0.67 - flight * 0.70), vec2(0.92, -0.39), tint, light);
        sword(scene, p, vec2(0.91 - echo * 1.43, 0.70 - echo * 0.65), vec2(-0.91, -0.41), tint, light);
    }
    float seam = exp(-abs(q.x) * 195.0 - abs(q.y) * 25.0) * (1.0 - open);
    paint(scene, light, seam * smoothstep(0.0, 0.095, uOpening));
#endif
    float reveal = smoothstep(0.0, 0.42, uOpening);
    outColor = scene * reveal;
}`;
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/heavenly-path/heavenly-art.ts
function d(e, t, n, r = 2) {
	let i = document.createElement("canvas");
	i.width = e * r, i.height = t * r;
	let a = i.getContext("2d");
	return a.scale(r, r), n(a), i;
}
function f(e, t, n) {
	e.fillStyle = n, e.fill(typeof t == "string" ? new Path2D(t) : t);
}
function p(e, t, n, r = 1) {
	e.strokeStyle = n, e.lineWidth = r, e.stroke(typeof t == "string" ? new Path2D(t) : t);
}
function m(e, t, n, r, i, a) {
	let o = e.createLinearGradient(t, n, r, i);
	for (let [e, t] of a) o.addColorStop(e, t);
	return o;
}
function h(e, t, n, r, i) {
	e.beginPath(), e.arc(t, n, r, 0, Math.PI * 2), e.fillStyle = i, e.fill();
}
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/heavenly-path/heavenly-angels.ts
function g(e) {
	let t = m(e, 20, 70, 166, 155, [
		[0, "#dcc496"],
		[.4, "#fffbe2"],
		[.76, "#e6cda6"],
		[1, "#a27479"]
	]);
	f(e, "M2 118 C23 93 28 61 64 48 C111 30 158 24 218 8 C195 40 163 59 150 88 C127 138 68 157 10 153 Z", t);
	let n = [
		[223, 10],
		[226, 39],
		[218, 67],
		[205, 92],
		[188, 117],
		[169, 139],
		[148, 157],
		[124, 173],
		[100, 184],
		[76, 188],
		[52, 183],
		[31, 168]
	];
	e.lineWidth = 1.25;
	for (let t = n.length - 1; t >= 0; t--) {
		let [r, i] = n[t], a = 81 - t * 5.8, o = 61 + t * 6.7, s = `M${a} ${o}
            C${r * .74} ${i - 46} ${r * .85} ${i - 10} ${r} ${i}
            C${r * .93} ${i + 22} ${a + 15} ${o + 39} ${a} ${o + 25} Z`;
		f(e, s, m(e, a, o, r, i, [
			[0, "#e2b978"],
			[.48, "#fff5d6"],
			[.82, "#fbefde"],
			[1, "#d9b8a4"]
		])), e.strokeStyle = "#ffe6ad99", e.stroke(new Path2D(s)), e.strokeStyle = "#a8766d61", e.stroke(new Path2D(`M${a + 6} ${o + 8}
            Q${r * .75} ${i + 10} ${r - 7} ${i + 1}`));
	}
	f(e, "M4 118 C18 98 21 73 57 63 C98 59 127 50 153 40 C137 68 108 83 83 98 C75 121 36 140 8 147 Z", t), e.strokeStyle = "#fff4d4", e.stroke(new Path2D("M8 130 C25 113 32 89 71 79 C100 72 125 61 141 50"));
}
function _(e) {
	let t = m(e, 34, 139, 115, 153, [
		[0, "#a87d8b"],
		[.29, "#ddbaab"],
		[.53, "#fff1cc"],
		[.77, "#f4d694"],
		[1, "#bc8d79"]
	]), n = m(e, 40, 80, 106, 140, [
		[0, "#95604e"],
		[.45, "#ffffd6"],
		[.7, "#ecc07d"],
		[1, "#a37363"]
	]);
	e.shadowColor = "#ffcb72bb", e.shadowBlur = 13, e.lineWidth = 2.8, e.strokeStyle = "#ffeeb3", e.beginPath(), e.ellipse(74, 30, 24, 8, -.1, 0, Math.PI * 2), e.stroke(), e.shadowBlur = 0, e.lineWidth = 1, e.beginPath(), e.ellipse(74, 30, 30, 11, -.1, 0, Math.PI * 2), e.stroke(), f(e, "M58 51 C64 36 88 37 94 52 C100 67 88 81 87 97 L51 105 C52 84 47 70 58 51 Z", n), f(e, "M66 60 Q73 50 83 57 Q84 64 90 67 L86 71 Q84 82 77 81 L80 90 L65 88 L69 78 Q63 74 66 60 Z", "#fce8c4"), f(e, "M63 88 C50 89 42 95 39 111 C36 132 31 149 20 158 C35 166 49 156 58 144 C52 167 49 196 20 219 C43 221 52 231 72 221 C94 209 110 211 130 218 C113 188 100 172 95 146 C103 158 115 157 131 149 C117 143 111 123 103 106 Q95 91 80 89 Z", t), f(e, "M55 96 Q63 104 74 106 Q88 102 93 95 L99 112 L86 137 Q73 147 59 138 L51 113 Z", n), f(e, "M67 106 L75 99 L84 106 L75 124 Z", "#ffebaa"), f(e, "M57 134 Q78 149 95 128 L96 139 Q78 159 54 145 Z", "#d5976b"), e.strokeStyle = "#fff0c7aa", e.lineWidth = 1.7, e.stroke(new Path2D("M66 146 C69 175 59 199 41 221 M76 151 Q76 198 61 222 M88 145 Q92 185 109 211 M47 113 Q44 145 30 155 M103 113 Q112 144 123 149")), e.strokeStyle = "#aa69786f", e.stroke(new Path2D("M69 154 Q76 182 65 206 M90 152 C95 186 100 198 111 210 M55 196 Q50 210 44 215")), f(e, "M58 113 Q69 121 76 129 L87 121 L91 126 Q86 138 75 138 Q67 136 54 127 Z", "#fff1d3");
}
function v(e) {
	f(e, "M3 32 C13 21 11 6 42 3 C39 18 22 32 3 32 Z", m(e, 2, 25, 39, 4, [
		[0, "#b98d71"],
		[.6, "#fff1be"],
		[1, "#fff9ec"]
	])), e.strokeStyle = "#fff8da", e.stroke(new Path2D("M2 37 Q17 19 36 8"));
}
var y = class {
	#e = d(232, 204, g);
	#t = d(150, 236, _);
	#n = d(46, 40, v);
	draw(e, t, n) {
		let { width: r, height: i, dpr: a } = e, o = Math.min(1, Math.max(0, (n - .31) * 2.7));
		e.globalAlpha = o * o;
		let s = Math.min(i * .365, r * .31), c = Math.min(i / 850, r / 970) * a;
		for (let n of [-1, 1]) {
			let o = t * .94 + n, l = (r * .5 + n * s) * a, u = i * (.294 + .012 * Math.sin(o)) * a, d = Math.cos(o) * .16;
			e.setTransform(c, 0, 0, c, l, u), e.translate(-13, 0), e.scale(-1, 1), e.rotate(d + .1), e.drawImage(this.#e, -6, -114, 185, 163), e.setTransform(c, 0, 0, c, l + 13 * c, u), e.rotate(d - .08), e.drawImage(this.#e, -6, -114, 185, 163), e.setTransform(c * -n, 0, 0, c, l, u), e.drawImage(this.#t, -53, -83, 106, 167);
		}
		for (let n = 0; n < 27; n++) {
			let l = n % 2 == 0 ? -1 : 1, u = (t * (.068 + n % 4 * .01) + n * .371) % 1, d = Math.sin(u * 5.2 + n * 2.4), f = r * .5 + l * (s + i * (.084 * d + u * .25)), p = i * (.22 + u * .66), m = (7 + n % 5 * 1.8) * c;
			e.globalAlpha = Math.sin(u * Math.PI) * o * (.38 + n % 7 * .072), e.setTransform(m, 0, 0, m, f * a, p * a), e.rotate(n + d * 2.8), e.drawImage(this.#n, -.5, -.5, 1, .87);
		}
	}
}, b = 620, x = 455, S = 142;
function C(e, t, n) {
	p(e, t, "#4c3542", n + 3), p(e, t, m(e, 105, 70, 510, 414, [
		[0, "#806153"],
		[.24, "#fff0c6"],
		[.48, "#b58a62"],
		[.7, "#f4d79c"],
		[1, "#78524f"]
	]), n), p(e, t, "#fff0caaa", 1.4);
}
function w(e, t) {
	e.save(), e.translate(t, 0), f(e, "M-27 399 L-27 184 -19 173 -19 153 0 125 19 153 19 173 27 184 27 399Z", m(e, -30, 205, 28, 210, [
		[0, "#4c414f"],
		[.19, "#9e7d79"],
		[.43, "#f3dfbd"],
		[.6, "#d0ad95"],
		[1, "#5b4855"]
	])), f(e, "M-30 206 H30 V218 L23 225 H-23 L-30 218Z", "#c9a985"), f(e, "M-33 197 H33 V207 H-33Z M-32 379 H32 V395 H-32Z", "#976c58"), p(e, "M-32 200 H32 M-30 209 H30 M-32 381 H32", "#ffe7b9", 2);
	for (let t = -18; t <= 18; t += 9) p(e, `M${t} 237 Q${t - 1} 230 ${t + 2} 228 M${t} 238 V369`, "#80646b", 2.2), p(e, `M${t + 2} 240 V369`, "#fff1d080", 1);
	f(e, "M-32 185 Q-27 177 -15 175 L0 143 15 175 Q27 177 32 185 L20 194 H-20Z", "#d5b694"), p(e, "M-30 186 Q-23 179 -13 180 L0 155 13 180 Q23 179 30 186 M-22 190 H22", "#fff2c5", 1.7), f(e, "M0 132 L-9 115 0 97 9 115Z", "#e2be84"), p(e, "M0 133 V102", "#fff3bb", 1.9), h(e, 0, 94, 3, "#fff1c8"), e.restore();
}
function T(e) {
	f(e, new Path2D("M105 396 V205 A205 173 0 0 1 515 205 V396 H452 V205 A142 142 0 0 0 168 205 V396Z"), m(e, 165, 112, 463, 378, [
		[0, "#847383"],
		[.22, "#dfc7aa"],
		[.39, "#b7968c"],
		[.53, "#e7cfaf"],
		[.75, "#968392"],
		[1, "#665667"]
	]));
	for (let t = 0; t <= 24; t++) {
		let n = Math.PI * t / 24, r = Math.cos(n), i = Math.sin(n);
		p(e, `M${310 + r * 200} ${205 - i * 169} L${310 + r * 146} ${205 - i * 146}`, "#523c4c9e", 2), p(e, `M${312 + r * 200} ${204 - i * 169} L${312 + r * 148} ${204 - i * 146}`, "#ffeaca80", 1);
	}
	for (let t = 232; t < 390; t += 24) p(e, `M109 ${t} H169 M451 ${t} H511`, "#5e45525e", 2), p(e, `M109 ${t + 2} H169 M451 ${t + 2} H511`, "#f3e3d463", 1);
	C(e, "M107 394 V205 A203 170 0 0 1 513 205 V394", 8), C(e, "M131 395 V205 A179 162 0 0 1 489 205 V395", 4.5), C(e, "M159 395 V205 A151 151 0 0 1 461 205 V395", 7), C(e, "M168 395 V205 A142 142 0 0 1 452 205 V395", 3);
	for (let t = 1; t < 18; t++) {
		let n = Math.PI * t / 18, r = 310 + Math.cos(n) * 165, i = 205 - Math.sin(n) * 156;
		e.save(), e.translate(r, i), e.rotate(-n + Math.PI * .5), f(e, "M0 -8 6 0 0 8 -6 0Z", "#73515c"), p(e, "M0 -7 5 0 0 7 -5 0Z", "#f7da99", 1.4), h(e, 0, 0, 1.45, "#fff1c8"), e.restore();
	}
	w(e, 111), w(e, 509), f(e, "M310 19 L329 36 320 67 310 75 300 67 291 36Z", "#534252"), f(e, "M310 20 L323 38 310 65 297 38Z", "#d5a76b"), f(e, "M310 26 L309 48 300 39Z M310 50 L320 39 311 59Z", "#ffebad"), p(e, "M289 39 Q282 34 277 50 M331 39 Q338 34 343 50", "#e7c895", 2.6), f(e, "M72 393 H548 L574 413 H46Z", m(e, 70, 400, 548, 404, [
		[0, "#6b5564"],
		[.34, "#c4a897"],
		[.5, "#f1dfba"],
		[.72, "#ae8e85"],
		[1, "#6b5564"]
	])), f(e, "M46 413 H574 V426 H46Z", m(e, 0, 413, 0, 426, [
		[0, "#fff0c4"],
		[.25, "#b9957d"],
		[.8, "#81636a"],
		[1, "#4e4257"]
	])), p(e, "M60 409 H560 M72 397 H548 M46 420 H574", "#e7cd9f", 1.4);
	for (let t = 74; t < 570; t += 23) f(e, `M${t - 4} 416 l4 -2 4 2 -4 2Z`, "#634254");
}
function E(e) {
	let t = new Path2D("M0 142 A142 142 0 0 1 142 0 V331 H0Z");
	e.clip(t), f(e, t, m(e, 0, 125, 144, 197, [
		[0, "#674441"],
		[.24, "#ab754b"],
		[.46, "#d6a365"],
		[.67, "#945d46"],
		[.92, "#c49562"],
		[1, "#ecc88a"]
	])), p(e, "M10 324 V143 A132 132 0 0 1 132 11 V324Z", "#523540", 7), p(e, "M10 324 V143 A132 132 0 0 1 132 11 V324Z", "#e3b77e", 2.4), p(e, "M19 315 V146 A122 122 0 0 1 124 21 V315Z", "#6b4242", 1.8), f(e, "M29 305 V148 Q48 110 76 85 Q104 113 115 148 V305Z", "#694348"), p(e, "M33 300 V149 Q48 118 76 92 Q100 118 111 149 V300Z", "#f0c787", 2);
	for (let t = 168; t <= 276; t += 27) f(e, `M76 ${t - 13} l23 13 -23 13 -23 -13Z`, "#a47055"), p(e, `M76 ${t - 12} l21 12 -21 12 -21 -12Z`, "#e1b984", 1.6), p(e, `M56 ${t} H96 M76 ${t - 11} v22`, "#513240", 1), h(e, 76, t, 2.4, "#f1ca86");
	p(e, "M76 111 Q67 128 75 151 Q82 135 76 111 M75 151 Q55 150 51 134 Q66 133 75 151 M75 151 Q94 150 100 134 Q83 133 75 151", "#f1c582", 2.6), h(e, 128, 225, 5.5, "#4a3441"), h(e, 128, 225, 3.1, "#ffdc99");
}
var D = class {
	#e = d(b, x, T);
	#t = d(S, 363, E);
	scale(e, t) {
		return Math.min(t * .392, e * .55) / b;
	}
	draw(e, t, n, r, i) {
		let { width: a, height: o, dpr: s } = e, c = a * s / 2, l = o * t * s, u = n * s, d = r * Math.PI * .455, f = Math.cos(d);
		e.globalAlpha = i;
		for (let t of [1, -1]) e.setTransform(u * f * t, u * Math.sin(d) * .08, 0, u, c - t * S * u, l + -363 * u), e.drawImage(this.#t, 0, 0, S, 363);
		e.setTransform(u, 0, 0, u, c, l), e.drawImage(this.#e, -310, -426, b, x);
	}
}, O = 540, k = 355;
function A(e, t, n, r = 1) {
	e.save(), e.translate(t, n), e.scale(r, r);
	let i = e.createRadialGradient(0, 13, 0, 0, 13, 22);
	i.addColorStop(0, "#ffcb7477"), i.addColorStop(1, "#f9a15800"), h(e, 0, 13, 22, i), p(e, "M0 -8 V4 M0 19 V27", "#e5b372", 1.3), f(e, "M-6 6 Q0 2 6 6 L7 16 Q0 22 -7 16Z", "#ef9a56"), f(e, "M-3 6 Q0 5 3 6 L3.8 17 Q0 20 -3.8 17Z", "#ffe0a0"), p(e, "M-5 5 H5 M-6 18 H6", "#82524c", 2), e.restore();
}
function j(e, t, n, r) {
	let i = t + 17;
	f(e, `M${-i} ${n - 5} L${-t} ${n} H${t} L${i} ${n - 5}
        V${r - 7} L${t} ${r} H${-t} L${-i} ${r - 7}Z`, m(e, -i, n, i, r, [
		[0, "#304f55"],
		[.15, "#594549"],
		[.5, "#744d46"],
		[.79, "#986957"],
		[.91, "#694a48"],
		[1, "#293d48"]
	]));
	let a = Math.floor(t / 24), o = t / a;
	for (let t = -a; t < a; t++) {
		let i = t * o, a = t === -1 || t === 0 ? "#e2b681" : "#779482";
		f(e, `M${i + 5} ${n + 7} H${i + o - 4} V${r - 4} H${i + 5}Z`, "#2f3c45"), f(e, `M${i + 8} ${n + 10} H${i + o - 7} V${r - 6} H${i + 8}Z`, a), p(e, `M${i + o / 2} ${n + 8} V${r - 4} M${i + 6} ${n + 17} H${i + o - 5}
            M${i + 6} ${r - 10} H${i + o - 5}`, "#563d42", 1.8), p(e, `M${i + 1} ${n + 2} V${r - 2}`, "#c98d65", 2.1);
	}
	f(e, `M${-t - 3} ${r - 3} H${t + 3} V${r + 3} H${-t - 3}Z`, "#455c5b"), p(e, `M${-t} ${r + 1} H${t} M${-t} ${n + 1} H${t}`, "#deae7d", 1.5);
}
function M(e, t, n, r, i) {
	let a = r - i, o = t * .54, s = n - 9, c = `M${-t} ${a} C${-t * .83} ${r + 5} ${-o - 19} ${n + 9} ${-o} ${n}
        Q${-o * .91} ${s} 0 ${s + 3} Q${o * .91} ${s} ${o} ${n}
        C${o + 19} ${n + 9} ${t * .83} ${r + 5} ${t} ${a}
        Q${t * .87} ${r + 6} 0 ${r + 4} Q${-t * .87} ${r + 6} ${-t} ${a}Z`;
	f(e, c, m(e, 0, s, 0, r + 6, [
		[0, "#243b48"],
		[.33, "#385a62"],
		[.58, "#537f7b"],
		[.82, "#6c9d8c"],
		[1, "#294852"]
	])), e.save(), e.clip(new Path2D(c));
	for (let i = -15; i <= 15; i++) {
		let a = i * o / 16, c = i * t / 16;
		p(e, `M${a} ${s - 2} C${a * 1.08} ${n + 6} ${c * .75} ${r - 2} ${c} ${r + 5}`, "#203b4aad", Math.max(1.6, t / 60)), p(e, `M${a + 1.6} ${s - 2} C${a * 1.08 + 1.6} ${n + 6}
            ${c * .75 + 1.6} ${r - 2} ${c + 1.6} ${r + 5}`, "#c3c88f89", .85);
	}
	e.restore(), f(e, `M${-t} ${a} Q${-t * .76} ${r + 4} 0 ${r + 4} Q${t * .76} ${r + 4}
        ${t} ${a} Q${t * .82} ${r + 9} 0 ${r + 10} Q${-t * .82} ${r + 9} ${-t} ${a}Z`, "#25383f"), p(e, `M${-t} ${a} Q${-t * .76} ${r + 4} 0 ${r + 4} Q${t * .76}
        ${r + 4} ${t} ${a} M${-o} ${n} Q0 ${s - 4} ${o} ${n}`, "#e4bc83", 2.25);
	for (let n of [-1, 1]) e.save(), e.scale(n, 1), p(e, `M${t - 25} ${r - 3} Q${t + 3} ${a - 1} ${t + 3} ${a - 10}
            Q${t + 2} ${a - 18} ${t - 4} ${a - 15} L${t - 8} ${a - 10}`, "#f0c58b", 2.3), h(e, t + 2, a - 13, 2.3, "#f5dba1"), A(e, t * .78, r + 1, t / 153), e.restore();
}
function N(e) {
	f(e, "M60 304 H480 L521 328 H19Z", m(e, 30, 324, 475, 307, [
		[0, "#455959"],
		[.31, "#a29980"],
		[.5, "#bbb997"],
		[.78, "#819586"],
		[1, "#51685e"]
	])), f(e, "M19 328 H521 L470 342 H70Z", m(e, 0, 328, 0, 344, [
		[0, "#adad91"],
		[.33, "#616c66"],
		[.8, "#475e5e"],
		[1, "#344c55"]
	])), p(e, "M19 328 H521 M60 326 H480 M68 310 H472 M70 339 H470 M79 316 H461", "#dec999a2", 1.7);
	for (let t of [-1, 1]) {
		e.save(), e.translate(270, 0), e.scale(t, 1), f(e, "M96 317 H221 L185 299 H79 V294 H187 L226 311 V320 H96Z", "#495e58");
		for (let t = 101; t < 225; t += 24) f(e, `M${t} 304 h5 v20 h-5Z`, "#abac89"), p(e, `M${t + 1} 304 v18`, "#e7d2a4", 1);
		p(e, "M80 294 H187 L226 311 H96 M97 320 H226", "#d0bf90", 1.6), f(e, "M215 321 H241 V325 H215Z M221 302 H235 V322 H221Z M218 300 L228 292 238 300Z", "#354d50"), f(e, "M224 304 H232 V312 H224Z", "#f4c98e"), p(e, "M219 300 H237 M227 304 V313", "#bda074", 1.1), e.restore();
	}
	f(e, "M199 329 H341 L347 340 H193Z", "#b4ae8a"), p(e, "M197 334 H343 M194 338 H346", "#e3d3a3", 1.2);
}
function P(e) {
	N(e), e.save(), e.translate(O / 2, 0), j(e, 124, 230, 308), j(e, 95, 151, 219), j(e, 62, 93, 150), M(e, 92, 70, 107, 12), M(e, 137, 124, 175, 17), M(e, 183, 188, 250, 19), f(e, "M-8 67 -4 55 0 47 4 55 8 67Z", "#c09c70"), f(e, "M-3 54 0 34 3 54Z", "#f1d19a"), h(e, 0, 47, 4.2, "#e9c386"), p(e, "M-32 69 Q-13 66 -6 68 M6 68 Q13 66 32 69", "#e1be87", 2.1), e.restore();
}
var F = class {
	#e = d(O, k, P);
	scale(e, t) {
		return Math.min(t * .38, e * .66) / O;
	}
	draw(e, t, n, r, i) {
		let { width: a, height: o, dpr: s } = e, c = n * s;
		e.globalAlpha = i, e.setTransform(c, 0, 0, c, a * s / 2, o * t * s), e.drawImage(this.#e, -270, -342, O, k);
	}
}, I = [
	"all",
	"portal",
	"ascension"
], L = [
	.414,
	.372,
	.412
], R = 1440, z = class {
	uniforms;
	shader;
	mesh;
	constructor(n, i) {
		this.uniforms = new a({
			uSize: {
				value: /* @__PURE__ */ new Float32Array(2),
				type: "vec2<f32>"
			},
			uTime: {
				value: 0,
				type: "f32"
			},
			uOpening: {
				value: 0,
				type: "f32"
			},
			uLanding: {
				value: L[n],
				type: "f32"
			},
			uArtScale: {
				value: 1,
				type: "f32"
			},
			uVariant: {
				value: n,
				type: "i32"
			}
		}), this.shader = new r({
			glProgram: e.from({
				vertex: c,
				fragment: u(i),
				name: i ? "vn-heavenly-sky" : "vn-heavenly-path"
			}),
			resources: { sceneUniforms: this.uniforms }
		}), this.mesh = new t({
			geometry: s(),
			shader: this.shader
		});
	}
	update(e, t, n, r, i) {
		let a = this.uniforms.uniforms;
		a.uSize[0] = e, a.uSize[1] = t, a.uTime = n, a.uOpening = r, a.uArtScale = i;
	}
	destroy() {
		this.mesh.geometry.destroy(!0), this.mesh.destroy(), this.shader.destroy();
	}
}, B = class {
	landing;
	angels;
	architecture;
	sky;
	path;
	skyTexture;
	skySprite;
	constructor(e, t) {
		let r = Math.max(0, I.indexOf(e));
		this.landing = L[r], this.angels = r === 0 ? new y() : null, this.architecture = r === 0 ? new D() : r === 2 ? new F() : null, this.sky = new z(r, !0), this.path = new z(r, !1), this.skyTexture = n.create({
			width: 1,
			height: 1
		}), this.skySprite = new i(this.skyTexture), this.skySprite.anchor.y = 1, this.skySprite.scale.y = -1, t.addChild(this.skySprite, this.path.mesh);
	}
	render(e, t, n) {
		let r = e.renderer, { width: i, height: a } = r, s = this.architecture?.scale(e.width, e.height) ?? 1, c = s / e.height, l = Math.min(1, R / Math.max(i, a)), u = Math.max(1, Math.round(i * l)), d = Math.max(1, Math.round(a * l));
		(this.skyTexture.width !== u || this.skyTexture.height !== d) && this.skyTexture.resize(u, d), this.skySprite.width = i, this.skySprite.height = a, this.sky.update(u, d, t, n, c), r.render({
			container: this.sky.mesh,
			target: this.skyTexture,
			clear: !0
		}), this.path.update(i, a, t, n, c), e.clearRect(), this.architecture?.draw(e, this.landing, s, o(.13, .78, n), o(0, .42, n)), this.angels?.draw(e, t, n), e.present();
	}
	destroy() {
		this.skySprite.destroy(), this.skyTexture.destroy(!0), this.sky.destroy(), this.path.destroy();
	}
};
export { B as HeavenlyPathMesh };
