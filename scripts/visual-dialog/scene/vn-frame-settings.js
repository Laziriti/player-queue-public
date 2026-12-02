import { clamp } from '../../utils/math.js';
import { isNumber, isRecord } from '../../utils/validation.js';

export const COLOR_CORRECTION_CONTROLS = {
    brightness: { initial: 100, min: 25, max: 175, unit: '%' },
    contrast: { initial: 100, min: 25, max: 175, unit: '%' },
    saturation: { initial: 100, min: 0, max: 200, unit: '%' },
    temperature: { initial: 0, min: -100, max: 100 },
};

export const FRAME_GROUPS = {
    color: {
        ...COLOR_CORRECTION_CONTROLS,
        tintColor: { initial: '#ffffff', color: true },
        tintStrength: { initial: 0, min: 0, max: 100, unit: '%' },
    },
    framing: {
        fit: { initial: 'cover', choices: ['cover', 'contain'] },
        scale: { initial: 100, min: 50, max: 200, unit: '%' },
        x: { initial: 0, min: -50, max: 50, unit: '%' },
        y: { initial: 0, min: -50, max: 50, unit: '%' },
        matte: { initial: '#000000', color: true },
        bars: { initial: 0, min: 0, max: 15, unit: '%' },
    },
    camera: {
        zoom: { initial: 'inherit', choices: ['inherit', 'off', 'on'] },
        drift: { initial: 'inherit', choices: ['inherit', 'off', 'left', 'right'] },
        shake: { initial: 0, min: 0, max: 100, unit: '%' },
    },
    focus: {
        blur: { initial: 0, min: 0, max: 16, unit: 'px' },
    },
};

const controlDefaults = controls => Object.freeze(Object.fromEntries(Object.entries(controls)
    .map(([key, { initial }]) => [key, initial])));
export const FRAME_CONTROLS = Object.assign({}, ...Object.values(FRAME_GROUPS));
export const FRAME_DEFAULTS = controlDefaults(FRAME_CONTROLS);
export const FRAMING_DEFAULTS = controlDefaults(FRAME_GROUPS.framing);
export const FRAME_TOGGLES = {
    backgroundOverlay: 'vn.bg.overlay', vignette: 'vn.bg.vignette', groundFog: 'vn.bg.groundFog',
};

export function isFrameSettings(value) {
    return isRecord(value) && Object.entries(value).every(([key, setting]) => {
        if (!Object.hasOwn(FRAME_CONTROLS, key)) return false;
        const { choices, color } = FRAME_CONTROLS[key];
        if (choices) return choices.includes(setting);
        if (color) return typeof setting === 'string' && /^#[\da-f]{6}$/i.test(setting);
        return isNumber(setting);
    });
}

export function normalizeFrameSettings(value) {
    return Object.fromEntries(Object.entries(FRAME_CONTROLS).map(([key, { min, max, initial }]) => {
        const setting = value?.[key] ?? initial;
        return [key, min == null ? setting : clamp(Math.round(setting), min, max)];
    }));
}
