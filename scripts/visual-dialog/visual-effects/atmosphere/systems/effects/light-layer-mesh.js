import { GlProgram, Mesh, Shader, UniformGroup } from '../../../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';
import { backgroundQuadGeometry, backgroundQuadVertex } from './background/pixi-background-quad.js';
import { FULL_LIGHT_ANGLE, LIGHT_ANIMATIONS, MAX_LIGHTS } from '../../../../overlay/vn-lights.js';

// Each light has an angular spread, a hot core, a flicker and an optional animation (pulse, flame, wave, chroma, sweep, mist, rays;
// the index is the position in LIGHT_ANIMATIONS). Three kinds of canvas share this shader:
// - additive (uMode 1): the lights' colours are summed and the canvas is blended with CSS plus-lighter, so the light is added
//   to the picture and the texture keeps its contrast and colour (a clean, cinematic light);
// - mixed (uMode 0): the lights are laid over each other as translucent colour with plain source-over, which tints and flattens
//   what they cover. This canvas also carries the shade: where a light asks for it, the rest of the layer is darkened except
//   where any light reaches (even the additive ones: uD.x zeroes only their colour).
// - dark (uMode 2): an opaque canvas of multipliers, blended with CSS multiply: each source scales what is under it towards its colour
//   (black by default), so the picture keeps its texture while it sinks into the dark.
// The output of the other two is premultiplied (colour is never above alpha).
const fragment = `#version 300 es
precision highp float;
in vec2 vPoint;
uniform float uTime;
uniform float uCount;
uniform float uShade;
uniform float uMode;
uniform vec4 uA[${MAX_LIGHTS}];   // x, y (pixels), radius (pixels), direction (radians)
uniform vec4 uB[${MAX_LIGHTS}];   // colour, intensity
uniform vec4 uC[${MAX_LIGHTS}];   // softness, core, flicker, half-angle (radians, 0 = full circle)
uniform vec4 uD[${MAX_LIGHTS}];   // 1 when this canvas draws the light's colour
uniform vec4 uE[${MAX_LIGHTS}];   // animation index, speed, amount
out vec4 outColor;

float flicker(float t, float i) {
    float s = 0.5 * sin(t * 11.0 + i * 5.3) + 0.3 * sin(t * 23.7 + i * 2.1) + 0.2 * sin(t * 47.3 + i * 7.7);
    return 0.5 + 0.5 * s;
}

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

vec3 hueRotate(vec3 color, float angle) {
    vec3 k = vec3(0.57735027);
    return color * cos(angle) + cross(k, color) * sin(angle) + k * dot(k, color) * (1.0 - cos(angle));
}

void main() {
    vec3 rgb = vec3(0.0);
    float alpha = 0.0;
    float unlit = 1.0;
    vec3 veil = vec3(1.0);
    for (int i = 0; i < ${MAX_LIGHTS}; i++) {
        if (float(i) >= uCount) break;
        vec4 a = uA[i];
        vec4 b = uB[i];
        vec4 c = uC[i];
        float draws = uD[i].x;
        vec4 e = uE[i];
        int kind = int(e.x + 0.5);
        float amt = e.z;
        float ph = uTime * mix(0.1, 1.5, e.y) * 6.2831853 + float(i) * 1.7;
        float radius = a.z;
        float rot = a.w;
        float boost = 1.0;
        vec3 color = b.rgb;
        vec2 sway = vec2(0.0);
        if (kind == 1) {
            float s = sin(ph);
            radius *= 1.0 + 0.25 * amt * s;
            boost = 1.0 - 0.4 * amt * (0.5 - 0.5 * s);
        } else if (kind == 2) {
            float fl = flicker(ph * 0.3, float(i) + 3.0);
            radius *= 1.0 + 0.28 * amt * (fl - 0.5);
            boost = 1.0 - 0.35 * amt * (1.0 - fl);
            rot += 0.2 * amt * (fl - 0.5);
            sway = vec2(flicker(ph * 0.21, float(i) + 9.0) - 0.5, flicker(ph * 0.27, float(i) + 13.0) - 0.5) * 0.12 * amt * radius;
        } else if (kind == 4) {
            color = mix(b.rgb, hueRotate(b.rgb, ph), clamp(amt * 2.0, 0.0, 1.0));
        } else if (kind == 5 && c.w > 0.0) {
            rot += ph;
        }
        vec2 d = vPoint - a.xy - sway;
        float dist = length(d);
        float r = dist / max(radius, 1.0);
        float shape = 1.0 - smoothstep(mix(0.9, 0.0, c.x), 1.0, r);
        shape *= shape;
        if (kind == 3) {
            shape *= 1.0 - 0.7 * amt * (0.5 + 0.5 * sin(r * 11.0 - ph));
        } else if (kind == 5 && c.w == 0.0) {
            shape *= mix(1.0, 2.0 * pow(0.5 + 0.5 * cos(atan(d.y, d.x) - ph), 2.0), amt);
        } else if (kind == 6) {
            vec2 q = d / max(radius, 1.0) * 2.5 + vec2(ph * 0.12, -ph * 0.08);
            float n = 0.6 * valueNoise(q) + 0.4 * valueNoise(q * 2.3 + 7.0);
            shape *= clamp(1.0 - amt + amt * n * 1.8, 0.0, 1.0);
        } else if (kind == 7) {
            float ray = 0.5 + 0.5 * sin(atan(d.y, d.x) * 14.0 + ph * 0.4);
            shape *= mix(1.0, ray * ray * 2.0, amt);
        }
        if (c.w > 0.0) {
            vec2 dir = vec2(-sin(rot), cos(rot));
            float angle = acos(clamp(dot(d, dir) / max(dist, 0.001), -1.0, 1.0));
            float penumbra = mix(0.05, 0.85, c.x) * min(c.w, 3.14159265 - c.w);
            shape *= 1.0 - smoothstep(c.w - penumbra, c.w, angle);
        }
        float flick = 1.0 - c.z * 0.65 * flicker(uTime, float(i));
        float core = c.y * exp(-pow(dist / (radius * 0.14), 1.6));
        float lit = clamp(shape * b.w * boost + core, 0.0, 1.0) * flick * draws;
        if (uMode > 1.5) {
            veil *= mix(vec3(1.0), color, lit);
        } else if (uMode > 0.5) {
            rgb += color * lit;
        } else {
            rgb = rgb * (1.0 - lit) + color * lit;
            alpha += lit * (1.0 - alpha);
        }
        unlit *= 1.0 - clamp(shape * flick, 0.0, 1.0);
    }
    if (uMode > 1.5) {
        outColor = vec4(veil, 1.0);
        return;
    }
    if (uMode > 0.5) {
        rgb = min(rgb, 1.0);
        outColor = vec4(rgb, max(rgb.r, max(rgb.g, rgb.b)));
        return;
    }
    float dark = uShade * unlit;
    outColor = vec4(rgb, alpha + dark * (1.0 - alpha));
}
`;

