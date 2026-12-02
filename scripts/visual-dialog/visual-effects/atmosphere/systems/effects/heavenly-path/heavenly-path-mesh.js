import { GlProgram, Mesh, RenderTexture, Shader, Sprite, UniformGroup } from '../../../../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';
import { smoothstep } from '../../../../../../utils/math.js';
import { backgroundQuadGeometry, backgroundQuadVertex } from '../background/pixi-background-quad.js';
import { heavenlyPathFragment } from './heavenly-path-fragment.js';
import { HeavenlyAngels } from './heavenly-angels.js';
import { HeavenlyGate } from './heavenly-gate.js';
import { HeavenlyPavilion } from './heavenly-pavilion.js';

const VARIANTS = ['all', 'portal', 'ascension'];
const LANDINGS = [0.414, 0.372, 0.412];
const MAX_SKY_EDGE = 1440;

class HeavenlyPathPass {
    constructor(index, landscape) {
        this.uniforms = new UniformGroup({
            uSize: { value: new Float32Array(2), type: 'vec2<f32>' },
            uTime: { value: 0, type: 'f32' },
            uOpening: { value: 0, type: 'f32' },
            uLanding: { value: LANDINGS[index], type: 'f32' },
            uArtScale: { value: 1, type: 'f32' },
            uVariant: { value: index, type: 'i32' },
        });
        this.shader = new Shader({
            glProgram: GlProgram.from({
                vertex: backgroundQuadVertex, fragment: heavenlyPathFragment(landscape),
                name: landscape ? 'vn-heavenly-sky' : 'vn-heavenly-path',
            }),
            resources: { sceneUniforms: this.uniforms },
        });
        this.mesh = new Mesh({ geometry: backgroundQuadGeometry(), shader: this.shader });
    }

    update(width, height, seconds, opening, artScale) {
        const uniforms = this.uniforms.uniforms;
        uniforms.uSize[0] = width;
        uniforms.uSize[1] = height;
        uniforms.uTime = seconds;
        uniforms.uOpening = opening;
        uniforms.uArtScale = artScale;
    }

    destroy() {
        this.mesh.geometry.destroy(true);
        this.mesh.destroy();
        this.shader.destroy();
    }
}

export class HeavenlyPathMesh {
    constructor(variant, stage) {
        const index = Math.max(0, VARIANTS.indexOf(variant));
        this.landing = LANDINGS[index];
        this.angels = index === 0 ? new HeavenlyAngels() : null;
        this.architecture = index === 0 ? new HeavenlyGate() : index === 2 ? new HeavenlyPavilion() : null;
        this.sky = new HeavenlyPathPass(index, true);
        this.path = new HeavenlyPathPass(index, false);
        this.skyTexture = RenderTexture.create({ width: 1, height: 1 });
        this.skySprite = new Sprite(this.skyTexture);
        // The clip-space quad addresses the WebGL render target from the opposite edge.
        this.skySprite.anchor.y = 1;
        this.skySprite.scale.y = -1;
        stage.addChild(this.skySprite, this.path.mesh);
    }

    render(surface, seconds, opening) {
        const { renderer } = surface;
        const { width, height } = renderer;
        const scale = this.architecture?.scale(surface.width, surface.height) ?? 1;
        const artScale = scale / surface.height;
        // Clouds tolerate a smaller framebuffer. Steps and ornament stay at canvas resolution.
        const skyScale = Math.min(1, MAX_SKY_EDGE / Math.max(width, height));
        const skyWidth = Math.max(1, Math.round(width * skyScale));
        const skyHeight = Math.max(1, Math.round(height * skyScale));
        if (this.skyTexture.width !== skyWidth || this.skyTexture.height !== skyHeight) {
            this.skyTexture.resize(skyWidth, skyHeight);
        }
        this.skySprite.width = width;
        this.skySprite.height = height;
        this.sky.update(skyWidth, skyHeight, seconds, opening, artScale);
        renderer.render({ container: this.sky.mesh, target: this.skyTexture, clear: true });
        this.path.update(width, height, seconds, opening, artScale);
        surface.clearRect();
        this.architecture?.draw(surface, this.landing, scale, smoothstep(0.13, 0.78, opening), smoothstep(0, 0.42, opening));
        this.angels?.draw(surface, seconds, opening);
        surface.present();
    }

    destroy() {
        this.skySprite.destroy();
        this.skyTexture.destroy(true);
        this.sky.destroy();
        this.path.destroy();
    }
}
