import { GlProgram, Mesh, Shader, UniformGroup } from '../../../../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';
import { backgroundQuadGeometry, backgroundQuadVertex } from '../background/pixi-background-quad.js';
import { spaceRuptureFragment } from './space-rupture-fragment.js';

export class SpaceRuptureMesh {
    constructor(stage, variant) {
        this.uniforms = new UniformGroup({
            uSize: { value: new Float32Array(2), type: 'vec2<f32>' },
            uTime: { value: 0, type: 'f32' },
            uCut: { value: 0, type: 'f32' },
            uOpen: { value: 0, type: 'f32' },
            uImpact: { value: 0, type: 'f32' },
            uDimensions: { value: new Float32Array(2), type: 'vec2<f32>' },
            uVariant: { value: variant, type: 'i32' },
        });
        this.shader = new Shader({
            glProgram: GlProgram.from({
                vertex: backgroundQuadVertex, fragment: spaceRuptureFragment, name: 'vn-space-rupture',
            }),
            resources: { rupture: this.uniforms },
        });
        this.mesh = new Mesh({ geometry: backgroundQuadGeometry(), shader: this.shader });
        stage.addChild(this.mesh);
    }

    render(surface, { time, cut, open, impact }, { span, opening }) {
        const uniforms = this.uniforms.uniforms;
        uniforms.uSize[0] = surface.renderer.width;
        uniforms.uSize[1] = surface.renderer.height;
        uniforms.uTime = time;
        uniforms.uCut = cut;
        uniforms.uOpen = open;
        uniforms.uImpact = impact;
        uniforms.uDimensions[0] = span;
        uniforms.uDimensions[1] = opening;
        surface.present();
    }

    destroy() {
        this.mesh.geometry.destroy(true);
        this.mesh.destroy();
        this.shader.destroy();
    }
}
