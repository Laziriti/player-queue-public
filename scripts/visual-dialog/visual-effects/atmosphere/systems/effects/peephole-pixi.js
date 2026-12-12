import { PixiBackgroundEffect } from './background/pixi-background-effect.js';

export class PixiPeepholeEffect {
    start(overlay) {
        this.effect = new PixiBackgroundEffect({
            load: async () => (await import('./peephole-pixi-mesh.js')).PeepholePixiMesh,
            canvasClass: 'vn-peephole-pixi',
            animate: mesh => mesh.render(),
            continuous: false
        });
        this.effect.start(overlay);
    }

    stop() { this.effect?.stop(); }
}
