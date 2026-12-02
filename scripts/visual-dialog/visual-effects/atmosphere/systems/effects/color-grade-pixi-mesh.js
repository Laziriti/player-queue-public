import { PixiBackgroundQuad } from './background/pixi-background-quad.js';

const operations = ['saturate', 'brightness', 'contrast', 'sepia', 'hue-rotate', 'grayscale'];
const maxOperations = 8;
const distortions = { dream: [8, 0.007, 0.005, 2], eldritch: [18, 0.025, 0.020, 4] };

// Shadow gain, highlight gain, bounce light in the shadows, and halo around bright details.
const lighting = {
    warm:     [0.99, 0.96, 0.98, 1.13, 1.05, 0.88, 0.054, 0.029, 0.015, 0.39, 0.19, 0.069],
    carnival: [1.03, 0.94, 1.08, 1.09, 1.035, 0.96, 0.036, 0.021, 0.043, 0.24, 0.13, 0.057],
    dawn:     [0.99, 0.94, 1.08, 1.08, 1.005, 0.96, 0.112, 0.074, 0.10, 0, 0, 0],
    day:      [0.98, 1.03, 1.08, 1.015, 1.02, 1.0, 0.039, 0.065, 0.080, 0, 0, 0],
    sunset:   [0.93, 0.80, 1.04, 1.21, 1.015, 0.76, 0.041, 0.020, 0.055, 0.31, 0.13, 0.061],
    dusk:     [0.84, 0.91, 1.17, 0.99, 0.92, 1.07, 0.026, 0.029, 0.080, 0, 0, 0]
};

