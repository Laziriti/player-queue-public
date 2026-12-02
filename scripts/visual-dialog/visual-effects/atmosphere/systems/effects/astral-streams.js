import { Geometry, GlProgram, Mesh, Shader, UniformGroup } from '../../../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';

// Height, slope, amplitude, frequency, phase, opacity.
const streams = [
    [0.20, -0.42, 0.115, 5.8, 0.2, 0.62],
    [0.40, -0.31, 0.175, 5.0, 1.7, 0.42],
    [0.69, 0.48, 0.150, 5.9, 1.2, 0.53],
    [0.88, 0.65, 0.120, 6.8, 2.2, 0.37],
];
const segments = 80;

const vertex = `#version 300 es
    in vec2 aPosition;
    in vec4 aCurve;
    in vec2 aFlow;
    uniform vec2 uSize;
    uniform vec2 uPointer;
    uniform float uTime;
    out vec2 vRibbon;
    flat out vec2 vFlow;

    void main() {
        float x = aPosition.x;
        float bend = x * aCurve.w + aFlow.x + uTime * 0.15;
        float ripple = x * 12.7 - aFlow.x - uTime * 0.21;
        float y = aCurve.x + aCurve.y * (x - 0.5) + aCurve.z * sin(bend) + 0.027 * sin(ripple);
        float slope = aCurve.y + aCurve.z * aCurve.w * cos(bend) + 0.343 * cos(ripple);
        vec2 normal = normalize(vec2(-slope * uSize.y, uSize.x));
        float distance = 12.0 * aPosition.y;
        vec2 pixel = vec2(x, y) * uSize + normal * distance + uPointer * vec2(13.0, 9.0);
        vec2 clip = pixel / uSize * 2.0 - 1.0;
        gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
        vRibbon = vec2(x, distance);
        vFlow = aFlow;
    }
`;

const fragment = `#version 300 es
    precision highp float;
    uniform float uTime;
    in vec2 vRibbon;
    flat in vec2 vFlow;
    out vec4 color;

    void main() {
        float x = vRibbon.x;
        float distance = abs(vRibbon.y);
        float pixel = max(0.25, 0.65 * fwidth(vRibbon.y));
        float glint = 0.50 + 0.50 * cos(7.5 * x - uTime * 0.76 + vFlow.x * 3.0);
        glint = pow(glint, 5.0);
        float fade = 0.38 + 0.62 * smoothstep(-0.35, 0.82, sin(x * 9.0 + vFlow.x + uTime * 0.23));
        float core = 1.0 - smoothstep(0.42 - pixel, 0.42 + pixel, distance);
        float edge = 1.0 - smoothstep(0.1, 3.1, distance);
        float halo = 1.0 - smoothstep(0.5, 12.0, distance);
        float alpha = vFlow.y * fade * (core * (0.36 + glint * 0.61) + edge * 0.22 + halo * halo * 0.10);
        vec3 tint = mix(vec3(0.52, 0.72, 0.90), vec3(0.95, 0.98, 1.0), max(core, glint * edge));
        color = vec4(tint * alpha, alpha);
    }
`;

function streamGeometry() {
    const positions = [];
    const curves = [];
    const flows = [];
    const indices = [];
    for (const stream of streams) {
        const [height, slope, amplitude, frequency, phase, opacity] = stream;
        const start = positions.length / 2;
        for (let i = 0; i <= segments; i++) {
            const x = -0.12 + i * 1.24 / segments;
            positions.push(x, -1, x, 1);
            curves.push(height, slope, amplitude, frequency, height, slope, amplitude, frequency);
            flows.push(phase, opacity, phase, opacity);
            if (i === segments) continue;
            const n = start + i * 2;
            indices.push(n, n + 1, n + 2, n + 2, n + 1, n + 3);
        }
    }
    return new Geometry({
        attributes: {
            aPosition: { buffer: new Float32Array(positions), format: 'float32x2' },
            aCurve: { buffer: new Float32Array(curves), format: 'float32x4' },
            aFlow: { buffer: new Float32Array(flows), format: 'float32x2' },
        },
        indexBuffer: new Uint16Array(indices),
    });
}

export class AstralStreams {
    constructor(stage) {
        this.group = new UniformGroup({
            uSize: { value: new Float32Array(2), type: 'vec2<f32>' },
            uPointer: { value: new Float32Array(2), type: 'vec2<f32>' },
            uTime: { value: 0, type: 'f32' },
        });
        this.shader = new Shader({
            glProgram: GlProgram.from({ vertex, fragment, name: 'vn-astral-streams' }),
            resources: { streams: this.group },
        });
        this.mesh = stage.addChild(new Mesh({ geometry: streamGeometry(), shader: this.shader }));
    }

    update(width, height, time, { x, y }) {
        const { uniforms } = this.group;
        uniforms.uSize[0] = width;
        uniforms.uSize[1] = height;
        uniforms.uPointer[0] = x;
        uniforms.uPointer[1] = y;
        uniforms.uTime = time;
    }

    destroy() {
        this.mesh.geometry.destroy(true);
        this.mesh.destroy();
        this.shader.destroy();
    }
}
