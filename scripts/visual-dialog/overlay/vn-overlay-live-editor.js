// GM-only arranging of overlays and lights directly on the live scene: drag to move, corner handle or Shift + wheel to scale,
// Alt + wheel to rotate, V to toggle visibility, Delete to remove. Edits are local while the pointer is down (and shortly after a wheel turn)
// and become one scene update, shared with players, afterwards.
import { applyOverlays, normalizeOverlays } from './vn-overlays.js';
import { normalizeLights } from './vn-lights.js';
import { overlayName } from './vn-overlay-library.js';
import { pointerTarget, startOverlayDrag, syncLightMarkers, syncSelection, wheelPatch } from './vn-overlay-handles.js';

const KINDS = { overlays: normalizeOverlays, lights: normalizeLights };

export class VNOverlayLiveEditor {
    constructor(scene) {
        this._scene = scene;
        this.active = false;
        this._selectedId = null;
        this._down = event => this._onPointerDown(event);
        this._key = event => this._onKey(event);
        this._wheel = event => this._onWheel(event);
        this._pending = null;
        this._timer = 0;
    }

    get _overlay() { return this._scene.$overlay?.[0] ?? null; }

    /** Both lists as the GM sees them: wheel edits wait a moment before they are sent. */
    get _lists() { return this._pending ?? { overlays: this._scene.state.overlays, lights: this._scene.state.lights }; }

    _find(id) {
        for (const kind of Object.keys(KINDS)) {
            const item = this._lists[kind].find(entry => entry.id === id);
            if (item) return { kind, item };
        }
        return null;
    }

    toggle() { this.set(!this.active); }

    set(active) {
        const overlay = this._overlay;
        if (active && !overlay) return;
        if (active && !this._scene.state.overlays.length && !this._scene.state.lights.length) {
            ui.notifications.info(game.i18n.localize('vn.overlay.editEmpty'));
            return;
        }
        if (active === this.active) return;
        this.active = active;
        this._selectedId = null;
        const toggle = active ? 'addEventListener' : 'removeEventListener';
        document[toggle]('pointerdown', this._down, true);
        document[toggle]('keydown', this._key);
        document[toggle]('wheel', this._wheel, { capture: true, passive: false });
        if (!active) this._flush();
        overlay?.classList.toggle('vn-overlays-editing', active);
        overlay?.querySelector('.vn-overlays-edit-button')?.classList.toggle('is-active', active);
        this.refresh();
    }

    /** The scene was recreated or closed: its DOM is gone, only the listeners remain to drop. */
    reset() {
        if (!this.active) return;
        this.active = false;
        this._selectedId = null;
        document.removeEventListener('pointerdown', this._down, true);
        document.removeEventListener('keydown', this._key);
        document.removeEventListener('wheel', this._wheel, { capture: true });
        clearTimeout(this._timer);
        this._pending = null;
    }

    /** Re-marks the markers and the selection after the lists were re-applied (an update from the editor or a sequence step). */
    refresh() {
        const overlay = this._overlay;
        if (!overlay) return;
        const lists = this._lists;
        if (!this._find(this._selectedId)) this._selectedId = null;
        syncLightMarkers(overlay, this.active ? lists.lights : []);
        this._syncCoverPicker(overlay, this.active ? lists.overlays.filter(item => item.fit === 'cover') : []);
        syncSelection(overlay, this.active ? this._find(this._selectedId)?.item : null);
    }

    /** Full-frame overlays have a picker so they can be selected without intercepting the entire stage. */
    _syncCoverPicker(overlay, covers) {
        let picker = overlay.querySelector('.vn-overlay-cover-picker');
        if (!covers.length) { picker?.remove(); return; }
        if (!picker) {
            picker = document.createElement('div');
            picker.className = 'vn-overlay-cover-picker';
            picker.addEventListener('click', event => {
                const button = event.target.closest('button');
                if (!button) return;
                this._selectedId = button.dataset.id;
                this.refresh();
            });
            overlay.append(picker);
        }
        const buttons = new Map([...picker.children].map(button => [button.dataset.id, button]));
        for (const item of covers) {
            let button = buttons.get(item.id);
            buttons.delete(item.id);
            if (!button) {
                button = document.createElement('button');
                button.type = 'button';
                button.dataset.id = item.id;
            }
            button.textContent = item.name || overlayName(item.src);
            button.classList.toggle('vn-overlay-hidden', !item.visible);
            button.setAttribute('aria-pressed', String(item.id === this._selectedId));
            if (!button.parentElement) picker.append(button);
        }
        for (const button of buttons.values()) button.remove();
    }

