// GM effect pickers: controls, variant groups and synchronization with scene state.
import { effectButtonIcon, effectPickerLabel, syncEffectVariants, toggleVariantGroup } from '../effect-controls/vn-effect-picker.js';
import { FRAME_SETTINGS_DEFAULTS, PARTICLE_SETTINGS_DEFAULTS, VISUAL_SETTINGS_DEFAULTS } from '../scene/vn-scene-contract.js';
import { applyFrameControls, frameControlPatch, updateFrameRange } from '../scene/vn-frame-controls.js';
import { FRAMING_DEFAULTS } from '../scene/vn-frame-settings.js';
import { applySceneFrame } from '../scene/vn-scene-frame.js';
import { particleSettingPatch, syncParticleSettings, updateParticleRange } from '../effect-controls/vn-particle-settings-ui.js';
import { syncVisualSettings, syncVisualControlVisibility, syncVisualSettingsScope, updateVisualRange, visualSettingPatch } from '../effect-controls/vn-visual-settings-ui.js';
import { VNOverlayPickers } from './vn-overlay-pickers.js';
import { withParticleOption } from '../visual-effects/atmosphere/config/particle-effect-settings.js';
import { syncLiveParticleSettingsScope, syncParticleEffectSettings, updateParticleOptionRange } from '../effect-controls/vn-particle-effect-settings-ui.js';

export class VNSceneEffectsUI {
    constructor(scene) {
        this._scene = scene;
        this._pickers = new VNOverlayPickers();
        this._namespace = null;
    }

    syncSettings() {
        const overlay = this._scene.$overlay?.[0];
        syncParticleSettings(overlay, this._scene.state);
        const { particleEffect, particleEffectSettings } = this._scene.state;
        syncParticleEffectSettings(overlay, particleEffect, particleEffectSettings);
        syncLiveParticleSettingsScope(overlay, particleEffect, particleEffectSettings);
        syncVisualSettings(overlay, this._scene.state);
        applyFrameControls(overlay?.querySelector('.vn-frame-picker'), this._scene.state);
    }

    syncButtons() {
        const overlay = this._scene.$overlay?.[0];
        if (!overlay) return;
        const [particleType, particleVariant = 'all'] = (this._scene.state.particleEffect || 'particles').split(':');
        const [visual, visualVariant = 'all'] = (this._scene.state.visualEffect || 'none').split(':');

        for (const label of overlay.querySelectorAll('.vn-effects-current')) {
            const axis = label.dataset.axis;
            label.textContent = effectPickerLabel(axis, this._scene.state[axis + 'Effect']);
        }
        const particleBtn = overlay.querySelector('.vn-particle-cycle-btn');
        if (particleBtn) {
            particleBtn.classList.toggle('active', particleType !== 'none');
            particleBtn.querySelector('i').className = 'fas ' + effectButtonIcon('particle', particleType);
            particleBtn.title = game.i18n.format('vn.atmosphere.particleButtonTitle', { effect: effectPickerLabel('particle', this._scene.state.particleEffect) });
        }
        overlay.querySelectorAll('.vn-atmo-item[data-particle]').forEach(item =>
            item.classList.toggle('active', item.dataset.particle === particleType));
        syncEffectVariants(overlay, 'particle', particleType, particleVariant);

        const visualBtn = overlay.querySelector('.vn-visual-cycle-btn');
        if (visualBtn) {
            visualBtn.classList.toggle('active', visual !== 'none');
            visualBtn.querySelector('i').className = 'fas ' + effectButtonIcon('visual', visual);
            visualBtn.title = game.i18n.format('vn.atmosphere.visualButtonTitle', { effect: effectPickerLabel('visual', this._scene.state.visualEffect) });
        }
        overlay.querySelectorAll('.vn-atmo-item[data-visual]').forEach(item =>
            item.classList.toggle('active', item.dataset.visual === visual));
        syncEffectVariants(overlay, 'visual', visual, visualVariant);
        syncVisualControlVisibility(overlay, this._scene.state.visualEffect);
    }

