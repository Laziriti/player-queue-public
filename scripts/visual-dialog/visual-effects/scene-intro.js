import { animationElapsed } from './animation-readiness.js';

const heldIntros = new WeakMap();

/** Hold newly installed one-shot effects while a transition covers the destination. */
export function holdSceneIntro(overlay) {
    const intro = { revealed: false };
    heldIntros.set(overlay, intro);
    overlay.classList.add('vn-intro-held');
    return () => {
        intro.revealed = true;
        if (heldIntros.get(overlay) !== intro) return;
        heldIntros.delete(overlay);
        overlay.classList.remove('vn-intro-held');
    };
}

/** Start on the first rendered frame after reveal and avoid skipping the intro during a render stall. */
export function sceneIntroClock(overlay, isReady = () => true) {
    const intro = heldIntros.get(overlay);
    const elapsed = animationElapsed(() => (!intro || intro.revealed) && isReady());
    return now => elapsed(now) / 1000;
}
