import { valueNoise2D } from './shader-noise.js';
import { voidWorlds } from './void-breach-worlds.js';

export const voidBreachFragment = `#version 300 es
precision highp float;
in vec2 vPoint;
uniform float uTime;
uniform float uSeed;
uniform float uPixel;
uniform int uKind;
uniform int uVista;
uniform vec4 uPlacement;
uniform vec4 uLife; // reach, aperture, visibility, and impact
out vec4 outColor;

float pixel;

mat2 turn(float a) {
    float c = cos(a), s = sin(a);
    return mat2(c, s, -s, c);
}

${valueNoise2D}

float ridges(float t, float seed) {
    float i = floor(t);
    return mix(hash(vec2(i, seed)), hash(vec2(i + 1.0, seed)), fract(t)) - 0.5;
}

float cloud(vec2 p) {
    mat2 spin = mat2(1.8, -1.1, 1.1, 1.8);
    return 0.54 * noise(p) + 0.27 * noise(spin * p + 1.7)
         + 0.13 * noise(spin * spin * p + 7.2) + 0.06 * noise(p * 8.8);
}

float coverage(float distance) {
    return 1.0 - smoothstep(-pixel, pixel, distance);
}

void paint(inout vec4 dst, vec3 rgb, float alpha) {
    alpha = clamp(alpha, 0.0, 1.0);
    dst = vec4(clamp(rgb, 0.0, 1.0) * alpha, alpha) + dst * (1.0 - alpha);
}

float motes(vec2 p, float density, float time, float threshold) {
    vec2 grid = p * density, id = floor(grid);
    float seed = hash(id);
    vec2 spot = vec2(hash(id + 7.9), hash(id + 12.7)) * 0.71 + 0.145;
    vec2 d = (fract(grid) - spot) / density;
    float radius = mix(0.0013, 0.0053, seed * seed);
    float core = 1.0 - smoothstep(radius * 0.16, radius + pixel * 0.52, length(d));
    float flashes = exp(-min(abs(d.x), abs(d.y)) * 1560.0 - length(d) * 117.0);
    float flutter = 0.50 + 0.50 * sin(time * (0.84 + seed) + seed * 31.0);
    return step(threshold, seed) * (core + step(0.976, seed) * flashes * 0.64) * (0.31 + flutter * 0.69);
}

${voidWorlds}

float tear(float x, float seed) {
    float i = floor(x), phase = fract(x);
    float peak = mix(0.22, 0.78, hash(vec2(i, seed + 1.8)));
    return min(phase / peak, (1.0 - phase) / (1.0 - peak)) * mix(0.24, 1.0, hash(vec2(i, seed)));
}

vec2 lips(float x) {
    bool narrow = uKind == 2;
    float taper = max(1.0 - abs(x), 0.0);
    float bend = taper * (0.11 * ridges(x * 5.7, uSeed) + 0.036 * sin(x * 5.9 + uSeed));
    bend += taper * ridges(x * 23.4 - 0.83, uSeed + 16.1) * 0.038;
    if (narrow) bend *= 0.49;
    float body = narrow ? 0.101 : uKind == 1 ? 0.219 : uKind == 0 ? 0.255 : 0.304;
    float breathe = 0.983 + 0.017 * sin(uTime * 1.37 + uSeed);
    float width = body * pow(taper, narrow ? 0.75 : 0.54) * uLife.y * breathe;
    float upper = tear(x * (narrow ? 9.9 : 6.6) + 0.56, uSeed + 0.41);
    float lower = tear(x * (narrow ? 8.7 : 5.4) + 0.21, uSeed + 8.7);
    float swell = 0.16 * sin(x * 3.9 + uSeed * 0.45);
    return vec2(bend - width * (1.0 + swell - upper * 0.58),
                bend + width * (0.94 - swell - lower * 0.54));
}

vec3 glowColor() {
    if (uKind == 0) return vec3(0.60, 0.30, 1.0);
    if (uKind == 1) return vec3(0.43, 0.48, 0.68);
    if (uKind == 2) return vec3(0.48, 0.62, 0.89);
    if (uKind == 3) return vec3(1.0, 0.38, 0.11);
    if (uKind == 4) return vec3(0.20, 0.84, 0.87);
    if (uKind == 5) return vec3(0.69, 0.50, 0.20);
    return vec3(0.66, 0.79, 1.0);
}

float crackLine(vec2 p, vec2 a, vec2 b, vec2 width) {
    vec2 d = b - a;
    float t = clamp(dot(p - a, d) / dot(d, d), 0.0, 1.0);
    return coverage(length(p - mix(a, b, t)) - mix(width.x, width.y, t));
}

float split(vec2 p, float x, float side, float slant, float reach) {
    if (abs(p.x - x) > 0.31) return 0.0;
    vec2 edge = lips(x);
    p -= vec2(x, side > 0.0 ? edge.y : edge.x);
    if (p.y * side < -0.011 || p.y * side > reach + 0.012) return 0.0;
    vec2 a = vec2(slant * 0.06, side * reach * 0.33);
    vec2 b = vec2(slant * 0.151, side * reach * 0.45);
    vec2 c = vec2(slant * 0.183, side * reach * 0.74);
    vec2 d = vec2(slant * 0.27, side * reach);
    float groove = crackLine(p, vec2(0.0), a, vec2(0.0047, 0.0036));
    groove = max(groove, crackLine(p, a, b, vec2(0.0036, 0.0028)) * 0.86);
    groove = max(groove, crackLine(p, b, c, vec2(0.0028, 0.0018)) * 0.67);
    groove = max(groove, crackLine(p, c, d, vec2(0.0018, 0.0001)) * 0.44);
    vec2 twig = b + vec2(slant * 0.088, side * reach * 0.10);
    groove = max(groove, crackLine(p, b, twig, vec2(0.0023, 0.0001)) * 0.54);
    return groove;
}

void main() {
    vec2 p = vPoint;
    pixel = uPixel;
    float x = p.x;
    float ax = abs(x);
    if (ax > 1.22 || abs(p.y) > 0.67 || uLife.z <= 0.001) discard;
    vec2 edge = lips(x);
    float inside = min(p.y - edge.x, edge.y - p.y);
    float reveal = 1.0 - smoothstep(uLife.x - 0.062, uLife.x + 0.049, ax);
    float taper = 1.0 - smoothstep(0.84, 1.026, ax);
    float visible = reveal * taper;
    float opening = coverage(-inside) * smoothstep(0.005, 0.13, uLife.y) * visible;
    float skin = noise(p * vec2(12.0, 31.0) + vec2(uSeed, uTime * 0.33));
    float delta = abs(inside);
    vec3 aura = glowColor();
    vec3 bright = mix(aura, vec3(0.98, 0.96, 1.0), uKind == 1 ? 0.28 : 0.73);
    float emission = uKind == 1 ? 0.46 : 1.0;
    vec4 display = vec4(0.0);

    float shadow = exp(-abs(inside + 0.018) * 10.5) * visible * 0.43;
    paint(display, vec3(0.014, 0.010, 0.037), shadow);
    float bounce = exp(-abs(inside + 0.031) * 20.0) * (1.0 - opening) * visible * emission;
    paint(display, aura, bounce * (0.15 + skin * 0.27));

    if (opening > 0.002) {
        vec2 view = p;
        if (uKind >= 3) view = turn(uPlacement.w * 0.42) * view;
        view += vec2(sin(uTime * 0.28 + uSeed) * 0.028, sin(uTime * 0.37 + uSeed) * 0.012);
        vec3 world = worldAt(view, uTime);
        // The near lip shades the scene inside, while light spills off the far lip.
        float nearSide = smoothstep(0.0, 0.062, p.y - mix(edge.x, edge.y, 0.51));
        float bevelShadow = exp(-max(0.0, inside) * 51.0) * nearSide;
        world *= 1.0 - bevelShadow * 0.62;
        world += aura * exp(-delta * 39.0) * (1.0 - nearSide) * (0.11 + skin * 0.12) * emission;
        paint(display, world, opening);
    }

    float crest = exp(-abs(inside + 0.006) * 81.0);
    float wake = exp(-abs(ax - fract(uTime * 0.42 + 0.07)) * 19.0) * 0.46;
    float cut = coverage(delta - (0.0031 + 0.0025 * skin));
    paint(display, aura, crest * visible * (0.24 + 0.37 * skin + wake * 0.29) * emission);
    paint(display, bright, cut * visible * (0.42 + skin * 0.36 + wake * 0.22) * emission);
    float chip = exp(-abs(inside + (0.017 + (skin * 0.024)) * taper) * 174.0);
    chip *= smoothstep(0.38, 0.77, noise(vec2(x * 23.0, uSeed + p.y * 9.0)));
    paint(display, mix(aura, bright, 0.24), chip * visible * (1.0 - opening) * 0.65 * emission);

    if (uLife.y > 0.16) {
        float branch = max(split(p, -0.56, -1.0, -0.69, 0.122), split(p, -0.25, 1.0, -0.77, 0.153));
        branch = max(branch, split(p, 0.34, -1.0, 0.65, 0.134));
        branch = max(branch, split(p, 0.62, 1.0, 0.78, 0.108));
        paint(display, vec3(0.027, 0.019, 0.043), branch * (1.0 - opening) * reveal * uLife.y * 0.84);
        paint(display, bright, branch * (1.0 - opening) * reveal * uLife.y * skin * 0.27 * emission);
    }

    float drift = uKind == 5 ? -0.068 : 0.079;
    float flecks = motes(p + vec2(-uTime * 0.035, uTime * drift), 21.0, uTime, uKind == 1 ? 0.84 : 0.70);
    float debris = exp(-abs(inside + 0.049) * 15.0) * visible * (1.0 - opening) * uLife.y;
    paint(display, bright, flecks * debris * emission * (0.44 + uLife.w * 0.41));

    float flare = exp(-length(p * vec2(1.0, 1.4)) * 8.6);
    float needle = exp(-abs(p.x) * 11.0 - abs(p.y) * 149.0);
    paint(display, aura, flare * uLife.w * 0.63 * emission);
    paint(display, bright, needle * uLife.w * 0.72 * emission);
    float goodbye = (1.0 - smoothstep(0.54, 0.65, abs(p.y))) * (1.0 - smoothstep(1.10, 1.22, ax));
    outColor = display * uLife.z * goodbye;
}
`;
