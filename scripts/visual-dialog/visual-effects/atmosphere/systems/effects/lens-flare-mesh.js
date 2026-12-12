import { GlProgram, Mesh, Shader, UniformGroup } from '../../../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';
import { backgroundQuadGeometry, backgroundQuadVertex } from './background/pixi-background-quad.js';
import { valueNoise2D } from './shader-noise.js';

const fragment = `#version 300 es
precision highp float;
in vec2 vPoint;
uniform vec2 uSize;
uniform vec2 uSun;
uniform float uTime;
uniform vec3 uSunColor;
uniform vec3 uStreakColor;
uniform vec4 uLook;
uniform vec4 uShape;
out vec4 outColor;

${valueNoise2D}

// uLook:  x veil, y diffraction spikes, z horizontal streak, w ghost chain.
// uShape: x halo ring, y ghost stretch, z hexagonal aperture, w streak length.
const float GHOSTS = 6.0;

float hexDistance(vec2 p) {
    p = abs(p);
    return max(dot(p, vec2(0.8660254, 0.5)), p.y);
}

// One lens reflection: a soft disc with a brighter rim, lit on the side that faces the sun.
vec3 ghost(vec2 q, vec2 center, vec2 toSun, float radius, vec3 tint, float fill, float rim) {
    vec2 v = (q - center) / radius;
    v.x /= uShape.y;
    float d = mix(length(v), hexDistance(v), uShape.z);
    float disc = 1.0 - smoothstep(0.78, 1.0, d);
    float edge = smoothstep(0.7, 0.97, d) * (1.0 - smoothstep(1.0, 1.14, d));
    float facing = 0.62 + 0.38 * clamp(dot(v, toSun), -1.0, 1.0);
    return tint * (fill * disc + rim * edge) * facing;
}

void main() {
    float aspect = uSize.x / uSize.y;
    vec2 q = vPoint / uSize.y;
    vec2 middle = vec2(0.5 * aspect, 0.5);
    float time = uTime;

    // A slow hand-held sway keeps the sun and every reflection alive without moving the picture.
    vec2 sway = vec2(sin(time * 0.31) * 0.0045, cos(time * 0.27 + 1.1) * 0.0035);
    vec2 sun = uSun * vec2(aspect, 1.0) + sway;
    vec2 d = q - sun;
    float r = length(d);

    // The light opens up when the scene appears, overshoots a little and then settles.
    float ramp = smoothstep(0.0, 1.5, time);
    float peak = exp(-pow((time - 0.95) / 0.6, 2.0));
    float breath = 1.0 + 0.045 * sin(time * 0.7) + 0.025 * sin(time * 1.9 + 1.3);
    float exposure = ramp * (1.0 + 0.4 * peak) * breath;

    // Bloom: a white-hot disc, a warm falloff and a long veil that washes the whole frame.
    float disc = 1.0 - smoothstep(0.011, 0.024, r);
    float core = exp(-r * r / 0.0011);
    float glow = 0.95 * exp(-r * 8.5) + 0.5 * exp(-r * 3.1);
    float wash = exp(-r * 1.05);
    vec3 hot = vec3(1.0, 0.985, 0.94);
    vec3 deep = uSunColor * vec3(1.0, 0.74, 0.5);
    vec3 energy = hot * (5.5 * disc + 3.2 * core)
        + uSunColor * glow
        + deep * uLook.x * (0.2 + 0.8 * wash);

    // Diffraction spikes from the aperture blades: thin rays with a slow shimmer.
    float angle = atan(d.y, d.x) + time * 0.012;
    float rays = pow(abs(cos(angle * 4.0)), 110.0) * exp(-r * 3.2);
    float minor = pow(abs(cos(angle * 6.0 + 0.5)), 220.0) * exp(-r * 6.5);
    float shimmer = 0.82 + 0.18 * sin(time * 2.3 + angle * 5.0);
    energy += mix(hot, uSunColor, 0.4) * uLook.y * (1.5 * rays + 0.6 * minor) * shimmer;

    // The horizontal streak of an anamorphic lens: a hair-thin core inside a wider band.
    float band = exp(-abs(d.y) / 0.0065) * exp(-abs(d.x) / uShape.w);
    float hair = exp(-abs(d.y) / 0.0022) * exp(-abs(d.x) / (uShape.w * 0.45));
    float haze = exp(-abs(d.y) * 6.0) * exp(-abs(d.x) / (uShape.w * 1.4));
    energy += uStreakColor * uLook.z * (1.1 * band + 1.6 * hair + 0.16 * haze)
        * (0.92 + 0.08 * sin(time * 1.3));

    // The 22-degree halo: a faint ring around the sun with its colors split by prismatic dispersion.
    float ringRadius = 0.37;
    vec3 ring = vec3(
        exp(-pow((r - ringRadius * 0.965) / 0.022, 2.0)),
        exp(-pow((r - ringRadius) / 0.022, 2.0)),
        exp(-pow((r - ringRadius * 1.035) / 0.022, 2.0)));
    energy += ring * vec3(1.0, 0.82, 0.78) * uShape.x * 0.5;

    // Ghosts are reflections between lens elements. They sit on the axis through the sun and the middle of the frame,
    // and fade as the sun leaves the picture.
    vec2 axis = middle - sun;
    float reach = 1.0 - smoothstep(0.25, 1.35, length(uSun - 0.5));
    vec2 toSun = normalize(-axis + vec2(0.0001));
    vec3 chain = vec3(0.0);
    chain += ghost(q, sun + axis * 0.30, toSun, 0.050, vec3(1.00, 0.72, 0.42), 0.10, 0.22);
    chain += ghost(q, sun + axis * 0.58, toSun, 0.115, vec3(0.42, 0.86, 0.92), 0.07, 0.19);
    chain += ghost(q, sun + axis * 0.86, toSun, 0.070, vec3(0.92, 0.52, 0.92), 0.12, 0.26);
    chain += ghost(q, sun + axis * 1.22, toSun, 0.165, vec3(0.52, 0.92, 0.58), 0.05, 0.13);
    chain += ghost(q, sun + axis * 1.58, toSun, 0.052, vec3(1.00, 0.86, 0.50), 0.15, 0.29);
    chain += ghost(q, sun + axis * 2.05, toSun, 0.225, vec3(0.58, 0.70, 1.00), 0.04, 0.10);
    energy += chain * uLook.w * reach * (0.5 + 0.5 * ramp);

    vec3 light = 1.0 - exp(-energy * exposure);
    light += (hash(vPoint) - 0.5) / 190.0;
    light = max(light, 0.0);
    outColor = vec4(light, max(light.r, max(light.g, light.b)));
}
`;

