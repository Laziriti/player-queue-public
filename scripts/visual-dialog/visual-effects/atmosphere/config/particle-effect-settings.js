// Per-effect options. A schema lists a type's options in dependency order: `modes(values, variant)` returns the allowed values given the options
// resolved before it and the effect's variant (the subtype picked in the tile's drop-down). `applies(variant)` hides an option for subtypes
// that do not use it. The first allowed value is the default and is never stored.
import { worldCardDecks } from './world-card-decks.js';

const list = values => () => values;
const motion = values => ({ key: 'motion', modes: list(values) });

// Slider options: the control type belongs to the key, so a row drawn for one effect can be reused for another
export const PARTICLE_RANGE_OPTIONS = { angle: { min: -180, max: 180, step: 5, default: 0 } };
const FLUTTER = [motion(['classic', 'flutter'])];

// Group tiles: the tile's variant picks the internal particle type (config/particles.js) that is drawn
const CREATURE_TYPES = {
    animals: { all: 'fish' },
    insects: { all: 'midges', mosquitoes: 'mosquitoes', flies: 'flies' },
    weapons: { all: 'swords', arrows: 'arrows', spears: 'spears', daggers: 'daggers', axes: 'axes' },
};

// Breeds of an internal type; the first one is the default
export const CREATURE_SPECIES = {
    fish: ['koi', 'goldfish', 'minnows', 'tropical'],
};

// Weapon grades are variants of the internal type (config/particles.js); the first one is the default
export const WEAPON_QUALITIES = ['common', 'magic', 'legendary'];

const variantOf = effect => (effect ?? '').split(':')[1] ?? 'all';
const creatureOf = (type, variant) => (Object.hasOwn(CREATURE_TYPES, type) && Object.hasOwn(CREATURE_TYPES[type], variant)
    ? CREATURE_TYPES[type][variant] : null);
// Stored data is checked without a variant: any breed of any subtype of the tile is allowed
const speciesOf = (type, variant) => (variant === undefined
    ? Object.values(CREATURE_TYPES[type] ?? {}).flatMap(creature => CREATURE_SPECIES[creature] ?? [])
    : CREATURE_SPECIES[creatureOf(type, variant)] ?? []);

const SCHEMAS = {
    feathers: FLUTTER,
    page_scraps: FLUTTER,
    confetti: FLUTTER,
    sakura: FLUTTER,
    glass_dust: [motion(['classic', 'fall'])],
    clover: [{ key: 'leaflets', modes: list(['3', '4', '5']) }],
    cards: [{
        key: 'deck',
        applies: variant => variant === 'custom',
        modes: () => ['', ...worldCardDecks().map(deck => deck.id)],
        // A preset may refer to a deck that is missing or unavailable to this client.
        validate: value => typeof value === 'string' && /^[a-zA-Z0-9]{16}$/.test(value),
    }],
    animals: [
        { key: 'species', modes: (_, variant) => speciesOf('animals', variant) },
        { key: 'view', modes: list(['side', 'top']) },
    ],
    insects: [
        // A midge is a dot with a blur of wings: it looks the same from above
        { key: 'view', modes: list(['side', 'top']), applies: variant => creatureOf('insects', variant) !== 'midges' },
    ],
    weapons: [
        { key: 'quality', modes: list(WEAPON_QUALITIES) },
        { key: 'motion', modes: list(['fall', 'hover', 'volley']) },
        { key: 'spin', modes: list(['on', 'off']) },
        // End-over-end rotation in the screen plane; an arrow tumbling like an axe would look wrong, so it is for melee weapons only
        { key: 'tumble', modes: list(['off', 'on']), applies: variant => variant !== 'arrows' },
        // Turns the heading away from the mode's own (fall: down, volley: right, hover: up); degrees, clockwise on the screen
        { key: 'angle', range: PARTICLE_RANGE_OPTIONS.angle },
    ],
};

const schemaOf = type => (Object.hasOwn(SCHEMAS, type) ? SCHEMAS[type] : []);
const own = (options, key) => (options && Object.hasOwn(options, key) ? options[key] : undefined);

const inRange = (range, value) => Number.isFinite(value) && value >= range.min && value <= range.max
    && Number.isInteger((value - range.min) / range.step);

