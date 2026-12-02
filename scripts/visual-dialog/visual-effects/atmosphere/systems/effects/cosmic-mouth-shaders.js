export const livingMouthMaterial = `
    vec2 jaw(float x) {
        float arc = pow(max(0.0, 1.0 - x * x), 0.65);
        float seam = -0.034 * sin(x * 4.4) + 0.028 * x;
        float opening = 0.025 + 0.975 * uOpen;
        return seam + opening * arc * vec2(-0.31 - 0.035 * sin(4.0 * x + 1.0), 0.47 + 0.028 * sin(5.2 * x));
    }

    vec3 teeth(vec3 behind, vec2 p, float direction, float depth, float aa) {
        float pitch = mix(0.164, 0.129, depth);
        float offset = mix(0.039, -0.008, depth) + 0.028 * direction;
        float nearest = floor((p.x - offset) / pitch + 0.5);
        for (int n = -1; n <= 1; n++) {
            float id = nearest + float(n);
            float seed = hash(vec2(id + 21.6, direction * 7.0 + depth * 5.7));
            float chip = hash(vec2(id + 3.7, direction * 5.4 + depth));
            float x = pitch * id + offset + (seed - 0.5) * pitch * 0.30;
            if (abs(x) >= 0.94) continue;
            vec2 edges = jaw(x);
            float gum = direction > 0.0 ? edges.x : edges.y;
            float fang = 0.0;
            if (depth < 0.5) {
                float anchor = direction > 0.0 ? 0.53 : 0.65;
                fang = 1.0 - smoothstep(0.04, 0.13, abs(abs(x) - anchor));
            }
            float root = gum + direction * mix(-0.019, 0.11 + chip * 0.024, depth);
            float length = (0.10 + 0.095 * seed + 0.20 * fang) * (0.86 + 0.14 * (1.0 - abs(x))) * mix(1.0, 0.70, depth);
            float t = direction * (p.y - root) / length;
            if (t < -0.08 || t >= 1.02) continue;
            float h = clamp(t, 0.0, 1.0);
            float lean = -sign(x) * (0.012 + 0.058 * fang) + (chip - 0.5) * 0.050;
            float toothX = x + lean * h * (0.33 + h);
            float width = pitch * (0.28 + 0.18 * seed + 0.10 * fang) * pow(max(0.0, 1.0 - h), 0.68 - 0.13 * fang);
            float cross = (p.x - toothX) / max(width, 0.0001);
            float tooth = 1.0 - smoothstep(width - aa, width + aa, abs(p.x - toothX));
            tooth *= smoothstep(-0.08, 0.02, t) * (1.0 - smoothstep(0.975, 1.02, t));
            if (tooth < 0.002) continue;

            // Rounded enamel, a darker cutting edge and a recessed root.
            float roundness = sqrt(max(0.0, 1.0 - cross * cross));
            float enamel = noise(vec2(cross * 8.5 + seed * 31.0, h * 3.0));
            float striation = noise(vec2(cross * 27.0 + chip * 11.0, h * 3.2 + 8.0));
            float shade = (0.45 + 0.46 * roundness - 0.15 * cross) * (0.78 + 0.22 * enamel + 0.13 * striation);
            float rootShadow = smoothstep(0.03, 0.39, h + 0.029 * enamel);
            vec3 bone = mix(vec3(0.19, 0.080, 0.077), vec3(0.92, 0.79, 0.66), rootShadow);
            bone *= shade * mix(0.88, 1.06, seed) * (direction > 0.0 ? 1.0 : 0.83);
            bone += vec3(0.69, 0.79, 1.0) * line(cross + 0.33 + 0.16 * h, 0.105) * rootShadow * (0.10 + 0.19 * enamel);
            bone = mix(bone, bone * vec3(0.42, 0.34, 0.50), depth);
            behind = mix(behind, bone, tooth);
        }
        return behind;
    }

    void main() {
        float scale = min(0.387 * uSize.x, 0.72 * uSize.y);
        vec2 p = rotation((vPoint - uSize * vec2(0.50, 0.354)) / scale, 0.090);
        if (abs(p.x) > 1.35 || p.y < -0.83 || p.y > 1.02 || uReveal < 0.001) discard;
        float aa = 1.06 / scale;
        vec2 edges = jaw(p.x);
        float lipDistance = max(edges.x - p.y, p.y - edges.y);
        float edge = max(abs(p.x) - 1.0, lipDistance);
        float aperture = 1.0 - smoothstep(-aa, aa, edge);
        float seam = mix(edges.x, edges.y, 0.48);
        float top = step(p.y, seam);
        float rock = cloud(p * vec2(6.2, 9.7));
        float grain = noise(p * vec2(74.0, 103.0));
        float bodyDistance = length((p - vec2(0.0, 0.058)) * vec2(0.86, 1.33));
        float body = 1.0 - smoothstep(0.49, 1.08, bodyDistance + (rock - 0.46) * 0.34);

        // The jaw keeps its thickness while opening. The ridges run continuously into the corners.
        float folded = lipDistance + (rock - 0.47) * (0.04 + 0.12 * smoothstep(0.02, 0.38, lipDistance));
        float creases = noise(p * vec2(19.0, 34.0) + rock * 5.0);
        float folds = line(folded - 0.032, 0.014) + 0.72 * line(folded - 0.078, 0.022)
            + 0.38 * line(folded - 0.145, 0.026) + 0.26 * line(folded - 0.249, 0.046);
        float corners = smoothstep(0.40, 0.99, abs(p.x));
        float lip = line(lipDistance - 0.008, 0.021) * (0.54 + 0.68 * rock) * (1.0 - 0.52 * corners);
        float bevel = line(folded - 0.055, 0.007) * smoothstep(0.47, 0.75, creases) * (1.0 - 0.4 * corners);
        float weakLight = 0.84 + 0.16 * sin(uTime * 1.33 + p.x * 3.6);
        vec3 skin = vec3(0.028, 0.011, 0.037) * (0.63 + 0.95 * rock + 0.23 * grain);
        skin += mix(vec3(0.22, 0.062, 0.12), vec3(0.13, 0.065, 0.155), top) * folds * (0.42 + 0.86 * rock) * weakLight;
        skin += vec3(0.19, 0.057, 0.090) * lip + vec3(0.34, 0.27, 0.42) * bevel * 0.54;
        skin += vec3(0.09, 0.065, 0.16) * pow(max(0.0, sin(folded * 98.0 + rock * 5.7)), 5.0) * body * 0.43;

        vec3 cavity = vec3(0.0);
        if (aperture > 0.001) {
            float throat = length((p - vec2(0.105, 0.065)) * vec2(1.0, 1.92));
            float walls = smoothstep(0.30, 0.91, throat);
            float grooves = line(fract(throat * 6.0 + rock * 0.23) - 0.43, 0.23);
            float gums = line(lipDistance + 0.028, 0.052);
            cavity = vec3(0.008, 0.003, 0.012);
            cavity += vec3(0.20, 0.045, 0.071) * walls * (0.20 + 0.60 * rock + 0.54 * grooves);
            cavity += vec3(0.28, 0.064, 0.091) * gums * (0.31 + 0.62 * creases);
            cavity = teeth(cavity, p, -1.0, 1.0, aa);
            cavity = teeth(cavity, p, 1.0, 1.0, aa);
            cavity = teeth(cavity, p, -1.0, 0.0, aa);
            cavity = teeth(cavity, p, 1.0, 0.0, aa);
            cavity *= 0.59 + 0.41 * smoothstep(0.0, 0.041, -edge);
        }
        float skinAlpha = body * (0.70 + 0.24 * line(lipDistance, 0.28));
        float alpha = mix(skinAlpha, 1.0, aperture);
        color = vec4(min(mix(skin * skinAlpha, cavity, aperture), vec3(alpha)), alpha) * uReveal;
    }
`;

