// Images and text placed on the scene: data model, validation and DOM application. No Foundry reads.
import { isRecord, isString, isBoolean, isNumber, arrayOf, optionalFields } from '../../utils/validation.js';
import { clamp } from '../../utils/math.js';

export const OVERLAY_LAYERS = ['back', 'front'];
export const OVERLAY_BLENDS = ['normal', 'multiply', 'screen', 'overlay', 'soft-light'];
export const OVERLAY_FITS = ['free', 'cover'];
export const MAX_OVERLAYS = 12;
export const MAX_OVERLAY_NAME = 80;
export const MAX_OVERLAY_TEXT = 1000;
export const OVERLAY_LIMITS = Object.freeze({
    x: [-50, 150], y: [-50, 150], width: [2, 300], rotation: [-180, 180], opacity: [0, 100],
});
export const OVERLAY_DEFAULTS = Object.freeze({
    x: 50, y: 50, width: 40, rotation: 0, opacity: 100, blend: 'normal', layer: 'front', fit: 'free', flip: false,
    name: '', visible: true,
});

const MAX_SRC = 500;
const isSource = value => isString(value) && value.length > 0 && value.length <= MAX_SRC
    && !/^\s*(javascript|vbscript):/i.test(value);
const oneOf = list => value => list.includes(value);
export const isOverlayName = value => isString(value) && value.length <= MAX_OVERLAY_NAME;
export const isOverlayColor = value => isString(value) && /^#[\da-f]{6}$/i.test(value);

const FIELD_CHECKS = {
    x: isNumber, y: isNumber, width: isNumber, rotation: isNumber, opacity: isNumber,
    blend: oneOf(OVERLAY_BLENDS), layer: oneOf(OVERLAY_LAYERS), fit: oneOf(OVERLAY_FITS), flip: isBoolean,
    name: isOverlayName, visible: isBoolean,
};

export function isOverlay(value) {
    return isRecord(value) && isString(value.id) && value.id.length > 0 && value.id.length <= 40
        && optionalFields(value, FIELD_CHECKS)
        && (value.type === 'text'
            ? isString(value.text) && value.text.length <= MAX_OVERLAY_TEXT && (value.color == null || isOverlayColor(value.color))
            : (value.type == null || value.type === 'image') && isSource(value.src));
}

export const isOverlayList = arrayOf(isOverlay);

const bounded = (key, value) => {
    const [min, max] = OVERLAY_LIMITS[key];
    return clamp(Math.round(Number(value) * 10) / 10, min, max);
};

export function normalizeOverlay(value) {
    const merged = { ...OVERLAY_DEFAULTS, ...Object.fromEntries(Object.entries(value).filter(([, v]) => v != null)) };
    const text = merged.type === 'text';
    return {
        id: value.id, ...(text ? { type: 'text', text: merged.text, color: (merged.color ?? '#ffffff').toLowerCase() } : { src: merged.src }),
        x: bounded('x', merged.x), y: bounded('y', merged.y), width: bounded('width', merged.width),
        rotation: bounded('rotation', merged.rotation), opacity: Math.round(bounded('opacity', merged.opacity)),
        blend: merged.blend, layer: merged.layer, fit: text ? 'free' : merged.fit, flip: !text && merged.flip,
        name: merged.name.trim(), visible: merged.visible,
    };
}

/** Full records with defaults; the draw order is the array order. Later duplicates of an id are dropped. */
export function normalizeOverlays(list) {
    if (!isOverlayList(list)) return [];
    const seen = new Set();
    return list.filter(item => !seen.has(item.id) && seen.add(item.id)).slice(0, MAX_OVERLAYS).map(normalizeOverlay);
}

export const overlaySources = list => (list ?? []).filter(item => item.type !== 'text').map(item => item.src);

export const overlayLayerHTML = layer => `<div class="vn-overlays" data-layer="${layer}"></div>`;

function setLook(el, item) {
    const style = el.style;
    style.setProperty('--ov-x', `${item.x}%`);
    style.setProperty('--ov-y', `${item.y}%`);
    style.setProperty('--ov-w', `${item.width}%`);
    style.setProperty('--ov-rot', `${item.rotation}deg`);
    style.setProperty('--ov-flip', item.flip ? '-1' : '1');
    style.setProperty('--ov-opacity', String(item.opacity / 100));
    style.setProperty('--ov-blend', item.blend);
    el.dataset.fit = item.fit;
    el.classList.toggle('vn-overlay-hidden', !item.visible);
}

function createItem(item, fade) {
    const text = item.type === 'text';
    const el = document.createElement(text ? 'div' : 'img');
    el.className = 'vn-overlay-item';
    if (text) {
        el.classList.add('vn-overlay-text');
        el.append(document.createElement('span'));
    } else {
        el.alt = '';
        el.draggable = false;
    }
    el.dataset.overlayId = item.id;
    if (fade && item.visible) {
        el.classList.add('vn-overlay-in');
        el.addEventListener('animationend', () => el.classList.remove('vn-overlay-in'), { once: true });
    }
    return el;
}

function dismiss(el, fade) {
    if (!fade) { el.remove(); return; }
    if (el.classList.contains('vn-overlay-out')) return;
    el.classList.remove('vn-overlay-in');
    el.classList.add('vn-overlay-out');
    const remove = () => { if (el.classList.contains('vn-overlay-out')) el.remove(); };
    el.addEventListener('animationend', remove, { once: true });
    setTimeout(remove, 700);
}

/**
 * Brings the `.vn-overlays[data-layer]` containers under `root` in line with `list`.
 * Items are matched by id, so unchanged ones keep their element (no reload) and moved ones transition.
 */
export function applyOverlays(root, list, { fade = true } = {}) {
    if (!root) return;
    const containers = Object.fromEntries(OVERLAY_LAYERS.map(layer => [layer, root.querySelector(`.vn-overlays[data-layer="${layer}"]`)]));
    const existing = new Map([...root.querySelectorAll('.vn-overlay-item')].map(el => [el.dataset.overlayId, el]));
    const wanted = new Map();
    for (const item of normalizeOverlays(list)) {
        if (!containers[item.layer]) continue;
        let el = existing.get(item.id);
        const isText = item.type === 'text';
        if (el && (el.tagName !== 'IMG') !== isText) { el.remove(); el = null; }
        if (!el) el = createItem(item, fade);
        else if (el.classList.contains('vn-overlay-out')) el.classList.remove('vn-overlay-out');
        if (isText) {
            const content = el.firstElementChild;
            if (content.textContent !== item.text) content.textContent = item.text;
            el.style.color = item.color;
        } else if (el.getAttribute('src') !== item.src) el.setAttribute('src', item.src);
        setLook(el, item);
        wanted.set(item.id, { el, layer: item.layer });
    }
    for (const [id, el] of existing) if (!wanted.has(id)) dismiss(el, fade);
    for (const layer of OVERLAY_LAYERS) {
        const container = containers[layer];
        if (!container) continue;
        let cursor = container.firstElementChild;
        for (const { el, layer: target } of wanted.values()) {
            if (target !== layer) continue;
            while (cursor?.classList.contains('vn-overlay-out')) cursor = cursor.nextElementSibling;
            if (cursor === el) cursor = cursor.nextElementSibling;
            else container.insertBefore(el, cursor);
        }
    }
}
