import { PixiBackgroundEffect } from './background/pixi-background-effect.js';
import { OldTvFrame, tvFrameType, tvGeometry } from './old-tv-frame.js';

export class PixiOldTvEffect {
    #frameType = 'none';

    start(overlay, variant = 'all', _type, settings) {
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.frame = new OldTvFrame(overlay);
        this.#frameType = tvFrameType(settings);
        this.frame.setType(this.#frameType);
        this.effect = new PixiBackgroundEffect({
            load: async () => (await import('./old-tv-pixi-mesh.js')).OldTvPixiMesh,
            canvasClass: 'vn-crt-pixi',
            prepare: (layout, layer) => ({ variant, still, ...this.#screen(overlay, layout, layer) }),
            animate: (mesh, now, start) => mesh.render(Math.max(0, now - start) / 1000),
            continuous: variant === 'weak' && !still
        });
        this.effect.start(overlay);
    }

    setSettings(settings) {
        const type = tvFrameType(settings);
        if (type === this.#frameType) return;
        this.#frameType = type;
        this.frame.setType(type);
        this.effect.refresh();
    }

    stop() {
        this.effect?.stop();
        this.frame?.destroy();
    }

    // The glass rectangle in the canvas's own pixels and its outline exponent.
    #screen(overlay, layout, layer) {
        if (this.#frameType === 'none' || layout.contained) {
            const { shape } = tvGeometry('none', 1, 1);
            return { box: [0, 0, layout.width, layout.height], shape };
        }
        const o = overlay.getBoundingClientRect(), l = layer.getBoundingClientRect();
        const scale = o.width / (overlay.clientWidth || 1) || 1;
        const { x, y, w, h, shape } = tvGeometry(this.#frameType, overlay.clientWidth, overlay.clientHeight);
        return { box: [x + (o.left - l.left) / scale, y + (o.top - l.top) / scale, w, h], shape };
    }
}
