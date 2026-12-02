export const VOID_BREACH_LIMIT = Object.freeze({ initial: 4, min: 1, max: 6 });
export const VOID_BREACH_LIMIT_SETTINGS = Object.freeze({
    all: 'voidBreachNebulaLimit',
    dark: 'voidBreachDarkLimit',
    fissure: 'voidBreachFissureLimit',
    planes: 'voidBreachPlanesLimit',
});

export const VISUAL_EFFECT_SETTINGS = {
    astralParallax: { effect: 'planes:astral', control: 'toggle', initial: true,
        label: 'vn.atmosphere.visualSettings.astralParallax', icon: 'fa-arrows-up-down-left-right' },
    flashlightTilt: { effect: 'flashlight', control: 'range', initial: 0, min: -90, max: 90, unit: '°',
        label: 'vn.atmosphere.visualSettings.flashlightTilt', icon: 'fa-location-arrow' },
    flashlightWidth: { effect: 'flashlight', control: 'range', initial: 0,
        label: 'vn.atmosphere.visualSettings.flashlightWidth', icon: 'fa-arrows-left-right' },
    monochromeAmount: { effect: 'monochrome', control: 'range', initial: 100, label: 'vn.atmosphere.visualSettings.monochromeAmount', icon: 'fa-circle-half-stroke' },
    floodLevel: { effect: 'flood', control: 'range', initial: 35, label: 'vn.atmosphere.visualSettings.floodLevel', icon: 'fa-water' },
    floodColor: { effect: 'flood', control: 'color', initial: '#359eaf', label: 'vn.atmosphere.visualSettings.floodColor', icon: 'fa-palette' },
    mirrorWorldColor: { effect: 'mirror_world', control: 'color', initial: '#78cfff', label: 'vn.atmosphere.visualSettings.mirrorWorldColor', icon: 'fa-palette' },
    hologramScanColor: { effect: 'hologram', control: 'color', initial: '#96faff', label: 'vn.atmosphere.visualSettings.hologramScanColor', icon: 'fa-palette' },
    eclipsePhase: { effect: 'eclipse:phase', control: 'range', initial: 25, label: 'vn.atmosphere.visualSettings.eclipsePhase', icon: 'fa-moon' },
    snowDepth: { effect: 'ice:blizzard', control: 'range', initial: 0, label: 'vn.atmosphere.visualSettings.snowDepth', icon: 'fa-snowflake' },
    glassCrackSize: { effect: 'glass_shatter', control: 'range', initial: 50, label: 'vn.atmosphere.visualSettings.glassCrackSize', icon: 'fa-expand' },
    glassShardSize: { effect: 'glass_shatter:background', control: 'select', initial: 'medium',
        label: 'vn.atmosphere.visualSettings.glassShardSize', icon: 'fa-shapes', choices: {
            small: 'vn.atmosphere.visualSettings.glassShardSmall',
            medium: 'vn.atmosphere.visualSettings.glassShardMedium',
            large: 'vn.atmosphere.visualSettings.glassShardLarge',
        } },
    ...Object.fromEntries(Object.entries(VOID_BREACH_LIMIT_SETTINGS).map(([variant, setting]) => [setting, {
        effect: variant === 'all' ? 'void_breach' : `void_breach:${variant}`,
        control: 'range', ...VOID_BREACH_LIMIT, unit: '',
        label: 'vn.atmosphere.visualSettings.voidBreachLimit', icon: 'fa-burst',
    }])),
    gravitySize: { effect: 'gravity_collapse', control: 'range', initial: 100, min: 35, max: 175,
        label: 'vn.atmosphere.visualSettings.gravitySize', icon: 'fa-expand' },
    gravityRefraction: { effect: 'gravity_collapse', control: 'range', initial: 65,
        label: 'vn.atmosphere.visualSettings.gravityRefraction', icon: 'fa-wand-sparkles' },
    gravityRingColor: { effect: 'gravity_collapse', control: 'color', initial: '#ff9c55',
        label: 'vn.atmosphere.visualSettings.gravityRingColor', icon: 'fa-palette' },
    ruptureLength: { effect: 'space_rupture', includeVariants: true, control: 'range', initial: 100, min: 35, max: 160,
        label: 'vn.atmosphere.visualSettings.ruptureLength', icon: 'fa-arrows-left-right' },
    ruptureAperture: { effect: 'space_rupture', includeVariants: true, control: 'range', initial: 100, min: 35, max: 180,
        label: 'vn.atmosphere.visualSettings.ruptureAperture', icon: 'fa-arrows-up-down' },
    ruptureRefraction: { effect: 'space_rupture:fracture', control: 'range', initial: 100,
        label: 'vn.atmosphere.visualSettings.ruptureRefraction', icon: 'fa-wand-sparkles' },
    cosmicHorizonOffset: { effect: 'cosmic_horror', control: 'range', initial: 0, min: -35, max: 55,
        label: 'vn.atmosphere.visualSettings.cosmicHorizonOffset', icon: 'fa-arrows-up-down' },
    cosmicLightRemaining: { effect: 'cosmic_horror:extinction', control: 'range', initial: 100,
        label: 'vn.atmosphere.visualSettings.cosmicLightRemaining', icon: 'fa-star-half-stroke' },
    cosmicEntity: { effect: 'cosmic_entity', control: 'select', initial: 'eye', label: 'vn.atmosphere.visualSettings.cosmicEntity',
        aliases: { eye_mouth: 'mouth' },
        icon: 'fa-eye', choices: {
            eye: 'vn.atmosphere.visualSettings.entityEye',
            void_eye: 'vn.atmosphere.visualSettings.entityVoidEye',
            mouth: 'vn.atmosphere.visualSettings.entityMouth',
            void_mouth: 'vn.atmosphere.visualSettings.entityVoidMouth',
        } },
};

export function matchesVisualEffectSetting({ effect, includeVariants }, visualEffect) {
    return effect === visualEffect || (includeVariants === true && visualEffect?.startsWith(`${effect}:`) === true);
}
