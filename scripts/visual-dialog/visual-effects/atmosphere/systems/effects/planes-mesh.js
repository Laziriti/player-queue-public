import { GlProgram, Mesh, Shader, UniformGroup } from '../../../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';
import { backgroundQuadGeometry, backgroundQuadVertex } from './background/pixi-background-quad.js';
import { valueNoise2D } from './shader-noise.js';

const fragment = `#version 300 es
precision highp float;
in vec2 vPoint;
uniform vec2 uSize;
uniform float uTime;
uniform int uPlane;
out vec4 outColor;

${valueNoise2D}

float softLine(float distance, float width) {
    return exp(-abs(distance) / width);
}

float clouds(vec2 p) {
    return 0.62 * noise(p) + 0.26 * noise(p * 2.1 + 7.0) + 0.12 * noise(p * 4.3 - 3.0);
}

vec4 ethereal(vec2 uv, vec2 p) {
    vec2 drift = vec2(uTime * 0.075, 0.0);
    float farVeil = clouds(p * vec2(3.2, 10.0) + drift + 9.0);
    float nearVeil = clouds(p * vec2(3.7, 17.0) - 1.8 * drift);
    float height = uv.y + 0.09 * sin(p.x * 3.4 + uTime * 0.19);
    float veil = smoothstep(0.34, 0.72, farVeil) * softLine(height - 0.56, 0.34);
    float wisps = smoothstep(0.43, 0.78, nearVeil) * softLine(height - 0.74, 0.23);
    float light = clouds(p * 2.1 + drift * 0.5);
    vec3 pearl = mix(vec3(0.63, 0.69, 0.86), vec3(0.91, 0.87, 0.96), smoothstep(0.22, 0.72, light));
    return vec4(pearl, 0.07 + 0.49 * veil + 0.32 * wisps);
}

float stars(vec2 p, float scale, float density) {
    vec2 grid = p * scale;
    vec2 cell = floor(grid);
    float seed = hash(cell);
    if (seed < density) return 0.0;
    vec2 center = 0.17 + 0.66 * vec2(hash(cell + 17.0), hash(cell - 31.0));
    float r = length((fract(grid) - center) / scale);
    float width = mix(0.0009, 0.0021, seed) + 0.32 / uSize.y;
    float twinkle = 0.70 + 0.30 * sin(uTime * (0.6 + seed) + seed * 42.0);
    return twinkle * (softLine(r, width) + 0.16 * softLine(r, width * 3.6));
}

float deepEtherealMotes(vec2 p) {
    float scale = 17.0;
    vec2 grid = p * scale;
    vec2 cell = floor(grid);
    float seed = hash(cell);
    if (seed < 0.92) return 0.0;
    // Both the disc and its faint halo fall to zero well inside the cell.
    vec2 center = 0.25 + 0.5 * vec2(hash(cell + 17.0), hash(cell - 31.0));
    float distance = length(fract(grid) - center);
    float pixel = scale / uSize.y;
    float radius = min(mix(0.66, 1.4, hash(cell + 6.0)) * pixel, 0.080);
    float aa = min(0.5 * pixel, 0.035);
    float disc = 1.0 - smoothstep(radius - aa, radius + aa, distance);
    float halo = 1.0 - smoothstep(radius, min(radius + 2.2 * pixel, 0.235), distance);
    float flicker = 0.82 + 0.18 * sin(uTime * 0.76 + seed * 151.0);
    return (0.77 * disc + 0.12 * halo) * flicker;
}

vec4 deepEthereal(vec2 p) {
    float t = uTime;
    // Broad pockets of light carry smaller, slightly sheared wisps.
    float fold = noise(p * 3.1 + vec2(t * 0.038, 8.0));
    vec2 q = vec2(p.x + 0.29 * p.y, p.y + 0.24 * p.x) + vec2(0.11, 0.44) * (fold - 0.5);
    float far = noise(q * vec2(3.0, 6.7) + vec2(5.0 - t * 0.10, t * 0.037));
    float threads = noise((q + vec2(0.18 * far, -0.19 * far)) * vec2(8.0, 18.5) - vec2(t * 0.19, 3.0));
    float lace = noise(vec2(q.x - 0.27 * q.y, q.y + 0.14 * q.x) * vec2(23.0, 51.0) + vec2(t * 0.34, 6.0));
    float current = far * 0.60 + threads * 0.29 + lace * 0.11;
    float silver = 0.14 + 0.66 * smoothstep(0.28, 0.79, current);
    silver += 0.16 * smoothstep(0.57, 0.83, threads * 0.74 + lace * 0.26) * far;
    // Color lives in the steel-blue and lavender midtones. Glints keep a nearly neutral crest.
    float opal = smoothstep(0.27, 0.73, fold * 0.77 + threads * 0.23);
    vec3 shade = mix(vec3(0.16, 0.25, 0.42), vec3(0.31, 0.23, 0.39), opal);
    vec3 sheen = mix(vec3(0.64, 0.83, 0.94), vec3(0.83, 0.77, 0.91), opal);
    vec3 sea = mix(shade, sheen, silver);
    float alpha = 0.43 + silver * 0.28;

    // Only short stretches of each crest catch the light as it passes through.
    float crest = current + 0.045 * sin(t * 0.34 + q.x * 5.0);
    float rim = 1.0 - smoothstep(0.010, 0.067, abs(crest - 0.68));
    float glint = rim * smoothstep(0.48, 0.79, 0.59 * threads + 0.41 * lace);
    sea = mix(sea, vec3(0.96, 0.98, 1.0), 0.63 * glint);
    alpha += 0.13 * glint;

    float motes = deepEtherealMotes(p + vec2(-t * 0.0024, t * 0.0016));
    sea = mix(sea, vec3(0.97, 0.98, 1.0), motes);
    alpha = mix(alpha, 0.98, motes);

    return vec4(sea, alpha);
}

vec4 shadow(vec2 uv, vec2 p) {
    float edge = smoothstep(0.21, 0.94, length((uv - vec2(0.50, 0.38)) * vec2(1.65, 1.1)));
    vec2 sweep = vec2(p.x + p.y * 0.85, p.y - p.x * 0.32);
    float drift = uTime * 0.15;
    float smoke = clouds(sweep * vec2(7.0, 2.8) + vec2(-drift, drift * 0.46));
    float tendrils = smoothstep(0.47, 0.74, smoke + 0.22 * edge);
    float hollow = 1.0 - smoothstep(0.0, 0.64, length((uv - vec2(0.5, 0.32)) * vec2(1.12, 1.3)));
    vec3 ink = mix(vec3(0.11, 0.13, 0.18), vec3(0.018, 0.021, 0.043), tendrils);
    return vec4(ink, clamp(0.11 * hollow + 0.51 * edge + 0.47 * tendrils, 0.0, 0.83));
}

vec4 fey(vec2 uv, vec2 p) {
    vec2 drift = vec2(uTime * 0.105, -uTime * 0.065);
    float canopy = clouds(p * vec2(9.5, 7.1) + drift + 2.7);
    float dapple = smoothstep(0.50, 0.78, canopy) * (0.96 - 0.58 * uv.y);
    float edge = smoothstep(0.43, 1.06, length((uv - 0.5) * vec2(1.9, 1.5)));
    float refraction = noise(p * 3.5 - drift * 0.53);
    float arc = length((uv - vec2(0.49, 0.43)) * vec2(1.42, 1.0)) + 0.12 * refraction;
    float prism = softLine(arc - 0.67, 0.08) * edge;
    float spectralPhase = arc * 31.0 + refraction * 4.3;
    vec3 spectral = 0.60 + 0.38 * cos(spectralPhase + vec3(0.0, 4.18, 2.09));
    float pollen = stars(p - vec2(uTime * 0.018, -uTime * 0.021), 16.0, 0.91);
    vec3 energy = vec3(1.0, 0.87, 0.44) * (dapple * 0.49 + pollen * 0.44)
        + spectral * prism * 0.53 + vec3(0.15, 0.37, 0.28) * edge * 0.23;
    float light = max(energy.r, max(energy.g, energy.b));
    float alpha = min(0.84, 0.02 + light);
    return vec4(energy / alpha, alpha);
}

void main() {
    vec2 uv = vPoint / uSize;
    vec2 p = (vPoint - uSize * 0.5) / uSize.y;
    vec4 material;
    if (uPlane == 1) material = deepEthereal(p);
    else if (uPlane == 2) material = shadow(uv, p);
    else if (uPlane == 3) material = fey(uv, p);
    else material = ethereal(uv, p);
    outColor = vec4(clamp(material.rgb, 0.0, 1.0) * material.a, material.a);
}
`;

const planeIndex = { deep_ethereal: 1, shadow: 2, fey: 3 };

export class PlanesMesh {
    constructor(stage, variant) {
        this.uniforms = new UniformGroup({
            uSize: { value: new Float32Array(2), type: 'vec2<f32>' },
            uTime: { value: 0, type: 'f32' },
            uPlane: { value: Object.hasOwn(planeIndex, variant) ? planeIndex[variant] : 0, type: 'i32' },
        });
        this.shader = new Shader({
            glProgram: GlProgram.from({ vertex: backgroundQuadVertex, fragment, name: 'vn-planes' }),
            resources: { planes: this.uniforms },
        });
        this.mesh = new Mesh({ geometry: backgroundQuadGeometry(), shader: this.shader });
        stage.addChild(this.mesh);
    }

    render(surface, seconds) {
        const { uniforms } = this.uniforms;
        uniforms.uSize[0] = surface.renderer.width;
        uniforms.uSize[1] = surface.renderer.height;
        uniforms.uTime = seconds;
        surface.present();
    }

    destroy() {
        this.mesh.geometry.destroy(true);
        this.mesh.destroy();
        this.shader.destroy();
    }
}
