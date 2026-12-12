import { PixiBackgroundEffect } from '../background/pixi-background-effect.js';
import { PixiSceneEffect } from '../scene-layers/pixi-scene-effect.js';
import { VISUAL_EFFECT_SETTINGS } from '../../../config/visual-effect-settings.js';
import { FRACTURE, ruptureMotion, ruptureVariant } from './rupture-geometry.js';
import { sceneIntroClock } from '../../../../scene-intro.js';

const { ruptureLength, ruptureAperture, ruptureOffset, ruptureTilt, ruptureRefraction } = VISUAL_EFFECT_SETTINGS;

export class PixiSpaceRuptureEffect extends PixiSceneEffect {
    #material;
    #refraction;
    #elapsed;
    #dimensions;
    #power;
    #variant;
    #reduced;
    #painted = false;

    constructor() {
        super({ label: 'space rupture', canvasClass: 'vn-space-rupture-pixi', maxDimension: 3840 });
    }

    start(overlay, variant, _type, settings) {
        this.#elapsed = sceneIntroClock(overlay, () => this.#painted && !this.#refraction?.loading);
        this.#variant = ruptureVariant(variant);
        this.#reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
        void this.mount(overlay, () => import('./space-rupture-mesh.js'), ({ SpaceRuptureMesh }, surface) => {
            this.#material = new SpaceRuptureMesh(surface.stage, this.#variant);
            if (this.#reduced) {
                this.observeResize(() => this.#draw(performance.now()));
                this.#draw(performance.now());
            } else {
                this.startAnimation(this.#draw);
            }
        });
        this.setSettings(settings);
    }

    setSettings(settings = {}) {
        const span = (settings.ruptureLength ?? ruptureLength.initial) / 100;
        const opening = (settings.ruptureAperture ?? ruptureAperture.initial) / 100;
        const offset = (settings.ruptureOffset ?? ruptureOffset.initial) / 100;
        const tilt = (settings.ruptureTilt ?? ruptureTilt.initial) * Math.PI / 180;
        const power = (settings.visualLayerStrength ?? 100) * (settings.ruptureRefraction ?? ruptureRefraction.initial) / 10000;
        const previous = this.#dimensions;
        const resized = span !== previous?.span || opening !== previous?.opening
            || offset !== previous?.offset || tilt !== previous?.tilt;
        const powerChanged = power !== this.#power;
        this.#dimensions = { span, opening, offset, tilt };
        this.#power = power;
        if (!this.overlay) return;
        if (this.#variant === FRACTURE) {
            this.#syncRefraction(settings.visualBackground !== false && power > 0, resized || powerChanged);
        }
        if (this.#reduced && resized && this.surface) this.#draw(performance.now());
    }

    #syncRefraction(enabled, changed) {
        if (!enabled) {
            this.#refraction?.stop();
            this.#refraction = null;
        } else if (!this.#refraction) {
            this.#refraction = new PixiBackgroundEffect({
                load: async () => (await import('./space-rupture-refraction.js')).SpaceRuptureRefraction,
                canvasClass: 'vn-space-rupture-refraction',
                prepare: (_layout, layer) => layer,
                composeBackground: true,
                continuous: !this.#reduced,
                animate: (mesh, now, _start, layer) =>
                    mesh.render(this.#motion(now), this.#dimensions, this.#power, this.overlay, layer),
            });
            this.#refraction.start(this.overlay);
        } else if (this.#reduced && changed) {
            this.#refraction.drawFor(100);
        }
    }

    #motion(now) {
        return ruptureMotion(this.#reduced ? 0 : this.#elapsed(now), this.#variant, this.#reduced);
    }

    #draw = now => {
        const { surface } = this;
        if (!surface?.width || !surface.height || this.overlay.classList.contains('minimized')) return;
        try {
            this.#material.render(surface, this.#motion(now), this.#dimensions);
            this.#painted = true;
        } catch (error) {
            this.fail(error);
        }
    };

    dispose() {
        this.#refraction?.stop();
        this.#refraction = null;
        this.#material?.destroy();
        this.#material = null;
    }
}
