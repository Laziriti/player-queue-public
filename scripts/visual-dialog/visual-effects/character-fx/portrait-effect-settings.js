import { charFxBase } from './config.js';

// Percent of the fitted image, independent of stage resolution and portrait scale.
const placement = { x: [-35, 35, 0], y: [-25, 50, 0], size: [50, 160, 100] };
const amount = [0, 200, 100];
const speed = [10, 250, 100];
const controls = {
    holy: placement,
    hologram: { scan: amount }, shadow: { aura: amount }, ghost: { lift: amount },
    glitch: { split: amount }, fire: { aura: amount }, ice: { frost: amount },
    gold: { shine: amount }, stone: { relief: amount }, glass: { rim: amount },
    xray: { exposure: [30, 170, 100] }, memory: { sepia: amount }, old_film: { grain: amount },
    dream: { haze: amount }, noir: { contrast: [40, 160, 100] }, neon: { width: [30, 250, 100] },
    invisible: { opacity: [10, 300, 100] }, rage: { shake: amount }, possessed: { smoke: amount },
    drunk: { sway: amount }, marionette: { thread: [30, 250, 100] },
    living_engraving: { hatch: [50, 200, 100] }, vhs: { split: amount },
    arcane: { ...placement, speed }, orbs: { ...placement, speed },
    archmage: { ...placement, speed }, psionic: { ...placement, speed },
    astral_orbits: { ...placement, speed }, binding_seal: { ...placement, speed },
    reality_rift: { ...placement, speed },
};

export function portraitControls(fx) {
    return controls[charFxBase(fx)] ?? {};
}

export function normalizePortraitSettings(value) {
    const out = {};
    if (!value || typeof value !== 'object') return out;
    if (typeof value.color === 'string' && /^#[0-9a-f]{6}$/i.test(value.color)) out.color = value.color.toLowerCase();
    if (out.color && Number.isFinite(value.strength) && Math.round(value.strength) < 100) {
        out.strength = Math.max(0, Math.round(value.strength));
    }
    for (const [base, fields] of Object.entries(controls)) {
        const input = value[base];
        if (!input || typeof input !== 'object') continue;
        for (const [key, [min, max, initial]] of Object.entries(fields)) {
            if (!Number.isFinite(input[key])) continue;
            const n = Math.min(max, Math.max(min, Math.round(input[key])));
            if (n !== initial) (out[base] ??= {})[key] = n;
        }
    }
    return out;
}

export function normalizeCharFxSettings(map) {
    const entries = Object.entries(map ?? {}).map(([id, value]) => [id, normalizePortraitSettings(value)]);
    return Object.fromEntries(entries.filter(([, value]) => Object.keys(value).length));
}

export function portraitOptions(fx, settings) {
    const base = charFxBase(fx);
    const values = settings?.[base] ?? {};
    const color = settings?.strength === 0 ? null : settings?.color;
    const rgb = color ? color.slice(1).match(/../g).map(hex => parseInt(hex, 16) / 255) : null;
    // Material shaders each have one dedicated parameter. Spatial effects use the other three components.
    const fields = portraitControls(fx);
    const key = Object.hasOwn(fields, 'size') ? null : Object.keys(fields)[0];
    return {
        rgb, strength: rgb ? (settings.strength ?? 100) / 100 : 0, speed: (values.speed ?? 100) / 100,
        x: (values.x ?? 0) / 100, y: (values.y ?? 0) / 100, size: (values.size ?? 100) / 100,
        amount: key ? (values[key] ?? 100) / 100 : 1,
    };
}
