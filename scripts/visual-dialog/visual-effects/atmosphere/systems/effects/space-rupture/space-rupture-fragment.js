import { ruptureGeometry } from './rupture-geometry.js';

export const spaceRuptureFragment = `#version 300 es
precision highp float;
in vec2 vPoint;
uniform vec2 uSize;
uniform float uTime;
uniform float uCut;
uniform float uOpen;
uniform float uImpact;
uniform vec2 uDimensions;
uniform int uVariant;
out vec4 outColor;

${ruptureGeometry}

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

float dust(vec2 p, float density, float time) {
    vec2 grid = p * density;
    vec2 cell = floor(grid);
    float seed = hash(cell);
    vec2 position = vec2(hash(cell + 3.1), hash(cell + 16.2)) * 0.75 + 0.125;
    vec2 d = (fract(grid) - position) / density;
    float size = mix(0.0005, 0.0020, seed * seed);
    float core = cover(length(d) - size);
    float haze = exp(-length(d) * 460.0) * 0.48;
    return step(0.53, seed) * (core + haze) * (0.53 + 0.47 * sin(time * (1.4 + seed) + seed * 34.0));
}

void drawMaw(inout vec4 scene, vec2 q, float x, float taper, vec2 edges, float inward, float interior, float visible) {
    const vec3 iris = vec3(0.43, 0.26, 0.71);
    const vec3 fuchsia = vec3(0.79, 0.46, 0.77);
    const vec3 cold = vec3(0.67, 0.76, 0.98);
    float skin = mist(q * vec2(13.0, 37.0) + vec2(-uTime * 0.19, uTime * 0.11));
    float shadow = bloom(inward + 0.009, 11.0) * taper;
    paint(scene, vec3(0.045, 0.020, 0.09), shadow * (0.58 + skin * 0.35) * visible);
    float bruising = bloom(inward + 0.028, 29.0) * taper * (1.0 - interior);
    paint(scene, iris, bruising * (0.17 + skin * 0.37) * visible);

    float depth = clamp((q.y - edges.x) / max(edges.y - edges.x, 0.001), 0.0, 1.0);
    vec2 tunnel = vec2(x * 0.63, (depth - 0.46) * 0.65);
    float distance = length(tunnel);
    float flow = mist(tunnel * vec2(10.0, 6.0) + vec2(uTime * 0.095, -uTime * 0.047));
    float current = sin(distance * 37.0 - uTime * 1.14 + flow * 5.2);
    float dimRing = pow(max(current, 0.0), 4.0) * smoothstep(0.048, 0.38, distance);
    vec3 hollow = vec3(0.013, 0.009, 0.027) + iris * (0.064 * dimRing + 0.032 * flow);
    hollow += cold * pow(flow, 4.0) * (0.052 + depth * 0.1);
    hollow += iris * (bloom(inward, 48.0) * 0.22 + bloom(depth - 0.88, 27.0) * 0.042);
    paint(scene, hollow, interior * visible);
    paint(scene, vec3(0.59, 0.50, 0.77), dust(q + vec2(uTime * 0.007, 0), 76.0, uTime) *
          interior * smoothstep(0.11, 0.38, distance) * 0.38 * visible);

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

vec2 crackStroke(vec2 p, vec2 a, vec2 b, vec2 widths, float strength) {
    vec2 span = b - a;
    float t = clamp(dot(p - a, span) / dot(span, span), 0.0, 1.0);
    float width = mix(widths.x, widths.y, t);
    vec2 delta = p - mix(a, b, t);
    vec2 normal = normalize(vec2(span.y, -span.x));
    float groove = cover(length(delta) - width);
    float glint = cover(length(delta - normal * width * 0.64) - width * 0.34);
    return vec2(groove, glint) * strength * mix(0.98, 0.71, t);
}

vec2 branchingCrack(vec2 p, float x, float side, float reach, float slant, float seed) {
    if (abs(p.x - x) > 0.19) return vec2(0.0);
    vec2 edges = ruptureEdges(x / ruptureSpan(1), 1, uOpen * uDimensions.y, uTime);
    vec2 root = vec2(x, (side < 0.0 ? edges.x : edges.y) - side * 0.002);
    vec2 q = p - root;
    if (q.y * side < -0.005 || q.y * side > reach * 1.12) return vec2(0.0);
    float jitter = hash(vec2(seed, 13.9));
    vec2 a = vec2(slant * 0.013, side * reach * 0.15);
    vec2 b = a + vec2(slant * 0.043, side * reach * 0.10);
    vec2 c = b + vec2(-slant * (0.011 + jitter * 0.020), side * reach * 0.24);
    vec2 d = c + vec2(slant * 0.031, side * reach * 0.13);
    vec2 e = d + vec2(slant * 0.020, side * reach * 0.18);
    vec2 tip = e + vec2(slant * 0.034, side * reach * 0.20);
    vec2 split = max(crackStroke(q, vec2(0.0), a, vec2(0.0024, 0.0017), 0.93),
        crackStroke(q, a, b, vec2(0.0017, 0.0015), 0.82));
    split = max(split, crackStroke(q, b, c, vec2(0.0015, 0.0012), 0.78));
    split = max(split, crackStroke(q, c, d, vec2(0.0012, 0.00085), 0.65));
    split = max(split, crackStroke(q, d, e, vec2(0.00085, 0.00052), 0.48));
    split = max(split, crackStroke(q, e, tip, vec2(0.00052, 0.00006), 0.26));
    vec2 fork = b + vec2(slant * 0.035, side * reach * (0.20 + jitter * 0.09));
    vec2 forkEnd = fork + vec2(slant * 0.041, side * reach * 0.12);
    split = max(split, crackStroke(q, b, fork, vec2(0.0011, 0.00058), 0.56));
    split = max(split, crackStroke(q, fork, forkEnd, vec2(0.00058, 0.00009), 0.33));
    vec2 hairline = c + vec2(-slant * 0.020, side * reach * 0.15);
    return max(split, crackStroke(q, c, hairline, vec2(0.00076, 0.00006), 0.42));
}

float shardEdge(vec2 p, vec2 a, vec2 b) {
    vec2 line = b - a;
    return (line.y * (p.x - a.x) - line.x * (p.y - a.y)) / length(line);
}

void glassShard(inout vec4 scene, vec2 delta, float size, float spin, float tilt, float seed, float alpha) {
    if (dot(delta, delta) > size * size * 1.36) return;
    // Foreshortening and a moving reflection let each fragment turn independently.
    float faceWidth = mix(0.23, 1.0, abs(cos(tilt)));
    vec2 p = turn(spin) * delta / size;
    p.x /= faceWidth;
    float offset = hash(vec2(seed, 8.7));
    vec2 a = vec2(mix(-0.33, 0.07, offset), -1.0);
    vec2 b = vec2(mix(0.27, 0.51, seed), -0.58 - offset * 0.18);
    vec2 c = vec2(0.63, mix(-0.15, 0.23, seed));
    vec2 d = vec2(mix(0.21, 0.36, offset), 0.70 + seed * 0.09);
    vec2 e = vec2(-0.32, mix(0.79, 0.91, offset));
    vec2 f = vec2(-0.53, mix(-0.36, 0.25, seed));
    float cut = max(max(shardEdge(p, a, b), shardEdge(p, b, c)), shardEdge(p, c, d));
    cut = max(cut, max(max(shardEdge(p, d, e), shardEdge(p, e, f)), shardEdge(p, f, a)));
    cut = max(cut, dot(p, vec2(-0.73, 0.68)) - (0.68 + seed * 0.12));
    float distance = cut * size * faceWidth;
    if (distance > pixelSize * 2.0) return;

    vec2 crease = vec2(0.09 + offset * 0.16, 0.04 - seed * 0.20);
    float panel = smoothstep(-0.035, 0.035, shardEdge(p, a, crease));
    float bevel = smoothstep(-size * 0.075 * faceWidth, -pixelSize * 0.22, distance);
    float light = 0.5 + 0.5 * cos(tilt * 2.0 + spin + seed * 5.0);
    float stripe = bloom(dot(p, vec2(0.76, -0.65)) - 0.58 * sin(tilt + seed), 4.3);
    float grain = noise(p * vec2(5.5, 8.0) + seed * 14.0);
    vec3 tint = mix(vec3(0.094, 0.16, 0.22), vec3(0.31, 0.56, 0.67), 0.24 + panel * 0.39 + grain * 0.15);
    vec3 iridescence = mix(vec3(0.48, 0.81, 0.95), vec3(0.90, 0.63, 0.47), smoothstep(0.51, 0.94, seed + p.y * 0.24));
    float edgeLight = bevel * (0.24 + 0.76 * smoothstep(-0.68, 0.76, p.y * sin(spin) - p.x * cos(spin)));
    float mask = cover(distance) * alpha;
    paint(scene, tint, mask * (0.49 + panel * 0.13 + bevel * 0.23));
    paint(scene, iridescence, mask * (stripe * (0.17 + light * 0.48) + edgeLight * 0.69));
    float seam = min(segment(p, a, crease), segment(p, crease, d));
    float cracks = hair(seam * size * faceWidth, 0.00027) * (0.31 + light * 0.29);
    paint(scene, vec3(0.82, 0.95, 1.0), (cracks + hair(distance, 0.00035) * edgeLight * light * 0.94) * mask);
}

void fractureDetails(inout vec4 scene, vec2 q, float interior, float visible) {
    if (uOpen <= 0.001) return;
    vec2 cracks = max(branchingCrack(q, -0.46, -1.0, 0.092, -0.74, 2.4),
        branchingCrack(q, -0.30, 1.0, 0.128, -0.80, 8.1));
    cracks = max(cracks, branchingCrack(q, -0.10, -1.0, 0.141, 0.71, 1.8));
    cracks = max(cracks, branchingCrack(q, 0.14, 1.0, 0.103, 0.58, 21.1));
    cracks = max(cracks, branchingCrack(q, 0.29, -1.0, 0.121, 0.63, 11.3));
    cracks = max(cracks, branchingCrack(q, 0.48, 1.0, 0.068, 0.55, 16.5));
    float strength = visible * uOpen * (1.0 - interior);
    paint(scene, vec3(0.015, 0.026, 0.046), cracks.x * strength * 0.94);
    paint(scene, vec3(0.59, 0.77, 0.90), cracks.y * strength * 0.63);

    vec2 scale = ruptureScale(uSize, 1, uDimensions.x);
    vec2 screenScale = scale / scale.y;
    for (int i = 0; i < 8; i++) {
        float index = float(i);
        float seed = hash(vec2(index, 4.7));
        float side = i % 2 == 0 ? -1.0 : 1.0;
        float x = mix(-0.48, 0.48, (index + seed * 0.72) / 7.72);
        float size = (0.008 + seed * seed * 0.025) * uOpen;
        if (abs(q.x - x) * screenScale.x > 0.027 + size * 1.17) continue;
        vec2 edges = ruptureEdges(x / ruptureSpan(1), 1, uOpen * uDimensions.y, uTime);
        vec2 anchor = vec2(x, side < 0.0 ? edges.x : edges.y);
        anchor.x += sin(uTime * 0.67 + index * 2.4) * (0.008 + seed * 0.019) / screenScale.x;
        anchor.y += side * uOpen * (0.026 + 0.081 * seed) + sin(uTime * 0.83 + index * 1.9) * 0.013;
        float spin = uTime * (0.28 + seed * 0.57) * side + index * 2.31;
        glassShard(scene, (q - anchor) * screenScale, size, spin, uTime * (0.64 + seed * 0.32) + index * 1.83, seed,
            uOpen * visible * (1.0 - interior * 0.89) * (0.65 + seed * 0.28));
    }
}

void drawFracture(inout vec4 scene, vec2 q, float x, float taper, float inward, float interior, float visible) {
    const vec3 ice = vec3(0.53, 0.75, 1.0);
    float grain = mist(q * vec2(24.0, 43.0) + uTime * 0.13);
    float distance = abs(inward);
    float rift = bloom(inward + 0.009, 35.0) * taper;
    paint(scene, vec3(0.038, 0.060, 0.123), rift * 0.44 * visible);
    vec3 interiorColor = mix(vec3(0.015, 0.020, 0.044), vec3(0.11, 0.16, 0.29), grain * grain);
    paint(scene, interiorColor, interior * visible);
    fractureDetails(scene, q, interior, visible);
    float light = smoothstep(0.37, 0.79, noise(vec2(x * 24.0, -uTime * 0.65)));
    paint(scene, ice, exp(-distance * 73.0) * (0.32 + light * 0.51) * visible);
    paint(scene, vec3(0.88, 0.98, 1.0), hair(distance, 0.00115) * visible * (0.60 + light * 0.36));
}

float mountain(float x, float scale, float seed) {
    float t = x * scale;
    float peak = pow(max(0.0, 1.0 - abs(fract(t) * 2.0 - 1.0)), 2.1);
    return peak * mix(0.20, 0.76, hash(vec2(floor(t), seed))) + ridges(t * 3.8, seed + 10.0) * 0.12;
}

vec3 jadeVista(vec2 q, float x, vec2 edges) {
    float y = clamp((q.y - edges.x) / max(edges.y - edges.x, 0.002), 0.0, 1.0);
    float p = x * 0.85 - 0.025 * sin(uTime * 0.22);
    float sea = mist(vec2(x * 6.0 + uTime * 0.064, y * 4.8));
    vec3 air = mix(vec3(0.34, 0.64, 0.62), vec3(1.0, 0.83, 0.53), smoothstep(0.04, 0.79, y));
    vec2 solar = vec2((x + 0.17) * 3.0, y - 0.37);
    air = mix(air, vec3(1.0, 0.93, 0.70), exp(-length(solar) * 3.9) * 0.73);
    air = mix(air, vec3(1.0, 0.96, 0.76), 1.0 - smoothstep(0.112, 0.132, length(solar)));
    for (int layer = 0; layer < 3; layer++) {
        float d = float(layer);
        float profile = 0.74 + 0.10 * d - mountain(p + 0.12 * d, 4.2 + d * 1.12, 6.1 + d * 18.3) * (0.49 + 0.13 * d);
        float stria = noise(vec2((p + y * 0.036) * 152.0, y * 2.8 + d));
        vec3 rock = mix(vec3(0.22, 0.50, 0.49), vec3(0.071, 0.21, 0.23), d * 0.42);
        rock = mix(rock, vec3(0.66, 0.77, 0.59), stria * 0.27);
        air = mix(air, rock, smoothstep(profile - 0.017, profile + 0.021, y) * (0.68 + d * 0.12));
    }
    float haze = bloom(y - 0.68 - sea * 0.19, 16.0) * (0.31 + sea * 0.61);
    return mix(air, vec3(0.88, 0.92, 0.74), haze * 0.67);
}

void jadeSeal(inout vec4 scene, vec2 q, float visible) {
    vec2 p = turn(0.18) * (q - vec2(-0.01, -0.012));
    p.y *= 1.75;
    float radius = length(p);
    float azimuth = atan(p.y + 0.00001, p.x);
    float loop = 0.378 + 0.006 * sin(azimuth * 5.0 + uTime * 0.34);
    float arc = smoothstep(-0.28, 0.52, cos(azimuth * 3.0 + 0.9 + uTime * 0.23));
    float broken = smoothstep(0.38, 0.48, abs(sin(azimuth)));
    float stroke = hair(radius - loop, 0.0010) * arc + hair(radius - 0.414, 0.00066) * broken * 0.56;
    float slot = (azimuth + uTime * 0.027) * 18.0 / TAU;
    float runeX = fract(slot + 0.5) - 0.5;
    float runeY = radius - 0.396;
    vec2 rune = vec2(runeX * 0.14, runeY);
    float etch = segment(rune, vec2(0.0, -0.011), vec2(0.0, 0.009));
    etch = min(etch, segment(rune, vec2(-0.006, 0.003), vec2(0.005, 0.003)));
    etch = min(etch, segment(rune, vec2(-0.006, 0.003), vec2(-0.003, -0.006)));
    float runes = hair(etch, 0.00067) * broken;
    float vapor = bloom(radius - loop, 93.0) * arc * broken * 0.19;
    paint(scene, vec3(0.37, 0.86, 0.72), (stroke * (0.65 + broken * 0.21) + vapor) * visible * uOpen);
    paint(scene, vec3(1.0, 0.78, 0.38), runes * visible * uOpen * 0.89);
}

void drawJade(inout vec4 scene, vec2 q, float x, float taper, vec2 edges, float inward, float interior, float visible) {
    const vec3 amber = vec3(0.98, 0.69, 0.28);
    const vec3 jade = vec3(0.27, 0.81, 0.68);
    float drift = mist(q * vec2(12.0, 22.0) + vec2(-uTime * 0.26, uTime * 0.15));
    float shelf = bloom(inward + 0.029, 24.0) * taper * (1.0 - interior);
    paint(scene, vec3(0.044, 0.22, 0.23), shelf * 0.58 * visible);
    paint(scene, jade, shelf * (0.12 + drift * 0.54) * visible);
    jadeSeal(scene, q, visible);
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

    vec3 sparkColor = uVariant == 0 ? vec3(0.89, 0.70, 0.96) : uVariant == 1 ? vec3(0.98, 0.76, 0.53) : vec3(1.0, 0.82, 0.42);
    float flecks = dust(q + vec2(-uTime * 0.026, uTime * 0.041), 42.0, uTime);
    flecks += dust(q * 1.47 + vec2(uTime * 0.014, -uTime * 0.019), 39.0, uTime + 0.65) * 0.53;
    paint(scene, sparkColor, flecks * exp(-length(q * vec2(1.3, 2.8)) * 3.6) * uOpen * (1.0 - inside * 0.90));
    vec2 tip = q - vec2(lead * span, ruptureTrace(lead, uVariant));
    float flare = exp(-abs(tip.x) * 30.0 - abs(tip.y) * 147.0) + exp(-length(tip) * 48.0);
    paint(scene, sparkColor, flare * (1.0 - uCut) * smoothstep(0.0, 0.10, uCut) * (0.52 + uImpact * 0.48));
    outColor = scene * (1.0 - smoothstep(fadeEdge, fadeEdge + 0.12, abs(q.y)));
}
`;
