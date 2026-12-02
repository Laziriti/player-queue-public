import { PixiBackgroundEffect } from './background/pixi-background-effect.js';
import { sceneIntroClock } from '../../../scene-intro.js';

export class PixiStainedGlassEffect {
    start(overlay) {
        const elapsed = sceneIntroClock(overlay);
        const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.effect = new PixiBackgroundEffect({
            load: async () => (await import('./stained-glass-pixi-mesh.js')).StainedGlassPixiMesh,
            canvasClass: 'vn-stained-glass-pixi',
            animate: (mesh, now) => mesh.render(reducedMotion ? 0 : elapsed(now)),
            continuous: !reducedMotion
        });
        this.effect.start(overlay);
    }

    stop() { this.effect?.stop(); }
}
