import { GlProgram, Mesh, Shader, UniformGroup } from '../../../../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';
import { backgroundQuadGeometry, backgroundQuadVertex } from '../background/pixi-background-quad.js';
import { cosmicHorrorFragment } from './cosmic-horror-fragment.js';

const VARIANTS = ['all', 'spiral', 'extinction'];

export class CosmicHorrorMesh {
    constructor(stage, variant) {
        this.uniforms = new UniformGroup({
            uSize: { value: new Float32Array(2), type: 'vec2<f32>' },
            uTime: { value: 0, type: 'f32' },
            uArrival: { value: 0, type: 'f32' },
            uAdjustment: { value: 0, type: 'f32' },
            uVariant: { value: Math.max(0, VARIANTS.indexOf(variant)), type: 'i32' },
        });
        this.shader = new Shader({
            glProgram: GlProgram.from({
                vertex: backgroundQuadVertex, fragment: cosmicHorrorFragment, name: 'vn-cosmic-horror',
            }),
            resources: { cosmic: this.uniforms },
        });
        this.mesh = new Mesh({ geometry: backgroundQuadGeometry(), shader: this.shader });
        stage.addChild(this.mesh);
    }

    render(surface, time, adjustment = 0) {
        const { uniforms } = this.uniforms;
        uniforms.uSize[0] = surface.renderer.width;
        uniforms.uSize[1] = surface.renderer.height;
        uniforms.uTime = time;
        uniforms.uAdjustment = adjustment;
        const intro = Math.min(1, time / 4.6);
        uniforms.uArrival = intro * intro * (3 - 2 * intro);
        surface.present();
    }

    destroy() {
        this.mesh.geometry.destroy(true);
        this.mesh.destroy();
        this.shader.destroy();
    }
}
