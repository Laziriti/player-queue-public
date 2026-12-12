// ============================================================
// vn-overlays-manager.js — вкладка "Наложения": картинки, текст и источники света.
// Оба списка хранятся в скрытых полях JSON,
// как настройки частиц на вкладке эффектов.
// ============================================================

import { escapeHtml } from '../../utils/text.js';
import { cssUrl } from '../../utils/paths.js';
import { filePickerImplementation } from '../../utils/file-picker.js';
import { isVideoSource } from '../media/vn-media-utils.js';
import { MAX_OVERLAYS, MAX_OVERLAY_NAME, MAX_OVERLAY_TEXT, OVERLAY_BLENDS, OVERLAY_FITS, OVERLAY_LAYERS, OVERLAY_LIMITS, applyOverlays,
    normalizeOverlays, overlayLayerHTML } from '../overlay/vn-overlays.js';
import { FULL_LIGHT_ANGLE, LIGHT_ANIMATIONS, LIGHT_DEFAULTS, LIGHT_LIMITS, LIGHT_MODES, MAX_LIGHTS, normalizeLights } from '../overlay/vn-lights.js';
import { OVERLAY_GROUPS, OVERLAY_LIBRARY, overlayName } from '../overlay/vn-overlay-library.js';
import { LIGHT_LIBRARY, lightEntry, lightIcon, lightSwatch } from '../overlay/vn-light-library.js';
import { pointerTarget, startOverlayDrag, syncLightMarkers, syncSelection, wheelPatch } from '../overlay/vn-overlay-handles.js';
import { VNLightSystem } from '../visual-effects/atmosphere/systems/light-system.js';

const loc = key => game.i18n.localize(key);
const DARK_LIGHT_COLOR = '#000000';
const DRAG_TYPE = 'application/x-vn-overlay';

const KINDS = {
    overlays: { max: MAX_OVERLAYS, normalize: normalizeOverlays },
    lights: { max: MAX_LIGHTS, normalize: normalizeLights },
};
const OVERLAY_RANGES = ['width', 'rotation', 'opacity'];
const LIGHT_RANGES = ['width', 'angle', 'rotation', 'intensity', 'softness', 'core', 'shade', 'flicker'];
const LIGHT_ANIMATION_RANGES = ['speed', 'amount'];
const UNITS = { width: '%', rotation: '°', opacity: '%', angle: '°', intensity: '%', softness: '%', core: '%', shade: '%', flicker: '%', speed: '%', amount: '%' };
const limits = (kind, field) => (kind === 'lights' ? LIGHT_LIMITS : OVERLAY_LIMITS)[field];
function itemName(item) {
    if (item.name) return item.name;
    if (item.type === 'text') return loc('vn.overlay.text');
    if (item.src) return overlayName(item.src);
    return lightEntry(item.preset) ? loc(`vn.overlay.lights.${item.preset}`) : loc('vn.overlay.lights.custom');
}

const isDarkColor = hex => Math.max(...[1, 3, 5].map(offset => parseInt(hex.slice(offset, offset + 2), 16))) < 96;
/** A dark source's colour is its shadow, a light's is its glow; switching between them swaps a colour that would not work in the other role. */
function modeColorPatch(item, mode) {
    if (mode === 'dark' && item.mode !== 'dark' && !isDarkColor(item.color)) return { color: DARK_LIGHT_COLOR };
    if (mode !== 'dark' && item.mode === 'dark' && isDarkColor(item.color)) return { color: LIGHT_DEFAULTS.color };
    return {};
}

const CAST_SVG =`<svg class="vn-overlays-cast" viewBox="0 0 160 90" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    ${[[32, 0.85], [80, 1], [128, 0.85]].map(([x, k]) => `<g transform="translate(${x} 90) scale(${k}) translate(${-x} -90)">
        <circle cx="${x}" cy="36" r="9"/><path d="M${x - 22} 90C${x - 22} 58 ${x - 12} 48 ${x} 48S${x + 22} 58 ${x + 22} 90Z"/></g>`).join('')}
</svg>`;

let folderSerial = 0;

