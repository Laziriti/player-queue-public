import { GlProgram, Mesh, Shader, UniformGroup } from '../../../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';
import { smoothstep } from '../../../../../utils/math.js';
import { backgroundQuadGeometry } from './background/pixi-background-quad.js';
import { voidBreachFragment } from './void-breach-fragment.js';

const vertex = `#version 300 es
    in vec2 aPosition;
    uniform vec2 uScreen;
    uniform vec4 uPlacement; // center x/y, radius, rotation
    out vec2 vPoint;
    void main() {
        vPoint = (aPosition - 0.5) * vec2(2.46, 1.35);
        float c = cos(uPlacement.w), s = sin(uPlacement.w);
        vec2 world = uPlacement.xy + mat2(c, s, -s, c) * vPoint * uPlacement.z;
        vec2 ndc = world / uScreen;
        gl_Position = vec4(ndc.x * 2.0 - 1.0, 1.0 - ndc.y * 2.0, 0.0, 1.0);
    }
`;

export class PixiCrack {
    constructor(model, start) {
        this.model = model;
        this.start = start;
        this.hold = 8.9 + Math.random() * 5.6;
        this.close = 1.05 + Math.random() * 0.58;
        this.uniforms = new UniformGroup({
            uScreen: { value: new Float32Array(2), type: 'vec2<f32>' },
            uPlacement: { value: new Float32Array(4), type: 'vec4<f32>' },
            uLife: { value: new Float32Array(4), type: 'vec4<f32>' },
            uTime: { value: 0, type: 'f32' },
            uPixel: { value: 0, type: 'f32' },
            uSeed: { value: model.seed, type: 'f32' },
            uKind: { value: model.kind, type: 'i32' },
            uVista: { value: model.vista, type: 'i32' },
        });
        this.shader = new Shader({
            glProgram: GlProgram.from({ vertex, fragment: voidBreachFragment, name: 'vn-void-breach' }),
            resources: { breach: this.uniforms },
        });
        this.mesh = new Mesh({ geometry: backgroundQuadGeometry(), shader: this.shader });
    }

    update(now, width, height, dpr, reduced) {
        const time = reduced ? 2.5 : Math.max(0, (now - this.start) / 1000);
        const closing = Math.max(0, (time - this.hold) / this.close);
        if (closing >= 1) return false;
        const { x, y, span, angle } = this.model;
        const radius = span * Math.min(height, width * 0.93);
        const uniforms = this.uniforms.uniforms;
        uniforms.uScreen[0] = width;
        uniforms.uScreen[1] = height;
        uniforms.uPlacement.set([x * width, y * height, radius, angle]);
        uniforms.uTime = time;
        uniforms.uPixel = 0.83 / Math.max(1, radius * dpr);
        const reach = 1.05 * smoothstep(0.045, 0.90, time) * (1 - 0.95 * smoothstep(0.28, 1, closing));
        const aperture = smoothstep(0.20, 1.66, time) * (1 - smoothstep(0.01, 0.79, closing));
        const opacity = smoothstep(0, 0.14, time) * (1 - smoothstep(0.69, 1, closing));
        const impact = Math.exp(-((time - 0.19) ** 2) * 36);
        uniforms.uLife.set([reach, aperture, opacity, impact]);
        return true;
    }

    destroy() {
        this.mesh.geometry.destroy(true);
        this.mesh.destroy();
        this.shader.destroy();
    }
}