const fragment = `#version 300 es
    in vec2 vPoint;
    uniform sampler2D uTexture;
    uniform vec2 uSize;
    uniform vec4 uCover;
    uniform vec4 uDistortion;
    uniform vec2 uDrift;
    uniform float uBlur;
    uniform float uHeatTime;
    uniform float uFireRoom;
    uniform float uSnowDepth;
    uniform float uUnderwaterTime;
    uniform float uFeyTime;
    uniform float uRelight;
    uniform vec3 uLightColors[4];
    uniform vec2 uColorGrade[${maxOperations}];
    out vec4 color;

    vec3 hueRotate(vec3 rgb, float angle) {
        float l = dot(rgb, vec3(0.213, 0.715, 0.072));
        return l + cos(angle) * (rgb - l) + sin(angle) * vec3(
            dot(rgb, vec3(-0.213, -0.715, 0.928)),
            dot(rgb, vec3(0.143, 0.140, -0.283)),
            dot(rgb, vec3(-0.787, 0.715, 0.072))
        );
    }
    vec3 sepia(vec3 rgb) {
        return vec3(dot(rgb, vec3(0.393, 0.769, 0.189)), dot(rgb, vec3(0.349, 0.686, 0.168)),
            dot(rgb, vec3(0.272, 0.534, 0.131)));
    }
    float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float noise(vec2 p) {
        vec2 cell = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(cell), hash(cell + vec2(1, 0)), f.x),
            mix(hash(cell + vec2(0, 1)), hash(cell + vec2(1, 1)), f.x), f.y);
    }
    float turbulence(vec2 p) {
        float sum = 0.0, weight = 0.5;
        for (int octave = 0; octave < 4; octave++) {
            if (float(octave) >= uDistortion.w) break;
            float value = noise(p);
            sum += (uDistortion.w == 4.0 ? abs(value * 2.0 - 1.0) : value) * weight;
            p *= 2.0;
            weight *= 0.5;
        }
        return sum;
    }
    vec2 heatRefraction(vec2 p, float time) {
        vec2 uv = p / uSize;
        float ground = smoothstep(0.14, 0.83, uv.y);
        float sideDistance = min(uv.x, 1.0 - uv.x);
        float edge = smoothstep(0.0, 0.035, min(sideDistance, 1.0 - uv.y));
        vec2 air = p / uSize.y;
        // Mix rising currents at different scales to break up horizontal bands.
        float current = sin(air.x * 25.0 + air.y * 8.0 + time * 1.4);
        float swell = sin(air.y * 126.0 + time * 6.0 + current * 1.6);
        float ripple = sin(air.y * 279.0 + air.x * 31.0 + time * 9.0);
        float lift = sin(air.y * 109.0 + air.x * 43.0 + time * 4.7);
        float strength = ground * min(uSize.y * 0.0093, 10.5);
        if (uFireRoom > 0.0) {
            // Heat rises from the flame strips along the floor and the two walls.
            float floorPlumes = smoothstep(0.43, 0.88, uv.y) * (0.86 + 0.14 * current);
            float wallPlumes = (1.0 - smoothstep(0.04, 0.28, sideDistance))
                * smoothstep(0.12, 0.68, uv.y) * (0.84 + 0.16 * lift);
            strength = max(floorPlumes, wallPlumes) * min(uSize.y * 0.0115, 13.0);
        }
        return vec2(0.68 * swell + 0.22 * ripple + 0.10 * current, lift * 0.26) * edge * strength;
    }
    vec4 photo(vec2 p) { return texture(uTexture, (p - uCover.xy) * uCover.zw); }

    float luma(vec3 rgb) { return dot(rgb, vec3(0.2126, 0.7152, 0.0722)); }

    float brightDetail(vec2 p) {
        return smoothstep(0.49, 0.84, luma(photo(clamp(p, vec2(0.0), uSize)).rgb));
    }

    vec3 sceneLighting(vec3 rgb) {
        float tone = luma(rgb);
        rgb *= mix(uLightColors[0], uLightColors[1], smoothstep(0.13, 0.77, tone));
        rgb = clamp(rgb, 0.0, 1.0);
        vec3 light = uLightColors[2] * (1.0 - smoothstep(0.05, 0.71, tone));
        if (uLightColors[3].r > 0.0) {
            // A few widely spaced taps soften the bright edges without blurring the backdrop.
            vec2 d = vec2(clamp(min(uSize.x, uSize.y) * 0.018, 4.0, 22.0), 0.0);
            float halo = (brightDetail(vPoint + d.xy) + brightDetail(vPoint - d.xy)
                + brightDetail(vPoint + d.yx) + brightDetail(vPoint - d.yx)) * 0.25;
            light += uLightColors[3] * halo;
        }
        return rgb + light * (1.0 - rgb);
    }

    vec2 underwaterRefraction(vec2 p) {
        vec2 q = p / uSize.y;
        float swell = sin(q.y * 18.0 + q.x * 9.0 + uUnderwaterTime * 0.82);
        float crossWave = sin(q.x * 23.0 - q.y * 13.0 - uUnderwaterTime * 0.56);
        float wave = sin(q.y * 39.0 - q.x * 15.0 + uUnderwaterTime * 1.18);
        vec2 edge = min(p, uSize - p) / uSize;
        float inset = smoothstep(0.0, 0.036, min(edge.x, edge.y));
        return vec2(0.76 * swell + 0.24 * wave, 0.55 * crossWave - 0.22 * swell)
            * min(0.006 * uSize.y, 7.0) * inset;
    }

    vec4 snowdrifts() {
        vec2 uv = vPoint / uSize;
        float rise = smoothstep(0.0, 0.18, uSnowDepth);
        float ridge = 0.032 * sin(uv.x * 14.0 + 1.4) + 0.022 * sin(uv.x * 24.0 - 1.0);
        float bank = 1.0 - uSnowDepth * 0.86 + ridge * rise;
        float back = smoothstep(-0.003, 0.003, uv.y - bank);
        vec3 distant = mix(vec3(0.82, 0.91, 0.96), vec3(0.44, 0.61, 0.74), smoothstep(0.0, 0.16, uv.y - bank));
        float second = bank + (0.075 + 0.041 * sin(uv.x * 10.0 - 1.5)) * rise;
        float front = smoothstep(-0.002, 0.003, uv.y - second);
        vec3 close = mix(vec3(0.93, 0.98, 1.0), vec3(0.60, 0.74, 0.84), smoothstep(0.0, 0.29, uv.y - second));
        float glint = step(0.992, hash(floor(vPoint)));
        vec3 drifts = min(vec3(1.0), mix(distant, close, front) + glint * 0.10);
        return vec4(drifts, max(back, front));
    }
    void main() {
        vec2 p = vPoint;
        if (uHeatTime >= 0.0) p += heatRefraction(p, uHeatTime);
        if (uUnderwaterTime >= 0.0) p += underwaterRefraction(p);
        if (uDistortion.x > 0.0) {
            vec2 n = (p - uDrift) * uDistortion.yz;
            p += (vec2(turbulence(n), turbulence(n + vec2(42.2, 15.8))) - 0.5) * uDistortion.x;
        }
        vec4 source = photo(p);
        if (uFeyTime >= 0.0) {
            vec2 uv = vPoint / uSize;
            vec2 radial = (uv - vec2(0.49, 0.43)) * vec2(1.42, 1.0);
            float radius = length(radial);
            float wavering = noise(uv * vec2(8.0, 5.0) + vec2(uFeyTime * 0.09, 0.0));
            float prism = smoothstep(0.38, 0.79, radius) * mix(0.32, 1.0, wavering);
            vec2 shift = radial * prism * min(0.027 * uSize.y, 16.0);
            source.r = photo(clamp(p + shift, vec2(0.0), uSize)).r;
            source.b = photo(clamp(p - shift, vec2(0.0), uSize)).b;
        }
        if (uBlur > 0.0) {
            vec2 d = vec2(uBlur * 1.41421356, 0.0);
            source = source * 0.25 + (photo(p + d.xy) + photo(p - d.xy) + photo(p + d.yx) + photo(p - d.yx)) * 0.125
                + (photo(p + d.xx) + photo(p - d.xx) + photo(p + vec2(d.x, -d.x)) + photo(p + vec2(-d.x, d.x))) * 0.0625;
        }
        vec3 rgb = source.rgb / max(source.a, 0.0001);
        for (int i = 0; i < ${maxOperations}; i++) {
            vec2 op = uColorGrade[i];
            if (op.x == 0.0) break;
            if (op.x == 1.0) rgb = mix(vec3(dot(rgb, vec3(0.213, 0.715, 0.072))), rgb, op.y);
            else if (op.x == 2.0) rgb *= op.y;
            else if (op.x == 3.0) rgb = (rgb - 0.5) * op.y + 0.5;
            else if (op.x == 4.0) rgb = mix(rgb, sepia(rgb), op.y);
            else if (op.x == 5.0) rgb = hueRotate(rgb, op.y);
            else rgb = mix(rgb, vec3(dot(rgb, vec3(0.2126, 0.7152, 0.0722))), op.y);
            rgb = clamp(rgb, 0.0, 1.0);
        }
        if (uRelight > 0.0) rgb = sceneLighting(rgb);
        color = vec4(rgb * source.a, source.a);
        if (uSnowDepth > 0.0) {
            vec4 snow = snowdrifts();
            color = vec4(snow.rgb * snow.a, snow.a) + color * (1.0 - snow.a);
        }
    }
`;

