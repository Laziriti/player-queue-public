export const voidEyeMaterial = `
    vec3 voidIris(vec2 lens, float r, float spark) {
        vec2 ray = lens / max(0.001, r);
        vec2 curled = rotation(ray, 0.19 * sin(r * 7.0) + 0.045 * uTime);
        float swell = cloud(curled * 8.2 + vec2(5.1, -3.5) * r);
        float fibers = noise(curled * 28.5 + vec2(r * 7.4, -r * 4.0) + swell * 2.1);
        float threads = noise(rotation(curled, -0.074 * uTime) * 62.0 + vec2(11.4, 8.0) * r);
        float weave = 0.42 * swell + 0.38 * fibers + 0.20 * threads;
        float pupil = 0.455 + 0.026 * sin(uTime * 0.71);
        float luminous = smoothstep(pupil, pupil + 0.12, r) * (1.0 - smoothstep(0.77, 1.06, r));
        float knots = pow(max(0.0, weave * 1.15), 2.35);
        vec3 tone = mix(vec3(0.13, 0.24, 0.74), vec3(0.39, 0.90, 0.87), smoothstep(0.30, 0.74, swell));
        vec3 light = tone * luminous * (0.32 + 1.75 * knots);
        light += vec3(0.64, 0.92, 1.0) * luminous * pow(fibers, 4.0) * (0.84 + 0.55 * spark);

        // Light catches on a torn inner corona surrounding the circular void.
        float inner = r - pupil - 0.067 - 0.061 * (swell - 0.45);
        light += vec3(0.71, 0.98, 0.99) * line(inner, 0.032 + 0.012 * fibers) * (0.22 + 1.09 * knots);
        light += tone * line(inner, 0.12) * 0.23;
        float edge = r - 0.925 - (swell - 0.5) * 0.15;
        light += mix(vec3(0.34, 0.26, 0.89), vec3(0.52, 0.93, 0.98), fibers) * line(edge, 0.024) * weave * 0.73;
        light += vec3(0.64, 0.89, 1.0) * glints(lens * 18.0) * (0.29 + 0.65 * luminous);
        return light * smoothstep(pupil - 0.009, pupil + 0.008, r);
    }

    void main() {
        float scale = min(uSize.x * 0.385, uSize.y * 0.72);
        vec2 p = (vPoint - uSize * vec2(0.50, 0.333)) / scale;
        if (abs(p.x) > 1.43 || p.y < -0.88 || p.y > 1.05 || uReveal < 0.001) discard;
        float aa = 1.1 / scale;
        float t = uTime;
        float arch = pow(max(0.0, 1.0 - p.x * p.x), 0.83);
        float seam = 0.020 * sin(p.x * 2.9) - 0.028 * p.x;
        float top = seam - arch * uOpen * (0.350 + 0.022 * p.x);
        float bottom = seam + arch * uOpen * (0.295 - 0.018 * p.x);
        float opening = max(abs(p.x) - 1.0, max(top - p.y, p.y - bottom));
        float aperture = (1.0 - smoothstep(-aa, aa, opening)) * smoothstep(0.025, 0.18, uOpen);

        vec2 fieldPoint = p * vec2(0.88, 1.36);
        float field = length(fieldPoint);
        vec2 ray = fieldPoint / max(0.001, field);
        float mist = cloud(p * vec2(5.7, 8.4) - vec2(t * 0.08, t * 0.058));
        float power = 0.14 + 0.43 * line(t - 1.92, 0.35) + 0.25 * line(mod(t + 4.4, 8.6) - 0.70, 0.31);
        float veil = 1.0 - smoothstep(0.40, 1.24, field + (mist - 0.52) * 0.29);
        float waveTime = t < 3.0 ? t - 1.67 : mod(t + 4.4, 8.6) - 0.64;
        float wave = line(field - 0.25 - 0.65 * waveTime, 0.036 + 0.044 * field)
            * smoothstep(0.0, 0.18, waveTime) * (1.0 - smoothstep(0.53, 1.44, waveTime));

        // Broken radial shafts visible in the haze, with a pulse that travels along them.
        vec2 shafts = rotation(ray, 0.18 * field + (mist - 0.5) * 0.17);
        float ribs = noise(shafts * 25.0 + 3.5);
        float streaks = pow(ribs, 6.5) * (0.29 + 0.71 * mist);
        float beams = streaks * (1.0 - smoothstep(0.61, 1.29, field)) * smoothstep(0.22, 0.53, field);
        float haze = veil * (0.041 + 0.12 * mist);
        vec3 emitted = vec3(0.23, 0.31, 0.71) * (haze + beams * (0.20 + 1.9 * wave + power));
        emitted += vec3(0.35, 0.83, 0.96) * wave * (0.06 + 0.24 * mist) * (1.0 - smoothstep(0.7, 1.21, field));
        emitted += vec3(0.45, 0.67, 1.0) * glints(p * 21.0 + vec2(0.14 * t, -0.17 * t)) * veil * 0.37;

        // The thin upper and lower arcs define a gaze without solid eyelids.
        float tip = max(0.0, 1.0 - abs(p.x));
        float arcNoise = cloud(vec2(p.x * 14.1 + t * 0.21, p.y * 10.0 + 3.4));
        float fringe = (arcNoise - 0.5) * (0.026 + 0.012 * abs(p.x));
        float threads = line(p.y - top - fringe, 0.004 + aa)
            * (0.17 + 0.88 * pow(arcNoise, 1.9));
        threads += line(p.y - bottom + fringe * 0.9, 0.004 + aa)
            * (0.07 + 0.72 * pow(1.0 - arcNoise, 2.4));
        float echo = line(p.y - top + arch * 0.044 - fringe * 2.0, 0.011)
            * smoothstep(0.37, 0.73, arcNoise);
        float brokenRim = line(opening, 0.014)
            * (0.09 + 0.30 * smoothstep(0.43, 0.74, arcNoise)) * smoothstep(0.22, 0.52, abs(p.x));
        float arcGlow = tip * (threads + 0.55 * echo + brokenRim) * (0.98 + power);
        emitted += mix(vec3(0.31, 0.30, 0.91), vec3(0.42, 0.91, 0.96), arcNoise) * arcGlow;

        vec3 eye = vec3(0.004, 0.007, 0.021);
        if (aperture > 0.001) {
            vec2 lens = (p - uGaze) / vec2(0.302, 0.306);
            float r = length(lens);
            float blueVeil = mist * line(length(p * vec2(0.82, 1.95)), 0.83);
            eye += vec3(0.041, 0.074, 0.18) * blueVeil;
            if (r < 1.15) {
                eye = mix(eye, vec3(0.002, 0.003, 0.012), 1.0 - smoothstep(0.86, 1.10, r));
                eye += voidIris(lens, r, power) * (1.0 - smoothstep(0.97, 1.15, r));
            }
            eye *= 0.55 + 0.45 * smoothstep(0.0, 0.044, -opening);
        }

        float alpha = mix(veil * (0.41 + 0.47 * mist), 0.985, aperture);
        alpha = max(alpha, max(emitted.r, max(emitted.g, emitted.b)));
        vec3 rgb = eye * aperture + emitted * (1.0 - 0.40 * aperture);
        alpha = min(alpha, 1.0);
        color = vec4(min(rgb, vec3(alpha)), alpha) * uReveal;
    }
`;
