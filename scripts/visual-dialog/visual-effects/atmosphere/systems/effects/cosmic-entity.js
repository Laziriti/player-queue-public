import { VISUAL_EFFECT_SETTINGS } from '../../config/visual-effect-settings.js';

export class CosmicEntity {
    #generation = 0;

    start(overlay, _variant, _type, settings) {
        this.overlay = overlay;
        this.setSettings(settings);
    }

    setSettings({ cosmicEntity = VISUAL_EFFECT_SETTINGS.cosmicEntity.initial }) {
        if (cosmicEntity === this.entity) return;
        this.stop();
        this.entity = cosmicEntity;
        this.overlay.classList.add(`vn-vfx-cosmic-entity-${cosmicEntity}`);
        void this.#startSurface(cosmicEntity, this.#generation);
    }

    async #startSurface(entity, generation) {
        const fallback = () => {
            if (generation === this.#generation) this.overlay.classList.add('vn-cosmic-entity-fallback');
        };
        try {
            const { startCosmicEntity } = await import('./cosmic-entity-pixi.js');
            if (generation === this.#generation) this.surface = startCosmicEntity(this.overlay, entity, fallback);
        } catch (error) {
            if (generation !== this.#generation) return;
            console.warn('VN: using the CSS entity after a Pixi loading failure', error);
            fallback();
        }
    }

    stop() {
        this.#generation++;
        this.surface?.stop();
        this.surface = null;
        if (this.entity) this.overlay.classList.remove(`vn-vfx-cosmic-entity-${this.entity}`);
        this.overlay.classList.remove('vn-cosmic-entity-fallback');
        this.entity = null;
    }
}
