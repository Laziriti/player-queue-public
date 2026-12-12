import { PARTICLE_RANGE_OPTIONS, configurableParticle, hasParticleOptions, particleOptionModes, particleOptionRange, particleOptions } from '../visual-effects/atmosphere/config/particle-effect-settings.js';
import { PARTICLE_LABELS } from '../visual-effects/atmosphere/config/particle-types.js';
import { worldCardDecks } from '../visual-effects/atmosphere/config/world-card-decks.js';
import { escapeHtml, stripEmoji } from '../../utils/text.js';
import { renderParticleSettings } from './vn-particle-settings-ui.js';

// option key → [icon, group under vn.atmosphere in the lang files]; rows appear in this order
const FIELDS = {
    deck: ['fa-clone', 'particleDeck'],
    species: ['fa-dna', 'particleSpecies'],
    quality: ['fa-gem', 'particleQuality'],
    leaflets: ['fa-clover', 'particleLeaflets'],
    view: ['fa-eye', 'particleView'],
    motion: ['fa-feather', 'particleMotion'],
    spin: ['fa-rotate', 'particleSpin'],
    tumble: ['fa-arrows-spin', 'particleTumble'],
    angle: ['fa-compass', 'particleAngle'],
};

function effectLabel(type) {
    return type ? stripEmoji(game.i18n.localize(PARTICLE_LABELS[type])) : '';
}

function renderChoices(modes, group, selected, glassFloat) {
    const deckNames = group === 'particleDeck' ? new Map(worldCardDecks().map(deck => [deck.id, deck.name])) : null;
    return modes.map(mode => {
        const name = glassFloat && mode === 'classic' ? 'float' : mode;
        const label = deckNames
            ? deckNames.get(mode) ?? game.i18n.localize(deckNames.size
                ? 'vn.atmosphere.particleDeck.choose' : 'vn.atmosphere.particleDeck.empty')
            : game.i18n.localize(`vn.atmosphere.${group}.${name}`);
        return `<option value="${escapeHtml(mode)}"${mode === selected ? ' selected' : ''}>${escapeHtml(label)}</option>`;
    }).join('');
}

const degrees = value => `${value}°`;

/** Text next to a slider option while it is dragged */
export function updateParticleOptionRange(control) {
    const value = control.closest('.vn-effect-option')?.querySelector('[data-particle-option-value]');
    if (value) value.textContent = degrees(control.valueAsNumber);
}

function renderControl(key, group, effect, settings, values, type) {
    const range = PARTICLE_RANGE_OPTIONS[key];
    if (range) {
        const value = values[key] ?? range.default;
        return `<span class="vn-effect-option-range">
            <input type="range" data-particle-option="${key}" min="${range.min}" max="${range.max}" step="${range.step}" value="${value}">
            <output data-particle-option-value>${degrees(value)}</output>
        </span>`;
    }
    return `<select data-particle-option="${key}">
            ${renderChoices(particleOptionModes(effect, settings, key), group, values[key], type === 'glass_dust')}
        </select>`;
}

export function renderParticleEffectSettings(effect, settings, { showEffectName = false } = {}) {
    const type = configurableParticle(effect);
    const values = particleOptions(effect, settings);
    return Object.entries(FIELDS).map(([key, [icon, group]]) => {
        const shown = particleOptionModes(effect, settings, key).length || particleOptionRange(effect, settings, key);
        return `<label class="vn-effect-option"${shown ? '' : ' hidden'}>
        <span><i class="fas ${icon}" aria-hidden="true"></i> ${game.i18n.localize(`vn.atmosphere.${group}.label`)}
            ${showEffectName ? `<small data-particle-option-effect>${escapeHtml(effectLabel(type))}</small>` : ''}</span>
        ${renderControl(key, group, effect, settings, values, type)}
    </label>`;
    }).join('');
}

export function syncParticleEffectSettings(root, effect, settings) {
    const type = configurableParticle(effect);
    const values = particleOptions(effect, settings);
    for (const [key, [, group]] of Object.entries(FIELDS)) {
        const control = root?.querySelector(`[data-particle-option="${key}"]`);
        if (!control) continue;
        const row = control.closest('.vn-effect-option');
        const modes = particleOptionModes(effect, settings, key);
        const range = particleOptionRange(effect, settings, key);
        row.hidden = !modes.length && !range;
        if (control.type === 'range') {
            control.value = values[key] ?? PARTICLE_RANGE_OPTIONS[key].default;
            updateParticleOptionRange(control);
        } else {
            if (key === 'deck' || Array.from(control.options, option => option.value).join() !== modes.join()) {
                control.innerHTML = renderChoices(modes, group, values[key], type === 'glass_dust');
            }
            if (values[key] != null) control.value = values[key];
        }
        const name = row.querySelector('[data-particle-option-effect]');
        if (name) name.textContent = effectLabel(type);
    }
}

export function renderLiveParticleSettings(state) {
    const loc = key => game.i18n.localize(key);
    const available = hasParticleOptions(state.particleEffect, state.particleEffectSettings);
    return `<div class="vn-particle-settings-switch" role="group" aria-label="${loc('vn.bg.particleSettings')}">
        <input type="radio" name="vn-particle-settings-scope" id="vn-particle-settings-general"
            value="general" aria-controls="vn-particle-settings-general-panel" checked>
        <label for="vn-particle-settings-general">${loc('vn.atmosphere.particleSettingsScope.general')}</label>
        <input type="radio" name="vn-particle-settings-scope" id="vn-particle-settings-effect"
            value="effect" aria-controls="vn-particle-settings-effect-panel"${available ? '' : ' disabled'}>
        <label for="vn-particle-settings-effect">${loc('vn.atmosphere.particleSettingsScope.effect')}</label>
        <span class="vn-particle-settings-thumb" aria-hidden="true"></span>
    </div>
    <div class="vn-particle-settings-page" id="vn-particle-settings-general-panel">${renderParticleSettings(state)}</div>
    <div class="vn-particle-settings-page" id="vn-particle-settings-effect-panel" hidden>
        ${renderParticleEffectSettings(state.particleEffect, state.particleEffectSettings, { showEffectName: true })}
    </div>`;
}

export function syncLiveParticleSettingsScope(root, effect, settings) {
    const effectChoice = root?.querySelector('#vn-particle-settings-effect');
    if (!effectChoice) return;
    const generalChoice = root.querySelector('#vn-particle-settings-general');
    const hadFocus = effectChoice === root.ownerDocument.activeElement;
    effectChoice.disabled = !hasParticleOptions(effect, settings);
    if (effectChoice.disabled) {
        generalChoice.checked = true;
        if (hadFocus) generalChoice.focus();
    }
    root.querySelector('#vn-particle-settings-general-panel').hidden = effectChoice.checked;
    root.querySelector('#vn-particle-settings-effect-panel').hidden = !effectChoice.checked;
}