export function describeGrade(css) {
    css = css.replace(/\s+/g, ' ').trim();
    const blur = Number(css.match(/blur\(([\d.]+)px\)/)?.[1] ?? 0);
    css = css.replace(/blur\([\d.]+px\)/g, '').trim().replace(/\s+/g, ' ');
    if (css === 'none') css = '';
    const entries = [...css.matchAll(/([a-z-]+)\((-?\d+(?:\.\d+)?(?:e[+-]?\d+)?)(deg)?\)/gi)];
    if (entries.length > maxOperations || entries.map(entry => entry[0]).join(' ') !== css) {
        throw new Error(`Unsupported color grade: ${css}`);
    }
    const data = new Float32Array(maxOperations * 2);
    for (let i = 0; i < entries.length; i++) {
        const [, op, value, unit] = entries[i];
        const code = operations.indexOf(op) + 1;
        if (!code || (op === 'hue-rotate') !== Boolean(unit)) throw new Error(`Unsupported color operation: ${op}`);
        data[i * 2] = code;
        data[i * 2 + 1] = Number(value) * (unit ? Math.PI / 180 : 1);
    }
    return { data, blur };
}

const triangle = value => 1 - Math.abs(value % 2 - 1);

export class ColorGradePixiMesh extends PixiBackgroundQuad {
    async init(canvas, resource, kind) {
        await super.init(canvas, resource, kind, {
            fragment, name: 'vn-color-grade',
            uniforms: {
                uColorGrade: { value: new Float32Array(maxOperations * 2), type: 'vec2<f32>', size: maxOperations },
                uDistortion: { value: new Float32Array(4), type: 'vec4<f32>' },
                uDrift: { value: new Float32Array(2), type: 'vec2<f32>' },
                uBlur: { value: 0, type: 'f32' },
                uHeatTime: { value: -1, type: 'f32' },
                uFireRoom: { value: 0, type: 'f32' },
                uSnowDepth: { value: 0, type: 'f32' },
                uUnderwaterTime: { value: -1, type: 'f32' },
                uFeyTime: { value: -1, type: 'f32' },
                uRelight: { value: 0, type: 'f32' },
                uLightColors: { value: new Float32Array(12), type: 'vec3<f32>', size: 4 }
            }
        });
    }

    render(time, grade, next = grade, mix = 0) {
        this.uniforms.uColorGrade.set(grade.data);
        if (mix) {
            for (let i = 1; i < grade.data.length; i += 2) {
                this.uniforms.uColorGrade[i] += (next.data[i] - grade.data[i]) * mix;
            }
        }
        this.uniforms.uDistortion.set(distortions[grade.distortion] ?? [0, 0, 0, 0]);
        this.uniforms.uBlur = grade.blur;
        this.uniforms.uHeatTime = grade.heat ? time : -1;
        this.uniforms.uFireRoom = grade.heat === 'room' ? 1 : 0;
        this.uniforms.uUnderwaterTime = grade.underwater ? time : -1;
        this.uniforms.uFeyTime = grade.fey ? time : -1;
        const palette = lighting[grade.lighting];
        this.uniforms.uRelight = palette ? 1 : 0;
        if (palette) this.uniforms.uLightColors.set(palette);
        const drift = this.uniforms.uDrift;
        if (grade.distortion === 'dream') drift.set([150 * triangle(time / 16), 80 * triangle(time / 22)]);
        if (grade.distortion === 'eldritch') drift.set([time * 512 / 22, time * 256 / 30]);
        super.render();
    }
}