// Each variant sets the sun and streak colors plus the strength of every component.
const LOOKS = {
    all: {
        sun: [1.0, 0.8, 0.5], streak: [1.0, 0.86, 0.62],
        look: [0.36, 0.4, 0.34, 1.5], shape: [0.14, 1.0, 0.55, 0.32],
    },
    anamorphic: {
        sun: [1.0, 0.88, 0.7], streak: [0.42, 0.68, 1.0],
        look: [0.2, 0.0, 1.0, 1.0], shape: [0.0, 2.6, 0.0, 0.95],
    },
    noon: {
        sun: [1.0, 0.96, 0.88], streak: [1.0, 0.97, 0.9],
        look: [0.16, 0.85, 0.1, 1.8], shape: [0.4, 1.0, 1.0, 0.25],
    },
};

export class LensFlareMesh {
    constructor(stage, variant) {
        const look = LOOKS[variant] ?? LOOKS.all;
        this.uniforms = new UniformGroup({
            uSize: { value: new Float32Array(2), type: 'vec2<f32>' },
            uSun: { value: new Float32Array([0.72, 0.22]), type: 'vec2<f32>' },
            uTime: { value: 0, type: 'f32' },
            uSunColor: { value: new Float32Array(look.sun), type: 'vec3<f32>' },
            uStreakColor: { value: new Float32Array(look.streak), type: 'vec3<f32>' },
            uLook: { value: new Float32Array(look.look), type: 'vec4<f32>' },
            uShape: { value: new Float32Array(look.shape), type: 'vec4<f32>' },
        });
        this.shader = new Shader({
            glProgram: GlProgram.from({ vertex: backgroundQuadVertex, fragment, name: 'vn-lens-flare' }),
            resources: { flare: this.uniforms },
        });
        this.mesh = new Mesh({ geometry: backgroundQuadGeometry(), shader: this.shader });
        stage.addChild(this.mesh);
    }

    render(surface, seconds, [sunX, sunY]) {
        const { uniforms } = this.uniforms;
        uniforms.uSize[0] = surface.renderer.width;
        uniforms.uSize[1] = surface.renderer.height;
        uniforms.uSun[0] = sunX;
        uniforms.uSun[1] = sunY;
        uniforms.uTime = seconds;
        surface.present();
    }

    destroy() {
        this.mesh.geometry.destroy(true);
        this.mesh.destroy();
        this.shader.destroy();
    }
}