export class VNOverlaysManager {
    generateTab(overlays = [], lights = []) {
        const tile = entry => `<button type="button" class="vn-overlays-add" draggable="true" data-id="${entry.id}"
            title="${escapeHtml(loc(`vn.overlay.library.${entry.id}`))}">
            <img src="${escapeHtml(entry.src)}" alt="" draggable="false" loading="lazy">
            <span>${escapeHtml(loc(`vn.overlay.library.${entry.id}`))}</span></button>`;
        // One folder is open at a time (shared `name`); the first one starts open.
        const folderGroup = `vn-ov-folders-${++folderSerial}`;
        const overlayLibrary = OVERLAY_GROUPS.map((group, index) => {
            const entries = OVERLAY_LIBRARY.filter(entry => entry.group === group);
            return `<details class="vn-overlays-folder" name="${folderGroup}"${index === 0 ? ' open' : ''}>
                <summary><span>${loc(`vn.overlay.library.groups.${group}`)}</span><em>${entries.length}</em></summary>
                <div class="vn-overlays-library vn-overlays-library--folder">${entries.map(tile).join('')}</div></details>`;
        }).join('');
        const lightLibrary = LIGHT_LIBRARY.map(entry => `<button type="button" class="vn-overlays-add vn-overlays-add--light" draggable="true" data-light="${entry.id}"
            style="--lc: ${lightSwatch(entry.defaults)}" title="${escapeHtml(loc(`vn.overlay.lights.${entry.id}`))}">
            <i class="fas ${entry.icon}"></i><span>${escapeHtml(loc(`vn.overlay.lights.${entry.id}`))}</span></button>`).join('');
        const seg = (field, choices, labels) => `<div class="vn-overlays-seg" data-ov-seg="${field}">${choices.map(choice =>
            `<button type="button" data-value="${choice}">${loc(`vn.overlay.${labels}.${choice}`)}</button>`).join('')}</div>`;
        const range = (kind, field) => `<label class="vn-frame-control" data-ov-row="${field}"><span>${loc(`vn.overlay.${field}`)}</span>
            <span class="vn-frame-range"><input type="range" data-ov-field="${field}" min="${limits(kind, field)[0]}" max="${limits(kind, field)[1]}" step="${field === 'angle' ? 0.1 : 1}">
            <output>0${UNITS[field]}</output></span></label>`;
        const name = `<label class="vn-frame-control"><span>${loc('vn.overlay.name')}</span>
            <input type="text" data-ov-field="name" maxlength="${MAX_OVERLAY_NAME}"></label>`;

        return `<div class="vn-overlays-tab">
            <input type="hidden" class="vn-overlays-data" value="${escapeHtml(JSON.stringify(normalizeOverlays(overlays)))}">
            <input type="hidden" class="vn-lights-data" value="${escapeHtml(JSON.stringify(normalizeLights(lights)))}">
            <div class="vn-overlays-layout">
                <div class="vn-overlays-stage-col">
                    <div class="vn-overlays-stage vn-overlays-editing">
                        <div class="vn-overlays-backdrop"></div>
                        ${overlayLayerHTML('back')}${CAST_SVG}${overlayLayerHTML('front')}
                    </div>
                    <p class="vn-overlays-hint">${loc('vn.overlay.stageHint')}</p>
                    <fieldset class="vn-frame-group vn-overlays-scene">
                        <legend><span class="vn-overlays-count"></span></legend>
                        <ul class="vn-overlays-list"></ul>
                        <p class="vn-overlays-empty">${loc('vn.overlay.empty')}</p>
                    </fieldset>
                </div>
                <div class="vn-overlays-side">
                    <fieldset class="vn-frame-group">
                        <legend>${loc('vn.overlay.add')}</legend>
                        <div class="vn-overlays-seg" role="group" aria-label="${loc('vn.overlay.add')}">
                            <button type="button" data-ov-library="images" aria-pressed="true">${loc('vn.overlay.library.title')}</button>
                            <button type="button" data-ov-library="lights" aria-pressed="false">${loc('vn.overlay.lights.title')}</button>
                        </div>
                        <div class="vn-overlays-library-panel" data-ov-panel="images">
                            <div class="vn-overlays-folders">${overlayLibrary}</div>
                            <div class="vn-overlays-library-actions">
                                <button type="button" class="vn-btn vn-btn-sm vn-overlays-custom"><i class="fas fa-folder-open"></i> ${loc('vn.overlay.custom')}</button>
                                <button type="button" class="vn-btn vn-btn-sm vn-overlays-text-add"><i class="fas fa-font"></i> ${loc('vn.overlay.text')}</button>
                            </div>
                        </div>
                        <div class="vn-overlays-library-panel" data-ov-panel="lights" hidden>
                            <div class="vn-overlays-library vn-overlays-library--lights">${lightLibrary}
                                <button type="button" class="vn-overlays-add vn-overlays-add--light" draggable="true" data-light="custom">
                                    <i class="fas fa-plus"></i><span>${loc('vn.overlay.lights.custom')}</span></button>
                            </div>
                        </div>
                    </fieldset>
                    <fieldset class="vn-frame-group vn-overlays-props" data-kind="overlays" hidden>
                        <legend class="vn-overlays-props-title"></legend>
                        ${name}
                        <label class="vn-frame-control vn-overlays-text-content" data-text-only><span>${loc('vn.overlay.text')}</span>
                            <textarea data-ov-field="text" rows="3" maxlength="${MAX_OVERLAY_TEXT}"></textarea></label>
                        <label class="vn-frame-control" data-text-only><span>${loc('vn.overlay.color')}</span><input type="color" data-ov-field="color"></label>
                        <div class="vn-frame-control"><span>${loc('vn.overlay.layer')}</span>${seg('layer', OVERLAY_LAYERS, 'layers')}</div>
                        <div class="vn-frame-control" data-image-only><span>${loc('vn.overlay.fit')}</span>${seg('fit', OVERLAY_FITS, 'fits')}</div>
                        ${OVERLAY_RANGES.map(field => range('overlays', field)).join('')}
                        <label class="vn-frame-control"><span>${loc('vn.overlay.blend')}</span>
                            <select data-ov-field="blend">${OVERLAY_BLENDS.map(blend =>
                                `<option value="${blend}">${loc(`vn.overlay.blends.${blend}`)}</option>`).join('')}</select></label>
                        <label class="vn-frame-toggle" data-image-only><input type="checkbox" data-ov-field="flip"><span>${loc('vn.overlay.flip')}</span></label>
                    </fieldset>
                    <fieldset class="vn-frame-group vn-overlays-props" data-kind="lights" hidden>
                        <legend class="vn-overlays-props-title"></legend>
                        ${name}
                        <div class="vn-frame-control"><span>${loc('vn.overlay.layer')}</span>${seg('layer', OVERLAY_LAYERS, 'layers')}</div>
                        <div class="vn-frame-control"><span>${loc('vn.overlay.mode')}</span>${seg('mode', LIGHT_MODES, 'modes')}</div>
                        <label class="vn-frame-control"><span>${loc('vn.overlay.color')}</span><input type="color" data-ov-field="color"></label>
                        ${LIGHT_RANGES.map(field => range('lights', field)).join('')}
                        <label class="vn-frame-control"><span>${loc('vn.overlay.animation')}</span>
                            <select data-ov-field="animation">${LIGHT_ANIMATIONS.map(animation =>
                                `<option value="${animation}">${loc(`vn.overlay.animations.${animation}`)}</option>`).join('')}</select></label>
                        ${LIGHT_ANIMATION_RANGES.map(field => range('lights', field)).join('')}
                    </fieldset>
                </div>
            </div>
        </div>`;
    }

