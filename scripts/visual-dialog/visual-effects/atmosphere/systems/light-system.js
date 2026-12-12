import { LIGHT_LAYERS } from '../../../overlay/vn-lights.js';
import { PixiLightLayer } from './effects/light-layer-pixi.js';

/**
 * Keeps the Pixi canvases the lights need. Per layer: additive canvases for the lights that add their light, dark canvases for the dark
 * sources, and one mixed canvas for the lights that mix into the picture and for the shade (it also gets the additive lights, which only
 * cut the shade). Dark sources neither light nor cancel the shade.
 *
 * The list order is the drawing order: a source lower in the list is drawn first, so a light above a dark source shines over it and a
 * dark source above a light darkens it. Consecutive additive (or dark) sources share one canvas; a source of the other kind between
 * them starts a new one. The mixed canvas takes the place of its first source.
 */
export class VNLightSystem {
    #canvases = new Map();

    apply(overlay, lights) {
        const wanted = new Map();
        for (const layer of LIGHT_LAYERS) {
            const own = lights.filter(light => light.layer === layer && light.visible !== false);
            const runs = { add: 0, dark: 0 };
            let run = null;
            own.forEach((light, rank) => {
                if (light.mode !== 'add' && light.mode !== 'dark') return;
                if (run?.mode !== light.mode) {
                    run = { layer, mode: light.mode, lights: [], rank };
                    wanted.set(`${layer}:${light.mode}:${runs[light.mode]++}`, run);
                }
                run.lights.push(light);
            });
            const lit = own.filter(light => light.mode !== 'dark');
            const mixRank = own.findIndex(light => light.mode === 'mix' || (light.mode !== 'dark' && light.shade > 0));
            if (mixRank >= 0) wanted.set(`${layer}:mix`, { layer, mode: 'mix', lights: lit, rank: mixRank });
        }
        for (const [key, canvas] of this.#canvases) {
            if (wanted.has(key) && canvas.overlay === overlay && !canvas.signal.aborted) continue;
            canvas.stop();
            this.#canvases.delete(key);
        }
        for (const [key, { layer, mode, lights: own, rank }] of wanted) {
            const canvas = this.#canvases.get(key);
            if (canvas) {
                canvas.rank = rank;
                canvas.update(own);
            } else {
                const created = new PixiLightLayer(layer, mode);
                created.rank = rank;
                this.#canvases.set(key, created);
                created.start(overlay, own, () => this.#restack());
            }
        }
        this.#restack();
    }

    /** Canvases of one layer share a z-index, so the DOM order decides. It follows the rank; nothing moves when it already does. */
    #restack() {
        for (const layer of LIGHT_LAYERS) {
            const elements = [...this.#canvases.values()].filter(canvas => canvas.layer === layer && canvas.surface?.canvas?.isConnected)
                .sort((a, b) => a.rank - b.rank).map(canvas => canvas.surface.canvas);
            const ordered = elements.every((element, i) => !i || elements[i - 1].compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING);
            if (!ordered) for (const element of elements) element.parentNode.append(element);
        }
    }

    destroy() {
        for (const canvas of this.#canvases.values()) canvas.stop();
        this.#canvases.clear();
    }
}
