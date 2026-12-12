// Visual effect metadata in picker order. Effects without a tier default to medium.
// For variants, 'all' is the base effect and is stored without a suffix.
const VISUAL_CATALOG = [
    { id: 'basic', label: 'vn.atmosphere.groups.basic', effects: {
        none: { label: 'vn.atmosphere.visual.none', icon: 'fa-ban' },
    } },
    { id: 'time', label: 'vn.atmosphere.groups.time', effects: {
        sky: {
            label: 'vn.atmosphere.visual.skyFamily', icon: 'fa-cloud-sun', tier: 'light',
            variants: {
                all: 'vn.atmosphere.visual.day',
                dawn: 'vn.atmosphere.visual.dawn',
                sunset: 'vn.atmosphere.visual.sunset',
                dusk: 'vn.atmosphere.visual.dusk',
                overcast: 'vn.atmosphere.visual.overcast',
                moonlight: 'vn.atmosphere.visual.moonlight',
            },
        },
    } },
    { id: 'places', label: 'vn.atmosphere.groups.places', effects: {
        firelight: {
            label: 'vn.atmosphere.visual.firelightFamily', icon: 'fa-fire-flame-simple', tier: 'medium',
            variants: {
                all: 'vn.atmosphere.visual.candlelit',
                torchlit: 'vn.atmosphere.visual.torchlit',
            },
        },
        window_scene: {
            label: 'vn.atmosphere.visual.windowFamily', icon: 'fa-window-maximize', tier: 'medium',
            variants: {
                all: 'vn.atmosphere.visual.windowlight',
                stained_glass: 'vn.atmosphere.visual.stainedGlass',
            },
        },
        flashlight: { label: 'vn.atmosphere.visual.flashlight', icon: 'fa-flashlight', tier: 'light' },
        fluorescent: { label: 'vn.atmosphere.visual.fluorescent', icon: 'fa-lightbulb', tier: 'light' },
        forest: { label: 'vn.atmosphere.visual.forest', icon: 'fa-tree', tier: 'light' },
        cave: { label: 'vn.atmosphere.visual.cave', icon: 'fa-mountain', tier: 'light' },
    } },
    { id: 'nature', label: 'vn.atmosphere.groups.nature', effects: {
        storm: {
            label: 'vn.atmosphere.visual.storm', icon: 'fa-bolt', tier: 'medium',
            variants: {
                all: 'vn.atmosphere.visualVariants.thunderstorm',
                distant: 'vn.atmosphere.visualVariants.distantStorm',
                gale: 'vn.atmosphere.visualVariants.nightGale',
            },
        },
        rain_glass: { label: 'vn.atmosphere.visual.rainGlass', icon: 'fa-cloud-rain', tier: 'medium' },
        underwater: { label: 'vn.atmosphere.visual.underwater', icon: 'fa-water', tier: 'heavy' },
        flood: { label: 'vn.atmosphere.visual.flood', icon: 'fa-water' },
        eclipse: {
            label: 'vn.atmosphere.visual.eclipse', icon: 'fa-circle-half-stroke',
            variants: {
                all: 'vn.atmosphere.visualVariants.eclipseShadow',
                sun: 'vn.atmosphere.visualVariants.eclipseSun',
                phase: 'vn.atmosphere.visualVariants.eclipsePhase',
            },
        },
        sandstorm: { label: 'vn.atmosphere.visual.sandstorm', icon: 'fa-wind', tier: 'medium' },
        ice: {
            label: 'vn.atmosphere.visual.iceFamily', icon: 'fa-temperature-low', tier: 'medium',
            variants: {
                all: 'vn.atmosphere.visual.frost',
                cold: 'vn.atmosphere.visual.cold',
                blizzard: 'vn.atmosphere.visualVariants.blizzard',
                hoarfrost: 'vn.atmosphere.visualVariants.hoarfrost',
            },
        },
        // Базовый вид — прежний «Густой туман»; `light` реже и прозрачнее, `dense` — сплошная пелена, `ground` — только понизу
        fog: {
            label: 'vn.atmosphere.visual.fog', icon: 'fa-smog', tier: 'medium',
            variants: {
                all: 'vn.atmosphere.visualVariants.fogMedium',
                light: 'vn.atmosphere.visualVariants.fogLight',
                dense: 'vn.atmosphere.visualVariants.fogDense',
                ground: 'vn.atmosphere.visualVariants.fogGround',
            },
        },
        heat: { label: 'vn.atmosphere.visual.heat', icon: 'fa-temperature-high', tier: 'medium' },
        lens_flare: {
            label: 'vn.atmosphere.visual.lensFlare', icon: 'fa-sun-bright', tier: 'light',
            variants: {
                all: 'vn.atmosphere.visualVariants.goldenHour',
                anamorphic: 'vn.atmosphere.visualVariants.anamorphic',
                noon: 'vn.atmosphere.visualVariants.noonSun',
            },
        },
        // Базовый вид — случайные толчки: ближайший к прежнему поведению (серии толчков с паузами)
        earthquake: {
            label: 'vn.atmosphere.visual.earthquake', icon: 'fa-house-crack', tier: 'heavy',
            variants: {
                all: 'vn.atmosphere.visualVariants.shocks',
                constant: 'vn.atmosphere.visualVariants.constant',
            },
        },
    } },
    { id: 'magic', label: 'vn.atmosphere.groups.magic', effects: {
        backlight: { label: 'vn.atmosphere.visual.backlight', icon: 'fa-sun', tier: 'light' },
        divine: {
            label: 'vn.atmosphere.visual.divine', icon: 'fa-sun', tier: 'medium',
            variants: {
                all: 'vn.atmosphere.visualVariants.radiance',
                cathedral: 'vn.atmosphere.visualVariants.cathedral',
                mist: 'vn.atmosphere.visualVariants.goldenMist',
            },
        },
        sacred: {
            label: 'vn.atmosphere.visual.sacred', icon: 'fa-dove', tier: 'medium',
            variants: {
                all: 'vn.atmosphere.visualVariants.purity',
                lunar: 'vn.atmosphere.visualVariants.lunar',
            },
        },
        dream: {
            label: 'vn.atmosphere.visual.dream', icon: 'fa-cloud-moon', tier: 'heavy',
            variants: {
                all: 'vn.atmosphere.visualVariants.lucid',
                nightmare: 'vn.atmosphere.visualVariants.nightmare',
                doze: 'vn.atmosphere.visualVariants.doze',
            },
        },
        planes: {
            label: 'vn.atmosphere.visual.planes', icon: 'fa-layer-group', tier: 'heavy',
            variants: {
                all: 'vn.atmosphere.visualVariants.etherealPlane',
                deep_ethereal: 'vn.atmosphere.visualVariants.deepEtherealPlane',
                astral: 'vn.atmosphere.visualVariants.astralPlane',
                shadow: 'vn.atmosphere.visualVariants.shadowPlane',
                fey: 'vn.atmosphere.visualVariants.feyPlane',
            },
        },
        mirror_world: { label: 'vn.atmosphere.visual.mirrorWorld', icon: 'fa-water' },
        heavenly_path: {
            label: 'vn.atmosphere.visual.heavenlyPath', icon: 'fa-stairs', tier: 'heavy',
            variants: {
                all: 'vn.atmosphere.visualVariants.heavenlyAngels',
                portal: 'vn.atmosphere.visualVariants.heavenlyPortal',
                ascension: 'vn.atmosphere.visualVariants.heavenlyAscension',
            },
        },
    } },
    { id: 'dark', label: 'vn.atmosphere.groups.dark', effects: {
        darkness: {
            label: 'vn.atmosphere.visual.darknessFamily', icon: 'fa-circle-half-stroke', tier: 'medium',
            variants: {
                all: 'vn.atmosphere.visual.dark',
                corruption: 'vn.atmosphere.visual.corruption',
                shadow_intrigue: 'vn.atmosphere.visual.shadow_intrigue',
            },
        },
        eldritch_depths: {
            label: 'vn.atmosphere.visual.eldritchFamily', icon: 'fa-eye', tier: 'heavy',
            variants: {
                all: 'vn.atmosphere.visual.eldritch',
                abyss: 'vn.atmosphere.visual.abyss',
            },
        },
        dark_sorcery: {
            label: 'vn.atmosphere.visual.sorceryFamily', icon: 'fa-skull', tier: 'medium',
            variants: {
                all: 'vn.atmosphere.visualVariants.necroticMist',
                flame: 'vn.atmosphere.visualVariants.blackFlame',
                circle: 'vn.atmosphere.visualVariants.ritualCircle',
            },
        },
    } },
    { id: 'chaos', label: 'vn.atmosphere.groups.chaos', effects: {
        fire: {
            label: 'vn.atmosphere.visual.fire', icon: 'fa-fire-flame-curved', tier: 'medium',
            variants: {
                all: 'vn.atmosphere.visualVariants.inferno',
                room: 'vn.atmosphere.visualVariants.roomFire',
            },
        },
        catastrophe: {
            label: 'vn.atmosphere.visual.catastropheFamily', icon: 'fa-explosion', tier: 'heavy',
            variants: {
                all: 'vn.atmosphere.visual.apocalypse',
                blood_moon: 'vn.atmosphere.visual.blood_moon',
            },
        },
        cosmic_horror: {
            label: 'vn.atmosphere.visual.cosmic_horror', icon: 'fa-moon', tier: 'heavy',
            variants: {
                all: 'vn.atmosphere.visualVariants.cosmicHorizon',
                spiral: 'vn.atmosphere.visualVariants.cosmicDepth',
                extinction: 'vn.atmosphere.visualVariants.cosmicExtinction',
            },
        },
        cosmic_entity: { label: 'vn.atmosphere.visualVariants.entity', icon: 'fa-eye', tier: 'heavy' },
        // Базовый вид — прежние цветные разрывы
        void_breach: {
            label: 'vn.atmosphere.visual.void_breach', icon: 'fa-burst', tier: 'heavy',
            variants: {
                all: 'vn.atmosphere.visualVariants.nebula',
                dark: 'vn.atmosphere.visualVariants.blackRifts',
                fissure: 'vn.atmosphere.visualVariants.fissures',
                planes: 'vn.atmosphere.visualVariants.planes',
            },
        },
        space_rupture: {
            label: 'vn.atmosphere.visual.spaceRupture', icon: 'fa-bolt-lightning', tier: 'heavy',
            variants: {
                all: 'vn.atmosphere.visualVariants.ruptureMaw',
                fracture: 'vn.atmosphere.visualVariants.ruptureFracture',
                jade: 'vn.atmosphere.visualVariants.ruptureJade',
            },
        },
        glass_shatter: {
            label: 'vn.atmosphere.visual.glass_shatter', icon: 'fa-window-restore', tier: 'heavy',
            variants: {
                all: 'vn.atmosphere.visualVariants.glassCrack',
                shards: 'vn.atmosphere.visualVariants.glassShards',
                background: 'vn.atmosphere.visualVariants.glassBackground',
            },
        },
        gravity_collapse: { label: 'vn.atmosphere.visual.gravityCollapse', icon: 'fa-meteor', tier: 'heavy' },
    } },
    { id: 'special', label: 'vn.atmosphere.groups.special', effects: {
        warmth: {
            label: 'vn.atmosphere.visual.warmthFamily', icon: 'fa-mug-hot', tier: 'medium',
            variants: {
                all: 'vn.atmosphere.visual.warm',
                carnival: 'vn.atmosphere.visual.carnival',
            },
        },
        // Базовый вид — «Пьяный»: середина лестницы, как у портретного эффекта drunk
        drunk: {
            label: 'vn.atmosphere.visual.drunk', icon: 'fa-beer-mug-empty', tier: 'medium',
            variants: {
                all: 'vn.atmosphere.visualVariants.drunk',
                tipsy: 'vn.atmosphere.visualVariants.tipsy',
                wasted: 'vn.atmosphere.visualVariants.wasted',
            },
        },
        ghosts: {
            label: 'vn.atmosphere.visual.ghosts', icon: 'fa-ghost', tier: 'heavy',
            variants: {
                all: 'vn.atmosphere.visualVariants.graveyard',
                lights: 'vn.atmosphere.visualVariants.fadingLights',
                shadows: 'vn.atmosphere.visualVariants.shadowWhispers',
            },
        },
        hologram: { label: 'vn.atmosphere.visual.hologram', icon: 'fa-cube', tier: 'medium' },
        kaleidoscope: { label: 'vn.atmosphere.visual.kaleidoscope', icon: 'fa-snowflake', tier: 'heavy' },
        // Базовый вид — отдельные кубы, выдвигающиеся из плоской стены; `full` — вся сцена нарезана на кубы
        cubes: {
            label: 'vn.atmosphere.visual.cubes', icon: 'fa-cubes', tier: 'heavy',
            variants: {
                all: 'vn.atmosphere.visualVariants.cubesSingle',
                full: 'vn.atmosphere.visualVariants.cubesFull',
            },
        },
    } },
    { id: 'cinema', label: 'vn.atmosphere.groups.cinema', effects: {
        monochrome: { label: 'vn.atmosphere.visual.monochrome', icon: 'fa-circle-half-stroke', tier: 'light' },
        noir: {
            label: 'vn.atmosphere.visual.noir', icon: 'fa-film', tier: 'light',
            variants: {
                all: 'vn.atmosphere.visualVariants.classic',
                blinds: 'vn.atmosphere.visualVariants.blinds',
                smoke: 'vn.atmosphere.visualVariants.smoky',
            },
        },
        memory: {
            label: 'vn.atmosphere.visual.memory', icon: 'fa-clock-rotate-left', tier: 'light',
            variants: {
                all: 'vn.atmosphere.visualVariants.warmSepia',
                heavy: 'vn.atmosphere.visualVariants.heavyMemory',
                faded: 'vn.atmosphere.visualVariants.fadedFrame',
            },
        },
        paper_map: { label: 'vn.atmosphere.visual.paperMap', icon: 'fa-map', tier: 'medium' },
        neon: {
            label: 'vn.atmosphere.visual.neon', icon: 'fa-city', tier: 'medium',
            variants: {
                all: 'vn.atmosphere.visualVariants.cyberpunk',
                club: 'vn.atmosphere.visualVariants.club',
                wet: 'vn.atmosphere.visualVariants.wetStreets',
            },
        },
        vhs: {
            label: 'vn.atmosphere.visual.vhs', icon: 'fa-tape', tier: 'medium',
            variants: {
                all: 'vn.atmosphere.visualVariants.tape',
                night: 'vn.atmosphere.visualVariants.nightCam',
                chewed: 'vn.atmosphere.visualVariants.chewed',
            },
        },
        old_tv: {
            label: 'vn.atmosphere.visual.oldTv', icon: 'fa-tv', tier: 'medium',
            variants: {
                all: 'vn.atmosphere.visualVariants.tvTube',
                mono: 'vn.atmosphere.visualVariants.tvMono',
                weak: 'vn.atmosphere.visualVariants.tvWeak',
            },
        },
        peephole: { label: 'vn.atmosphere.visual.peephole', icon: 'fa-door-closed', tier: 'light' },
        old_film: {
            label: 'vn.atmosphere.visual.oldFilm', icon: 'fa-clapperboard', tier: 'medium',
            variants: {
                all: 'vn.atmosphere.visualVariants.filmReel',
                silent: 'vn.atmosphere.visualVariants.silentFilm',
                damaged: 'vn.atmosphere.visualVariants.damagedFilm',
            },
        },
    } },
];