    applyState(root, state) {
        this._write(root, 'overlays', state.overlays);
        this._write(root, 'lights', state.lights);
        this._selectedId = null;
        this._render(root);
    }

    readState(root) {
        return { overlays: this._list(root, 'overlays'), lights: this._list(root, 'lights') };
    }

    /** The preview stage owns a Pixi light canvas; it goes with the dialog. */
    dispose() {
        this._lightSystem?.destroy();
        this._lightSystem = null;
    }

    /** `getBackground` supplies the form's current background for the preview stage. */
    attachListeners(root, { getBackground } = {}) {
        if (!root || root._vnOverlaysDelegated) return;
        root._vnOverlaysDelegated = true;
        root._vnOverlaysBackground = getBackground;
        this._selectedId = null;
        this.dispose();
        this._lightSystem = new VNLightSystem();
        this._render(root);
        this.refreshBackdrop(root);

        root.addEventListener('click', event => {
            const target = event.target;
            const library = target.closest('[data-ov-library]');
            if (library) { this._switchLibrary(root, library.dataset.ovLibrary); return; }
            const add = target.closest('.vn-overlays-add');
            if (add) { this._addFromLibrary(root, add.dataset); return; }
            if (target.closest('.vn-overlays-custom')) { this._pickFile(root); return; }
            if (target.closest('.vn-overlays-text-add')) {
                if (this._addItem(root, 'overlays', { type: 'text', text: loc('vn.overlay.text') })) {
                    const content = root.querySelector('.vn-overlays-props:not([hidden]) textarea');
                    content.focus();
                    content.select();
                }
                return;
            }
            const row = target.closest('.vn-overlays-row');
            const visibility = target.closest('.vn-overlays-visibility');
            if (visibility) { this._toggleVisibility(root, row.dataset.id); return; }
            const remove = target.closest('.vn-overlays-remove');
            if (remove) { this._remove(root, row.dataset.id); return; }
            const shift = target.closest('.vn-overlays-up, .vn-overlays-down');
            if (shift) { this._shift(root, row.dataset.id, shift.matches('.vn-overlays-up') ? 1 : -1); return; }
            if (row) { this._select(root, row.dataset.id); return; }
            const seg = target.closest('.vn-overlays-seg button');
            if (seg) this._patchSelected(root, { [seg.closest('.vn-overlays-seg').dataset.ovSeg]: seg.dataset.value });
        });

        root.addEventListener('input', event => {
            const name = event.target.closest('[data-ov-field="name"]');
            if (name) {
                this._patchSelected(root, { name: name.value }, 'name');
                return;
            }
            const input = event.target.closest('input[type="range"][data-ov-field], textarea[data-ov-field]');
            if (input) this._patchSelected(root, { [input.dataset.ovField]: input.type === 'range' ? input.valueAsNumber : input.value }, 'stage');
        });
        root.addEventListener('change', event => {
            const input = event.target.closest('select[data-ov-field], input:is([type="checkbox"], [type="color"])[data-ov-field]');
            if (!input) return;
            this._patchSelected(root, { [input.dataset.ovField]: input.type === 'checkbox' ? input.checked : input.value });
        });

        root.addEventListener('pointerdown', event => {
            const stage = event.target.closest('.vn-overlays-stage');
            const action = stage && pointerTarget(event, this._selectedId);
            if (!action) return;
            if (!action.id) { this._select(root, null); return; }
            this._select(root, action.id);
            const { kind } = this._find(root, action.id) ?? {};
            if (!kind) return;
            startOverlayDrag(stage, event, { list: this._list(root, kind), id: action.id, mode: action.mode,
                onChange: (list, final) => this._commit(root, kind, list, { scope: final ? 'all' : 'stage' }) });
        });

        root.addEventListener('wheel', event => {
            if (!event.target.closest('.vn-overlays-stage')) return;
            const item = this._find(root, this._selectedId)?.item;
            const patch = item && wheelPatch(item, event);
            if (!patch) return;
            event.preventDefault();
            this._patchSelected(root, patch);
        }, { passive: false });

        root.addEventListener('dragstart', event => {
            const add = event.target.closest?.('.vn-overlays-add');
            if (!add) return;
            event.dataTransfer.setData(DRAG_TYPE, JSON.stringify(add.dataset));
            event.dataTransfer.effectAllowed = 'copy';
        });
        root.addEventListener('dragover', event => {
            if (event.target.closest('.vn-overlays-stage') && event.dataTransfer.types.includes(DRAG_TYPE)) event.preventDefault();
        });
        root.addEventListener('drop', event => {
            const stage = event.target.closest('.vn-overlays-stage');
            const data = event.dataTransfer.getData(DRAG_TYPE);
            if (!stage || !data) return;
            event.preventDefault();
            const rect = stage.getBoundingClientRect();
            this._addFromLibrary(root, JSON.parse(data), {
                x: (event.clientX - rect.left) / rect.width * 100, y: (event.clientY - rect.top) / rect.height * 100 });
        });
    }

