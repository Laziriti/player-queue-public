import { makeVoidBreach, VOID_KINDS, VOID_PLANES } from './void-breach-layout.js';
import { PixiSceneEffect } from './scene-layers/pixi-scene-effect.js';
import { VOID_BREACH_LIMIT, VOID_BREACH_LIMIT_SETTINGS } from '../../config/visual-effect-settings.js';
import { sceneIntroClock } from '../../../scene-intro.js';

const VISTA_COUNTS = {
    [VOID_KINDS.nebula]: 4,
    [VOID_KINDS.fire]: 3,
    [VOID_KINDS.water]: 3,
    [VOID_KINDS.earth]: 3,
    [VOID_KINDS.air]: 3,
};

export class PixiVoidBreachEffect extends PixiSceneEffect {
    #cracks = [];
    #planes = [];
    #vistas = new Map();
    #limit;
    #nextSpawn = 0;
    #elapsed;
    #featured = true;

    constructor() {
        super({ label: 'void breach', canvasClass: 'vn-void-pixi', maxDimension: 3840 });
    }

    start(overlay, variant = 'all', _type, settings) {
        this.#elapsed = sceneIntroClock(overlay);
        this.variant = variant;
        this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.setSettings(settings);
        void this.mount(overlay, () => import('./void-pixi-surfaces.js'), ({ PixiCrack }) => {
            this.Crack = PixiCrack;
            if (this.reduced) {
                this.observeResize(() => this.#render(0));
                this.#render(0);
            } else {
                this.startAnimation(this.#render);
            }
        });
    }

    setSettings(settings = {}) {
        const limit = settings[VOID_BREACH_LIMIT_SETTINGS[this.variant]] ?? VOID_BREACH_LIMIT.initial;
        if (limit === this.#limit) return;
        this.#limit = limit;
        if (this.reduced && this.surface) this.#render(0);
    }

    #spawn(now) {
        if (this.#cracks.length >= this.#limit) return;
        let kind = VOID_KINDS[this.variant] ?? VOID_KINDS.nebula;
        if (this.variant === 'planes') {
            if (!this.#planes.length) this.#planes = [...VOID_PLANES];
            const active = new Set(this.#cracks.map(crack => crack.model.kind));
            const available = active.size === VOID_PLANES.length
                ? this.#planes
                : this.#planes.filter(plane => !active.has(plane));
            if (!available.length) return;
            kind = available[Math.floor(Math.random() * available.length)];
        }
        const model = makeVoidBreach(this.surface, this.#cracks.map(crack => crack.model), kind, this.#featured, this.#limit);
        if (!model) return;
        model.vista = this.#nextVista(kind);
        const crack = new this.Crack(model, now);
        this.surface.stage.addChild(crack.mesh);
        this.#cracks.push(crack);
        this.#featured = false;
        if (this.variant === 'planes') this.#planes.splice(this.#planes.indexOf(kind), 1);
        return crack;
    }

    #nextVista(kind) {
        const count = VISTA_COUNTS[kind];
        if (!count) return 0;
        const previous = this.#vistas.get(kind);
        const remaining = previous?.remaining.length ? previous.remaining : Array.from({ length: count }, (_, i) => i);
        const unused = remaining.filter(vista => !this.#cracks.some(({ model }) => model.kind === kind && model.vista === vista));
        const pool = unused.length ? unused : remaining;
        const distinct = pool.filter(vista => vista !== previous?.last);
        const choices = distinct.length ? distinct : pool;
        const vista = choices[Math.floor(Math.random() * choices.length)];
        remaining.splice(remaining.indexOf(vista), 1);
        this.#vistas.set(kind, { remaining, last: vista });
        return vista;
    }

    #render = frame => {
        const { surface } = this;
        if (!this.overlay || !surface) return;
        if (!this.overlay.isConnected) {
            this.stop();
            return;
        }
        const { width, height, dpr } = surface;
        if (!width || !height || this.overlay.classList.contains('minimized')) return;
        try {
            const now = this.reduced ? 0 : this.#elapsed(frame) * 1000;
            const previous = this.#cracks.length;
            const limit = this.reduced ? Math.min(this.#limit, 2) : this.#limit;
            while (this.#cracks.length > limit) this.#cracks.pop().destroy();
            if (this.reduced) {
                for (let i = this.#cracks.length; i < limit; i++) this.#spawn(now);
            }
            for (let i = this.#cracks.length - 1; i >= 0; i--) {
                if (!this.#cracks[i].update(now, width, height, dpr, this.reduced)) this.#cracks.splice(i, 1)[0].destroy();
            }
            if (!this.reduced && now >= this.#nextSpawn) {
                const first = this.#featured;
                this.#spawn(now)?.update(now, width, height, dpr, false);
                this.#nextSpawn = now + (first ? 1240 : 2240 + Math.random() * 900);
            }
            if (previous || this.#cracks.length) surface.present();
        } catch (error) {
            this.fail(error);
        }
    };

    dispose() {
        for (const crack of this.#cracks) crack.destroy();
        this.#cracks.length = 0;
    }
}
