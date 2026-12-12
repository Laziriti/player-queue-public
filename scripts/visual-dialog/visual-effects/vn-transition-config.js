// Data constraints shared by the scene model and transition renderer.
export const PIXI_ENTRANCE_DURATIONS = { teleport: 1500, rift: 1900 };
export const isPixiEntrance = type => Object.hasOwn(PIXI_ENTRANCE_DURATIONS, type);
export const ENTER_TYPES = ['none', 'auto', 'fade', 'left', 'right', 'rise', 'drop', 'pop', 'dramatic', 'shadow',
    ...Object.keys(PIXI_ENTRANCE_DURATIONS)];
export const DEFAULT_ENTRANCE = 'fade';
export const resolveEntrance = value => ENTER_TYPES.includes(value) ? value : DEFAULT_ENTRANCE;
export const PORTRAIT_EXITS = {
    fade: { duration: 400, icon: 'fa-ghost' },
    teleport: { duration: 1480, icon: 'fa-wand-sparkles', motion: 'teleport-out' },
    burn: { duration: 1960, icon: 'fa-fire', motion: 'burn-out' },
    rift: { duration: 1800, icon: 'fa-burst', motion: 'rift-out' },
    ash: { duration: 1800, icon: 'fa-wind', motion: 'ash-out' },
    shadow: { duration: 1800, icon: 'fa-moon', motion: 'shadow-out' },
    freeze: { duration: 1900, icon: 'fa-snowflake', motion: 'freeze-out' },
};
const pixiExitMotions = new Set(Object.values(PORTRAIT_EXITS).flatMap(exit => exit.motion ? [exit.motion] : []));
export const isPixiExit = type => pixiExitMotions.has(type);
export const isPixiPortraitTransition = type => isPixiEntrance(type) || isPixiExit(type);
export const TRANSITION_TYPES = ['dissolve', 'zoom', 'blur', 'flash', 'black', 'sweep', 'orbit', 'teleport', 'cut'];
export const TRANSITION_SPEEDS = { fast: 0.6, normal: 1, slow: 1.6 };