    refreshBackdrop(root) {
        const backdrop = root.querySelector('.vn-overlays-backdrop');
        if (!backdrop) return;
        const background = root._vnOverlaysBackground?.();
        const usable = !!background && background !== 'none' && !isVideoSource(background);
        backdrop.style.backgroundImage = usable ? cssUrl(background) : '';
        backdrop.classList.toggle('is-empty', !usable);
    }

    // ── data ──

    _input(root, kind) { return root.querySelector(kind === 'lights' ? '.vn-lights-data' : '.vn-overlays-data'); }

    _list(root, kind) {
        try { return KINDS[kind].normalize(JSON.parse(this._input(root, kind)?.value || '[]')); } catch { return []; }
    }

    _write(root, kind, list) {
        const input = this._input(root, kind);
        if (input) input.value = JSON.stringify(KINDS[kind].normalize(list));
    }

    /** Where an id lives: ids are unique across both lists. */
    _find(root, id) {
        if (!id) return null;
        for (const kind of Object.keys(KINDS)) {
            const item = this._list(root, kind).find(entry => entry.id === id);
            if (item) return { kind, item };
        }
        return null;
    }

    /** `scope: 'stage'` skips the list and the property panel, so a drag or a slider does not rebuild what is being used. */
    _commit(root, kind, list, { select, scope = 'all' } = {}) {
        if (!this._input(root, kind)) return;
        this._write(root, kind, list);
        if (select !== undefined) this._selectedId = select;
        this._render(root, scope);
    }

