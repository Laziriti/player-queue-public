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

// The angular envelope sets the direction and softness of a shaft.
float shaft(vec2 direction, vec2 axis, float width) {
    return exp(-max(0.0, 1.0 - dot(direction, normalize(axis))) / width);
}

void main() {
    const vec2 origin = vec2(0.5, 0.57);
    vec2 p = (vPoint - origin * uSize) / uSize.y;
    float radius = length(p);
    float edge = length(vec2(0.5 * uSize.x / uSize.y, max(origin.y, 1.0 - origin.y)));
    vec2 direction = p / max(radius, 0.0001);
    float distance = radius / edge;
    float time = uTime;

    // A moving front crosses the farthest corner before the exposure recovers.
    float front = mix(-0.12, 1.58, smoothstep(0.0, 0.43, time));
    float passed = 1.0 - smoothstep(front - 0.19, front + 0.05, distance);
    float frontOffset = (distance - front) / 0.12;
    float ring = exp(-frontOffset * frontOffset);
    float exposure = 1.0 - smoothstep(0.34, 1.06, time);
    float flash = exposure * (5.6 * passed + 0.85 * ring);

    // Broad fans carry the scattered light. Narrow, directional shafts provide the brightest paths.
    float spread = 0.28
        + 0.72 * shaft(direction, vec2(-0.86, -0.43), 0.055)
        + 0.55 * shaft(direction, vec2(0.81, -0.59), 0.076)
        + 0.64 * shaft(direction, vec2(-0.48, 0.88), 0.067)
        + 0.42 * shaft(direction, vec2(0.98, 0.17), 0.038);
    float beams = 1.35 * shaft(direction, vec2(-0.88, -0.37), 0.005)
        + 1.05 * shaft(direction, vec2(0.79, -0.62), 0.008)
        + 1.18 * shaft(direction, vec2(-0.47, 0.88), 0.004)
        + 0.70 * shaft(direction, vec2(0.97, 0.22), 0.003)
        + 0.62 * shaft(direction, vec2(0.15, -0.98), 0.004)
        + 0.39 * shaft(direction, vec2(-0.99, 0.12), 0.003);
    float filaments = noise(direction * 17.0 + vec2(5.4, -1.2));
    beams += 0.62 * smoothstep(0.52, 0.93, filaments);

    // Sample the illuminated haze at several depths. Perspective changes the scale,
    // and each plane has its own drifting density, so the rays have texture and depth.
    vec2 drift = vec2(0.12, -0.08) * time;
    float nearFog = noise(p * vec2(8.0, 12.0) - drift);
    float midFog = noise(p * vec2(4.2, 6.5) + drift * 0.72 + 8.0);
    float farFog = noise(p * vec2(2.0, 3.7) - drift * 0.4 - 6.0);
    float mist = 0.30 + 0.30 * nearFog + 0.46 * midFog + 0.43 * farFog;
    float turbulence = mix(0.32, 1.50, nearFog * 0.55 + midFog * 0.45);
    float scattering = spread * mist * exp(-radius * 1.38);
    float streaks = beams * turbulence * exp(-radius * 1.42);
    float ignition = 0.25 + 0.75 * smoothstep(0.02, 0.35, time);
    float spill = exp(-radius * 3.2) * (0.50 + 0.68 * mist);
    float source = 5.2 * exp(-pow(length(p * vec2(1.0, 1.14)) / 0.107, 1.35));
    float flare = exp(-abs(p.y + p.x * 0.045) * 83.0 - abs(p.x) * 2.75);
    flare *= 0.19 + 0.85 * exposure * passed;

    vec3 energy = vec3(1.0, 0.98, 0.93) * (source + flash)
        + vec3(1.0, 0.77, 0.49) * (scattering + spill)
        + vec3(1.0, 0.88, 0.65) * streaks
        + vec3(0.65, 0.79, 1.0) * flare;
    vec3 light = 1.0 - exp(-energy * ignition);
    outColor = vec4(light, max(light.r, max(light.g, light.b)));
}
`;

export class BacklightMesh {
    constructor(stage) {
        this.uniforms = new UniformGroup({
            uSize: { value: new Float32Array(2), type: 'vec2<f32>' },
            uTime: { value: 0, type: 'f32' },
        });
        this.shader = new Shader({
            glProgram: GlProgram.from({ vertex: backgroundQuadVertex, fragment, name: 'vn-backlight' }),
            resources: { backlight: this.uniforms },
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