const entries = VISUAL_CATALOG.flatMap(({ effects }) => Object.entries(effects));

function visualMetadata(key) {
    return Object.fromEntries(entries.filter(([, effect]) => effect[key] !== undefined)
        .map(([id, effect]) => [id, effect[key]]));
}

export const VISUAL_GROUPS = VISUAL_CATALOG.map(({ id, label, effects }) => ({ id, label, types: Object.keys(effects) }));
export const VISUAL_TYPES = entries.map(([id]) => id);
export const VISUAL_LABELS = visualMetadata('label');
export const VISUAL_ICONS = visualMetadata('icon');
export const VISUAL_VARIANTS = Object.fromEntries(Object.entries(visualMetadata('variants')).map(([type, variants]) => [
    type, Object.entries(variants).map(([id, label]) => ({ id, label })),
]));
export const VISUAL_TIERS = visualMetadata('tier');

export function supportsVisualForeground(effect) {
    return normalizeVisualEffect(effect) !== 'backlight';
}

// The former effect IDs remain the CSS/controller identities for each new family variant.
const VISUAL_STYLE_EFFECTS = {
    firelight: 'candlelit',
    'firelight:torchlit': 'torchlit',
    window_scene: 'windowlight',
    'window_scene:stained_glass': 'stained_glass',
    ice: 'frost',
    'ice:cold': 'cold',
    'ice:blizzard': 'frost:blizzard',
    'ice:hoarfrost': 'frost:hoarfrost',
    sky: 'day',
    'sky:dawn': 'dawn',
    'sky:sunset': 'sunset',
    'sky:dusk': 'dusk',
    'sky:overcast': 'overcast',
    'sky:moonlight': 'moonlight',
    darkness: 'dark',
    'darkness:corruption': 'corruption',
    'darkness:shadow_intrigue': 'shadow_intrigue',
    eldritch_depths: 'eldritch',
    'eldritch_depths:abyss': 'abyss',
    cosmic_entity: 'cosmic_horror:eye',
    catastrophe: 'apocalypse',
    'catastrophe:blood_moon': 'blood_moon',
    warmth: 'warm',
    'warmth:carnival': 'carnival',
};

const VISUAL_ALIASES = new Map([
    ...Object.entries(VISUAL_STYLE_EFFECTS).map(([effect, style]) => [style, effect]),
    ['ethereal', 'planes'],
    ['void_breach:opening', 'void_breach'],
    ['glass_shatter:center', 'glass_shatter'],
]);

export function normalizeVisualEffect(effect) {
    if (typeof effect !== 'string') return effect;
    const id = effect.endsWith(':all') ? effect.slice(0, -4) : effect;
    return VISUAL_ALIASES.get(id) ?? id;
}

export function resolveVisualStyleEffect(effect) {
    const normalized = normalizeVisualEffect(effect);
    return Object.hasOwn(VISUAL_STYLE_EFFECTS, normalized) ? VISUAL_STYLE_EFFECTS[normalized] : normalized;
}