    _addItem(root, kind, item) {
        const list = this._list(root, kind);
        if (list.length >= KINDS[kind].max) {
            ui.notifications.warn(game.i18n.format(kind === 'lights' ? 'vn.overlay.lights.limit' : 'vn.overlay.limit', { max: KINDS[kind].max }));
            return false;
        }
        const added = { id: foundry.utils.randomID(), ...item };
        this._commit(root, kind, [...list, added], { select: added.id });
        return true;
    }

    _addFromLibrary(root, { id, light }, at = {}) {
        if (light === 'custom') {
            this._addItem(root, 'lights', { mode: 'add', ...at });
        } else if (light) {
            const entry = lightEntry(light);
            if (entry) this._addItem(root, 'lights', { preset: entry.id, ...entry.defaults, ...at });
        } else {
            const entry = OVERLAY_LIBRARY.find(e => e.id === id);
            if (entry) this._addItem(root, 'overlays', { src: entry.src, ...entry.defaults, ...at });
        }
    }

    _toggleVisibility(root, id) {
        const { kind, item } = this._find(root, id) ?? {};
        if (!item) return;
        this._commit(root, kind, this._list(root, kind).map(entry => entry.id === id ? { ...item, visible: !item.visible } : entry));
        root.querySelector(`.vn-overlays-row[data-id="${CSS.escape(id)}"] .vn-overlays-visibility`)?.focus({ preventScroll: true });
    }

    _remove(root, id) {
        const { kind } = this._find(root, id) ?? {};
        if (kind) this._commit(root, kind, this._list(root, kind).filter(item => item.id !== id), { select: this._selectedId === id ? null : this._selectedId });
    }

    /** +1 draws the item later (on top of the others of its layer), -1 earlier. */
    _shift(root, id, direction) {
        const { kind } = this._find(root, id) ?? {};
        if (!kind) return;
        const list = this._list(root, kind);
        const from = list.findIndex(item => item.id === id);
        const to = from + direction;
        if (to < 0 || to >= list.length) return;
        [list[from], list[to]] = [list[to], list[from]];
        this._commit(root, kind, list);
    }

    _select(root, id) {
        if (this._selectedId === id) return;
        this._selectedId = id;
        this._render(root);
    }

    _patchSelected(root, patch, scope = 'all') {
        const { kind, item: current } = this._find(root, this._selectedId) ?? {};
        if (!kind) return;
        const id = this._selectedId;
        if (kind === 'lights' && patch.mode) patch = { ...patch, ...modeColorPatch(current, patch.mode) };
        this._commit(root, kind, this._list(root, kind).map(item => item.id === id ? { ...item, ...patch } : item), { scope });
        if (scope === 'stage') this._syncOutputs(root);
    }

    _pickFile(root) {
        const FilePicker = filePickerImplementation();
        new FilePicker({ type: 'image', current: 'modules/player-queue/assets/overlays',
            callback: path => this._addItem(root, 'overlays', { src: path }) }).render(true);
    }

    // ── view ──

    _switchLibrary(root, library) {
        for (const button of root.querySelectorAll('[data-ov-library]')) {
            const active = button.dataset.ovLibrary === library;
            button.setAttribute('aria-pressed', String(active));
        }
        for (const panel of root.querySelectorAll('[data-ov-panel]')) panel.hidden = panel.dataset.ovPanel !== library;
    }

    _render(root, scope = 'all') {
        const overlays = this._list(root, 'overlays'), lights = this._list(root, 'lights');
        const selected = this._find(root, this._selectedId);
        if (!selected) this._selectedId = null;
        if (scope === 'name') {
            this._renderList(root, overlays, lights);
            const title = root.querySelector('.vn-overlays-props:not([hidden]) .vn-overlays-props-title');
            if (selected && title) title.textContent = itemName(selected.item);
            return;
        }
        const stage = root.querySelector('.vn-overlays-stage');
        if (stage) {
            applyOverlays(stage, overlays, { fade: false });
            syncLightMarkers(stage, lights);
            this._lightSystem?.apply(stage, lights);
            syncSelection(stage, selected?.item);
        }
        if (scope === 'stage') return;
        this._renderList(root, overlays, lights);
        this._renderProps(root, selected);
    }

