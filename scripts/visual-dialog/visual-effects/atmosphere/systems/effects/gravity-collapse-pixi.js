import { PixiBackgroundEffect } from './background/pixi-background-effect.js';
import { VISUAL_EFFECT_SETTINGS } from '../../config/visual-effect-settings.js';
import { sceneIntroClock } from '../../../scene-intro.js';

const { gravitySize, gravityRefraction, gravityRingColor } = VISUAL_EFFECT_SETTINGS;
const openingSeconds = 1.8;

export class PixiGravityCollapseEffect {
    #center = [0.50, 0.35];
    #elapsed;
    #reducedMotion;
    #settings;

    start(overlay, _variant, _type, settings) {
        this.#elapsed = sceneIntroClock(overlay);
        this.#reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.setSettings(settings);
        this.effect = new PixiBackgroundEffect({
            load: async () => (await import('./gravity-collapse-pixi-mesh.js')).GravityCollapsePixiMesh,
            canvasClass: 'vn-gravity-collapse-pixi',
            composeBackground: true,
            continuous: !this.#reducedMotion,
            animate: (mesh, now) => {
                const seconds = this.#reducedMotion ? 0 : this.#elapsed(now);
                const progress = this.#reducedMotion ? 1 : Math.min(seconds / openingSeconds, 1);
                mesh.render(seconds, progress, this.#center, this.#settings);
            }
        });
        this.effect.start(overlay);
    }

    setSettings({ gravitySize: size = gravitySize.initial, gravityRefraction: refraction = gravityRefraction.initial,
        gravityRingColor: ringColor = gravityRingColor.initial } = {}) {
        const previous = this.#settings;
        if (previous?.size === size && previous.refraction === refraction && previous.ringColor === ringColor) return;
        this.#settings = { size, refraction, ringColor };
        if (this.#reducedMotion) this.effect?.drawFor(100);
    }

    replayAt(x, y) {
        this.#center = [x, y];
        this.#elapsed = sceneIntroClock(this.effect.overlay);
        if (this.#reducedMotion) this.effect.drawFor(100);
    }

    stop() { this.effect.stop(); }
}
