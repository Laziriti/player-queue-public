// Light sources placed on the scene: data model and validation. No Foundry reads, no DOM.
// Position, size and rotation use the overlay field names (x, y, width, rotation) so the same pointer editing moves both.
import { isRecord, isString, isNumber, isBoolean, arrayOf, optionalFields } from '../../utils/validation.js';
import { clamp } from '../../utils/math.js';
import { isOverlayColor, isOverlayName } from './vn-overlays.js';

export const LIGHT_LAYERS = ['back', 'front'];
export const LIGHT_MODES = ['mix', 'add', 'dark'];
// The shader picks the animation by its index in this list.
export const LIGHT_ANIMATIONS = ['none', 'pulse', 'flame', 'wave', 'chroma', 'sweep', 'mist', 'rays'];
export const MAX_LIGHTS = 8;
export const FULL_LIGHT_ANGLE = 360;
export const LIGHT_LIMITS = Object.freeze({
    x: [-50, 150], y: [-50, 150], width: [5, 300], rotation: [-180, 180], angle: [10, FULL_LIGHT_ANGLE],
    intensity: [0, 100], softness: [0, 100], core: [0, 100], shade: [0, 100], flicker: [0, 100], speed: [0, 100], amount: [0, 100],
});
export const LIGHT_DEFAULTS = Object.freeze({
    x: 50, y: 30, width: 60, rotation: 0, angle: FULL_LIGHT_ANGLE, color: '#ffe2a8',
    intensity: 60, softness: 70, core: 0, shade: 0, flicker: 0, layer: 'back', mode: 'mix',
    animation: 'none', speed: 50, amount: 60, name: '', visible: true,
});

const oneOf = list => value => list.includes(value);
const FIELD_CHECKS = {
    shape: oneOf(['radial', 'cone']), spread: isNumber,
    layer: oneOf(LIGHT_LAYERS), mode: oneOf(LIGHT_MODES), animation: oneOf(LIGHT_ANIMATIONS), color: isOverlayColor,
    preset: value => isString(value) && value.length <= 24, name: isOverlayName, visible: isBoolean,
    ...Object.fromEntries(Object.keys(LIGHT_LIMITS).map(key => [key, isNumber])),
};

export function isLight(value) {
    return isRecord(value) && isString(value.id) && value.id.length > 0 && value.id.length <= 40 && optionalFields(value, FIELD_CHECKS);
}

export const isLightList = arrayOf(isLight);

/** Whether the light changes over time, so its canvas needs animation frames. */
export const isAnimatedLight = light => light.flicker > 0 || light.animation !== 'none';

const bounded = (key, value) => {
    const [min, max] = LIGHT_LIMITS[key];
    return clamp(Math.round(Number(value) * 10) / 10, min, max);
};

export function normalizeLight(value) {
    const merged = { ...LIGHT_DEFAULTS, ...Object.fromEntries(Object.entries(value).filter(([, v]) => v != null)) };
    // Older cones stored a half-angle rounded to a tenth of a degree. Older radial lights ignored it.
    if (value.angle == null && value.shape === 'cone') {
        merged.angle = 2 * clamp(Math.round((value.spread ?? 40) * 10) / 10, 5, 90);
    }
    return {
        id: value.id, ...(merged.preset ? { preset: merged.preset } : {}), layer: merged.layer, mode: merged.mode, animation: merged.animation, color: merged.color.toLowerCase(),
        name: merged.name.trim(), visible: merged.visible,
        ...Object.fromEntries(Object.keys(LIGHT_LIMITS).map(key => [key, bounded(key, merged[key])])),
    };
}

/** Full records with defaults; later duplicates of an id are dropped and the list is capped. */
export function normalizeLights(list) {
    if (!isLightList(list)) return [];
    const seen = new Set();
    return list.filter(item => !seen.has(item.id) && seen.add(item.id)).slice(0, MAX_LIGHTS).map(normalizeLight);
}
