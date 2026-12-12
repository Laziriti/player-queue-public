// Ready-made light sources: presets of the same configurable light.
// Library lights add their light to the picture (`mode: 'add'`); a light without the field keeps the older mixed look.
const ADD = { mode: 'add' };
export const LIGHT_LIBRARY = [
    { id: 'sun', icon: 'fa-sun', defaults: { ...ADD, x: 82, y: 14, width: 70, color: '#ffe7a8', intensity: 70, softness: 90, core: 85, layer: 'back' } },
    { id: 'moon', icon: 'fa-moon', defaults: { ...ADD, x: 20, y: 14, width: 46, color: '#bcd2ff', intensity: 45, softness: 85, core: 60, layer: 'back' } },
    { id: 'lamp', icon: 'fa-lightbulb', defaults: { ...ADD, x: 50, y: 6, width: 100, rotation: 0, angle: 76, color: '#ffd391',
        intensity: 50, softness: 55, core: 25, shade: 35, flicker: 6, layer: 'front' } },
    { id: 'spotlight', icon: 'fa-bullseye', defaults: { ...ADD, x: 50, y: -4, width: 140, rotation: 0, angle: 40, color: '#fff4e0',
        intensity: 55, softness: 25, core: 0, shade: 60, layer: 'front' } },
    { id: 'candle', icon: 'fa-fire-flame-simple', defaults: { ...ADD, x: 30, y: 62, width: 40, color: '#ffb35c', intensity: 55, softness: 85, core: 40,
        flicker: 40, layer: 'front' } },
    { id: 'beacon', icon: 'fa-tower-broadcast', defaults: { ...ADD, x: 50, y: 50, width: 170, angle: 28, color: '#e6f0ff', intensity: 60, softness: 35,
        core: 30, animation: 'sweep', speed: 15, layer: 'front' } },
    { id: 'shadow', icon: 'fa-circle-half-stroke', defaults: { mode: 'dark', x: 50, y: 55, width: 70, color: '#000000', intensity: 70, softness: 80, core: 0,
        layer: 'front' } },
];

export const lightEntry = id => LIGHT_LIBRARY.find(entry => entry.id === id);

/** A dark source's own colour is a shadow tint, often black: the editor draws it in this neutral grey instead. */
const DARK_SWATCH = '#9a9ab5';
export const lightSwatch = light => (light.mode === 'dark' ? DARK_SWATCH : light.color);
export const lightIcon = light => (light.mode === 'dark' ? 'fa-circle-half-stroke' : 'fa-lightbulb');
