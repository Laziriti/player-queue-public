import { VISUAL_EFFECT_SETTINGS } from '../../../config/visual-effect-settings.js';
import { EffectProgress } from '../effect-progress.js';
import { PixiSceneEffect } from '../scene-layers/pixi-scene-effect.js';
import { sceneIntroClock } from '../../../../scene-intro.js';

const FRAME_INTERVAL = 1000 / 30 - 1.5;
const STILL_SECONDS = 9.2;
const EXTINCTION_SECONDS = 18.4;
const SETTING_FOR_VARIANT = { all: 'cosmicHorizonOffset', extinction: 'cosmicLightRemaining' };

export class PixiCosmicHorrorEffect extends PixiSceneEffect {
    #material;
    #elapsed;
    #lastFrame = -Infinity;
    #motion;
    #setting;
    #progress;
    #stillSeconds;

    constructor() {
        super({ label: 'cosmic horror', canvasClass: 'vn-cosmic-horror-pixi', maxDimension: 3840 });
    }

    start(overlay, variant = 'all', _type, settings = {}) {
        this.#elapsed = sceneIntroClock(overlay);
        this.#setting = SETTING_FOR_VARIANT[variant];
        this.#stillSeconds = variant === 'extinction' ? EXTINCTION_SECONDS : STILL_SECONDS;
        if (this.#setting) {
            const value = settings[this.#setting] ?? VISUAL_EFFECT_SETTINGS[this.#setting].initial;
            this.#progress = new EffectProgress(value, { baseDuration: 850, durationPerUnit: 9200 });
        }
        void this.mount(overlay, () => import('./cosmic-horror-mesh.js'), ({ CosmicHorrorMesh }, surface) => {
            this.#material = new CosmicHorrorMesh(surface.stage, variant);
            this.#motion = matchMedia('(prefers-reduced-motion: reduce)');
            this.#motion.addEventListener('change', this.#syncMotion, { signal: this.signal });
            this.observeResize(() => this.#draw(performance.now()));
            this.#syncMotion();
        });
    }

    setSettings(settings = {}) {
        if (!this.#progress) return;
        const value = settings[this.#setting] ?? VISUAL_EFFECT_SETTINGS[this.#setting].initial;
        if (this.#progress.set(value) === 0 && this.surface) this.#draw(performance.now());
    }

    #syncMotion = () => {
        this.stopAnimation();
        this.#draw(performance.now());
        if (!this.#motion.matches) this.startAnimation(this.#tick);
    };

    #tick = now => {
        if (now - this.#lastFrame >= FRAME_INTERVAL) this.#draw(now);
    };

    #draw(now) {
        const { surface } = this;
        if (!surface?.width || !surface.height || this.overlay.classList.contains('minimized')) return;
        if (!this.overlay.isConnected) {
            this.stop();
            return;
        }
        try {
            const seconds = this.#motion.matches ? this.#stillSeconds : this.#elapsed(now);
            this.#material.render(surface, seconds, this.#progress?.at(now) ?? 0);
            this.#lastFrame = now;
        } catch (error) {
            this.fail(error);
        }
    }

    dispose() {
        this.#material?.destroy();
        this.#material = null;
    }
}
