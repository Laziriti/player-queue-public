// Pointer editing of placed overlays, shared by the editor's preview stage and the live scene. No Foundry reads.
// A "surface" is the element whose box the overlay percentages refer to (the stage or #vn-scene-overlay).
import { normalizeOverlays } from './vn-overlays.js';
import { FULL_LIGHT_ANGLE, normalizeLights } from './vn-lights.js';
import { lightIcon, lightSwatch } from './vn-light-library.js';

const HANDLE = 'vn-overlay-handle';
const itemSelector = id => `.vn-overlay-item[data-overlay-id="${CSS.escape(id)}"], .vn-light-marker[data-light-id="${CSS.escape(id)}"]`;
const isLightItem = item => 'angle' in item;

/** Draws a dashed ring and a grab dot for every light, at its place and reach. The light itself is drawn by the Pixi layer. */
export function syncLightMarkers(surface, lights) {
    const existing = new Map([...surface.querySelectorAll(':scope > .vn-light-marker')].map(el => [el.dataset.lightId, el]));
    for (const light of lights) {
        let el = existing.get(light.id);
        existing.delete(light.id);
        if (!el) {
            el = document.createElement('div');
            el.className = 'vn-light-marker';
            el.dataset.lightId = light.id;
            el.innerHTML = '<span class="vn-light-dot"><i class="fas"></i></span>';
            surface.append(el);
        }
        el.querySelector('i').className = `fas ${lightIcon(light)}`;
        el.classList.toggle('vn-light-marker--directional', light.angle < FULL_LIGHT_ANGLE);
        el.classList.toggle('vn-overlay-hidden', !light.visible);
        for (const [name, value] of [['--lx', `${light.x}%`], ['--ly', `${light.y}%`], ['--lw', `${light.width}%`],
            ['--lrot', `${light.rotation}deg`], ['--lc', lightSwatch(light)]]) el.style.setProperty(name, value);
    }
    for (const el of existing.values()) el.remove();
}

/** Marks the selected item and puts its scale handle on the lower-right corner or a light ring's edge. */
export function syncSelection(surface, item) {
    surface.querySelectorAll('.vn-overlay-item.is-selected, .vn-light-marker.is-selected').forEach(el => el.classList.remove('is-selected'));
    surface._vnHandleItem = item ?? null;
    let handle = surface.querySelector(`:scope > .${HANDLE}`);
    const el = item && surface.querySelector(itemSelector(item.id));
    if (!el || item.fit === 'cover') { handle?.remove(); el?.classList.add('is-selected'); return; }
    el.classList.add('is-selected');
    const light = isLightItem(item);
    if (!handle) {
        handle = document.createElement('div');
        handle.className = HANDLE;
        surface.append(handle);
    }
    if (el.tagName === 'IMG' && !el.complete) el.addEventListener('load', () => syncSelection(surface, surface._vnHandleItem), { once: true });
    const width = surface.clientWidth, height = surface.clientHeight;
    const angle = item.rotation * Math.PI / 180;
    let cornerX, cornerY;
    if (light) {
        // Rotation 0 points down and turns clockwise, like the CSS rotation of an image.
        cornerX = -Math.sin(angle) * item.width / 200 * width;
        cornerY = Math.cos(angle) * item.width / 200 * width;
    } else {
        const ratio = el.naturalWidth ? el.naturalHeight / el.naturalWidth : el.offsetHeight / Math.max(1, el.offsetWidth);
        const w = item.width / 100 * width, h = w * ratio;
        cornerX = (item.flip ? -1 : 1) * w / 2;
        cornerY = h / 2;
    }
    // A wide item's corner can lie outside the frame; the handle stays reachable at the edge (the scale is relative to the pointer start).
    const inside = (value, size) => Math.min(Math.max(value, 12), size - 12);
    const rotate = !light;
    const dx = rotate ? cornerX * Math.cos(angle) - cornerY * Math.sin(angle) : cornerX;
    const dy = rotate ? cornerX * Math.sin(angle) + cornerY * Math.cos(angle) : cornerY;
    handle.style.left = `${inside(item.x / 100 * width + dx, width)}px`;
    handle.style.top = `${inside(item.y / 100 * height + dy, height)}px`;
}

/**
 * Starts a drag that moves (`mode: 'move'`) or scales (`'resize'`, about the item's centre) one item.
 * `onChange(list, final)` receives the whole list on every pointer move and once more, with `final`, when the pointer is released.
 */
export function startOverlayDrag(surface, event, { list, id, mode = 'move', onChange }) {
    const start = list.find(item => item.id === id);
    if (!start || start.fit === 'cover') return;
    const rect = surface.getBoundingClientRect();
    const center = { x: rect.left + start.x / 100 * rect.width, y: rect.top + start.y / 100 * rect.height };
    const distance = e => Math.hypot(e.clientX - center.x, e.clientY - center.y);
    const startDistance = Math.max(distance(event), 4);
    let latest = list;
    try { surface.setPointerCapture(event.pointerId); } catch {}
    surface.classList.add('is-dragging');
    const move = e => {
        const patch = mode === 'resize'
            ? { width: start.width * distance(e) / startDistance }
            : { x: start.x + (e.clientX - event.clientX) / rect.width * 100, y: start.y + (e.clientY - event.clientY) / rect.height * 100 };
        latest = (isLightItem(start) ? normalizeLights : normalizeOverlays)(list.map(item => item.id === id ? { ...item, ...patch } : item));
        onChange(latest, false);
    };
    const end = () => {
        surface.removeEventListener('pointermove', move);
        surface.removeEventListener('pointerup', end);
        surface.removeEventListener('pointercancel', end);
        surface.classList.remove('is-dragging');
        onChange(latest, true);
    };
    surface.addEventListener('pointermove', move);
    surface.addEventListener('pointerup', end);
    surface.addEventListener('pointercancel', end);
}

/**
 * Shift + wheel scales and Alt + wheel rotates (wheel up = larger / clockwise). Returns the patch for `item`, or null for any other wheel.
 * Some browsers report a Shift wheel as horizontal, hence `deltaX`.
 */
export function wheelPatch(item, event) {
    if (item.fit === 'cover' || !(event.shiftKey || event.altKey)) return null;
    const direction = -Math.sign(event.deltaY || event.deltaX);
    if (!direction) return null;
    if (event.altKey) return { rotation: ((item.rotation + direction * 5 + 180) % 360 + 360) % 360 - 180 };
    return { width: item.width * (direction > 0 ? 1.06 : 1 / 1.06) };
}

/** The pointerdown target as an edit action: scale the selected item, or select and move the one under the pointer. */
export function pointerTarget(event, selectedId) {
    if (event.button !== 0) return null;
    if (event.target.closest(`.${HANDLE}`)) return selectedId ? { id: selectedId, mode: 'resize' } : null;
    const light = event.target.closest('.vn-light-dot')?.parentElement;
    if (light) return { id: light.dataset.lightId, mode: 'move' };
    const el = event.target.closest('.vn-overlay-item');
    return el ? { id: el.dataset.overlayId, mode: 'move' } : { id: null };
}