    attachListeners(namespace) {
        this.detachListeners();
        const ns = this._namespace = namespace + 'Effects';
        for (const [selector, key, pickerSelector] of [
            ['.vn-particle-cycle-btn', 'particle', '.vn-atmosphere-picker'],
            ['.vn-visual-cycle-btn', 'visual', '.vn-atmosphere-picker'],
            ['.vn-frame-btn', 'frame', '.vn-frame-picker'],
        ]) {
            $(document).on(`click${ns}`, selector, e => {
                e.stopPropagation();
                const wrap = e.currentTarget.closest('.vn-atmo-wrap');
                const picker = wrap?.querySelector(pickerSelector);
                if (picker) this._pickers.toggle(wrap, picker, key);
            });
        }

        const applyParticleSetting = control => this._scene.setParticleSettings(particleSettingPatch(control));
        $(document).on(`change${ns}`, '#vn-scene-overlay .vn-particle-settings-switch input', e =>
            syncLiveParticleSettingsScope(e.currentTarget.closest('#vn-scene-overlay'), this._scene.state.particleEffect));
        $(document).on(`change${ns}`, '#vn-scene-overlay .vn-visual-settings-switch input', e =>
            syncVisualSettingsScope(e.currentTarget.closest('#vn-scene-overlay'), this._scene.state.visualEffect));
        $(document).on(`click${ns}`, '#vn-scene-overlay button[data-particle-setting]', e => applyParticleSetting(e.currentTarget));
        $(document).on(`input${ns}`, '#vn-scene-overlay input[type="range"][data-particle-setting]', e => {
            const control = e.currentTarget;
            updateParticleRange(control);
            if (control.dataset.particleSetting === 'particleWind') applyParticleSetting(control);
        });
        $(document).on(`change${ns}`, '#vn-scene-overlay input[data-particle-setting]', e => applyParticleSetting(e.currentTarget));
        $(document).on(`input${ns}`, '#vn-scene-overlay input[type="range"][data-particle-option]', e =>
            updateParticleOptionRange(e.currentTarget));
        $(document).on(`change${ns}`, '#vn-scene-overlay [data-particle-option]', e => {
            const { particleEffect, particleEffectSettings } = this._scene.state;
            this._scene.setParticleSettings({
                particleEffectSettings: withParticleOption(particleEffectSettings, particleEffect,
                    e.currentTarget.dataset.particleOption, e.currentTarget.value),
            });
        });
        $(document).on(`click${ns}`, '#vn-scene-overlay .vn-particle-settings-reset', () => {
            this._scene.setParticleSettings(PARTICLE_SETTINGS_DEFAULTS);
        });
        $(document).on(`input${ns}`, '#vn-scene-overlay .vn-visual-angle', (e) => this._scene.setVisualAngle(e.currentTarget.value, true));
        $(document).on(`click${ns}`, '#vn-scene-overlay .vn-visual-angle-reset', () => this._scene.setVisualAngle(0, true));
        $(document).on(`input${ns}`, '#vn-scene-overlay input[type="range"][data-visual-setting]', e => {
            const control = e.currentTarget;
            updateVisualRange(control);
            const setting = control.dataset.visualSetting;
            if (['flashlightTilt', 'flashlightWidth', 'lensFlareX', 'lensFlareY'].includes(setting)) this._scene.setVisualSettings(visualSettingPatch(control));
        });
        $(document).on(`change${ns}`, '#vn-scene-overlay [data-visual-setting]', e =>
            this._scene.setVisualSettings(visualSettingPatch(e.currentTarget)));
        $(document).on(`click${ns}`, '#vn-scene-overlay .vn-visual-settings-reset', () =>
            this._scene.setVisualSettings(VISUAL_SETTINGS_DEFAULTS));
        $(document).on(`input${ns}`, '#vn-scene-overlay input[data-frame-control]', e => {
            const input = e.currentTarget;
            updateFrameRange(input);
            applySceneFrame(input.closest('#vn-scene-overlay'), { ...this._scene.state.frame, ...frameControlPatch(input) });
        });
        $(document).on(`change${ns}`, '#vn-scene-overlay [data-frame-control]', e =>
            this._scene.setFrameSettings({ frame: frameControlPatch(e.currentTarget) }));
        $(document).on(`change${ns}`, '#vn-scene-overlay [data-frame-toggle]', e =>
            this._scene.setFrameSettings({ [e.currentTarget.dataset.frameToggle]: e.currentTarget.checked }));
        $(document).on(`click${ns}`, '#vn-scene-overlay .vn-frame-reset', () => this._scene.setFrameSettings(FRAME_SETTINGS_DEFAULTS));
        $(document).on(`click${ns}`, '#vn-scene-overlay .vn-framing-reset', () => this._scene.setFrameSettings({ frame: FRAMING_DEFAULTS }));
        $(document).on(`click${ns}`, '#vn-scene-overlay .vn-frame-shake-now', () => this._scene.shakeFrame());

        $(document).on(`click${ns}`, '#vn-scene-overlay .vn-atmo-item', e => {
            const tile = e.currentTarget;
            const group = tile.closest('.vn-atmo-item-group');
            if (group) {
                toggleVariantGroup(group, tile.closest('.vn-atmosphere-picker-grid'));
                return;
            }
            const { particle, visual } = tile.dataset;
            if (particle) this._scene.setParticleEffect(particle);
            else if (visual) this._scene.setVisualEffect(visual);
        });

        $(document).on(`click${ns}`, '#vn-scene-overlay .vn-variant-option', (e) => {
            e.stopPropagation();
            const group = e.currentTarget.closest('.vn-atmo-item-group');
            const base = group?.dataset.variantBase;
            const variant = e.currentTarget.dataset.variant;
            if (!base || !variant) return;
            const value = variant === 'all' ? base : `${base}:${variant}`;
            if (group.dataset.variantAxis === 'visual') this._scene.setVisualEffect(value);
            else this._scene.setParticleEffect(value);
        });

    }

    detachListeners() {
        if (this._namespace) $(document).off(this._namespace);
        this._namespace = null;
        this._pickers.clear();
    }
}
