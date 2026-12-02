import { PixiSceneEffect } from './scene-layers/pixi-scene-effect.js';
import { VISUAL_EFFECT_SETTINGS } from '../../config/visual-effect-settings.js';
import { clamp } from '../../../../../utils/math.js';

export class PixiPlanesEffect extends PixiSceneEffect {
    #mesh;
    #startedAt;
    #motion;
    #lastFrame;
    #parallax = false;
    #pointer = { x: 0, y: 0 };
    #target = { x: 0, y: 0 };

    constructor() {
        super({ label: 'planes', canvasClass: 'vn-planes-pixi', maxDimension: 960 });
    }

    start(overlay, variant, _type, settings) {
        const astral = variant === 'astral';
        // Both fine-detail variants draw at device resolution, up to a 4K long edge.
        if (astral || variant === 'deep_ethereal') this.maxDimension = 3840;
        this.#startedAt = performance.now();
        this.#lastFrame = this.#startedAt;
        this.#motion = matchMedia('(prefers-reduced-motion: reduce)');
        if (astral) this.setSettings(settings);
        const load = astral ? () => import('./astral-scene.js') : () => import('./planes-mesh.js');
        void this.mount(overlay, load, ({ AstralScene, PlanesMesh }, surface) => {
            this.#mesh = astral ? new AstralScene(surface.stage) : new PlanesMesh(surface.stage, variant);
            if (astral) this.#observePointer();
            this.#motion.addEventListener('change', this.#syncMotion, { signal: this.signal });
            this.observeResize(() => {
                if (this.#motion.matches) this.#draw(performance.now());
            });
            this.#syncMotion();
        });
    }

    setSettings({ astralParallax = VISUAL_EFFECT_SETTINGS.astralParallax.initial } = {}) {
        this.#parallax = astralParallax === true;
        if (!this.#parallax) this.#target.x = this.#target.y = 0;
    }

    #observePointer() {
        const { signal, overlay } = this;
        const center = () => { this.#target.x = this.#target.y = 0; };
        window.addEventListener('pointermove', event => {
            if (!this.#parallax || this.#motion.matches || event.pointerType !== 'mouse') return;
            const { left, top, width, height } = overlay.getBoundingClientRect();
            if (!width || !height) return;
            this.#target.x = clamp((event.clientX - left) * 2 / width - 1, -1, 1);
            this.#target.y = clamp((event.clientY - top) * 2 / height - 1, -1, 1);
        }, { signal, passive: true });
        window.addEventListener('pointerout', event => {
            if (event.relatedTarget === null && event.pointerType === 'mouse') center();
        }, { signal, passive: true });
        window.addEventListener('blur', center, { signal });
    }

    #syncMotion = () => {
        if (this.#motion.matches) {
            this.#target.x = this.#target.y = 0;
            this.#pointer.x = this.#pointer.y = 0;
        }
        this.#draw(performance.now());
        if (this.#motion.matches) this.stopAnimation();
        else this.startAnimation(this.#draw);
    };

    #draw = now => {
        const { surface, overlay } = this;
        if (!surface.width || !surface.height || overlay.classList.contains('minimized')) return;
        try {
            const follow = 1 - Math.exp(-Math.max(0, now - this.#lastFrame) / 150);
            this.#lastFrame = now;
            this.#pointer.x += (this.#target.x - this.#pointer.x) * follow;
            this.#pointer.y += (this.#target.y - this.#pointer.y) * follow;
            const seconds = this.#motion.matches ? 2 : (now - this.#startedAt) / 1000;
            this.#mesh.render(surface, seconds, this.#pointer);
            if (!overlay.classList.contains('vn-planes-rendered')) overlay.classList.add('vn-planes-rendered');
        } catch (error) {
            this.fail(error);
        }
    };

    dispose() {
        this.overlay?.classList.remove('vn-planes-rendered');
        this.#mesh?.destroy();
        this.#mesh = null;
    }
}