/** Every option of the type with defaults filled in, its allowed values (or its range), and the compact form that is persisted */
function resolve(type, options, variant) {
    const values = {}, modes = {}, ranges = {}, stored = {};
    for (const field of schemaOf(type)) {
        const { key } = field;
        if (field.applies && !field.applies(variant, values)) {
            values[key] = null;
            modes[key] = [];
            continue;
        }
        if (field.range) {
            const value = inRange(field.range, own(options, key)) ? options[key] : field.range.default;
            values[key] = value;
            modes[key] = [];
            ranges[key] = field.range;
            if (value !== field.range.default) stored[key] = value;
            continue;
        }
        const allowed = field.modes(values, variant);
        const value = allowed.includes(own(options, key)) ? options[key] : allowed[0] ?? null;
        values[key] = value;
        modes[key] = allowed;
        if (value !== null && value !== allowed[0]) stored[key] = value;
    }
    return { values, modes, ranges, stored };
}

export function configurableParticle(effect) {
    const type = (effect ?? '').split(':')[0];
    return schemaOf(type).length ? type : null;
}

function resolved(effect, settings) {
    const type = configurableParticle(effect);
    return type ? resolve(type, own(settings, type), variantOf(effect)) : { values: {}, modes: {}, ranges: {}, stored: {} };
}

/** { species, view, motion, … } with defaults; null for options the effect's subtype does not use */
export const particleOptions = (effect, settings) => resolved(effect, settings).values;
export const particleOption = (effect, settings, key) => particleOptions(effect, settings)[key] ?? null;
export const particleMotion = (effect, settings) => particleOption(effect, settings, 'motion') ?? 'classic';

/** Allowed values of one option for this effect (empty = the option does not apply) */
export const particleOptionModes = (effect, settings, key) => resolved(effect, settings).modes[key] ?? [];

/** { min, max, step, default } of a slider option for this effect, or null when the option is not a slider or does not apply */
export const particleOptionRange = (effect, settings, key) => resolved(effect, settings).ranges[key] ?? null;

/** Whether the effect has at least one option to show */
export const hasParticleOptions = (effect, settings) => {
    const { modes, ranges } = resolved(effect, settings);
    return Object.values(modes).some(values => values.length) || Object.keys(ranges).length > 0;
};

/** Group tiles ('animals', 'insects') resolve to an internal particle config: { type, variant?, view } or null for ordinary types */
export function creatureSpec(effect, settings) {
    const type = configurableParticle(effect);
    const creature = type && creatureOf(type, variantOf(effect));
    if (!creature) return null;
    const { species, quality, view, spin, tumble, angle } = particleOptions(effect, settings);
    const grade = species ?? quality;
    const first = CREATURE_SPECIES[creature]?.[0] ?? WEAPON_QUALITIES[0];
    return { type: creature, variant: grade && grade !== first ? grade : undefined, view: view ?? 'side', spin: spin !== 'off', tumble: tumble === 'on', angle: angle ?? 0 };
}

/** Persisted options of one type: a non-empty record of known keys with allowed values */
export function isParticleOptions(type, options) {
    if (!options || typeof options !== 'object' || Array.isArray(options)) return false;
    const keys = Object.keys(options);
    const schema = schemaOf(type);
    if (!keys.length || !keys.every(key => schema.some(field => field.key === key))) return false;
    const values = {};
    for (const { key, modes, range, validate } of schema) {
        const value = own(options, key);
        if (range) {
            if (value !== undefined && !inRange(range, value)) return false;
            values[key] = value ?? range.default;
            continue;
        }
        if (validate) {
            if (value !== undefined && !validate(value)) return false;
            continue;
        }
        const allowed = modes(values, undefined);
        if (value !== undefined && !allowed.includes(value)) return false;
        values[key] = value ?? allowed[0] ?? null;
    }
    return true;
}

/** Sets one option. Returns the same object when nothing changes. */
export function withParticleOption(settings, effect, key, value) {
    const type = configurableParticle(effect);
    if (!type) return settings;
    const variant = variantOf(effect);
    const current = own(settings, type);
    const now = resolve(type, current, variant);
    // Sliders arrive from the DOM as strings
    if (now.ranges[key]) value = Number(value);
    const valid = now.ranges[key] ? inRange(now.ranges[key], value) : now.modes[key]?.includes(value);
    if (!valid || (own(current, key) ?? now.values[key]) === value) return settings;
    const { stored } = resolve(type, { ...current, [key]: value }, variant);
    const next = { ...settings };
    if (Object.keys(stored).length) next[type] = stored;
    else delete next[type];
    return next;
}

export const withParticleMotion = (settings, effect, motion) => withParticleOption(settings, effect, 'motion', motion);
