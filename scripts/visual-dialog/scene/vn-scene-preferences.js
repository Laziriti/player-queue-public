import { MODULE_ID } from '../vn-constants.js';
import { SCENE_FIELDS, SCENE_POSITIONS, STAGE_FIELDS, sceneDefaults,
    isSupportedParticleEffect, isSupportedVisualEffect, readSceneSnapshot } from './vn-scene-contract.js';

export const SCENE_EDITOR_DEFAULTS = Object.freeze({
    ...sceneDefaults(), background: 'none', particleEffect: 'none', particleDepth: 'soft',
});
export const OVERRIDE_PRESET_DEFAULTS = 'overridePresetsWithSceneDefaults';
const DEFAULTS = 'vnSceneDefaults';
const CAST = [...STAGE_FIELDS, 'presetActors'];
const EDITOR_FIELDS = Object.keys(SCENE_FIELDS).filter(key =>
    !['portraitScale', 'speakers', 'caption', 'captionStyle', 'overlays', 'lights'].includes(key));

export function registerScenePreferences() {
    const key = OVERRIDE_PRESET_DEFAULTS;
    game.settings.register(MODULE_ID, key, {
        name: `settings.${key}.name`, hint: `settings.${key}.hint`,
        scope: 'client', config: false, type: Boolean, default: false,
    });
    game.settings.register(MODULE_ID, DEFAULTS, { scope: 'client', config: false, type: Object, default: {} });
}

function setting(key) {
    return globalThis.game?.settings?.settings?.has(`${MODULE_ID}.${key}`) ? game.settings.get(MODULE_ID, key) : undefined;
}

// Actor and playlist IDs belong to one world. A shared browser may also have multiple GMs.
const profileKey = () => JSON.stringify([game.world?.id, game.user?.id]);
const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/** Keep a sparse patch so newly added fields pick up their module defaults. The cast and its maps travel together. */
function sceneOverrides(source) {
    const overrides = {};
    const cast = {};
    for (const key of EDITOR_FIELDS) {
        const value = source?.[key];
        if (key === 'musicTracks' && Array.isArray(value) && !value.length) continue;
        const field = SCENE_FIELDS[key];
        if (!field.check(value)
            || (key === 'particleEffect' && !isSupportedParticleEffect(value))
            || (key === 'visualEffect' && !isSupportedVisualEffect(value))) continue;
        const normalized = field.normalize(value);
        if (CAST.includes(key)) {
            cast[key] = normalized;
        } else if (key === 'frame') {
            const patch = Object.fromEntries(Object.entries(normalized)
                .filter(([control, setting]) => setting !== SCENE_EDITOR_DEFAULTS.frame[control]));
            if (Object.keys(patch).length) overrides.frame = patch;
        } else if (!equal(normalized, SCENE_EDITOR_DEFAULTS[key])) {
            overrides[key] = normalized;
        }
    }
    if (CAST.some(key => Object.hasOwn(cast, key) && !equal(cast[key], SCENE_EDITOR_DEFAULTS[key]))) {
        for (const key of CAST) overrides[key] = cast[key] ?? SCENE_EDITOR_DEFAULTS[key];
    }
    return structuredClone(overrides);
}

export function customSceneDefaults() {
    return sceneOverrides(setting(DEFAULTS)?.[profileKey()]);
}

export function withPresetDefaults(payload) {
    if (!setting(OVERRIDE_PRESET_DEFAULTS)) return payload;
    const defaults = customSceneDefaults();
    if (!Object.keys(defaults).length) return payload;
    const result = { ...payload, ...defaults };
    if (defaults.musicUuid && !defaults.musicTracks) result.musicTracks = null;
    if (defaults.frame) result.frame = { ...payload.frame, ...defaults.frame };
    if (defaults.particleEffectSettings) {
        result.particleEffectSettings = { ...payload.particleEffectSettings, ...defaults.particleEffectSettings };
    }
    if (Object.hasOwn(defaults, 'particleEffect') || Object.hasOwn(defaults, 'visualEffect')) {
        const original = readSceneSnapshot(payload);
        delete result.atmosphereEffect;
        result.particleEffect = defaults.particleEffect ?? original.particleEffect;
        result.visualEffect = defaults.visualEffect ?? original.visualEffect;
    }
    if (defaults.leftIds && payload.speakers) {
        result.speakers = Object.fromEntries(SCENE_POSITIONS.map(position => {
            const id = payload.speakers[position];
            return [position, result[`${position}Ids`].includes(id) ? id : null];
        }));
    }
    return result;
}

let pendingWrite = Promise.resolve();

export function saveSceneDefaults(source) {
    const id = profileKey();
    const defaults = sceneOverrides(source);
    const write = pendingWrite.then(async () => {
        const all = { ...setting(DEFAULTS) };
        if (Object.keys(defaults).length) all[id] = defaults;
        else if (Object.hasOwn(all, id)) delete all[id];
        else return;
        await game.settings.set(MODULE_ID, DEFAULTS, all);
    });
    pendingWrite = write.catch(() => {});
    return write;
}
