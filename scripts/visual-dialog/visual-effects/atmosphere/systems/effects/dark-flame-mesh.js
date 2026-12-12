import { GlProgram, Mesh, Shader, UniformGroup } from '../../../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';
import { backgroundQuadGeometry, backgroundQuadVertex } from './background/pixi-background-quad.js';
import { valueNoise2D } from './shader-noise.js';

const fragment = `#version 300 es
precision highp float;
in vec2 vPoint;
uniform vec2 uSize;
uniform float uTime;
out vec4 outColor;

${valueNoise2D}

float fbm(vec2 p) {
    float sum = 0.0, amp = 0.5;
    for (int i = 0; i < 5; i++) {
        sum += amp * noise(p);
        p = p * 2.03 + vec2(17.1, 9.3);
        amp *= 0.5;
    }
    return sum;
}

// Soft heat field of a rising fire. uv.y is the height above the bottom edge in screen heights.
// The noise is warped twice so the flames curl, and stretched upward so they read as tongues, not blobs.
float heat(vec2 uv, float t, float across, float height, float seed, float speed) {
    float x = uv.x * across + seed;
    // Broad beds of fire: some stretches burn tall, some low.
    float bed = 0.45 + 1.1 * fbm(vec2(x * 0.22 + seed, t * 0.1 + seed));
    float y = uv.y / (height * bed);
    vec2 q = vec2(x, uv.y * 1.6 / height - t * speed);
    vec2 warp = vec2(fbm(q * 0.7 + vec2(0.0, t * 0.25)), fbm(q * 0.7 + vec2(5.2, 1.3 - t * 0.25)));
    q += (warp - 0.5) * vec2(1.7, 1.1);
    float n = fbm(q * vec2(1.25, 0.6));
    float envelope = clamp(1.0 - y, 0.0, 1.0);
    return (n - 0.27) * 2.9 * pow(envelope, 0.8);
}

// Color of a heat value: smoky near-black at the rim, indigo, violet, then a pink-white core.
// Returns premultiplied color and alpha.
vec4 shade(float h) {
    float alpha = smoothstep(0.2, 0.4, h) * 0.97;
    vec3 smoke = vec3(0.1, 0.02, 0.28);
    vec3 indigo = vec3(0.16, 0.02, 0.5);
    vec3 violet = vec3(0.62, 0.18, 1.0);
    vec3 core = vec3(1.0, 0.8, 1.0);
    vec3 c = smoke;
    c = mix(c, indigo, smoothstep(0.2, 0.45, h));
    c = mix(c, violet, smoothstep(0.42, 0.78, h));
    c = mix(c, core, smoothstep(0.78, 1.15, h));
    float emit = smoothstep(0.2, 0.95, h);
    return vec4(c * (0.3 + 2.0 * emit * emit) * alpha, alpha);
}

void main() {
    float aspect = uSize.x / uSize.y;
    vec2 q = vPoint / uSize.y;
    vec2 uv = vec2(q.x, 1.0 - q.y);
    float t = uTime;

    float ignite = smoothstep(0.0, 2.2, t);
    float breath = 1.0 + 0.05 * sin(t * 0.8) + 0.03 * sin(t * 2.3 + 1.7);
    float grow = ignite * breath;

    vec4 acc = vec4(0.0);

    // A back row of the same height, slower and a little dimmer, then the front row. A taller back wall reads as a film.
    vec4 back = shade(heat(uv, t, 6.2, 0.62 * grow, 11.0, 0.55) * 0.9);
    back.rgb *= 0.75;
    acc = back + acc * (1.0 - back.a);
    vec4 near = shade(heat(uv, t, 4.6, 0.72 * grow, 3.0, 0.9));
    acc = near + acc * (1.0 - near.a);

    // Light on the room and sparks.
    float flicker = 0.85 + 0.15 * sin(t * 7.1 + sin(t * 3.3) * 2.0) * sin(t * 4.7);
    vec3 glow = vec3(0.45, 0.12, 0.95) * exp(-uv.y * 6.0) * 0.16 * flicker * ignite;

    vec2 g = vec2(uv.x * 22.0, uv.y * 9.0 - t * 1.1);
    vec2 cell = floor(g);
    g.x += sin(t * 1.3 + cell.y * 2.1) * 0.35;
    vec2 f = fract(g) - 0.5;
    vec2 off = (vec2(hash(cell + 7.1), hash(cell + 19.3)) - 0.5) * 0.5;
    float live = step(0.8, hash(cell + 3.7));
    float fade = (1.0 - smoothstep(0.05, 0.7, uv.y)) * (0.5 + 0.5 * sin(t * 5.0 + hash(cell) * 6.28));
    glow += vec3(0.85, 0.5, 1.0) * (1.0 - smoothstep(0.0, 0.1, length(f - off))) * live * fade * ignite * 1.6;

    vec3 light = acc.rgb + glow * (1.0 - acc.a * 0.85);
    light = 1.0 - exp(-light * 1.3);
    light += (hash(vPoint) - 0.5) / 200.0;
    outColor = vec4(max(light, 0.0), acc.a);
}
`;

export class DarkFlameMesh {
    constructor(stage) {
        this.uniforms = new UniformGroup({
            uSize: { value: new Float32Array(2), type: 'vec2<f32>' },
            uTime: { value: 0, type: 'f32' },
        });
        this.shader = new Shader({
            glProgram: GlProgram.from({ vertex: backgroundQuadVertex, fragment, name: 'vn-dark-flame' }),
            resources: { flame: this.uniforms },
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
