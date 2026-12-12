import { PixiSceneEffect } from './scene-layers/pixi-scene-effect.js';
import { isAnimatedLight } from '../../../../overlay/vn-lights.js';

const FRAME_MS = 1000 / 30;

/** One GPU canvas of one layer (behind or in front of the portraits): `add` for the lights that add their light, `mix` for the rest and the shade, `dark` for the dark sources. */
export class PixiLightLayer extends PixiSceneEffect {
    #mesh = null;
    #lights = [];
    #motion;
    #start = performance.now();
    #lastFrame = 0;

    constructor(layer, mode) {
        super({ label: `${layer} ${mode} lights`, canvasClass: `vn-light-pixi vn-light-pixi--${layer} vn-light-pixi--${mode}`, maxDimension: 1280 });
        this.layer = layer;
        this.kind = mode;
        this.rank = 0;
    }

    /** `onMounted` runs once the canvas is in the page, which happens after `start` returns. */
    start(overlay, lights, onMounted) {
        this.#lights = lights;
        this.#motion = matchMedia('(prefers-reduced-motion: reduce)');
        void this.mount(overlay, () => import('./light-layer-mesh.js'), ({ LightLayerMesh }) => {
            this.#mesh = new LightLayerMesh(this.surface.stage);
            this.#motion.addEventListener('change', this.#sync, { signal: this.signal });
            this.observeResize(() => this.#draw());
            this.#sync();
            onMounted();
        });
    }

    update(lights) {
        this.#lights = lights;
        if (this.#mesh) this.#sync();
    }

    #sync = () => {
        this.#draw();
        // Only a flickering or animated light needs frames (at most 30 a second: soft light does not need more); a still one is redrawn
        // when its settings or the size change.
        if (!this.#motion.matches && this.#lights.some(isAnimatedLight)) this.startAnimation(this.#frame);
        else this.stopAnimation();
    };

    #frame = now => {
        if (now - this.#lastFrame >= FRAME_MS - 1) {
            this.#lastFrame = now;
            this.#draw();
        }
    };

    #draw = () => {
        const { surface, overlay } = this;
        if (!surface?.width || !surface.height || overlay.classList.contains('minimized')) return;
        try {
            this.#mesh.render(surface, this.#lights, this.#motion.matches ? 0 : (performance.now() - this.#start) / 1000, this.kind);
        } catch (error) {
            this.fail(error);
        }
    };

    dispose() {
        this.#mesh?.destroy();
        this.#mesh = null;
    }
}
