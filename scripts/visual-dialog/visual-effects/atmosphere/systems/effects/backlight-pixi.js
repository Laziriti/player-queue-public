import { PixiSceneEffect } from './scene-layers/pixi-scene-effect.js';
import { sceneIntroClock } from '../../../scene-intro.js';

export class PixiBacklightEffect extends PixiSceneEffect {
    #material;
    #elapsed;
    #motion;

    constructor() {
        super({ label: 'backlight', canvasClass: 'vn-backlight-pixi', maxDimension: 1120 });
    }

    start(overlay) {
        this.#elapsed = sceneIntroClock(overlay);
        this.#motion = matchMedia('(prefers-reduced-motion: reduce)');
        void this.mount(overlay, () => import('./backlight-mesh.js'), ({ BacklightMesh }, surface) => {
            this.#material = new BacklightMesh(surface.stage);
            this.#motion.addEventListener('change', this.#syncMotion, { signal: this.signal });
            this.observeResize(() => {
                if (this.#motion.matches) this.#draw(performance.now());
            });
            this.#syncMotion();
        });
    }

    #syncMotion = () => {
        this.#draw(performance.now());
        if (this.#motion.matches) this.stopAnimation();
        else this.startAnimation(this.#draw);
    };

    #draw = now => {
        const { surface, overlay } = this;
        if (!surface?.width || !surface.height || overlay.classList.contains('minimized')) return;
        try {
            const seconds = this.#motion.matches ? 2.5 : this.#elapsed(now);
            this.#material.render(surface, seconds);
            if (!overlay.classList.contains('vn-backlight-rendered')) overlay.classList.add('vn-backlight-rendered');
        } catch (error) {
            this.fail(error);
        }
    };

    dispose() {
        this.overlay?.classList.remove('vn-backlight-rendered');
        this.#material?.destroy();
        this.#material = null;
    }
}
