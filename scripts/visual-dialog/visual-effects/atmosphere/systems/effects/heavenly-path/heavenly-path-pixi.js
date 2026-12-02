import { PixiSceneEffect } from '../scene-layers/pixi-scene-effect.js';
import { sceneIntroClock } from '../../../../scene-intro.js';

const OPENING_SECONDS = 3.2;

export class PixiHeavenlyPathEffect extends PixiSceneEffect {
    #material;
    #elapsed;

    constructor() {
        super({ label: 'heavenly path', canvasClass: 'vn-heavenly-path-pixi', maxDimension: 4096 });
    }

    start(overlay, variant) {
        this.#elapsed = sceneIntroClock(overlay);
        void this.mount(overlay, () => import('./heavenly-path-mesh.js'), ({ HeavenlyPathMesh }, surface) => {
            this.#material = new HeavenlyPathMesh(variant, surface.stage);
            if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
                this.observeResize(() => this.#draw(0, true));
                this.#draw(0, true);
            } else {
                this.startAnimation(this.#draw);
            }
        });
    }

    #draw = (now, reduced = false) => {
        const { surface } = this;
        if (!surface?.width || !surface.height || this.overlay.classList.contains('minimized')) return;
        try {
            const seconds = reduced ? 0 : this.#elapsed(now);
            const opening = reduced ? 1 : Math.min(1, seconds / OPENING_SECONDS);
            this.#material.render(surface, seconds, opening);
        } catch (error) {
            this.fail(error);
        }
    };

    dispose() {
        this.#material?.destroy();
        this.#material = null;
    }
}
