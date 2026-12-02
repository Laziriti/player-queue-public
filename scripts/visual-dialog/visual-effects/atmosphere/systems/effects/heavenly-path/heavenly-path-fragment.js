import { valueNoise2D } from '../shader-noise.js';

export const heavenlyPathFragment = landscape => `#version 300 es
${landscape ? '#define LANDSCAPE' : ''}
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

${valueNoise2D}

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
