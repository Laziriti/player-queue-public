import { VISUAL_EFFECT_SETTINGS } from '../../config/visual-effect-settings.js';
import { drawStormBolt } from './storm-bolt.js';
import { TimedEffect } from './timed-effect.js';

const { stormLightning, stormFlashRate, stormBoltSize } = VISUAL_EFFECT_SETTINGS;

// Timed accents applied to the scene layers by effects and variants.
export class SceneEffectCues extends TimedEffect {
    start(overlay, type, variant = 'all', settings) {
        this.overlay = overlay;
        this.setSettings(settings);
        switch (type) {
            case 'storm': this._startLightning(overlay, variant, variant === 'all'); break;
            case 'vhs': this._startGlitch(overlay, variant === 'chewed'); break;
            case 'eldritch':
            case 'hologram': this._startGlitch(overlay, false); break;
            case 'corruption': this._startGlitch(overlay, true); break;
            case 'apocalypse':
                this._startLightning(overlay);
                this._startGlitch(overlay, false);
                break;
            case 'cosmic_horror':
                if (variant === 'eye') this._startCosmicPulse(overlay);
                break;
            case 'abyss': this._startAbyssPressure(overlay); break;
            case 'ghosts': this._startGhostHaunt(overlay); break;
        }
    }

    setSettings({
        stormLightning: showBolt = stormLightning.initial,
        stormFlashRate: rate = stormFlashRate.initial,
        stormBoltSize: size = stormBoltSize.initial,
    } = {}) {
        if (this._stormLightning && !showBolt) this.overlay?.querySelector('.vn-storm-bolt')?.remove();
        this._stormLightning = showBolt;
        this._stormFlashRate = rate / 100;
        this._stormBoltSize = size / 100;
    }

    stop() {
        super.stop();
        const overlay = this.overlay;
        this.overlay = null;
        if (!overlay) return;
        overlay.classList.remove('vn-glitch-active', 'vn-gravity-wave', 'vn-pressure-wave');
        overlay.querySelector('.vn-fx-tint')?.style.removeProperty('opacity');
        const flash = overlay.querySelector('.vn-fx-flash');
        flash?.classList.remove('vn-ghost-presence', 'vn-lightning-active', 'vn-biolum-flash');
        flash?.querySelector('.vn-storm-bolt')?.remove();
        for (const property of ['--bolt-x', '--bolt-y', '--ghost-x', '--ghost-y', '--biolum-x', '--biolum-y', '--biolum-hue']) {
            flash?.style.removeProperty(property);
        }
    }

    // Distant lightning paints a broad glow; regular storms can flash twice.
    _startLightning(overlayEl, variant = 'all', adjustable = false) {
        const flash = overlayEl.querySelector('.vn-fx-flash');
        if (!flash) return;

        if (variant === 'distant') {
            this.interval(() => {
                if (Math.random() >= 0.4) return;
                const x = Math.round(8 + Math.random() * 84);
                const y = Math.round(6 + Math.random() * 22);
                flash.style.setProperty('--bolt-x', `${x}%`);
                flash.style.setProperty('--bolt-y', `${y}%`);
                this.#flashLightning(flash, 1000);
            }, 3500);
            return;
        }

        const chance = variant === 'gale' ? 0.18 : 0.3;
        const frequency = () => adjustable ? this._stormFlashRate : 1;
        this.interval(() => {
            const roll = Math.random();
            if (roll >= chance * frequency()) return;

            // Both pulses trace the same channel without advancing the flash RNG.
            let bolt;
            const size = this._stormBoltSize;
            const getBolt = adjustable ? () => bolt ??= drawStormBolt(flash, roll, size) : null;
            this.#flashLightning(flash, 150, getBolt);

            this.timeout(() => {
                if (frequency() > 0 && Math.random() < 0.5) this.#flashLightning(flash, 100, getBolt);
            }, 300);
        }, 3000);
    }

    #flashLightning(flash, duration, getBolt) {
        const bolt = getBolt && this._stormLightning ? getBolt() : null;
        if (bolt) flash.append(bolt);
        flash.classList.add('vn-lightning-active');
        this.timeout(() => {
            flash.classList.remove('vn-lightning-active');
            bolt?.remove();
        }, duration);
    }

    _startGlitch(overlayEl, intense) {
        const interval = intense ? 2000 : 5000;
        const chance = intense ? 0.5 : 0.2;
        const maxDuration = intense ? 400 : 200;

        this.interval(() => {
            if (Math.random() >= chance) return;

            overlayEl.classList.add('vn-glitch-active');
            this.timeout(
                () => overlayEl.classList.remove('vn-glitch-active'),
                100 + Math.random() * maxDuration
            );
        }, interval);
    }

    _startCosmicPulse(overlayEl) {
        let cosmicPhase = 0;
        const tint = overlayEl.querySelector('.vn-fx-tint');

        this.interval(() => {
            if (!tint) return;
            cosmicPhase += 0.08;
            tint.style.opacity = (0.6 + Math.sin(cosmicPhase) * 0.2).toFixed(3);
        }, 1500);

        this.interval(() => {
            if (Math.random() >= 0.4) return;
            overlayEl.classList.add('vn-gravity-wave');
            this.timeout(() => overlayEl.classList.remove('vn-gravity-wave'), 3000);
        }, 10000);
    }

    _startGhostHaunt(overlayEl) {
        const flash = overlayEl.querySelector('.vn-fx-flash');
        if (!flash) return;

        const scheduleHaunt = () => {
            this.timeout(() => {
                if (!flash.classList.contains('vn-ghost-presence')) {
                    const x = 12 + Math.random() * 76;
                    const y =  8 + Math.random() * 62;
                    flash.style.setProperty('--ghost-x', `${x.toFixed(1)}%`);
                    flash.style.setProperty('--ghost-y', `${y.toFixed(1)}%`);
                    flash.classList.add('vn-ghost-presence');
                    // Remove after animation completes (animation is 8s)
                    this.timeout(() => flash.classList.remove('vn-ghost-presence'), 8500);
                }
                scheduleHaunt();
            }, 7000 + Math.random() * 9000);
        };
        scheduleHaunt();
    }

    _startAbyssPressure(overlayEl) {
        const flash = overlayEl.querySelector('.vn-fx-flash');

        const schedulePressure = () => {
            this.timeout(() => {
                overlayEl.classList.add('vn-pressure-wave');
                this.timeout(() => overlayEl.classList.remove('vn-pressure-wave'), 2500);
                schedulePressure();
            }, 6000 + Math.random() * 4000);
        };
        schedulePressure();

        const scheduleBiolum = () => {
            this.timeout(() => {
                if (Math.random() < 0.4 && flash) {
                    const x = 15 + Math.random() * 70;
                    const y = 20 + Math.random() * 60;
                    flash.style.setProperty('--biolum-x', `${x}%`);
                    flash.style.setProperty('--biolum-y', `${y}%`);
                    flash.style.setProperty('--biolum-hue', `${160 + Math.random() * 40}`);
                    flash.classList.add('vn-biolum-flash');
                    this.timeout(() => flash.classList.remove('vn-biolum-flash'), 2000 + Math.random() * 1500);
                }
                scheduleBiolum();
            }, 5000 + Math.random() * 3000);
        };
        scheduleBiolum();
    }
}
