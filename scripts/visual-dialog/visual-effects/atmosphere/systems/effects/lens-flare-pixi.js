import { PixiSceneEffect } from './scene-layers/pixi-scene-effect.js';
import { VISUAL_EFFECT_SETTINGS } from '../../config/visual-effect-settings.js';
import { sceneIntroClock } from '../../../scene-intro.js';

const { lensFlareX, lensFlareY } = VISUAL_EFFECT_SETTINGS;
const settledSeconds = 3;

export class PixiLensFlareEffect extends PixiSceneEffect {
    #material;
    #elapsed;
    #motion;
    #sun = [lensFlareX.initial / 100, lensFlareY.initial / 100];

    constructor() {
        super({ label: 'lens flare', canvasClass: 'vn-lens-flare-pixi', maxDimension: 1120 });
    }

    start(overlay, variant, _type, settings) {
        this.#elapsed = sceneIntroClock(overlay);
        this.#motion = matchMedia('(prefers-reduced-motion: reduce)');
        this.setSettings(settings, overlay);
        void this.mount(overlay, () => import('./lens-flare-mesh.js'), ({ LensFlareMesh }, surface) => {
            this.#material = new LensFlareMesh(surface.stage, variant);
            this.#motion.addEventListener('change', this.#syncMotion, { signal: this.signal });
            this.observeResize(() => {
                if (this.#motion.matches) this.#draw(performance.now());
            });
            this.#syncMotion();
        });
    }

    setSettings({ lensFlareX: x = lensFlareX.initial, lensFlareY: y = lensFlareY.initial } = {}, overlay = this.overlay) {
        this.#sun = [x / 100, y / 100];
        overlay?.style.setProperty('--vn-lens-x', `${x}%`);
        overlay?.style.setProperty('--vn-lens-y', `${y}%`);
        if (this.#material && this.#motion.matches) this.#draw(performance.now());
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
            const seconds = this.#motion.matches ? settledSeconds : this.#elapsed(now);
            this.#material.render(surface, seconds, this.#sun);
            if (!overlay.classList.contains('vn-lens-flare-rendered')) overlay.classList.add('vn-lens-flare-rendered');
        } catch (error) {
            this.fail(error);
        }
    };

    dispose() {
        this.overlay?.classList.remove('vn-lens-flare-rendered');
        this.overlay?.style.removeProperty('--vn-lens-x');
        this.overlay?.style.removeProperty('--vn-lens-y');
        this.#material?.destroy();
        this.#material = null;
    }
}
