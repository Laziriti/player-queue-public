import { GlProgram as e, Mesh as t, Shader as n, UniformGroup as r } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
import { r as i } from "./math-gmytRFiT.js";
import { n as a } from "./pixi-background-quad-D86OKwCD.js";
import { t as o } from "./shader-noise-DYzmbQDo.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/void-breach-fragment.ts
var s = `#version 300 es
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

${o}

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


float horizonSun(vec2 p, vec2 origin, float radius) {
    float d = length((p - origin) * vec2(1.0, 0.54));
    return (1.0 - smoothstep(radius * 0.96, radius * 1.06, d)) * 0.72 + exp(-d * 12.0) * 0.49;
}

vec3 nebulaWorld(vec2 p, float time) {
    vec2 flow = turn(-0.26) * p;
    float veil = cloud(flow * vec2(4.2, 11.4) + vec2(time * 0.055, uSeed * 0.18));
    float dust = cloud(flow * vec2(12.0, 28.0) - vec2(time * 0.073, 2.1));
    float arc = flow.y + 0.108 * sin(flow.x * 3.2 + veil * 1.7);
    float lane = exp(-abs(arc) * 6.1) * pow(veil, 1.55);
    float thread = exp(-abs(arc + (dust - 0.4) * 0.15) * 13.0) * pow(dust, 3.5);
    vec3 sky = vec3(0.034, 0.021, 0.094) + vec3(0.55, 0.19, 0.69) * lane * 1.85;
    sky += vec3(0.36, 0.60, 1.0) * thread * 1.46;
    sky = mix(sky, sky * 0.42, exp(-abs(arc + 0.063) * 14.0) * pow(1.0 - dust, 2.1));
    float stars = motes(p + vec2(time * 0.008, 0.0), 46.0, time, 0.60);
    sky += vec3(0.75, 0.81, 1.0) * stars * 0.52;
    sky += vec3(1.0, 0.56, 0.45) * motes(p * 0.69 + vec2(8.5, 1.3), 54.0, time, 0.84) * 0.65;

    // The far ring sits behind the planet. The closer arc cuts across its shadow.
    float longitude = hash(vec2(uSeed, 9.7));
    float radius = mix(0.125, 0.167, hash(vec2(uSeed, 16.2)));
    vec2 moon = p - vec2(mix(-0.25, 0.22, longitude), -0.011);
    float r = length(moon);
    float disc = 1.0 - smoothstep(radius - pixel, radius + pixel, r);
    vec2 orbit = turn(mix(-0.22, 0.33, longitude)) * moon;
    float ra = length(orbit * vec2(1.0, 4.05)) / radius;
    float lacing = 0.57 + 0.43 * sin(ra * 41.0 + dust * 5.0);
    float rings = smoothstep(1.16, 1.27, ra) * (1.0 - smoothstep(1.74, 1.87, ra)) * lacing;
    vec3 silver = mix(vec3(0.55, 0.39, 0.95), vec3(1.0, 0.75, 0.63), smoothstep(-0.19, 0.18, moon.x));
    sky += rings * silver * 0.67;
    sky += vec3(0.43, 0.31, 0.91) * exp(-abs(r - radius) * 31.0) * 0.49;
    float limb = smoothstep(-0.018, 0.13, dot(moon, normalize(vec2(0.53, -0.84))));
    float rim = exp(-abs(r - radius + 0.003) * 173.0) * (0.10 + 0.90 * limb);
    vec3 surface = vec3(0.022, 0.014, 0.054) + vec3(0.31, 0.23, 0.59) * pow(limb, 4.0) * (0.37 + veil * 0.75);
    sky = mix(sky, surface + silver * rim * 0.66, disc);
    sky += silver * rings * smoothstep(-0.012, 0.021, orbit.y) * disc * 0.78;
    return sky;
}

vec3 darkWorld(vec2 p, float time) {
    vec2 fold = turn(-0.21) * p;
    float flow = cloud(fold * vec2(5.8, 14.3) + vec2(-0.027 * time, 0.067 * time + uSeed));
    float distance = length(vec2(p.x * 0.74, p.y * 1.79));
    float echoes = pow(max(0.0, sin(distance * 31.0 - time * 0.80 + flow * 3.5)), 6.0);
    float breath = exp(-abs(fold.y + (flow - 0.5) * 0.19) * 13.0) * pow(flow, 2.5);
    vec3 sky = vec3(0.008, 0.010, 0.023) + vec3(0.14, 0.15, 0.26) * breath * 0.79;
    sky += vec3(0.14, 0.14, 0.25) * echoes * smoothstep(0.12, 0.51, distance) * 0.25;
    sky += vec3(0.62, 0.71, 0.89) * motes(p * 0.90 - vec2(time * 0.005), 57.0, time, 0.80) * 0.58;
    return sky;
}

vec3 fissureWorld(vec2 p, float time) {
    float planes = ridges(p.x * 8.5 + 4.0, uSeed + 15.0);
    float d = p.y + planes * 0.092;
    float light = exp(-abs(d) * 41.0);
    float folds = pow(0.5 + 0.5 * sin(p.x * 27.0 + p.y * 115.0 + time * 1.2 + planes * 6.0), 6.0);
    vec3 color = mix(vec3(0.013, 0.023, 0.060), vec3(0.13, 0.22, 0.35), light * 0.79);
    color += mix(vec3(0.24, 0.48, 0.66), vec3(0.66, 0.48, 0.70), smoothstep(-0.3, 0.35, planes)) * folds * light * 0.60;
    return color;
}

vec3 fireWorld(vec2 p, float time) {
    vec2 view = vec2(p.x, p.y * 2.65);
    float smoke = cloud(view * vec2(2.9, 2.2) + vec2(0.13 * time, 9.8));
    float horizon = exp(-abs(view.y - 0.03) * 3.1);
    vec3 sky = mix(vec3(0.18, 0.046, 0.09), vec3(0.99, 0.35, 0.12), clamp(horizon * (0.61 + smoke * 0.39), 0.0, 1.0));
    sky = mix(sky, vec3(1.0, 0.83, 0.42), horizonSun(view, vec2(0.22, -0.28), 0.068));
    float caldera = abs(view.x + 0.13) * 0.65;
    float nearPeak = 0.13 - caldera - ridges(view.x * 11.0, uSeed + 2.6) * 0.18;
    float farPeak = 0.31 - abs(view.x - 0.37) * 0.60 + ridges(view.x * 9.0, 14.2) * 0.19;
    float ash = cloud(view * vec2(7.6, 9.4) + vec2(1.7, -time * 0.19));
    vec3 rock = mix(vec3(0.13, 0.057, 0.10), vec3(0.47, 0.17, 0.12), ash * 0.58);
    sky = mix(sky, vec3(0.46, 0.14, 0.13), smoothstep(farPeak, farPeak + 0.024, view.y));
    sky = mix(sky, rock, smoothstep(nearPeak, nearPeak + 0.020, view.y));
    float walk = max(view.y - 0.13, 0.0);
    float river = view.x + 0.10 - sin(walk * 5.7) * walk * 0.46 + walk * 0.21;
    float width = 0.024 + 0.16 * walk;
    float molten = (1.0 - smoothstep(width * 0.58, width, abs(river))) * smoothstep(0.13, 0.22, view.y);
    float heat = cloud(vec2(river * 19.0, walk * 14.0 - time * 0.59));
    sky += vec3(0.65, 0.17, 0.027) * exp(-abs(river) * 9.4) * walk;
    sky = mix(sky, mix(vec3(1.0, 0.28, 0.035), vec3(1.0, 0.89, 0.37), heat), molten);
    sky += vec3(1.0, 0.62, 0.22) * motes(p + vec2(-time * 0.024, time * 0.061), 39.0, time, 0.70) * 0.68;
    return sky;
}

float fish(vec2 p, vec2 origin, float direction, float phase) {
    p -= origin;
    p.x *= direction;
    float body = length(p / vec2(0.028, 0.008));
    float tail = max(abs(p.y + sin(phase) * 0.004) + (p.x + 0.032) * 0.42 - 0.008,
        max(p.x + 0.024, -p.x - 0.050));
    return max(1.0 - smoothstep(0.85, 1.06, body), coverage(tail));
}

vec3 waterWorld(vec2 p, float time) {
    float depth = p.y * 2.6 + 0.57;
    float surface = cloud(vec2(p.x * 8.1, p.y * 23.0 + time * 0.31));
    float angle = p.x * 3.1 - p.y * 4.0 + 0.09 * sin(time * 0.43);
    float shafts = pow(0.5 + 0.5 * cos(angle * 13.0 + sin(angle * 5.2) * 2.0), 8.0);
    float ripples = pow(0.5 + 0.5 * sin(p.y * 51.0 + 4.3 * surface + time * 1.5), 8.0);
    vec3 sky = mix(vec3(0.18, 0.78, 0.78), vec3(0.014, 0.07, 0.20), smoothstep(-0.26, 1.4, depth));
    sky += vec3(0.48, 0.86, 0.84) * shafts * exp(-max(0.0, depth) * 2.6) * 0.48;
    sky += vec3(0.42, 0.74, 0.81) * ripples * exp(-abs(depth + 0.06) * 8.8) * 0.57;
    float bed = 0.91 + ridges(p.x * 5.5, uSeed) * 0.39 + ridges(p.x * 13.1, 4.8) * 0.16;
    vec3 reef = mix(vec3(0.018, 0.105, 0.18), vec3(0.13, 0.39, 0.39), surface * 0.82);
    sky = mix(sky, reef, smoothstep(bed - 0.035, bed + 0.037, depth));
    float swim = fract(time * 0.058 + 0.51) * 1.46 - 0.73;
    float school = fish(p, vec2(swim, -0.012 + 0.011 * sin(time)), 1.0, time * 6.7);
    school = max(school, fish(p, vec2(swim - 0.112, 0.019), 1.0, time * 7.2));
    school = max(school, fish(p, vec2(swim - 0.203, -0.023), 1.0, time * 6.2));
    sky = mix(sky, vec3(0.043, 0.17, 0.24), school * 0.78);
    sky += vec3(0.55, 0.92, 1.0) * motes(p + vec2(0.0, time * 0.031), 39.0, time, 0.65) * 0.45;
    return sky;
}

vec3 crystal(vec3 background, vec2 p, vec2 base, vec2 dimensions, float tilt, float phase) {
    vec2 q = turn(tilt) * (p - base);
    q /= dimensions;
    float body = max(abs(q.x) - 1.0, max(q.y - 0.50, -q.y - 0.72 + abs(q.x) * 0.29));
    float facet = smoothstep(-0.03, 0.05, q.x + q.y * 0.21);
    float veins = exp(-abs(q.x - sin(q.y * 8.0 + phase) * 0.13) * 10.0);
    float top = exp(-abs(q.y + 0.50) * 3.1);
    vec3 stone = mix(vec3(0.07, 0.16, 0.15), vec3(0.17, 0.46, 0.37), facet);
    stone += vec3(0.51, 0.76, 0.46) * (0.21 * top + 0.22 * veins);
    stone += vec3(0.68, 0.74, 0.43) * exp(-abs(body) * 43.0) * (0.46 + top * 0.31);
    return mix(background, stone, 1.0 - smoothstep(-0.021, 0.023, body));
}

vec3 earthWorld(vec2 p, float time) {
    vec2 view = vec2(p.x, p.y * 2.6);
    float strata = cloud(view * vec2(7.6, 4.0) + vec2(uSeed * 0.12, 8.0));
    float light = exp(-length((view - vec2(0.28, -0.18)) * vec2(1.7, 1.2)) * 2.0);
    vec3 sky = mix(vec3(0.076, 0.12, 0.12), vec3(0.88, 0.53, 0.22), light * 0.95);
    float roof = -0.44 + ridges(view.x * 6.8, uSeed + 3.3) * 0.36 + ridges(view.x * 12.1, 5.4) * 0.24;
    float floorHeight = 0.46 + ridges(view.x * 7.2, 15.2) * 0.24;
    vec3 wall = mix(vec3(0.062, 0.074, 0.082), vec3(0.34, 0.22, 0.16), strata);
    float ceiling = 1.0 - smoothstep(roof - 0.015, roof + 0.027, view.y);
    float ground = smoothstep(floorHeight - 0.021, floorHeight + 0.020, view.y);
    sky = mix(sky, wall, max(ceiling, ground));
    sky += vec3(0.40, 0.76, 0.35) * exp(-length((view - vec2(-0.29, 0.39)) * vec2(2.1, 1.1)) * 2.7) * 0.49;
    sky = crystal(sky, view, vec2(-0.43, 0.42), vec2(0.064, 0.28), -0.61, 1.1);
    sky = crystal(sky, view, vec2(-0.26, 0.32), vec2(0.075, 0.41), 0.25, 2.4);
    sky = crystal(sky, view, vec2(-0.12, 0.51), vec2(0.048, 0.22), 0.57, 0.5);
    sky = crystal(sky, view, vec2(0.37, 0.53), vec2(0.067, 0.32), -0.42, 4.8);
    sky += vec3(0.88, 0.69, 0.30) * motes(p - vec2(time * 0.013, -time * 0.018), 45.0, time, 0.76) * 0.49;
    return sky;
}

vec3 airWorld(vec2 p, float time) {
    vec2 view = vec2(p.x, p.y * 2.51);
    vec3 sky = mix(vec3(0.28, 0.53, 0.79), vec3(0.95, 0.69, 0.48), smoothstep(-0.77, 0.25, view.y));
    sky = mix(sky, vec3(1.0, 0.94, 0.67), horizonSun(view, vec2(0.19, -0.29), 0.071));
    for (int i = 0; i < 3; i++) {
        float index = float(i);
        vec2 point = view * vec2(3.7 + 0.8 * index, 2.4 + index) + vec2(-time * (0.12 + index * 0.041), index * 4.2);
        float mass = cloud(point + vec2(uSeed * 0.12, 7.2));
        float shelf = view.y + (mass - 0.51) * 0.61 - 0.03 - index * 0.26;
        float lit = exp(-abs(shelf - 0.036) * 6.6);
        vec3 cloudColor = mix(vec3(0.35, 0.46, 0.66), vec3(1.0, 0.87, 0.72), lit * 0.88 + (1.0 - mass) * 0.12);
        sky = mix(sky, cloudColor, smoothstep(-0.051, 0.14, shelf) * (0.53 + index * 0.15));
    }
    float stream = exp(-abs(view.y + 0.36 + 0.18 * sin(view.x * 1.8 + time * 0.10)) * 29.0);
    return mix(sky, vec3(0.97, 0.93, 0.88), stream * (0.21 + 0.29 * noise(view * 7.6)));
}


vec3 stellarNursery(vec2 p, float time) {
    vec2 q = turn(0.19) * p;
    float gas = cloud(q * vec2(5.3, 14.0) + vec2(uSeed * 0.11, -time * 0.035));
    float dust = cloud(q * vec2(16.0, 28.0) + vec2(5.1, uSeed * 0.08));
    float light = exp(-length((q - vec2(0.26, -0.056)) * vec2(1.5, 4.1)) * 2.6);
    vec3 sky = vec3(0.018, 0.039, 0.102) + vec3(0.18, 0.71, 0.78) * gas * gas * (0.64 + light);
    sky += vec3(0.49, 0.31, 0.82) * pow(dust, 3.0) * (1.0 - light) * 1.55;
    float pillar = (q.x + 0.24) * 5.1;
    float column = q.y + 0.10 + 0.23 * exp(-pillar * pillar);
    column -= 0.074 * sin(q.x * 14.0) + (dust - 0.5) * 0.24;
    float shadow = smoothstep(-0.015, 0.07, column);
    sky = mix(sky, vec3(0.018, 0.031, 0.074) + gas * vec3(0.13, 0.09, 0.19), shadow * 0.94);
    sky += exp(-abs(column) * 22.0) * vec3(0.20, 0.83, 0.68) * (0.30 + gas * light);
    vec2 star = abs(q - vec2(0.27, -0.044));
    float core = exp(-length(star) * 52.0);
    float rays = exp(-star.x * 142.0 - star.y * 16.0) + exp(-star.y * 161.0 - star.x * 10.0);
    sky += vec3(0.57, 0.92, 1.0) * (core * 1.35 + rays * 0.53);
    return sky + vec3(0.72, 0.94, 1.0) * motes(p, 56.0, time, 0.70) * (0.54 - shadow * 0.32);
}

vec3 spiralGalaxy(vec2 p, float time) {
    vec2 q = turn(-0.18) * (p + vec2(0.065, -0.015));
    q.y *= 2.45;
    float radius = length(q);
    float dust = cloud(q * 15.0 + uSeed * 0.09);
    float azimuth = atan(q.y, q.x + 0.00001);
    float arms = sin(azimuth * 2.0 + log(radius + 0.035) * 4.55 - time * 0.16 + (dust - 0.5) * 1.20);
    float disc = exp(-radius * 3.2);
    vec3 sky = vec3(0.047, 0.019, 0.093);
    sky += vec3(0.85, 0.21, 0.44) * disc * (0.14 + pow(max(0.0, arms), 2.5) * (0.92 + dust));
    sky += vec3(1.0, 0.64, 0.30) * exp(-radius * 12.8) * 1.20;
    sky += vec3(0.42, 0.42, 1.0) * pow(max(0.0, -arms), 3.0) * disc * dust * 0.65;
    return sky + vec3(1.0, 0.79, 0.80) * motes(p, 65.0, time, 0.52) * (0.21 + 0.55 * disc);
}

vec3 accretionDisc(vec2 p, float time) {
    vec2 q = turn(0.11) * (p - vec2(0.10, -0.016));
    float radius = length(q);
    float corona = length(q * vec2(1.0, 3.25));
    float dust = cloud(vec2(corona * 24.0, q.x * 9.0 - time * 0.31) + uSeed * 0.18);
    float band = smoothstep(0.13, 0.19, corona) * exp(-max(0.0, corona - 0.17) * 6.1);
    float filaments = 0.56 + sin(corona * 122.0 + dust * 6.0) * 0.44;
    vec3 heat = mix(vec3(0.92, 0.13, 0.065), vec3(1.0, 0.77, 0.29), dust);
    vec3 sky = vec3(0.039, 0.014, 0.074) + heat * band * (0.52 + filaments * 0.86);
    sky += vec3(0.70, 0.53, 0.75) * motes(p, 45.0, time, 0.71) * 0.58;
    float horizon = coverage(radius - 0.147);
    float photonRing = exp(-abs(radius - 0.153) * 151.0);
    sky = mix(sky, vec3(0.007, 0.004, 0.018), horizon);
    sky += vec3(1.0, 0.59, 0.22) * (photonRing * 0.90 + horizon * band * smoothstep(-0.017, 0.02, q.y) * filaments * 1.35);
    return sky;
}

vec3 lavaLake(vec2 p, float time) {
    vec2 q = vec2(p.x, p.y * 2.55);
    float haze = cloud(q * vec2(3.0, 5.0) + vec2(-0.10 * time, uSeed * 0.2));
    float back = -0.18 + ridges(q.x * 5.4, uSeed) * 0.18 + ridges(q.x * 12.6, 7.1) * 0.13;
    vec3 sky = vec3(0.22, 0.042, 0.075) + vec3(0.61, 0.17, 0.08) * haze;
    sky = mix(sky, vec3(0.13, 0.05, 0.09), smoothstep(back, back + 0.022, q.y));
    float horizon = -0.04 + 0.045 * sin(q.x * 4.0);
    float depth = max(0.0, q.y - horizon);
    vec2 flow = vec2(q.x / (0.43 + depth), 2.6 * log(0.30 + depth));
    float crust = cloud(flow * vec2(7.5, 4.8) + vec2(uSeed * 0.25 - time * 0.17, time * 0.12));
    float edge = exp(-abs(crust - 0.53) * 36.0);
    vec3 lake = mix(vec3(0.29, 0.055, 0.055), vec3(0.95, 0.21, 0.026), 1.0 - smoothstep(0.33, 0.55, crust));
    lake += vec3(1.0, 0.64, 0.17) * edge * 0.89;
    sky = mix(sky, lake, smoothstep(horizon - 0.03, horizon + 0.022, q.y));
    return sky + vec3(1.0, 0.69, 0.26) * motes(p + vec2(time * 0.028, time * 0.13), 35.0, time, 0.63) * 0.71;
}

vec3 firestorm(vec2 p, float time) {
    vec2 q = vec2(p.x, p.y * 2.55);
    float haze = cloud(q * vec2(4.3, 5.9) + vec2(uSeed * 0.17, time * 0.34));
    vec3 sky = mix(vec3(0.12, 0.043, 0.13), vec3(0.72, 0.12, 0.09), haze * haze);
    for (int i = 0; i < 3; i++) {
        float layer = float(i);
        float center = -0.44 + layer * 0.43 + 0.11 * sin(q.y * (3.7 + layer) - layer * 2.2);
        float rise = clamp(0.65 - q.y, 0.0, 1.0);
        float flame = cloud(vec2((q.x - center) * 10.5, q.y * 6.5 + time * (0.63 + layer * 0.07)) + layer * 3.3);
        float plume = exp(-abs(q.x - center) * (9.0 + rise * 9.7)) * flame * (1.35 - rise * 0.53);
        sky += vec3(0.94, 0.19, 0.07) * plume * 0.78;
        sky += vec3(1.0, 0.72, 0.19) * smoothstep(0.20, 0.71, plume) * 1.18;
    }
    float ground = 0.36 + ridges(q.x * 7.0, uSeed + 2.0) * 0.34;
    sky = mix(sky, vec3(0.10, 0.042, 0.079), smoothstep(ground, ground + 0.023, q.y));
    return sky + vec3(1.0, 0.58, 0.25) * motes(p + vec2(-time * 0.063, time * 0.18), 40.0, time, 0.58) * 0.75;
}

vec3 drownedTemple(vec2 p, float time) {
    vec2 q = vec2(p.x, p.y * 2.46);
    float current = cloud(q * vec2(4.6, 6.0) + vec2(time * 0.13, uSeed * 0.15));
    float shafts = pow(0.5 + 0.5 * sin((q.x - q.y * 0.33 + current * 0.04) * 18.0 + time * 0.41), 5.0);
    vec3 sky = mix(vec3(0.047, 0.12, 0.20), vec3(0.21, 0.77, 0.63), clamp(0.48 - q.y * 0.54 + shafts * 0.20, 0.0, 1.0));
    vec2 hall = q - vec2(-0.08, 0.22);
    float arcade = abs(fract((hall.x + 0.19) / 0.38) - 0.5) * 0.38;
    float arch = length(vec2(arcade, min(hall.y, 0.0) * 0.73));
    float masonry = max(max(abs(hall.x) - 0.60, -hall.y - 0.48), 0.126 - arch);
    float block = cloud(hall * vec2(16.0, 11.0) + uSeed * 0.25);
    vec3 stone = mix(vec3(0.05, 0.15, 0.18), vec3(0.20, 0.43, 0.34), block);
    stone += vec3(0.38, 0.65, 0.48) * (exp(-abs(arch - 0.134) * 62.0) * 0.43 + shafts * 0.16);
    sky = mix(sky, stone, coverage(masonry));
    float silt = 0.42 + ridges(q.x * 8.1, uSeed + 14.0) * 0.24;
    sky = mix(sky, vec3(0.11, 0.25, 0.25) + current * 0.12, smoothstep(silt - 0.035, silt + 0.042, q.y));
    float swim = fract(time * 0.063 + 0.49) * 1.4 - 0.70;
    sky = mix(sky, vec3(0.046, 0.16, 0.19), fish(p, vec2(swim, -0.043), 1.0, time * 6.2) * 0.85);
    return sky + vec3(0.58, 0.90, 0.70) * motes(p - vec2(time * 0.017, 0.0), 45.0, time, 0.70) * 0.43;
}

vec3 abyssalBloom(vec2 p, float time) {
    float haze = cloud(p * vec2(6.4, 18.0) + vec2(uSeed * 0.10, -time * 0.027));
    vec3 sky = vec3(0.025, 0.038, 0.103) + vec3(0.08, 0.29, 0.42) * haze * haze * 0.71;
    for (int i = 0; i < 3; i++) {
        float layer = float(i);
        float beat = time * (0.73 + layer * 0.19) + layer * 1.75;
        vec2 center = vec2(-0.39 + layer * 0.35 + sin(beat * 0.37) * 0.052, -0.056 + 0.061 * sin(beat));
        vec2 q = (p - center) * (1.0 + abs(layer - 1.0) * 0.47);
        float bell = length(q / vec2(0.10 + sin(beat) * 0.012, 0.059));
        float dome = (1.0 - smoothstep(0.88, 1.03, bell)) * (1.0 - smoothstep(0.004, 0.026, q.y));
        vec3 glow = mix(vec3(0.39, 0.39, 1.0), vec3(0.18, 1.0, 0.91), layer * 0.5);
        sky += glow * (dome * (0.23 + exp(-abs(bell - 0.92) * 9.0) * 0.62) + exp(-length(q) * 16.0) * 0.28);
        float trailing = q.x - sin(q.y * 37.0 - beat) * q.y * 0.25;
        float threads = exp(-abs(sin((trailing + q.y * 0.07) * 132.0)) * 5.2);
        float spread = trailing * 22.0;
        float tail = smoothstep(0.005, 0.023, q.y) * exp(-max(q.y, 0.0) * 9.1 - spread * spread);
        sky += glow * threads * tail * 0.68;
    }
    return sky + vec3(0.34, 0.67, 1.0) * motes(p + vec2(time * 0.014, time * 0.023), 51.0, time, 0.61) * 0.57;
}

vec3 sandstoneArches(vec2 p, float time) {
    vec2 q = vec2(p.x, p.y * 2.49);
    vec3 sky = mix(vec3(0.20, 0.36, 0.57), vec3(1.0, 0.64, 0.32), clamp(q.y * 0.54 + 0.62, 0.0, 1.0));
    float dust = cloud(q * vec2(5.4, 8.6) + vec2(time * 0.14, uSeed));
    float farMesa = 0.16 + 0.17 * sin(q.x * 5.4) + ridges(q.x * 11.0, uSeed) * 0.12;
    sky = mix(sky, vec3(0.58, 0.26, 0.23), smoothstep(farMesa, farMesa + 0.025, q.y) * 0.80);
    vec2 stone = q - vec2(-0.19, 0.28);
    float arch = length(vec2(stone.x, min(stone.y, 0.0) * 0.92));
    float shape = max(arch - 0.41, 0.258 - arch);
    shape += ridges(stone.y * 13.0 + stone.x * 7.0, uSeed + 3.6) * 0.055;
    float strata = 0.5 + 0.5 * sin((q.y + q.x * 0.16 + dust * 0.063) * 75.0);
    vec3 wall = mix(vec3(0.37, 0.14, 0.14), vec3(0.87, 0.43, 0.22), strata * 0.63 + dust * 0.25);
    wall += vec3(0.41, 0.28, 0.13) * exp(-abs(arch - 0.267) * 36.0) * 0.76;
    sky = mix(sky, wall, coverage(shape));
    return mix(sky, vec3(0.96, 0.64, 0.38), smoothstep(0.21, 0.80, q.y + dust * 0.29) * 0.48);
}

vec3 basaltGorge(vec2 p, float time) {
    vec2 q = vec2(p.x, p.y * 2.42);
    float mist = cloud(q * vec2(5.1, 7.3) + vec2(uSeed * 0.11 - time * 0.091, time * 0.039));
    float opening = exp(-length((q - vec2(0.08, -0.21)) * vec2(2.6, 1.3)) * 1.7);
    vec3 view = mix(vec3(0.19, 0.27, 0.31), vec3(0.85, 0.79, 0.61), opening * (0.74 + mist * 0.26));
    for (int i = 0; i < 3; i++) {
        float layer = float(i);
        float width = 0.060 + layer * 0.033;
        float grid = (q.x + layer * 0.144 + 0.069 * noise(vec2(q.x * 4.6, layer))) / width;
        float face = fract(grid);
        float column = floor(grid);
        float height = hash(vec2(column + layer * 24.3, uSeed * 0.17));
        float bank = smoothstep(0.09, 0.60, abs(q.x - 0.08 + layer * 0.066));
        float top = 0.18 + layer * 0.115 - bank * (0.40 + layer * 0.23) - height * (0.13 + layer * 0.069);
        float cap = top + abs(face - 0.44) * width * 0.8;
        float wear = noise(vec2(column * 3.9 + face * 2.6, q.y * 18.3 - layer * 8.1));
        float wall = coverage(max((cap - q.y) * 0.41, (abs(face - 0.5) - 0.49) * width));
        float lit = 1.0 - smoothstep(0.49, 0.59, face);
        float joint = exp(-abs(fract((q.y - height * 0.38 + face * 0.012) * 8.7) - 0.5) * 28.0);
        vec3 stone = mix(vec3(0.064, 0.090, 0.11), vec3(0.30, 0.34, 0.33), lit * 0.73 + wear * 0.23);
        stone *= 1.0 - joint * (0.29 + wear * 0.39);
        stone += vec3(0.32, 0.25, 0.14) * exp(-abs(q.y - cap) * (24.0 - layer * 4.0)) * (0.63 + wear * 0.37);
        stone = mix(stone, vec3(0.49, 0.55, 0.53), (0.47 - layer * 0.15) * (0.65 + opening * 0.35));
        view = mix(view, stone, wall);
    }
    float drift = smoothstep(0.03, 0.55, q.y + (mist - 0.35) * 0.31);
    return mix(view, vec3(0.51, 0.57, 0.53), drift * (0.38 + mist * 0.29));
}

vec3 floatingIsles(vec2 p, float time) {
    vec2 q = vec2(p.x, p.y * 2.35);
    float mist = cloud(q * vec2(5.6, 7.1) - vec2(time * 0.10, 0.0));
    vec3 sky = mix(vec3(0.22, 0.48, 0.78), vec3(0.81, 0.88, 0.91), smoothstep(-0.48, 0.58, q.y));
    sky = mix(sky, vec3(0.96, 0.95, 0.80), smoothstep(0.31, 0.59, mist + q.y * 0.26) * 0.49);
    for (int i = 0; i < 3; i++) {
        float index = float(i);
        vec2 island = q - vec2(0.53 - index * 0.41, 0.14 - index * 0.095 + sin(time * 0.32 + index) * 0.028);
        island /= 0.56 + index * 0.20;
        float height = -0.048 + ridges(island.x * 14.0, uSeed + index * 7.1) * 0.098;
        float taper = abs(island.x + island.y * 0.23) + island.y * 0.87 - 0.25;
        float rock = coverage(max(height - island.y, taper));
        vec3 stone = mix(vec3(0.23, 0.25, 0.39), vec3(0.36, 0.56, 0.43), 1.0 - smoothstep(0.0, 0.12, island.y - height));
        sky = mix(sky, stone + mist * (0.25 - index * 0.063), rock);
        float spill = exp(-abs(island.x - 0.026 - island.y * 0.05) * 87.0) * smoothstep(-0.04, 0.015, island.y);
        sky = mix(sky, vec3(0.83, 0.94, 0.98), spill * (1.0 - smoothstep(0.39, 0.61, island.y)) * 0.78);
    }
    return sky;
}

vec3 thunderhead(vec2 p, float time) {
    vec2 q = turn(0.16) * p;
    float cloudMass = cloud(q * vec2(4.8, 12.0) - vec2(time * 0.18, uSeed * 0.13));
    float wisps = cloud(q * vec2(10.4, 22.0) - vec2(time * 0.38, 3.3));
    float pulse = pow(max(0.0, sin(time * 1.37 + uSeed * 0.43)), 25.0);
    float stormLight = exp(-length((q - vec2(-0.14, 0.02)) * vec2(1.6, 3.1)) * 2.1);
    vec3 sky = mix(vec3(0.05, 0.071, 0.17), vec3(0.33, 0.46, 0.65), cloudMass);
    sky += vec3(0.40, 0.60, 0.99) * stormLight * (0.31 + pulse * 0.47);
    sky *= 0.62 + 0.59 * wisps;
    float bolt = q.y - 0.045 - q.x * 0.31 - ridges(q.x * 27.0, uSeed + 4.2) * 0.10;
    float strand = exp(-abs(bolt) * 151.0) * exp(-abs(q.x + 0.11) * 3.9);
    float branch = q.y + 0.026 + (q.x + 0.22) * 0.39 - ridges(q.x * 34.0, uSeed + 2.7) * 0.046;
    strand += exp(-abs(branch) * 159.0) * smoothstep(-0.42, -0.29, q.x) * (1.0 - smoothstep(-0.11, 0.015, q.x)) * 0.55;
    return sky + vec3(0.67, 0.81, 1.0) * strand * (0.36 + pulse * 1.12);
}


vec3 worldAt(vec2 p, float time) {
    if (uKind == 0) {
        if (uVista == 1) return stellarNursery(p, time);
        if (uVista == 2) return spiralGalaxy(p, time);
        if (uVista == 3) return accretionDisc(p, time);
        return nebulaWorld(p, time);
    }
    if (uKind == 1) return darkWorld(p, time);
    if (uKind == 2) return fissureWorld(p, time);
    if (uKind == 3) {
        if (uVista == 1) return lavaLake(p, time);
        if (uVista == 2) return firestorm(p, time);
        return fireWorld(p, time);
    }
    if (uKind == 4) {
        if (uVista == 1) return drownedTemple(p, time);
        if (uVista == 2) return abyssalBloom(p, time);
        return waterWorld(p, time);
    }
    if (uKind == 5) {
        if (uVista == 1) return sandstoneArches(p, time);
        if (uVista == 2) return basaltGorge(p, time);
        return earthWorld(p, time);
    }
    if (uVista == 1) return floatingIsles(p, time);
    if (uVista == 2) return thunderhead(p, time);
    return airWorld(p, time);
}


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
`, c = "#version 300 es\n    in vec2 aPosition;\n    uniform vec2 uScreen;\n    uniform vec4 uPlacement; // center x/y, radius, rotation\n    out vec2 vPoint;\n    void main() {\n        vPoint = (aPosition - 0.5) * vec2(2.46, 1.35);\n        float c = cos(uPlacement.w), s = sin(uPlacement.w);\n        vec2 world = uPlacement.xy + mat2(c, s, -s, c) * vPoint * uPlacement.z;\n        vec2 ndc = world / uScreen;\n        gl_Position = vec4(ndc.x * 2.0 - 1.0, 1.0 - ndc.y * 2.0, 0.0, 1.0);\n    }\n", l = class {
	model;
	start;
	hold;
	close;
	uniforms;
	shader;
	mesh;
	constructor(i, o) {
		this.model = i, this.start = o, this.hold = 8.9 + Math.random() * 5.6, this.close = 1.05 + Math.random() * .58, this.uniforms = new r({
			uScreen: {
				value: /* @__PURE__ */ new Float32Array(2),
				type: "vec2<f32>"
			},
			uPlacement: {
				value: /* @__PURE__ */ new Float32Array(4),
				type: "vec4<f32>"
			},
			uLife: {
				value: /* @__PURE__ */ new Float32Array(4),
				type: "vec4<f32>"
			},
			uTime: {
				value: 0,
				type: "f32"
			},
			uPixel: {
				value: 0,
				type: "f32"
			},
			uSeed: {
				value: i.seed,
				type: "f32"
			},
			uKind: {
				value: i.kind,
				type: "i32"
			},
			uVista: {
				value: i.vista,
				type: "i32"
			}
		}), this.shader = new n({
			glProgram: e.from({
				vertex: c,
				fragment: s,
				name: "vn-void-breach"
			}),
			resources: { breach: this.uniforms }
		}), this.mesh = new t({
			geometry: a(),
			shader: this.shader
		});
	}
	update(e, t, n, r, a) {
		let o = a ? 2.5 : Math.max(0, (e - this.start) / 1e3), s = Math.max(0, (o - this.hold) / this.close);
		if (s >= 1) return !1;
		let { x: c, y: l, span: u, angle: d } = this.model, f = u * Math.min(n, t * .93), p = this.uniforms.uniforms;
		p.uScreen[0] = t, p.uScreen[1] = n, p.uPlacement.set([
			c * t,
			l * n,
			f,
			d
		]), p.uTime = o, p.uPixel = .83 / Math.max(1, f * r);
		let m = 1.05 * i(.045, .9, o) * (1 - .95 * i(.28, 1, s)), h = i(.2, 1.66, o) * (1 - i(.01, .79, s)), g = i(0, .14, o) * (1 - i(.69, 1, s)), _ = Math.exp(-((o - .19) ** 2) * 36);
		return p.uLife.set([
			m,
			h,
			g,
			_
		]), !0;
	}
	destroy() {
		this.mesh.geometry.destroy(!0), this.mesh.destroy(), this.shader.destroy();
	}
};
export { l as PixiCrack };