export const voidMouthMaterial = `
    float shard(float x, float index) {
        float cell = x * 3.75 + index * 0.37;
        float seed = hash(vec2(floor(cell), index));
        float local = fract(cell) - mix(0.28, 0.72, seed);
        float peak = max(0.0, 1.0 - abs(local) / (0.19 + 0.12 * seed));
        return pow(peak, 1.45) * (0.022 + 0.11 * seed * seed);
    }

    // Each contour is a fractured opening in a different plane down the throat.
    vec3 cleft(vec2 p, float index, float opening) {
        float x = p.x;
        float span = pow(max(0.0, 1.0 - x * x), 0.72);
        float seam = 0.052 * sin(x * 5.3 + index * 0.59) - x * 0.083;
        float stone = noise(vec2(x * 9.1 + 7.2 * index, 11.7));
        float chip = noise(vec2(x * 25.6 - 3.0 * index, -6.3));
        float jag = 0.12 * stone + 0.067 * chip;
        float top = seam - span * opening * (0.44 - jag - shard(x, index + 11.0));
        float bottom = seam + span * opening * (0.49 - 0.87 * jag - shard(-x, index + 29.0));
        float vertical = max(top - p.y, p.y - bottom);
        return vec3(max(abs(x) - 1.0, vertical), vertical, span);
    }

    void main() {
        float scale = min(0.395 * uSize.x, 0.72 * uSize.y);
        vec2 p = rotation((vPoint - uSize * vec2(0.50, 0.361)) / scale, -0.065);
        if (abs(p.x) > 1.38 || p.y < -0.89 || p.y > 1.13 || uReveal < 0.001) discard;
        float aa = 1.10 / scale;
        float t = uTime;
        float opening = 0.13 + 0.87 * uOpen;
        vec3 outer = cleft(p, 0.0, opening);
        float aperture = 1.0 - smoothstep(-aa, aa, outer.x);
        float haze = cloud(p * vec2(5.1, 8.25) + vec2(t * 0.10, -t * 0.076));
        float field = length((p - vec2(0.015, 0.041)) * vec2(0.84, 1.13));
        float veil = 1.0 - smoothstep(0.56, 1.09, field + (haze - 0.5) * 0.31);
        vec3 exterior = vec3(0.039, 0.015, 0.083) * veil * (0.31 + haze * 0.75);
        float facets = noise(p * vec2(13.0, 16.0) + haze * 3.2);
        float bevel = line(outer.y - (0.019 + 0.106 * haze), 0.026 + 0.14 * facets);
        exterior += mix(vec3(0.13, 0.037, 0.27), vec3(0.29, 0.10, 0.45), haze) * bevel * veil * outer.z * 0.78;
        float branching = pow(max(0.0, cos((outer.y + haze * 0.39) * 38.0)), 8.0);
        exterior += vec3(0.31, 0.096, 0.57) * branching * veil * smoothstep(0.48, 0.80, haze) * 0.93;

        vec3 inside = vec3(0.006, 0.003, 0.018);
        float hollow = 0.0;
        if (aperture > 0.001) {
            vec2 throat = p - vec2(0.13, -0.011);
            float bore = max(0.001, length(throat * vec2(0.92, 1.25)));
            float angle = atan(throat.y, throat.x + 0.0001);
            float current = cloud(p * vec2(9.1, 10.3) + vec2(0.5, -t * 0.39));
            float veins = pow(max(0.0, sin(25.0 * angle + 6.3 * current)), 4.0);
            inside += vec3(0.091, 0.021, 0.179) * (0.17 + 0.65 * current + 0.32 * veins) * smoothstep(0.11, 0.70, bore);
            for (int i = 1; i <= 5; i++) {
                float depth = float(i);
                float plane = pow(0.715, depth);
                vec2 center = (1.0 - plane) * vec2(0.25, 0.047 + 0.042 * sin(t * 0.58 + depth * 0.7));
                vec2 q = rotation((p - center) / plane, depth * 0.071);
                vec3 rift = cleft(q, depth, opening);
                float near = 1.0 - smoothstep(-aa / plane, 0.029, rift.x);
                float flare = line(fract(depth * 0.23 + t * 0.26) - 0.38, 0.17);
                float roof = line(rift.x, 0.010 + aa / plane) + 0.59 * line(rift.x - 0.013, 0.043);
                float weight = pow(0.86, depth);
                vec3 glow = mix(vec3(0.42, 0.13, 0.73), vec3(0.89, 0.65, 1.0), current);
                inside *= 1.0 - near * 0.54;
                inside += roof * rift.z * glow * weight * (0.34 + 0.49 * flare + 0.24 * current);
                hollow = max(hollow, near * weight);
            }
            float lanes = (angle + 3.14159265) * 10.185916;
            float seed = hash(vec2(floor(lanes), 21.8));
            float slide = fract((0.34 + 0.21 * seed) * t + seed * 24.0);
            float trail = line(bore - mix(1.03, 0.12, slide), 0.018 + 0.034 * seed)
                * line(fract(lanes) - mix(0.26, 0.74, seed), 0.058 + 0.04 * seed);
            float dust = glints(p * 31.0 + vec2(-t * 0.36, t * 0.096));
            inside += vec3(0.78, 0.54, 1.0) * (dust * (0.22 + 0.29 * hollow) + 0.69 * trail)
                * smoothstep(0.11, 0.38, bore);
        }

        // Two lit facets trace the main cut. The dark side faces into the opening.
        float movingLight = 0.52 + 0.27 * sin(4.2 * p.x - t * 1.7) + 0.21 * sin(p.x * 9.1 + t * 0.76);
        float edgeCore = line(outer.x, 0.006 + aa) * (0.58 + 0.42 * facets);
        float edgeHalo = line(outer.x - 0.018, 0.041 + 0.034 * haze);
        vec3 edgeLight = mix(vec3(0.52, 0.25, 0.90), vec3(1.0, 0.83, 1.0), smoothstep(0.36, 0.77, facets));
        vec3 glow = edgeLight * outer.z * (edgeCore * (0.68 + 0.72 * movingLight) + edgeHalo * (0.17 + 0.49 * movingLight));
        float alpha = mix(0.72 * veil, 1.0, aperture);
        alpha = clamp(max(alpha, max(glow.r, glow.b)), 0.0, 1.0);
        vec3 rgb = mix(exterior, inside, aperture) + glow;
        color = vec4(min(rgb, vec3(alpha)), alpha) * uReveal;
    }
`;
