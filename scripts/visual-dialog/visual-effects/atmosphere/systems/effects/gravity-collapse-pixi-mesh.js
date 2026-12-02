import { valueNoise2D } from './shader-noise.js';
import { Color } from '../../../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';
import { PixiBackgroundQuad } from './background/pixi-background-quad.js';
import { VISUAL_EFFECT_SETTINGS } from '../../config/visual-effect-settings.js';

const { gravitySize, gravityRefraction, gravityRingColor } = VISUAL_EFFECT_SETTINGS;
const ringBase = new Color(gravityRingColor.initial).toArray();

const fragment = `#version 300 es
    in vec2 vPoint;
    uniform sampler2D uTexture;
    uniform vec2 uSize;
    uniform vec2 uCenter;
    uniform vec4 uCover;
    uniform float uTime;
    uniform float uOpen;
    uniform float uScale;
    uniform float uRefraction;
    uniform vec3 uRingTint;
    out vec4 color;

${valueNoise2D}

    float line(float distance, float width) {
        float x = distance / width;
        return exp(-x * x);
    }

    vec4 background(vec2 point) {
        return texture(uTexture, (point - uCover.xy) * uCover.zw);
    }

    // Shear the fine bands at different orbital speeds. Using a direction on the
    // unit circle keeps the texture continuous where the azimuth wraps around.
    float flow(float azimuth, float radius) {
        float a = azimuth - uTime * 0.85 / pow(max(radius, 1.0), 1.35) + radius * 2.4;
        vec2 p = vec2(cos(a), sin(a)) * 2.5 + vec2(radius * 8.0, -radius * 3.5);
        return 0.56 * noise(p) + 0.29 * noise(p * 2.35 + 7.0) + 0.15 * noise(p * 5.1 + 14.0);
    }

    void main() {
        vec2 center = uSize * uCenter;
        float scale = min(uSize.x, uSize.y) * 0.153 * uScale * mix(0.12, 1.0, uOpen);
        vec2 p = (vPoint - center) / scale;
        float r = length(p);
        float coverage = (1.0 - smoothstep(3.3, 5.1, r)) * smoothstep(0.0, 0.35, uOpen);
        if (coverage < 0.001) discard;

        // Inverse radial sampling pulls the same image or decoded video frame into arcs.
        vec2 ray = p / max(r, 0.001);
        float bend = uRefraction * 1.62 / max(r, 0.88) * (1.0 - smoothstep(2.4, 5.0, r));
        vec4 scene = background(center + (p - ray * bend) * scale);
        if (uRefraction > 0.0 && r > 0.86 && r < 1.5) {
            float rimImage = line(r - 1.18, 0.095);
            vec4 counterImage = background(center - ray * (0.42 + (r - 1.07) * 4.0) * scale);
            scene = mix(scene, counterImage, rimImage * 0.58 * min(uRefraction, 1.0));
        }
        scene.rgb *= 1.0 - 0.48 * line(r - 1.25, 1.35);

        float aa = 1.4 / scale;
        float horizon = 1.0 - smoothstep(0.98 - aa, 0.98 + aa, r);
        vec3 result = mix(scene.rgb, vec3(0.003, 0.001, 0.005), horizon);
        vec3 glow = vec3(0.0);

        // A tilted equatorial disk. Its far side disappears behind the silhouette,
        // while the near side remains in front. The upper arc is a separate image.
        vec2 q = mat2(0.976, 0.219, -0.219, 0.976) * p;
        vec2 orbit = vec2(q.x, (q.y - 0.16) / 0.32);
        float diskR = length(orbit);
        float diskA = atan(orbit.y, orbit.x);
        float disk = smoothstep(1.12, 1.43, diskR) * (1.0 - smoothstep(2.62, 3.37, diskR));
        float nearSide = smoothstep(-0.05, 0.08, orbit.y);
        disk *= mix(1.0 - horizon, 1.0, nearSide);
        float gas = 0.0;
        if (disk > 0.001) {
            float textureValue = flow(diskA, diskR);
            float bands = 0.46 + 0.54 * pow(0.5 + 0.5 * sin(diskR * 29.0 + textureValue * 5.0), 2.0);
            float temperature = exp(-(diskR - 1.3) * 1.12);
            float brightSide = 0.37 + 0.63 * smoothstep(-0.72, 0.62, -orbit.x / diskR);
            gas = disk * bands * (0.22 + 2.1 * pow(textureValue, 2.25)) * brightSide;
            vec3 amber = mix(vec3(0.73, 0.085, 0.025), vec3(1.0, 0.66, 0.29), temperature);
            glow += amber * gas * (0.54 + temperature * 0.78);
        }

        float lensedGlow = 0.0;
        if (r > 0.86 && r < 2.28) {
            float upper = smoothstep(0.02, 0.74, -q.y / r);
            float arcR = 1.14 + 0.24 * upper;
            float arc = line(r - arcR, 0.026 + aa) + 0.54 * line(r - arcR - 0.033, 0.093);
            float streak = flow(atan(p.y, p.x), 1.27);
            float crest = upper * (0.34 + 0.99 * streak) * smoothstep(0.98, 1.03, r);
            lensedGlow = arc * crest;
            glow += vec3(1.0, 0.47, 0.15) * lensedGlow;
            glow += vec3(0.32, 0.115, 0.060) * line(r - arcR, 0.30) * crest;
            glow += vec3(0.38, 0.16, 0.085) * line(r - 1.025, 0.016 + aa) * (0.48 + 0.48 * streak);
        }
        glow += vec3(0.34, 0.10, 0.028) * gas * gas;
        result += glow * uRingTint;

        float opacity = max(scene.a, max(horizon, clamp(max(gas, lensedGlow), 0.0, 1.0)));
        color = vec4(min(result, vec3(opacity)), opacity) * coverage;
    }
`;

export class GravityCollapsePixiMesh extends PixiBackgroundQuad {
    async init(canvas, resource, kind) {
        await super.init(canvas, resource, kind, {
            fragment, name: 'vn-gravity-collapse',
            uniforms: {
                uCenter: { value: new Float32Array(2), type: 'vec2<f32>' },
                uTime: { value: 0, type: 'f32' },
                uOpen: { value: 0, type: 'f32' },
                uScale: { value: 1, type: 'f32' },
                uRefraction: { value: 1, type: 'f32' },
                uRingTint: { value: new Float32Array([1, 1, 1]), type: 'vec3<f32>' }
            }
        });
    }

    render(seconds, progress, center, settings) {
        const { size, refraction, ringColor } = settings;
        this.uniforms.uCenter.set(center);
        this.uniforms.uTime = seconds;
        this.uniforms.uOpen = progress * progress * (3 - 2 * progress);
        this.uniforms.uScale = size / gravitySize.initial;
        this.uniforms.uRefraction = refraction / gravityRefraction.initial;
        if (ringColor !== this.ringColor) {
            this.ringColor = ringColor;
            this.uniforms.uRingTint.set(new Color(ringColor).toArray().slice(0, 3).map((channel, i) => channel / ringBase[i]));
        }
        super.render();
    }
}
