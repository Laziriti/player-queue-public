import { t as e } from "./shader-noise-DYzmbQDo.js";
import { Mesh as t, Shader as n } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
import { r } from "./math-gmytRFiT.js";
import { t as i } from "./pixi-scene-surface-C9_vYGQl.js";
import { n as a, r as o } from "./pixi-background-quad-D86OKwCD.js";
import { n as s } from "./scene-intro-DsShXq6H.js";
// scripts/visual-dialog/visual-effects/atmosphere/systems/effects/cosmic-void-eye-shader.ts
var c = "\n    vec3 voidIris(vec2 lens, float r, float spark) {\n        vec2 ray = lens / max(0.001, r);\n        vec2 curled = rotation(ray, 0.19 * sin(r * 7.0) + 0.045 * uTime);\n        float swell = cloud(curled * 8.2 + vec2(5.1, -3.5) * r);\n        float fibers = noise(curled * 28.5 + vec2(r * 7.4, -r * 4.0) + swell * 2.1);\n        float threads = noise(rotation(curled, -0.074 * uTime) * 62.0 + vec2(11.4, 8.0) * r);\n        float weave = 0.42 * swell + 0.38 * fibers + 0.20 * threads;\n        float pupil = 0.455 + 0.026 * sin(uTime * 0.71);\n        float luminous = smoothstep(pupil, pupil + 0.12, r) * (1.0 - smoothstep(0.77, 1.06, r));\n        float knots = pow(max(0.0, weave * 1.15), 2.35);\n        vec3 tone = mix(vec3(0.13, 0.24, 0.74), vec3(0.39, 0.90, 0.87), smoothstep(0.30, 0.74, swell));\n        vec3 light = tone * luminous * (0.32 + 1.75 * knots);\n        light += vec3(0.64, 0.92, 1.0) * luminous * pow(fibers, 4.0) * (0.84 + 0.55 * spark);\n\n        // Light catches on a torn inner corona surrounding the circular void.\n        float inner = r - pupil - 0.067 - 0.061 * (swell - 0.45);\n        light += vec3(0.71, 0.98, 0.99) * line(inner, 0.032 + 0.012 * fibers) * (0.22 + 1.09 * knots);\n        light += tone * line(inner, 0.12) * 0.23;\n        float edge = r - 0.925 - (swell - 0.5) * 0.15;\n        light += mix(vec3(0.34, 0.26, 0.89), vec3(0.52, 0.93, 0.98), fibers) * line(edge, 0.024) * weave * 0.73;\n        light += vec3(0.64, 0.89, 1.0) * glints(lens * 18.0) * (0.29 + 0.65 * luminous);\n        return light * smoothstep(pupil - 0.009, pupil + 0.008, r);\n    }\n\n    void main() {\n        float scale = min(uSize.x * 0.385, uSize.y * 0.72);\n        vec2 p = (vPoint - uSize * vec2(0.50, 0.333)) / scale;\n        if (abs(p.x) > 1.43 || p.y < -0.88 || p.y > 1.05 || uReveal < 0.001) discard;\n        float aa = 1.1 / scale;\n        float t = uTime;\n        float arch = pow(max(0.0, 1.0 - p.x * p.x), 0.83);\n        float seam = 0.020 * sin(p.x * 2.9) - 0.028 * p.x;\n        float top = seam - arch * uOpen * (0.350 + 0.022 * p.x);\n        float bottom = seam + arch * uOpen * (0.295 - 0.018 * p.x);\n        float opening = max(abs(p.x) - 1.0, max(top - p.y, p.y - bottom));\n        float aperture = (1.0 - smoothstep(-aa, aa, opening)) * smoothstep(0.025, 0.18, uOpen);\n\n        vec2 fieldPoint = p * vec2(0.88, 1.36);\n        float field = length(fieldPoint);\n        vec2 ray = fieldPoint / max(0.001, field);\n        float mist = cloud(p * vec2(5.7, 8.4) - vec2(t * 0.08, t * 0.058));\n        float power = 0.14 + 0.43 * line(t - 1.92, 0.35) + 0.25 * line(mod(t + 4.4, 8.6) - 0.70, 0.31);\n        float veil = 1.0 - smoothstep(0.40, 1.24, field + (mist - 0.52) * 0.29);\n        float waveTime = t < 3.0 ? t - 1.67 : mod(t + 4.4, 8.6) - 0.64;\n        float wave = line(field - 0.25 - 0.65 * waveTime, 0.036 + 0.044 * field)\n            * smoothstep(0.0, 0.18, waveTime) * (1.0 - smoothstep(0.53, 1.44, waveTime));\n\n        // Broken radial shafts visible in the haze, with a pulse that travels along them.\n        vec2 shafts = rotation(ray, 0.18 * field + (mist - 0.5) * 0.17);\n        float ribs = noise(shafts * 25.0 + 3.5);\n        float streaks = pow(ribs, 6.5) * (0.29 + 0.71 * mist);\n        float beams = streaks * (1.0 - smoothstep(0.61, 1.29, field)) * smoothstep(0.22, 0.53, field);\n        float haze = veil * (0.041 + 0.12 * mist);\n        vec3 emitted = vec3(0.23, 0.31, 0.71) * (haze + beams * (0.20 + 1.9 * wave + power));\n        emitted += vec3(0.35, 0.83, 0.96) * wave * (0.06 + 0.24 * mist) * (1.0 - smoothstep(0.7, 1.21, field));\n        emitted += vec3(0.45, 0.67, 1.0) * glints(p * 21.0 + vec2(0.14 * t, -0.17 * t)) * veil * 0.37;\n\n        // The thin upper and lower arcs define a gaze without solid eyelids.\n        float tip = max(0.0, 1.0 - abs(p.x));\n        float arcNoise = cloud(vec2(p.x * 14.1 + t * 0.21, p.y * 10.0 + 3.4));\n        float fringe = (arcNoise - 0.5) * (0.026 + 0.012 * abs(p.x));\n        float threads = line(p.y - top - fringe, 0.004 + aa)\n            * (0.17 + 0.88 * pow(arcNoise, 1.9));\n        threads += line(p.y - bottom + fringe * 0.9, 0.004 + aa)\n            * (0.07 + 0.72 * pow(1.0 - arcNoise, 2.4));\n        float echo = line(p.y - top + arch * 0.044 - fringe * 2.0, 0.011)\n            * smoothstep(0.37, 0.73, arcNoise);\n        float brokenRim = line(opening, 0.014)\n            * (0.09 + 0.30 * smoothstep(0.43, 0.74, arcNoise)) * smoothstep(0.22, 0.52, abs(p.x));\n        float arcGlow = tip * (threads + 0.55 * echo + brokenRim) * (0.98 + power);\n        emitted += mix(vec3(0.31, 0.30, 0.91), vec3(0.42, 0.91, 0.96), arcNoise) * arcGlow;\n\n        vec3 eye = vec3(0.004, 0.007, 0.021);\n        if (aperture > 0.001) {\n            vec2 lens = (p - uGaze) / vec2(0.302, 0.306);\n            float r = length(lens);\n            float blueVeil = mist * line(length(p * vec2(0.82, 1.95)), 0.83);\n            eye += vec3(0.041, 0.074, 0.18) * blueVeil;\n            if (r < 1.15) {\n                eye = mix(eye, vec3(0.002, 0.003, 0.012), 1.0 - smoothstep(0.86, 1.10, r));\n                eye += voidIris(lens, r, power) * (1.0 - smoothstep(0.97, 1.15, r));\n            }\n            eye *= 0.55 + 0.45 * smoothstep(0.0, 0.044, -opening);\n        }\n\n        float alpha = mix(veil * (0.41 + 0.47 * mist), 0.985, aperture);\n        alpha = max(alpha, max(emitted.r, max(emitted.g, emitted.b)));\n        vec3 rgb = eye * aperture + emitted * (1.0 - 0.40 * aperture);\n        alpha = min(alpha, 1.0);\n        color = vec4(min(rgb, vec3(alpha)), alpha) * uReveal;\n    }\n", l = "\n    vec2 jaw(float x) {\n        float arc = pow(max(0.0, 1.0 - x * x), 0.65);\n        float seam = -0.034 * sin(x * 4.4) + 0.028 * x;\n        float opening = 0.025 + 0.975 * uOpen;\n        return seam + opening * arc * vec2(-0.31 - 0.035 * sin(4.0 * x + 1.0), 0.47 + 0.028 * sin(5.2 * x));\n    }\n\n    vec3 teeth(vec3 behind, vec2 p, float direction, float depth, float aa) {\n        float pitch = mix(0.164, 0.129, depth);\n        float offset = mix(0.039, -0.008, depth) + 0.028 * direction;\n        float nearest = floor((p.x - offset) / pitch + 0.5);\n        for (int n = -1; n <= 1; n++) {\n            float id = nearest + float(n);\n            float seed = hash(vec2(id + 21.6, direction * 7.0 + depth * 5.7));\n            float chip = hash(vec2(id + 3.7, direction * 5.4 + depth));\n            float x = pitch * id + offset + (seed - 0.5) * pitch * 0.30;\n            if (abs(x) >= 0.94) continue;\n            vec2 edges = jaw(x);\n            float gum = direction > 0.0 ? edges.x : edges.y;\n            float fang = 0.0;\n            if (depth < 0.5) {\n                float anchor = direction > 0.0 ? 0.53 : 0.65;\n                fang = 1.0 - smoothstep(0.04, 0.13, abs(abs(x) - anchor));\n            }\n            float root = gum + direction * mix(-0.019, 0.11 + chip * 0.024, depth);\n            float length = (0.10 + 0.095 * seed + 0.20 * fang) * (0.86 + 0.14 * (1.0 - abs(x))) * mix(1.0, 0.70, depth);\n            float t = direction * (p.y - root) / length;\n            if (t < -0.08 || t >= 1.02) continue;\n            float h = clamp(t, 0.0, 1.0);\n            float lean = -sign(x) * (0.012 + 0.058 * fang) + (chip - 0.5) * 0.050;\n            float toothX = x + lean * h * (0.33 + h);\n            float width = pitch * (0.28 + 0.18 * seed + 0.10 * fang) * pow(max(0.0, 1.0 - h), 0.68 - 0.13 * fang);\n            float cross = (p.x - toothX) / max(width, 0.0001);\n            float tooth = 1.0 - smoothstep(width - aa, width + aa, abs(p.x - toothX));\n            tooth *= smoothstep(-0.08, 0.02, t) * (1.0 - smoothstep(0.975, 1.02, t));\n            if (tooth < 0.002) continue;\n\n            // Rounded enamel, a darker cutting edge and a recessed root.\n            float roundness = sqrt(max(0.0, 1.0 - cross * cross));\n            float enamel = noise(vec2(cross * 8.5 + seed * 31.0, h * 3.0));\n            float striation = noise(vec2(cross * 27.0 + chip * 11.0, h * 3.2 + 8.0));\n            float shade = (0.45 + 0.46 * roundness - 0.15 * cross) * (0.78 + 0.22 * enamel + 0.13 * striation);\n            float rootShadow = smoothstep(0.03, 0.39, h + 0.029 * enamel);\n            vec3 bone = mix(vec3(0.19, 0.080, 0.077), vec3(0.92, 0.79, 0.66), rootShadow);\n            bone *= shade * mix(0.88, 1.06, seed) * (direction > 0.0 ? 1.0 : 0.83);\n            bone += vec3(0.69, 0.79, 1.0) * line(cross + 0.33 + 0.16 * h, 0.105) * rootShadow * (0.10 + 0.19 * enamel);\n            bone = mix(bone, bone * vec3(0.42, 0.34, 0.50), depth);\n            behind = mix(behind, bone, tooth);\n        }\n        return behind;\n    }\n\n    void main() {\n        float scale = min(0.387 * uSize.x, 0.72 * uSize.y);\n        vec2 p = rotation((vPoint - uSize * vec2(0.50, 0.354)) / scale, 0.090);\n        if (abs(p.x) > 1.35 || p.y < -0.83 || p.y > 1.02 || uReveal < 0.001) discard;\n        float aa = 1.06 / scale;\n        vec2 edges = jaw(p.x);\n        float lipDistance = max(edges.x - p.y, p.y - edges.y);\n        float edge = max(abs(p.x) - 1.0, lipDistance);\n        float aperture = 1.0 - smoothstep(-aa, aa, edge);\n        float seam = mix(edges.x, edges.y, 0.48);\n        float top = step(p.y, seam);\n        float rock = cloud(p * vec2(6.2, 9.7));\n        float grain = noise(p * vec2(74.0, 103.0));\n        float bodyDistance = length((p - vec2(0.0, 0.058)) * vec2(0.86, 1.33));\n        float body = 1.0 - smoothstep(0.49, 1.08, bodyDistance + (rock - 0.46) * 0.34);\n\n        // The jaw keeps its thickness while opening. The ridges run continuously into the corners.\n        float folded = lipDistance + (rock - 0.47) * (0.04 + 0.12 * smoothstep(0.02, 0.38, lipDistance));\n        float creases = noise(p * vec2(19.0, 34.0) + rock * 5.0);\n        float folds = line(folded - 0.032, 0.014) + 0.72 * line(folded - 0.078, 0.022)\n            + 0.38 * line(folded - 0.145, 0.026) + 0.26 * line(folded - 0.249, 0.046);\n        float corners = smoothstep(0.40, 0.99, abs(p.x));\n        float lip = line(lipDistance - 0.008, 0.021) * (0.54 + 0.68 * rock) * (1.0 - 0.52 * corners);\n        float bevel = line(folded - 0.055, 0.007) * smoothstep(0.47, 0.75, creases) * (1.0 - 0.4 * corners);\n        float weakLight = 0.84 + 0.16 * sin(uTime * 1.33 + p.x * 3.6);\n        vec3 skin = vec3(0.028, 0.011, 0.037) * (0.63 + 0.95 * rock + 0.23 * grain);\n        skin += mix(vec3(0.22, 0.062, 0.12), vec3(0.13, 0.065, 0.155), top) * folds * (0.42 + 0.86 * rock) * weakLight;\n        skin += vec3(0.19, 0.057, 0.090) * lip + vec3(0.34, 0.27, 0.42) * bevel * 0.54;\n        skin += vec3(0.09, 0.065, 0.16) * pow(max(0.0, sin(folded * 98.0 + rock * 5.7)), 5.0) * body * 0.43;\n\n        vec3 cavity = vec3(0.0);\n        if (aperture > 0.001) {\n            float throat = length((p - vec2(0.105, 0.065)) * vec2(1.0, 1.92));\n            float walls = smoothstep(0.30, 0.91, throat);\n            float grooves = line(fract(throat * 6.0 + rock * 0.23) - 0.43, 0.23);\n            float gums = line(lipDistance + 0.028, 0.052);\n            cavity = vec3(0.008, 0.003, 0.012);\n            cavity += vec3(0.20, 0.045, 0.071) * walls * (0.20 + 0.60 * rock + 0.54 * grooves);\n            cavity += vec3(0.28, 0.064, 0.091) * gums * (0.31 + 0.62 * creases);\n            cavity = teeth(cavity, p, -1.0, 1.0, aa);\n            cavity = teeth(cavity, p, 1.0, 1.0, aa);\n            cavity = teeth(cavity, p, -1.0, 0.0, aa);\n            cavity = teeth(cavity, p, 1.0, 0.0, aa);\n            cavity *= 0.59 + 0.41 * smoothstep(0.0, 0.041, -edge);\n        }\n        float skinAlpha = body * (0.70 + 0.24 * line(lipDistance, 0.28));\n        float alpha = mix(skinAlpha, 1.0, aperture);\n        color = vec4(min(mix(skin * skinAlpha, cavity, aperture), vec3(alpha)), alpha) * uReveal;\n    }\n", u = "\n    float shard(float x, float index) {\n        float cell = x * 3.75 + index * 0.37;\n        float seed = hash(vec2(floor(cell), index));\n        float local = fract(cell) - mix(0.28, 0.72, seed);\n        float peak = max(0.0, 1.0 - abs(local) / (0.19 + 0.12 * seed));\n        return pow(peak, 1.45) * (0.022 + 0.11 * seed * seed);\n    }\n\n    // Each contour is a fractured opening in a different plane down the throat.\n    vec3 cleft(vec2 p, float index, float opening) {\n        float x = p.x;\n        float span = pow(max(0.0, 1.0 - x * x), 0.72);\n        float seam = 0.052 * sin(x * 5.3 + index * 0.59) - x * 0.083;\n        float stone = noise(vec2(x * 9.1 + 7.2 * index, 11.7));\n        float chip = noise(vec2(x * 25.6 - 3.0 * index, -6.3));\n        float jag = 0.12 * stone + 0.067 * chip;\n        float top = seam - span * opening * (0.44 - jag - shard(x, index + 11.0));\n        float bottom = seam + span * opening * (0.49 - 0.87 * jag - shard(-x, index + 29.0));\n        float vertical = max(top - p.y, p.y - bottom);\n        return vec3(max(abs(x) - 1.0, vertical), vertical, span);\n    }\n\n    void main() {\n        float scale = min(0.395 * uSize.x, 0.72 * uSize.y);\n        vec2 p = rotation((vPoint - uSize * vec2(0.50, 0.361)) / scale, -0.065);\n        if (abs(p.x) > 1.38 || p.y < -0.89 || p.y > 1.13 || uReveal < 0.001) discard;\n        float aa = 1.10 / scale;\n        float t = uTime;\n        float opening = 0.13 + 0.87 * uOpen;\n        vec3 outer = cleft(p, 0.0, opening);\n        float aperture = 1.0 - smoothstep(-aa, aa, outer.x);\n        float haze = cloud(p * vec2(5.1, 8.25) + vec2(t * 0.10, -t * 0.076));\n        float field = length((p - vec2(0.015, 0.041)) * vec2(0.84, 1.13));\n        float veil = 1.0 - smoothstep(0.56, 1.09, field + (haze - 0.5) * 0.31);\n        vec3 exterior = vec3(0.039, 0.015, 0.083) * veil * (0.31 + haze * 0.75);\n        float facets = noise(p * vec2(13.0, 16.0) + haze * 3.2);\n        float bevel = line(outer.y - (0.019 + 0.106 * haze), 0.026 + 0.14 * facets);\n        exterior += mix(vec3(0.13, 0.037, 0.27), vec3(0.29, 0.10, 0.45), haze) * bevel * veil * outer.z * 0.78;\n        float branching = pow(max(0.0, cos((outer.y + haze * 0.39) * 38.0)), 8.0);\n        exterior += vec3(0.31, 0.096, 0.57) * branching * veil * smoothstep(0.48, 0.80, haze) * 0.93;\n\n        vec3 inside = vec3(0.006, 0.003, 0.018);\n        float hollow = 0.0;\n        if (aperture > 0.001) {\n            vec2 throat = p - vec2(0.13, -0.011);\n            float bore = max(0.001, length(throat * vec2(0.92, 1.25)));\n            float angle = atan(throat.y, throat.x + 0.0001);\n            float current = cloud(p * vec2(9.1, 10.3) + vec2(0.5, -t * 0.39));\n            float veins = pow(max(0.0, sin(25.0 * angle + 6.3 * current)), 4.0);\n            inside += vec3(0.091, 0.021, 0.179) * (0.17 + 0.65 * current + 0.32 * veins) * smoothstep(0.11, 0.70, bore);\n            for (int i = 1; i <= 5; i++) {\n                float depth = float(i);\n                float plane = pow(0.715, depth);\n                vec2 center = (1.0 - plane) * vec2(0.25, 0.047 + 0.042 * sin(t * 0.58 + depth * 0.7));\n                vec2 q = rotation((p - center) / plane, depth * 0.071);\n                vec3 rift = cleft(q, depth, opening);\n                float near = 1.0 - smoothstep(-aa / plane, 0.029, rift.x);\n                float flare = line(fract(depth * 0.23 + t * 0.26) - 0.38, 0.17);\n                float roof = line(rift.x, 0.010 + aa / plane) + 0.59 * line(rift.x - 0.013, 0.043);\n                float weight = pow(0.86, depth);\n                vec3 glow = mix(vec3(0.42, 0.13, 0.73), vec3(0.89, 0.65, 1.0), current);\n                inside *= 1.0 - near * 0.54;\n                inside += roof * rift.z * glow * weight * (0.34 + 0.49 * flare + 0.24 * current);\n                hollow = max(hollow, near * weight);\n            }\n            float lanes = (angle + 3.14159265) * 10.185916;\n            float seed = hash(vec2(floor(lanes), 21.8));\n            float slide = fract((0.34 + 0.21 * seed) * t + seed * 24.0);\n            float trail = line(bore - mix(1.03, 0.12, slide), 0.018 + 0.034 * seed)\n                * line(fract(lanes) - mix(0.26, 0.74, seed), 0.058 + 0.04 * seed);\n            float dust = glints(p * 31.0 + vec2(-t * 0.36, t * 0.096));\n            inside += vec3(0.78, 0.54, 1.0) * (dust * (0.22 + 0.29 * hollow) + 0.69 * trail)\n                * smoothstep(0.11, 0.38, bore);\n        }\n\n        // Two lit facets trace the main cut. The dark side faces into the opening.\n        float movingLight = 0.52 + 0.27 * sin(4.2 * p.x - t * 1.7) + 0.21 * sin(p.x * 9.1 + t * 0.76);\n        float edgeCore = line(outer.x, 0.006 + aa) * (0.58 + 0.42 * facets);\n        float edgeHalo = line(outer.x - 0.018, 0.041 + 0.034 * haze);\n        vec3 edgeLight = mix(vec3(0.52, 0.25, 0.90), vec3(1.0, 0.83, 1.0), smoothstep(0.36, 0.77, facets));\n        vec3 glow = edgeLight * outer.z * (edgeCore * (0.68 + 0.72 * movingLight) + edgeHalo * (0.17 + 0.49 * movingLight));\n        float alpha = mix(0.72 * veil, 1.0, aperture);\n        alpha = clamp(max(alpha, max(glow.r, glow.b)), 0.0, 1.0);\n        vec3 rgb = mix(exterior, inside, aperture) + glow;\n        color = vec4(min(rgb, vec3(alpha)), alpha) * uReveal;\n    }\n", d = `#version 300 es
    in vec2 vPoint;
    uniform vec2 uSize;
    uniform vec2 uGaze;
    uniform float uTime;
    uniform float uOpen;
    uniform float uReveal;
    out vec4 color;

${e}

    float cloud(vec2 p) {
        return 0.55 * noise(p) + 0.30 * noise(2.16 * p + 9.7) + 0.15 * noise(4.3 * p - 11.4);
    }

    float line(float distance, float width) {
        float x = distance / width;
        return exp(-x * x);
    }

    vec2 rotation(vec2 p, float a) {
        float s = sin(a), c = cos(a);
        return mat2(c, s, -s, c) * p;
    }

    float glints(vec2 p) {
        vec2 cell = floor(p);
        vec2 spot = vec2(hash(cell + 13.7), hash(cell - 6.1));
        float seed = hash(cell);
        float point = line(length(fract(p) - mix(vec2(0.19), vec2(0.81), spot)), 0.095 + 0.085 * seed);
        return point * smoothstep(0.78, 0.97, seed) * (0.72 + 0.28 * sin(uTime * 1.6 + seed * 32.0));
    }
`, f = "\n    // Comb irregular bands of pigment along the same radial direction, with\n    // separate frequencies for the soft tissue, filaments and broken rim.\n    vec3 iris(vec2 eye, float r, float aa) {\n        vec2 direction = eye / max(r, 0.001);\n        vec2 fibers = rotation(direction, 0.05 * uTime + 0.17 * sin(6.0 * r));\n        float body = cloud(fibers * 10.0 + r * vec2(5.2, 2.7));\n        float strand = noise(fibers * 37.0 + r * vec2(5.5, -7.4) + 2.0 * body);\n        float silk = noise(fibers * 80.0 + r * vec2(13.1, 6.2));\n        float density = pow(0.46 * body + 0.38 * strand + 0.16 * silk, 1.6);\n        float hot = smoothstep(0.16, 0.47, r) * (1.0 - smoothstep(0.69, 0.98, r));\n        vec3 steel = mix(vec3(0.025, 0.018, 0.12), vec3(0.26, 0.38, 0.72), density);\n        vec3 amber = mix(vec3(0.18, 0.037, 0.048), vec3(1.0, 0.60, 0.13), min(density * 1.9, 1.0));\n        vec3 glow = mix(steel, amber, hot);\n        float pulse = 0.86 + 0.14 * sin(uTime * 1.23 + 5.0 * r);\n        glow += vec3(1.0, 0.53, 0.14) * pow(strand, 4.0) * hot * 0.78 * pulse;\n        glow += vec3(0.88, 0.37, 0.12) * line(r - 0.56 - 0.14 * (body - 0.5), 0.035) * body * 0.52;\n        float rim = line(r - 0.89 - (body - 0.5) * 0.11, 0.046);\n        glow += mix(vec3(0.36, 0.20, 0.84), vec3(0.26, 0.72, 0.98), silk) * rim * (0.17 + 0.36 * strand);\n        glow += vec3(0.62, 0.81, 1.0) * glints(rotation(eye, uTime * 0.04) * 19.7) * smoothstep(0.48, 0.94, r);\n        glow *= 1.0 - 0.62 * line(r - 0.984, 0.048);\n\n        float taper = pow(max(0.0, 1.0 - pow(abs(eye.y) / 0.83, 1.55)), 0.61);\n        float pupilWidth = (0.165 + 0.022 * sin(uTime * 1.31)) * taper;\n        float pupilEdge = max(abs(eye.x + eye.y * 0.075) - pupilWidth, abs(eye.y) - 0.83);\n        float pupil = 1.0 - smoothstep(-aa, aa, pupilEdge);\n        glow += vec3(0.68, 0.24, 0.045) * line(pupilEdge, 0.031) * taper * (0.42 + strand * 0.65);\n        return mix(glow, vec3(0.006, 0.002, 0.015) * (1.0 + r), pupil);\n    }\n\n    void main() {\n        float scale = min(uSize.x * 0.365, uSize.y * 0.655);\n        vec2 p = (vPoint - uSize * vec2(0.50, 0.333)) / scale;\n        p = rotation(p, 0.108);\n        if (abs(p.x) > 1.47 || abs(p.y) > 0.86 || uReveal < 0.001) discard;\n        float aa = 1.05 / scale;\n\n        float tissue = cloud(p * vec2(5.6, 9.1) + vec2(1.0, uTime * 0.043));\n        float grain = noise(p * 93.0);\n        float bodyR = length(vec2(p.x / 1.32, p.y / 0.72));\n        float silhouette = 1.0 - smoothstep(0.65, 1.06, bodyR + (tissue - 0.51) * 0.39);\n        float mist = (1.0 - smoothstep(0.22, 1.10, bodyR)) * (0.10 + tissue * 0.37);\n\n        // Two independently curved lids meet at the corners, then keep\n        // their volume while the upper lid moves down across the lens.\n        float arch = pow(max(0.0, 1.0 - p.x * p.x), 0.84);\n        float seam = 0.045 * sin(p.x * 4.1) + 0.028 * p.x;\n        float top = seam - arch * uOpen * (0.312 + 0.044 * sin(p.x * 3.9 - 0.8));\n        float bottom = seam + arch * uOpen * (0.221 - 0.028 * sin(p.x * 3.1));\n        float edge = max(abs(p.x) - 1.0, max(top - p.y, p.y - bottom));\n        float aperture = (1.0 - smoothstep(-aa, aa, edge)) * smoothstep(0.012, 0.060, uOpen);\n        float upper = step(p.y, seam);\n        float lidDist = mix(p.y - bottom, top - p.y, upper);\n\n        // Stacked ridges pick up thin light on the faces turned toward the eye.\n        float grooves = lidDist + (tissue - 0.5) * (0.017 + 0.08 * smoothstep(0.03, 0.25, lidDist));\n        float ridges = 0.0;\n        for (int i = 0; i < 5; i++) {\n            float n = float(i);\n            float offset = 0.036 + n * (0.031 + 0.009 * n) * (0.50 + 0.64 * arch);\n            ridges += line(grooves - offset, 0.008 + 0.006 * n) / (1.0 + 0.51 * n);\n            ridges -= 0.34 * line(grooves - offset - 0.013, 0.013 + 0.008 * n) / (1.0 + n * 0.44);\n        }\n        float material = (0.30 + 1.25 * tissue * tissue) * (0.80 + 0.20 * grain);\n        float lip = line(lidDist - 0.012, 0.012) * (0.48 + 0.67 * tissue);\n        vec3 skin = vec3(0.018, 0.011, 0.045) * material;\n        vec3 rimLight = mix(vec3(0.23, 0.099, 0.20), vec3(0.14, 0.15, 0.36), upper);\n        skin += rimLight * (max(0.0, ridges) * material + 0.24 * mist) * (0.59 + 0.41 * upper);\n        skin += vec3(0.53, 0.28, 0.50) * lip * arch * (0.27 + 0.43 * uOpen);\n        float bounced = line(length((p - vec2(uGaze.x * 0.78, bottom + 0.025)) * vec2(1.0, 2.6)), 0.36);\n        skin += vec3(0.19, 0.075, 0.035) * bounced * (1.0 - upper) * uOpen * (0.40 + 0.60 * tissue);\n\n        // Long fibers flow out of the socket and dissolve into the scene.\n        vec2 mantle = p * vec2(0.94, 1.62);\n        float mr = max(length(mantle), 0.001);\n        float theta = atan(mantle.y, mantle.x + 0.0001);\n        float warp = theta + 1.53 * log(mr + 0.27) + (tissue - 0.5) * 0.9;\n        float cords = pow(max(0.0, 0.60 * sin(9.0 * warp) + 0.40 * sin(15.0 * warp + 1.4)), 3.0);\n        float mantleMask = smoothstep(0.53, 0.98, mr) * (1.0 - smoothstep(1.01, 1.40, mr));\n        skin += vec3(0.24, 0.16, 0.43) * cords * mantleMask * (0.41 + 0.58 * tissue);\n        skin += vec3(0.13, 0.10, 0.36) * mist;\n\n        vec3 lens = vec3(0.0);\n        if (aperture > 0.001) {\n            vec2 eye = rotation((p - uGaze) / vec2(0.329, 0.321), -0.14);\n            float r = length(eye);\n            float wet = max(0.0, 1.0 - length(p * vec2(0.89, 2.8)));\n            float vessels = pow(max(0.0, sin(theta * 19.0 + 15.0 * tissue)), 11.0);\n            lens = vec3(0.062, 0.038, 0.099) * (0.45 + 1.6 * wet + 0.47 * tissue);\n            lens += vec3(0.18, 0.048, 0.12) * vessels * (1.0 - wet) * 0.36;\n            if (r < 1.02) lens = mix(lens, iris(eye, r, aa * 2.1), 1.0 - smoothstep(0.975, 1.018, r));\n\n            // Catchlight belongs to the cornea, above both the pupil and the iris.\n            vec2 reflection = rotation(p - vec2(-0.144, -0.121) - uGaze * 0.34, 0.40);\n            float glint = line(length(reflection * vec2(0.82, 2.9)), 0.026);\n            float streak = line(abs(reflection.y + 0.32 * reflection.x * reflection.x), 0.010)\n                * line(reflection.x + 0.018, 0.097) * (0.18 + 0.43 * tissue);\n            float bounce = line(length((p - vec2(0.160, 0.125) - uGaze * 0.42) * vec2(0.75, 2.7)), 0.039);\n            lens += vec3(0.83, 0.81, 0.98) * (0.65 * glint + streak) + vec3(0.23, 0.31, 0.55) * bounce * 0.39;\n            lens *= 0.41 + 0.59 * smoothstep(0.0, 0.051, -edge);\n        }\n\n        float skinAlpha = max(silhouette * (0.95 - 0.44 * smoothstep(0.0, 0.88, abs(lidDist))), mist * 0.84);\n        float alpha = mix(skinAlpha, 1.0, aperture);\n        vec3 rgb = mix(skin * skinAlpha, lens, aperture);\n        color = vec4(min(rgb, vec3(alpha)), alpha) * uReveal;\n    }\n";
function p(e) {
	let t = r(.05, 1.45, e), n = (e + 2.2) % 9.4, i = r(8.33, 8.51, n) * (1 - r(8.57, 8.94, n)), a = (e + .1) % 10.9, o = -.21 + .28 * r(1.25, 1.65, a) + .16 * r(4.35, 4.63, a) - .21 * r(6.24, 6.57, a) - .23 * r(10.48, 10.89, a), s = -.038 + .042 * r(1.25, 1.65, a) - .053 * r(4.35, 4.63, a) + .031 * r(6.24, 6.57, a);
	return {
		open: r(.39, 1.82, e) * (1 - .995 * i),
		reveal: t,
		x: o,
		y: s
	};
}
function m(e) {
	return {
		open: r(.56, 2.1, e),
		reveal: r(.04, 1.24, e),
		x: -.12 * (1 - r(1.24, 1.61, e)) + .032 * Math.sin(e * .31),
		y: -.024
	};
}
function h(e) {
	let t = 1 - .63 * r(4.15, 4.81, e % 8.8) * (1 - r(4.9, 5.86, e % 8.8));
	return {
		open: r(.46, 2.15, e) * t * (.955 + .045 * Math.sin(e * 1.67)),
		reveal: r(.07, 1.12, e)
	};
}
function g(e) {
	return {
		open: r(.63, 2.25, e) * (.95 + .05 * Math.sin(e * 1.31)),
		reveal: r(.08, 1.22, e)
	};
}
var _ = {
	eye: {
		material: f,
		animation: p,
		part: "eye"
	},
	void_eye: {
		material: c,
		animation: m,
		part: "eye"
	},
	mouth: {
		material: l,
		animation: h,
		part: "mouth"
	},
	void_mouth: {
		material: u,
		animation: g,
		part: "mouth"
	}
}, v = class extends i {
	onResize;
	resize(e, t) {
		super.resize(e, t), this.onResize?.();
	}
};
function y(e, r, i) {
	let c = new AbortController(), l = new v(), u = matchMedia("(prefers-reduced-motion: reduce)"), { material: f, animation: p, part: m } = _[r], h = s(e), g, y, b = null, x = !1, S = () => {
		c.signal.aborted || (c.abort(), b !== null && cancelAnimationFrame(b), x && l.destroy(), y?.destroy(!0), g?.destroy());
	}, C = () => {
		c.signal.aborted || (S(), i());
	};
	return (async () => {
		try {
			if (!await l.mount(e, `vn-cosmic-entity-pixi vn-cosmic-${m}-pixi`, c.signal, C, 1920) || c.signal.aborted) {
				l.destroy();
				return;
			}
			x = !0, y = a(), g = n.from({
				gl: {
					vertex: o,
					fragment: d + f,
					name: `vn-cosmic-${r}`,
					preferredFragmentPrecision: "highp"
				},
				resources: { scene: {
					uSize: {
						value: /* @__PURE__ */ new Float32Array(2),
						type: "vec2<f32>"
					},
					uGaze: {
						value: /* @__PURE__ */ new Float32Array(2),
						type: "vec2<f32>"
					},
					uTime: {
						value: 0,
						type: "f32"
					},
					uOpen: {
						value: 0,
						type: "f32"
					},
					uReveal: {
						value: 0,
						type: "f32"
					}
				} }
			}), l.stage.addChild(new t({
				geometry: y,
				shader: g
			}));
			let { uniforms: i } = g.resources.scene, s = (t) => {
				if (e.classList.contains("minimized")) return;
				let n = u.matches ? 0 : h(t), { open: r, reveal: a, x: o = 0, y: s = 0 } = u.matches ? {
					open: 1,
					reveal: 1,
					x: 0,
					y: -.024
				} : p(n);
				i.uSize[0] = l.width, i.uSize[1] = l.height, i.uGaze[0] = o, i.uGaze[1] = s, i.uTime = u.matches ? 0 : n, i.uOpen = r, i.uReveal = a, l.present();
			}, _ = (e) => {
				b = null;
				try {
					s(e), u.matches || (b = requestAnimationFrame(_));
				} catch (e) {
					console.warn("VN: using the CSS entity after a Pixi rendering failure", e), C();
				}
			};
			if (s(performance.now()), l.context.getError() !== l.context.NO_ERROR) throw Error("Cosmic entity shader could not render");
			l.onResize = () => {
				u.matches && _(performance.now());
			}, u.addEventListener("change", () => {
				b !== null && cancelAnimationFrame(b), _(performance.now());
			}, { signal: c.signal }), u.matches || (b = requestAnimationFrame(_));
		} catch (e) {
			c.signal.aborted || (console.warn("VN: using the CSS entity after a Pixi rendering failure", e), C()), x || l.destroy();
		}
	})(), { stop: S };
}
export { y as startCosmicEntity };
