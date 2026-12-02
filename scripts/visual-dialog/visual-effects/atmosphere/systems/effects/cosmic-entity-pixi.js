import { valueNoise2D } from './shader-noise.js';
import { Mesh, Shader } from '../../../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';
import { smoothstep } from '../../../../../utils/math.js';
import { PixiSceneSurface } from './scene-layers/pixi-scene-surface.js';
import { backgroundQuadGeometry, backgroundQuadVertex } from './background/pixi-background-quad.js';
import { voidEyeMaterial } from './cosmic-void-eye-shader.js';
import { livingMouthMaterial, voidMouthMaterial } from './cosmic-mouth-shaders.js';
import { sceneIntroClock } from '../../../scene-intro.js';

const shaderHeader = `#version 300 es
    in vec2 vPoint;
    uniform vec2 uSize;
    uniform vec2 uGaze;
    uniform float uTime;
    uniform float uOpen;
    uniform float uReveal;
    out vec4 color;

${valueNoise2D}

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
`;

const livingEyeMaterial = `
    // Comb irregular bands of pigment along the same radial direction, with
    // separate frequencies for the soft tissue, filaments and broken rim.
    vec3 iris(vec2 eye, float r, float aa) {
        vec2 direction = eye / max(r, 0.001);
        vec2 fibers = rotation(direction, 0.05 * uTime + 0.17 * sin(6.0 * r));
        float body = cloud(fibers * 10.0 + r * vec2(5.2, 2.7));
        float strand = noise(fibers * 37.0 + r * vec2(5.5, -7.4) + 2.0 * body);
        float silk = noise(fibers * 80.0 + r * vec2(13.1, 6.2));
        float density = pow(0.46 * body + 0.38 * strand + 0.16 * silk, 1.6);
        float hot = smoothstep(0.16, 0.47, r) * (1.0 - smoothstep(0.69, 0.98, r));
        vec3 steel = mix(vec3(0.025, 0.018, 0.12), vec3(0.26, 0.38, 0.72), density);
        vec3 amber = mix(vec3(0.18, 0.037, 0.048), vec3(1.0, 0.60, 0.13), min(density * 1.9, 1.0));
        vec3 glow = mix(steel, amber, hot);
        float pulse = 0.86 + 0.14 * sin(uTime * 1.23 + 5.0 * r);
        glow += vec3(1.0, 0.53, 0.14) * pow(strand, 4.0) * hot * 0.78 * pulse;
        glow += vec3(0.88, 0.37, 0.12) * line(r - 0.56 - 0.14 * (body - 0.5), 0.035) * body * 0.52;
        float rim = line(r - 0.89 - (body - 0.5) * 0.11, 0.046);
        glow += mix(vec3(0.36, 0.20, 0.84), vec3(0.26, 0.72, 0.98), silk) * rim * (0.17 + 0.36 * strand);
        glow += vec3(0.62, 0.81, 1.0) * glints(rotation(eye, uTime * 0.04) * 19.7) * smoothstep(0.48, 0.94, r);
        glow *= 1.0 - 0.62 * line(r - 0.984, 0.048);

        float taper = pow(max(0.0, 1.0 - pow(abs(eye.y) / 0.83, 1.55)), 0.61);
        float pupilWidth = (0.165 + 0.022 * sin(uTime * 1.31)) * taper;
        float pupilEdge = max(abs(eye.x + eye.y * 0.075) - pupilWidth, abs(eye.y) - 0.83);
        float pupil = 1.0 - smoothstep(-aa, aa, pupilEdge);
        glow += vec3(0.68, 0.24, 0.045) * line(pupilEdge, 0.031) * taper * (0.42 + strand * 0.65);
        return mix(glow, vec3(0.006, 0.002, 0.015) * (1.0 + r), pupil);
    }

    void main() {
        float scale = min(uSize.x * 0.365, uSize.y * 0.655);
        vec2 p = (vPoint - uSize * vec2(0.50, 0.333)) / scale;
        p = rotation(p, 0.108);
        if (abs(p.x) > 1.47 || abs(p.y) > 0.86 || uReveal < 0.001) discard;
        float aa = 1.05 / scale;

        float tissue = cloud(p * vec2(5.6, 9.1) + vec2(1.0, uTime * 0.043));
        float grain = noise(p * 93.0);
        float bodyR = length(vec2(p.x / 1.32, p.y / 0.72));
        float silhouette = 1.0 - smoothstep(0.65, 1.06, bodyR + (tissue - 0.51) * 0.39);
        float mist = (1.0 - smoothstep(0.22, 1.10, bodyR)) * (0.10 + tissue * 0.37);

        // Two independently curved lids meet at the corners, then keep
        // their volume while the upper lid moves down across the lens.
        float arch = pow(max(0.0, 1.0 - p.x * p.x), 0.84);
        float seam = 0.045 * sin(p.x * 4.1) + 0.028 * p.x;
        float top = seam - arch * uOpen * (0.312 + 0.044 * sin(p.x * 3.9 - 0.8));
        float bottom = seam + arch * uOpen * (0.221 - 0.028 * sin(p.x * 3.1));
        float edge = max(abs(p.x) - 1.0, max(top - p.y, p.y - bottom));
        float aperture = (1.0 - smoothstep(-aa, aa, edge)) * smoothstep(0.012, 0.060, uOpen);
        float upper = step(p.y, seam);
        float lidDist = mix(p.y - bottom, top - p.y, upper);

        // Stacked ridges pick up thin light on the faces turned toward the eye.
        float grooves = lidDist + (tissue - 0.5) * (0.017 + 0.08 * smoothstep(0.03, 0.25, lidDist));
        float ridges = 0.0;
        for (int i = 0; i < 5; i++) {
            float n = float(i);
            float offset = 0.036 + n * (0.031 + 0.009 * n) * (0.50 + 0.64 * arch);
            ridges += line(grooves - offset, 0.008 + 0.006 * n) / (1.0 + 0.51 * n);
            ridges -= 0.34 * line(grooves - offset - 0.013, 0.013 + 0.008 * n) / (1.0 + n * 0.44);
        }
        float material = (0.30 + 1.25 * tissue * tissue) * (0.80 + 0.20 * grain);
        float lip = line(lidDist - 0.012, 0.012) * (0.48 + 0.67 * tissue);
        vec3 skin = vec3(0.018, 0.011, 0.045) * material;
        vec3 rimLight = mix(vec3(0.23, 0.099, 0.20), vec3(0.14, 0.15, 0.36), upper);
        skin += rimLight * (max(0.0, ridges) * material + 0.24 * mist) * (0.59 + 0.41 * upper);
        skin += vec3(0.53, 0.28, 0.50) * lip * arch * (0.27 + 0.43 * uOpen);
        float bounced = line(length((p - vec2(uGaze.x * 0.78, bottom + 0.025)) * vec2(1.0, 2.6)), 0.36);
        skin += vec3(0.19, 0.075, 0.035) * bounced * (1.0 - upper) * uOpen * (0.40 + 0.60 * tissue);

        // Long fibers flow out of the socket and dissolve into the scene.
        vec2 mantle = p * vec2(0.94, 1.62);
        float mr = max(length(mantle), 0.001);
        float theta = atan(mantle.y, mantle.x + 0.0001);
        float warp = theta + 1.53 * log(mr + 0.27) + (tissue - 0.5) * 0.9;
        float cords = pow(max(0.0, 0.60 * sin(9.0 * warp) + 0.40 * sin(15.0 * warp + 1.4)), 3.0);
        float mantleMask = smoothstep(0.53, 0.98, mr) * (1.0 - smoothstep(1.01, 1.40, mr));
        skin += vec3(0.24, 0.16, 0.43) * cords * mantleMask * (0.41 + 0.58 * tissue);
        skin += vec3(0.13, 0.10, 0.36) * mist;

        vec3 lens = vec3(0.0);
        if (aperture > 0.001) {
            vec2 eye = rotation((p - uGaze) / vec2(0.329, 0.321), -0.14);
            float r = length(eye);
            float wet = max(0.0, 1.0 - length(p * vec2(0.89, 2.8)));
            float vessels = pow(max(0.0, sin(theta * 19.0 + 15.0 * tissue)), 11.0);
            lens = vec3(0.062, 0.038, 0.099) * (0.45 + 1.6 * wet + 0.47 * tissue);
            lens += vec3(0.18, 0.048, 0.12) * vessels * (1.0 - wet) * 0.36;
            if (r < 1.02) lens = mix(lens, iris(eye, r, aa * 2.1), 1.0 - smoothstep(0.975, 1.018, r));

            // Catchlight belongs to the cornea, above both the pupil and the iris.
            vec2 reflection = rotation(p - vec2(-0.144, -0.121) - uGaze * 0.34, 0.40);
            float glint = line(length(reflection * vec2(0.82, 2.9)), 0.026);
            float streak = line(abs(reflection.y + 0.32 * reflection.x * reflection.x), 0.010)
                * line(reflection.x + 0.018, 0.097) * (0.18 + 0.43 * tissue);
            float bounce = line(length((p - vec2(0.160, 0.125) - uGaze * 0.42) * vec2(0.75, 2.7)), 0.039);
            lens += vec3(0.83, 0.81, 0.98) * (0.65 * glint + streak) + vec3(0.23, 0.31, 0.55) * bounce * 0.39;
            lens *= 0.41 + 0.59 * smoothstep(0.0, 0.051, -edge);
        }

        float skinAlpha = max(silhouette * (0.95 - 0.44 * smoothstep(0.0, 0.88, abs(lidDist))), mist * 0.84);
        float alpha = mix(skinAlpha, 1.0, aperture);
        vec3 rgb = mix(skin * skinAlpha, lens, aperture);
        color = vec4(min(rgb, vec3(alpha)), alpha) * uReveal;
    }
`;