    /** Shows `lists` without sending them. */
    _show(lists) {
        const overlay = this._overlay;
        applyOverlays(overlay, lists.overlays, { fade: false });
        this._scene._atmosphere.setLights(lists.lights);
        syncLightMarkers(overlay, lists.lights);
        const lit = [...lists.overlays, ...lists.lights].find(entry => entry.id === this._selectedId);
        syncSelection(overlay, lit);
    }

    _onPointerDown(event) {
        const overlay = this._overlay;
        if (!overlay?.contains(event.target) || event.target.closest('.vn-overlay-cover-picker')) return;
        const action = pointerTarget(event, this._selectedId);
        if (!action) return;
        this._selectedId = action.id;
        if (!action.id) { this.refresh(); return; }
        event.preventDefault();
        this.refresh();
        const { kind } = this._find(action.id) ?? {};
        if (!kind) return;
        startOverlayDrag(overlay, event, {
            list: structuredClone(this._lists[kind]), id: action.id, mode: action.mode,
            onChange: (list, final) => {
                const lists = { ...this._lists, [kind]: list };
                this._show(lists);
                if (final) { this._pending = null; this._commit(lists); }
            },
        });
    }

    _onWheel(event) {
        const overlay = this._overlay;
        if (!overlay?.contains(event.target) || overlay.classList.contains('is-dragging')) return;
        const id = this._selectedId ?? event.target.closest('.vn-overlay-item')?.dataset.overlayId;
        const { kind, item } = this._find(id) ?? {};
        const patch = item && wheelPatch(item, event);
        if (!patch) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        this._selectedId = item.id;
        const lists = this._lists;
        this._pending = { ...lists, [kind]: KINDS[kind](lists[kind].map(entry => entry.id === item.id ? { ...entry, ...patch } : entry)) };
        this._show(this._pending);
        clearTimeout(this._timer);
        this._timer = setTimeout(() => this._flush(), 300);
    }

    _flush() {
        clearTimeout(this._timer);
        const pending = this._pending;
        this._pending = null;
        if (pending) this._commit(pending);
    }

    _onKey(event) {
        if (!this._selectedId || event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey || event.altKey
            || this._overlay?.classList.contains('is-dragging') || event.target.closest?.('input, textarea, select, [contenteditable]')) return;
        const toggle = event.code === 'KeyV' || event.key?.toLowerCase() === 'v';
        if (!toggle && !['Delete', 'Backspace'].includes(event.key)) return;
        if (event.repeat) return;
        const { kind, item } = this._find(this._selectedId) ?? {};
        if (!item) return;
        event.preventDefault();
        const lists = this._lists;
        clearTimeout(this._timer);
        this._pending = null;
        if (toggle) lists[kind] = lists[kind].map(entry => entry.id === item.id ? { ...entry, visible: !item.visible } : entry);
        else {
            lists[kind] = lists[kind].filter(entry => entry.id !== item.id);
            this._selectedId = null;
        }
        this._commit(lists);
    }

    _commit(lists) {
        const scene = this._scene;
        if (JSON.stringify(lists.overlays) === JSON.stringify(scene.state.overlays) && JSON.stringify(lists.lights) === JSON.stringify(scene.state.lights)) return;
        // Sound and portrait size are not layout fields; the cast fields must travel or an update would clear them.
        const { musicUuid, musicTracks, soundCues, portraitScale, ...layout } = scene.state.toPayload();
        if (!scene.updateSceneLayout({ ...layout, ...lists, transition: { type: 'cut' } })) scene._applyOverlays();
    }
}
