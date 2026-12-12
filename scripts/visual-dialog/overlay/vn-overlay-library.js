// Ready-made overlays shipped with the module. Anything else comes from the GM's own files.
import { decodePath } from '../../utils/paths.js';

const ASSETS = 'modules/player-queue/assets/overlays';

// `file` is relative to ASSETS; without it the entry is `<id>.svg`. `group` is the folder in the editor, in OVERLAY_GROUPS order.
export const OVERLAY_GROUPS = ['frames', 'textures', 'strips', 'items'];

export const OVERLAY_LIBRARY = [
    { id: 'prison-bars', group: 'frames', icon: 'fa-border-all', defaults: { fit: 'cover' } },
    { id: 'porthole', group: 'frames', icon: 'fa-circle-dot', defaults: { fit: 'cover' } },
    { id: 'binocular-view', group: 'frames', file: 'masks/binocular-view.webp', defaults: { fit: 'cover' } },
    { id: 'film-frame', group: 'frames', file: 'masks/film-frame.webp', defaults: { fit: 'cover' } },
    { id: 'jungle-foliage', group: 'frames', file: 'masks/jungle-foliage.webp', defaults: { fit: 'cover' } },
    { id: 'cobwebs', group: 'frames', file: 'masks/cobwebs.webp', defaults: { fit: 'cover' } },
    { id: 'frost-corners', group: 'frames', file: 'masks/frost-corners.webp', defaults: { fit: 'cover', blend: 'screen' } },
    { id: 'cracked-glass', group: 'frames', file: 'masks/cracked-glass.webp', defaults: { fit: 'cover' } },
    { id: 'torn-parchment', group: 'frames', file: 'masks/torn-parchment-v2.webp', legacyFile: 'masks/torn-parchment.webp', defaults: { fit: 'cover' } },
    { id: 'velvet-curtains', group: 'frames', file: 'masks/velvet-curtains.webp', defaults: { fit: 'cover' } },
    { id: 'smoke', group: 'textures', file: 'textures/smoke.webp', defaults: { fit: 'cover', blend: 'screen', opacity: 80 } },
    { id: 'light-leak', group: 'textures', file: 'textures/light-leak.webp', defaults: { fit: 'cover', blend: 'screen', opacity: 85 } },
    { id: 'dust-scratches', group: 'textures', file: 'textures/dust-scratches.webp', defaults: { fit: 'cover', blend: 'screen' } },
    { id: 'grunge-edges', group: 'textures', file: 'textures/grunge-edges.webp', defaults: { fit: 'cover', blend: 'multiply', opacity: 80 } },
    { id: 'rain-on-glass', group: 'textures', file: 'textures/rain-on-glass.webp', defaults: { fit: 'cover', blend: 'screen', opacity: 75 } },
    { id: 'water-caustics', group: 'textures', file: 'textures/water-caustics.webp', defaults: { fit: 'cover', blend: 'screen', opacity: 70 } },
    { id: 'blinds-shadows', group: 'textures', file: 'textures/blinds-shadows.webp', defaults: { fit: 'cover', blend: 'multiply', opacity: 85 } },
    { id: 'tape-hazard', group: 'strips', icon: 'fa-triangle-exclamation', defaults: { width: 110, y: 30, rotation: -6 } },
    { id: 'tape-sealed', group: 'strips', icon: 'fa-stamp', defaults: { width: 110, y: 68, rotation: 4 } },
    { id: 'chain', group: 'strips', file: 'strips/chain.webp', defaults: { width: 80, y: 22, rotation: -3 } },
    { id: 'barbed-wire', group: 'strips', file: 'strips/barbed-wire.webp', defaults: { width: 110, y: 82, rotation: 2 } },
    { id: 'rope-knot', group: 'strips', file: 'strips/rope-knot.webp', defaults: { width: 50, y: 28, rotation: -4 } },
    { id: 'thorn-vines', group: 'strips', file: 'strips/thorn-vines.webp', defaults: { width: 105, y: 84, rotation: -3 } },
    { id: 'festival-pennants', group: 'strips', file: 'strips/festival-pennants.webp', defaults: { width: 100, y: 19 } },
    { id: 'wax-seal', group: 'items', file: 'items/wax-seal.webp', defaults: { width: 16, x: 82, y: 24 } },
    { id: 'pinned-note', group: 'items', file: 'items/pinned-note.webp', defaults: { width: 20, x: 18, y: 40, rotation: -4 } },
    { id: 'claw-marks', group: 'items', file: 'items/claw-marks.webp', defaults: { width: 26, x: 72, y: 46 } },
    { id: 'arcane-sigil', group: 'items', file: 'items/arcane-sigil.webp', defaults: { width: 24, x: 77, y: 36 } },
    { id: 'ghost-handprint', group: 'items', file: 'items/ghost-handprint.webp', defaults: { width: 15, x: 77, y: 43, rotation: -12, opacity: 85 } },
].map(entry => ({ ...entry, src: `${ASSETS}/${entry.file ?? `${entry.id}.svg`}` }));

export function libraryEntry(src) {
    const path = decodePath(src).replace(/^\//, '');
    return OVERLAY_LIBRARY.find(entry => entry.src === path || (entry.legacyFile && `${ASSETS}/${entry.legacyFile}` === path));
}

/** Name of a library overlay (localized) or the file name of a custom one. */
export function overlayName(src) {
    const entry = libraryEntry(src);
    if (entry) return game.i18n.localize(`vn.overlay.library.${entry.id}`);
    return decodePath(src).split(/[\\/]/).pop().replace(/\.[^.]+$/, '') || src;
}