    _renderList(root, overlays, lights) {
        const ul = root.querySelector('.vn-overlays-list');
        if (!ul) return;
        root.querySelector('.vn-overlays-count').textContent = game.i18n.format('vn.overlay.sceneTitle',
            { count: overlays.length, max: MAX_OVERLAYS, lights: lights.length, maxLights: MAX_LIGHTS });
        root.querySelector('.vn-overlays-empty').hidden = overlays.length + lights.length > 0;
        const row = (item, index, count, thumb) => {
            const same = [...overlays, ...lights].filter(other => itemName(other) === itemName(item));
            const name = escapeHtml(itemName(item)) + (same.length > 1 ? ' · ' + (same.indexOf(item) + 1) : '');
            return `<li class="vn-overlays-row${item.id === this._selectedId ? ' is-selected' : ''}" data-id="${escapeHtml(item.id)}">
            ${thumb}
            <span class="vn-overlays-name" title="${name}">${name}</span>
            <small>${escapeHtml(loc(`vn.overlay.layers.${item.layer}`))}</small>
            <button type="button" class="vn-overlays-visibility" aria-pressed="${item.visible}" aria-label="${loc('vn.overlay.visibility')}"
                title="${loc(item.visible ? 'vn.overlay.hide' : 'vn.overlay.show')}"><i class="fas ${item.visible ? 'fa-eye' : 'fa-eye-slash'}"></i></button>
            <button type="button" class="vn-overlays-up" title="${escapeHtml(loc('vn.overlay.up'))}"${index === count - 1 ? ' disabled' : ''}><i class="fas fa-chevron-up"></i></button>
            <button type="button" class="vn-overlays-down" title="${escapeHtml(loc('vn.overlay.down'))}"${index === 0 ? ' disabled' : ''}><i class="fas fa-chevron-down"></i></button>
            <button type="button" class="vn-overlays-remove" title="${escapeHtml(loc('vn.overlay.remove'))}"><i class="fas fa-trash"></i></button>
        </li>`;
        };
        const overlayRows = overlays.map((item, index) => row(item, index, overlays.length,
            item.type === 'text'
                ? '<span class="vn-overlays-thumb vn-overlays-thumb--icon"><i class="fas fa-font"></i></span>'
                : `<img class="vn-overlays-thumb" src="${escapeHtml(item.src)}" alt="" draggable="false">`)).reverse();
        const lightRows = lights.map((item, index) => row(item, index, lights.length,
            `<span class="vn-overlays-thumb vn-overlays-thumb--icon vn-overlays-thumb--light" style="--lc: ${lightSwatch(item)}"><i class="fas ${lightIcon(item)}"></i></span>`)).reverse();
        ul.innerHTML = [...overlayRows, ...lightRows].join('');
        const selected = ul.querySelector('.is-selected');
        if (selected) ul.scrollTop = selected.offsetTop - ul.offsetTop - (ul.clientHeight - selected.offsetHeight) / 2;
    }

    _renderProps(root, selected) {
        for (const props of root.querySelectorAll('.vn-overlays-props')) {
            const active = !!selected && props.dataset.kind === selected.kind;
            props.hidden = !active;
            if (!active) continue;
            const { item } = selected;
            props.querySelector('.vn-overlays-props-title').textContent = itemName(item);
            props.dataset.fit = item.fit ?? '';
            props.dataset.type = item.type ?? 'image';
            props.dataset.mode = item.mode ?? '';
            props.dataset.animation = item.animation ?? '';
            for (const seg of props.querySelectorAll('.vn-overlays-seg')) {
                for (const button of seg.querySelectorAll('button')) button.classList.toggle('active', button.dataset.value === item[seg.dataset.ovSeg]);
            }
            for (const input of props.querySelectorAll('[data-ov-field]')) {
                const value = item[input.dataset.ovField];
                if (input.type === 'checkbox') input.checked = value;
                else if (value != null) input.value = value;
            }
            this._syncOutputs(root);
        }
    }

    _syncOutputs(root) {
        for (const input of root.querySelectorAll('.vn-overlays-props input[type="range"]')) {
            input.nextElementSibling.value = `${input.value}${UNITS[input.dataset.ovField]}`;
            if (input.dataset.ovField === 'angle') {
                input.closest('.vn-overlays-props').classList.toggle('vn-overlays-props--full-light', input.valueAsNumber === FULL_LIGHT_ANGLE);
            }
        }
    }
}