function livingAnimation(t) {
    const reveal = smoothstep(0.05, 1.45, t);
    const blinkTime = (t + 2.2) % 9.4;
    const blink = smoothstep(8.33, 8.51, blinkTime) * (1 - smoothstep(8.57, 8.94, blinkTime));
    const look = (t + 0.1) % 10.9;
    const x = -0.21 + 0.28 * smoothstep(1.25, 1.65, look) + 0.16 * smoothstep(4.35, 4.63, look)
        - 0.21 * smoothstep(6.24, 6.57, look) - 0.23 * smoothstep(10.48, 10.89, look);
    const y = -0.038 + 0.042 * smoothstep(1.25, 1.65, look) - 0.053 * smoothstep(4.35, 4.63, look)
        + 0.031 * smoothstep(6.24, 6.57, look);
    return { open: smoothstep(0.39, 1.82, t) * (1 - 0.995 * blink), reveal, x, y };
}

function voidAnimation(t) {
    return {
        open: smoothstep(0.56, 2.10, t), reveal: smoothstep(0.04, 1.24, t),
        x: -0.12 * (1 - smoothstep(1.24, 1.61, t)) + 0.032 * Math.sin(t * 0.31), y: -0.024
    };
}

function mouthAnimation(t) {
    const clench = 1 - 0.63 * smoothstep(4.15, 4.81, t % 8.8) * (1 - smoothstep(4.9, 5.86, t % 8.8));
    return { open: smoothstep(0.46, 2.15, t) * clench * (0.955 + 0.045 * Math.sin(t * 1.67)), reveal: smoothstep(0.07, 1.12, t) };
}