const MODE_UNIFORM = { mix: 0, add: 1, dark: 2 };
const hexToRgb = hex => [1, 3, 5].map(offset => parseInt(hex.slice(offset, offset + 2), 16) / 255);

export class LightLayerMesh {
    constructor(stage) {
        this.uniforms = new UniformGroup({
            uSize: { value: new Float32Array(2), type: 'vec2<f32>' },
            uTime: { value: 0, type: 'f32' },
            uCount: { value: 0, type: 'f32' },
            uShade: { value: 0, type: 'f32' },
            uMode: { value: 0, type: 'f32' },
            uA: { value: new Float32Array(MAX_LIGHTS * 4), type: 'vec4<f32>', size: MAX_LIGHTS },
            uB: { value: new Float32Array(MAX_LIGHTS * 4), type: 'vec4<f32>', size: MAX_LIGHTS },
            uC: { value: new Float32Array(MAX_LIGHTS * 4), type: 'vec4<f32>', size: MAX_LIGHTS },
            uD: { value: new Float32Array(MAX_LIGHTS * 4), type: 'vec4<f32>', size: MAX_LIGHTS },
            uE: { value: new Float32Array(MAX_LIGHTS * 4), type: 'vec4<f32>', size: MAX_LIGHTS },
        });
        this.shader = new Shader({
            glProgram: GlProgram.from({ vertex: backgroundQuadVertex, fragment, name: 'vn-light-layer' }),
            resources: { lights: this.uniforms },
        });
        this.mesh = new Mesh({ geometry: backgroundQuadGeometry(), shader: this.shader });
        stage.addChild(this.mesh);
    }

    /** `kind` is the canvas kind: `mix`, `add` or `dark`. */
    render(surface, lights, seconds, kind) {
        const width = surface.renderer.width, height = surface.renderer.height;
        const { uniforms } = this.uniforms;
        uniforms.uSize[0] = width;
        uniforms.uSize[1] = height;
        uniforms.uTime = seconds;
        uniforms.uCount = lights.length;
        uniforms.uMode = MODE_UNIFORM[kind];
        uniforms.uShade = kind === 'mix' ? Math.max(0, ...lights.map(light => light.shade)) / 100 : 0;
        lights.forEach((light, i) => {
            const [r, g, b] = hexToRgb(light.color);
            uniforms.uA.set([light.x / 100 * width, light.y / 100 * height, light.width / 200 * width, light.rotation * Math.PI / 180], i * 4);
            uniforms.uB.set([r, g, b, light.intensity / 100], i * 4);
            uniforms.uC.set([light.softness / 100, light.core / 100, light.flicker / 100,
                light.angle < FULL_LIGHT_ANGLE ? light.angle * Math.PI / FULL_LIGHT_ANGLE : 0], i * 4);
            uniforms.uD.set([kind !== 'mix' || light.mode === 'mix' ? 1 : 0, 0, 0, 0], i * 4);
            uniforms.uE.set([LIGHT_ANIMATIONS.indexOf(light.animation), light.speed / 100, light.amount / 100, 0], i * 4);
        });
        surface.present();
    }

    destroy() {
        this.mesh.geometry.destroy(true);
        this.mesh.destroy();
        this.shader.destroy();
    }
}
