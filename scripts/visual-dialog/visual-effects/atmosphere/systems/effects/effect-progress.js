import { animationElapsed } from '../../../animation-readiness.js';

// Retarget from the value currently on screen, including during a reversal.
export class EffectProgress {
    constructor(percent, { baseDuration = 350, durationPerUnit = 2450 } = {}) {
        this.reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
        this.current = this.from = this.target = percent / 100;
        this.duration = 0;
        this.baseDuration = baseDuration;
        this.durationPerUnit = durationPerUnit;
    }

    at(now) {
        if (this.reducedMotion.matches || !this.duration) {
            this.duration = 0;
            return this.current = this.target;
        }
        const t = Math.min(1, this.elapsed(now) / this.duration);
        if (t === 1) this.duration = 0;
        return this.current = this.from + (this.target - this.from) * t * t * (3 - 2 * t);
    }

    get active() { return this.duration > 0; }

    set(percent) {
        const target = percent / 100;
        if (target === this.target) return;
        this.from = this.current;
        this.target = target;
        this.elapsed = animationElapsed();
        this.duration = this.reducedMotion.matches ? 0 : this.baseDuration + this.durationPerUnit * Math.abs(target - this.from);
        if (!this.duration) this.current = target;
        return this.duration;
    }
}