function voidMouthAnimation(t) {
    return { open: smoothstep(0.63, 2.25, t) * (0.95 + 0.05 * Math.sin(t * 1.31)), reveal: smoothstep(0.08, 1.22, t) };
}

const appearances = {
    eye: { material: livingEyeMaterial, animation: livingAnimation, part: 'eye' },
    void_eye: { material: voidEyeMaterial, animation: voidAnimation, part: 'eye' },
    mouth: { material: livingMouthMaterial, animation: mouthAnimation, part: 'mouth' },
    void_mouth: { material: voidMouthMaterial, animation: voidMouthAnimation, part: 'mouth' }
};

class CosmicEntitySurface extends PixiSceneSurface {
    resize(width, height) {
        super.resize(width, height);
        this.onResize?.();
    }
}

export function startCosmicEntity(overlay, entity, onFallback) {
    const lifetime = new AbortController();
    const surface = new CosmicEntitySurface();
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const { material, animation, part } = appearances[entity];
    const elapsed = sceneIntroClock(overlay);
    let shader, geometry;
    let frame = null;
    let mounted = false;

    const stop = () => {
        if (lifetime.signal.aborted) return;
        lifetime.abort();
        if (frame !== null) cancelAnimationFrame(frame);
        if (mounted) surface.destroy();
        geometry?.destroy();
        shader?.destroy();
    };

    const fallback = () => {
        if (lifetime.signal.aborted) return;
        stop();
        onFallback();
    };

    void (async () => {
        try {
            if (!await surface.mount(overlay, `vn-cosmic-entity-pixi vn-cosmic-${part}-pixi`, lifetime.signal, fallback, 1920) || lifetime.signal.aborted) {
                surface.destroy();
                return;
            }
            mounted = true;
            geometry = backgroundQuadGeometry();
            shader = Shader.from({
                gl: { vertex: backgroundQuadVertex, fragment: shaderHeader + material, name: `vn-cosmic-${entity}`,
                    preferredFragmentPrecision: 'highp' },
                resources: { scene: {
                    uSize: { value: new Float32Array(2), type: 'vec2<f32>' },
                    uGaze: { value: new Float32Array(2), type: 'vec2<f32>' },
                    uTime: { value: 0, type: 'f32' },
                    uOpen: { value: 0, type: 'f32' },
                    uReveal: { value: 0, type: 'f32' },
                } }
            });
            surface.stage.addChild(new Mesh({ geometry, shader }));
            const { uniforms } = shader.resources.scene;
            const draw = (now) => {
                if (overlay.classList.contains('minimized')) return;
                const t = reduced.matches ? 0 : elapsed(now);
                const { open, reveal, x = 0, y = 0 } = reduced.matches
                    ? { open: 1, reveal: 1, x: 0, y: -0.024 } : animation(t);
                uniforms.uSize[0] = surface.width;
                uniforms.uSize[1] = surface.height;
                uniforms.uGaze[0] = x;
                uniforms.uGaze[1] = y;
                uniforms.uTime = reduced.matches ? 0 : t;
                uniforms.uOpen = open;
                uniforms.uReveal = reveal;
                surface.present();
            };
            const loop = now => {
                frame = null;
                try {
                    draw(now);
                    if (!reduced.matches) frame = requestAnimationFrame(loop);
                } catch (error) {
                    console.warn('VN: using the CSS entity after a Pixi rendering failure', error);
                    fallback();
                }
            };
            draw(performance.now());
            if (surface.context.getError() !== surface.context.NO_ERROR) throw new Error('Cosmic entity shader could not render');
            surface.onResize = () => { if (reduced.matches) loop(performance.now()); };
            reduced.addEventListener('change', () => {
                if (frame !== null) cancelAnimationFrame(frame);
                loop(performance.now());
            }, { signal: lifetime.signal });
            if (!reduced.matches) frame = requestAnimationFrame(loop);
        } catch (error) {
            if (!lifetime.signal.aborted) {
                console.warn('VN: using the CSS entity after a Pixi rendering failure', error);
                fallback();
            }
            if (!mounted) surface.destroy();
        }
    })();

    return { stop };
}
