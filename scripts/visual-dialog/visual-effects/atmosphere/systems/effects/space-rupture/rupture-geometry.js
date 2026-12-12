import { valueNoise2D } from '../shader-noise.js';
import { smoothstep } from '../../../../../../utils/math.js';

export const FRACTURE = 1;

const VARIANTS = ['all', 'fracture', 'jade'];
const CUT_TIMES = [0.98, 1.36, 0.60];
const OPEN_TIMES = [2.62, 1.96, 2.25];

export function ruptureVariant(variant) {
    return Math.max(0, VARIANTS.indexOf(variant));
}

export function ruptureMotion(seconds, variant, reduced) {
    if (reduced) return { time: 0, cut: 1, open: 1, impact: 0 };
    const cutEnd = CUT_TIMES[variant];
    return {
        time: seconds,
        cut: smoothstep(0.07, cutEnd, seconds),
        open: smoothstep(cutEnd * 0.54, OPEN_TIMES[variant], seconds),
        impact: Math.exp(-((seconds - cutEnd * 0.76) ** 2) * (variant === 2 ? 33 : 16)),
    };
}

export const ruptureGeometry = `
    const float TAU = 6.283185307;

${valueNoise2D}

    float ridges(float t, float seed) {
        float cell = floor(t);
        return mix(hash(vec2(cell, seed)), hash(vec2(cell + 1.0, seed)), fract(t)) - 0.5;
    }

    float wave(float t, float seed) {
        float cell = floor(t);
        float f = fract(t);
        f = f * f * (3.0 - 2.0 * f);
        return mix(hash(vec2(cell, seed)), hash(vec2(cell + 1.0, seed)), f) - 0.5;
    }

    float rough(float t, float seed) {
        return wave(t, seed) * 0.58 + wave(t * 2.19 + 3.1, seed + 7.0) * 0.28 + wave(t * 4.83 + 9.3, seed + 13.0) * 0.14;
    }

    mat2 turn(float angle) {
        float c = cos(angle), s = sin(angle);
        return mat2(c, s, -s, c);
    }

    // Callers declare uniform vec4 uDimensions = (span, opening, vertical offset, tilt in radians) before this block.
    vec2 ruptureOrigin(int variant) {
        vec2 origin = variant == 0 ? vec2(0.5, 0.318) : variant == 1 ? vec2(0.5, 0.355) : vec2(0.5, 0.345);
        return origin - vec2(0.0, uDimensions.z);
    }

    float ruptureUnit(vec2 size) { return min(size.y, size.x * 0.81); }
    float ruptureSpan(int variant) { return variant == 0 ? 0.58 : variant == 1 ? 0.59 : 0.54; }

    float ruptureAngle(vec2 size, int variant) {
        float slope = variant == 0 ? 0.031 : variant == 1 ? 0.40 : 0.234;
        // Keep both sides of a diagonal cut in frame on ultrawide displays.
        return -atan(min(slope, 0.48 * size.y / size.x)) - uDimensions.w;
    }

    float frameExit(vec2 origin, vec2 direction, vec2 size) {
        vec2 t = vec2(1.0e6);
        if (abs(direction.x) > 1.0e-4) t.x = (direction.x > 0.0 ? size.x - origin.x : -origin.x) / direction.x;
        if (abs(direction.y) > 1.0e-4) t.y = (direction.y > 0.0 ? size.y - origin.y : -origin.y) / direction.y;
        return max(min(t.x, t.y), 0.0);
    }

    vec2 ruptureScale(vec2 size, int variant, float spanScale) {
        // At 100%, the tapered tips sit beyond the frame along the cut, whatever the tilt and offset.
        float angle = ruptureAngle(size, variant);
        vec2 direction = vec2(cos(angle), sin(angle));
        vec2 origin = size * ruptureOrigin(variant);
        float reach = max(max(frameExit(origin, direction, size), frameExit(origin, -direction, size)), size.x * 0.25);
        return vec2(reach * 1.18 * spanScale / ruptureSpan(variant), ruptureUnit(size));
    }

    vec2 ruptureLocal(vec2 pixel, vec2 size, int variant, float spanScale) {
        float angle = ruptureAngle(size, variant);
        vec2 point = turn(-angle) * (pixel - size * ruptureOrigin(variant));
        return point / ruptureScale(size, variant, spanScale);
    }

    float ruptureTaper(float x) { return max(1.0 - abs(x), 0.0); }

    float ruptureTrace(float x, int variant) {
        float t = ruptureTaper(x);
        if (variant == 0) return t * (0.021 * sin(x * 4.2) + rough(x * 6.4, 15.4) * 0.074);
        if (variant == 1) return pow(t, 0.38) * (0.022 * sin(x * 7.2) + wave(x * 6.4, 13.1) * 0.15
            + ridges(x * 12.5, 7.3) * 0.034 + wave(x * 33.0, 2.2) * 0.012);
        return t * (0.045 * sin(x * 3.25) + rough(x * 5.6, 14.2) * 0.058);
    }

    float tornPoint(float x, float seed) {
        float cell = floor(x);
        float tip = mix(0.24, 0.77, hash(vec2(cell, seed)));
        float f = fract(x);
        float tent = min(f / tip, (1.0 - f) / (1.0 - tip));
        float soft = mix(tent * tent * (3.0 - 2.0 * tent), pow(tent, 1.7), 0.35);
        return soft * mix(0.26, 1.0, hash(vec2(cell, seed + 2.4)));
    }

    vec2 ruptureEdges(float x, int variant, float open, float time) {
        float t = ruptureTaper(x);
        float center = ruptureTrace(x, variant);
        if (variant == 1) {
            float rim = pow(t, 0.56) * (0.020 + 0.040 * abs(rough(x * 9.7, 3.2)) + 0.024 * tornPoint(x * 11.0, 31.4)) * open;
            return vec2(center - rim * 0.64, center + rim * 1.36);
        }
        if (variant == 2) {
            float rim = pow(t, 0.72) * (0.077 + 0.024 * cos(x * 6.5)) * open;
            float curl = t * (0.006 * ridges(x * 15.3, 5.2) + 0.003 * sin(x * 42.0 + time * 0.84));
            return vec2(center - rim * 1.06 + curl * open, center + rim * 0.74 + curl * open);
        }
        float breathing = 0.987 + 0.013 * sin(time * 1.53);
        float rim = pow(t, 0.60) * (0.128 + 0.018 * cos(x * 5.8)) * open * breathing;
        float upper = tornPoint(x * 5.0 + 0.18 + 0.36 * sin(x * 3.4), 3.6);
        float lower = tornPoint(x * 6.1 + 0.51 + 0.53 * sin(x * 4.9), 23.9);
        float fray = 0.008 * t * rough(x * 41.0, 9.6) * open;
        float curl = 0.17 * sin(x * 3.8 + 0.65);
        float lipUpper = 1.0 + 0.34 * rough(x * 7.3, 41.0);
        float lipLower = 1.0 + 0.34 * rough(x * 6.1, 52.0);
        return vec2(center - rim * (1.12 + curl - upper * 0.61) * lipUpper + fray,
            center + rim * (1.02 - curl - lower * 0.52) * lipLower - fray);
    }
`;
