import { frameGrade } from '../scene/vn-scene-frame.js';
import { temperatureFilter } from '../visual-effects/vn-color-correction.js';
// ============================================================
// vn-dialog-builder.js — UI диалога настроек сцены
// ============================================================

import { VNSceneState } from '../scene/vn-scene-state.js';
import { VNPresets } from '../presets/vn-presets.js';
import { FRAME_SETTINGS_DEFAULTS, readSceneSnapshot, readScenePatch } from '../scene/vn-scene-contract.js';
import { VNTransitions } from '../visual-effects/vn-transitions.js';
import { collectCharacterForm } from './vn-character-form.js';
import { renderFrameControls, applyFrameControls, readFrameControls, updateFrameRange, frameControlPatch } from '../scene/vn-frame-controls.js';
import { FRAMING_DEFAULTS } from '../scene/vn-frame-settings.js';
import { SCENE_EDITOR_DEFAULTS, customSceneDefaults, saveSceneDefaults, withPresetDefaults } from '../scene/vn-scene-preferences.js';
import { sceneMusicTracks } from '../media/vn-audio-utils.js';
import { VNCharactersManager } from './vn-characters-manager.js';
import { VNBackgroundManager } from './vn-background-manager.js';
import { VNEffectsManager } from './vn-effects-manager.js';
import { VNOverlaysManager } from './vn-overlays-manager.js';
import { VNMusicManager } from './vn-music-manager.js';
import { VNPresetsManager } from './presets/vn-presets-manager.js';
import { VNAdventureIOManager } from './vn-adventure-io-manager.js';
import { MODULE_ID } from '../vn-constants.js';
import { debounce } from '../../utils/timing.js';
import { readLocalJSON, writeLocalJSON } from '../../utils/local-storage.js';

export class VNDialogBuilder {
    /** getState is read-only to the editor; all live-scene writes go through actions.
     * favorites exposes list/load/add/remove; tabs may be injected independently for previews/tests.
     */
    constructor({ getState, actions, favorites, tabs = {} }) {
        this._getState = getState;
        this._actions = actions;
        this._favorites = favorites;
        this.tabs = {
            background: tabs.background ?? new VNBackgroundManager(MODULE_ID),
            effects: tabs.effects ?? new VNEffectsManager(),
            overlays: tabs.overlays ?? new VNOverlaysManager(),
            music: tabs.music ?? new VNMusicManager(),
            presets: tabs.presets ?? new VNPresetsManager(),
            adventureIO: tabs.adventureIO ?? new VNAdventureIOManager(),
        };
        this._characters = new VNCharactersManager(favorites);
        this._dialog = null;
        this._scaleDialog = null;
        this._dialogAbortCtrl = null;
        this._pendingFlipped = null;
        this._pendingScales = null;
        this._pendingSpeakers = null;
    }

    get dialog() { return this._dialog; }
    get state() { return this._getState(); }

    // ══════════════════════════════════════════════════════════
    // Main Scene Dialog
    // ══════════════════════════════════════════════════════════

    openSceneDialog() { return this._show(false); }
    editSceneDialog() { return this.state.isActive ? this._show(true) : undefined; }
    async openStep(presetId, stepId, settings) {
        if (!this._dialog) {
            await this.editSceneDialog();
            // The edit form populates its live cast in the first frame after rendering.
            await new Promise(resolve => requestAnimationFrame(resolve));
        }
        const dialog = this._dialog;
        if (!dialog) return;
        await dialog.maximize?.();
        dialog.bringToFront?.();
        if (this._stepEdit?.stepId === stepId && !settings) {
            dialog.element.querySelector('.vn-tab-btn[data-tab="characters"]')?.click();
            return;
        }
        const root = dialog.element;
        root.querySelector('.vn-tab-btn[data-tab="presets"]')?.click();
        await this.tabs.presets.showStep(root, presetId, stepId, settings ? 'settings' : 'load');
    }

    openDefaultsDialog() { return this._show(false, true); }

    static forDefaults() {
        const state = new VNSceneState();
        const actors = new Set();
        return new VNDialogBuilder({ getState: () => state, favorites: {
            load: () => {}, list: () => [...actors], add: id => actors.add(id), remove: id => actors.delete(id),
        } });
    }

    static _DIALOG_SIZE_KEY = 'player-queue.vn-dialog-size';

    async _show(isEdit, isDefaults = false) {
        // Opening takes several awaits: a second call before the first one finishes must replace it, not add a second window
        this.close();
        const token = this._showToken;
        this._pendingFlipped = null;
        this._pendingScales = null;
        this._pendingSpeakers = null;
        this._stepEdit = null;
        this._dialogAbortCtrl = new AbortController();
        this._characters.reset(this._dialogAbortCtrl.signal);

        const tokens = (globalThis.canvas?.tokens?.placeables ?? []).filter(t => t.actor);

        await this.tabs.background.restoreLastPath();
        await this._favorites.load();

        const sorted = isDefaults ? [] : await VNPresets.getSorted();
        if (token !== this._showToken) return;
        const presetsHTML = isDefaults ? '' : this.tabs.presets.generateTab(sorted);
        const ioHTML = isDefaults ? '' : this.tabs.adventureIO.generateTab(sorted);
        const defaults = isEdit ? {} : customSceneDefaults();
        const dialogContent = this._generateContent(tokens, isEdit ? this.state : null, presetsHTML, ioHTML, defaults, isDefaults);

        const savedSize = readLocalJSON(VNDialogBuilder._DIALOG_SIZE_KEY);
        const dialogPosition = (savedSize?.width >= 600 && savedSize?.height >= 400)
            ? { width: savedSize.width, height: savedSize.height }
            : { width: 1050, height: 840 };

        const keepOpen = !isDefaults && game.settings.get(MODULE_ID, 'keepSceneEditorOpen');
        const loc = key => game.i18n.localize(key);
        this._baseTitle = loc(isDefaults ? 'settingsApp.sections.sceneDefaults.title' : isEdit ? 'vn.dialog.editTitle' : 'vn.dialog.createTitle');
        const buttons = isDefaults ? [
            { action: 'save-defaults', label: loc('settingsApp.sceneDefaultsSave'), icon: 'fas fa-floppy-disk', default: true,
                callback: (_, __, dlg) => this._saveDefaults(dlg) },
        ] : [
            { action: 'create', label: loc(isEdit ? 'vn.dialog.btnUpdate' : 'vn.dialog.btnCreate'), icon: isEdit ? 'fas fa-sync' : 'fas fa-play', default: true,
                callback: (_, __, dlg) => { this._applyScene(dlg, false); } },
            { action: 'background-only', label: loc(isEdit ? 'vn.dialog.btnRemoveCharacters' : 'vn.dialog.btnBackgroundOnly'), icon: 'fas fa-image',
                callback: (_, __, dlg) => { this._applyScene(dlg, true); } },
        ];
        buttons.push({ action: 'cancel', label: loc('vn.dialog.btnCancel'), icon: 'fas fa-times' });
        const dialog = new foundry.applications.api.DialogV2({
            classes: ['vn-scene-window', 'vn-scene-window--tabs', ...(isEdit ? ['vn-scene-window--edit'] : [])],
            window: { title: this._baseTitle, icon: isDefaults ? 'fas fa-sliders' : isEdit ? 'fas fa-edit' : 'fas fa-theater-masks', resizable: true, minimizable: keepOpen },
            position: dialogPosition,
            form: { closeOnSubmit: !keepOpen && !isDefaults },
            submit: (action, dlg) => { if (action === 'cancel' && (keepOpen || isDefaults)) return dlg.close({ submitted: true }); },
            content: dialogContent,
            buttons,
        });

        dialog.addEventListener('render', () => {
            if (this._dialog !== dialog) return;
            this._attachMaximizeButton(dialog.element);
            this._setupInteractions(dialog.element, isEdit, defaults, isDefaults);
        });
        dialog.addEventListener('close', () => {
            const { width, height } = dialog.position ?? {};
            if (width >= 600 && height >= 400) writeLocalJSON(VNDialogBuilder._DIALOG_SIZE_KEY, { width, height });
            // A dialog that was replaced by a newer one closes late: it must not drop the newer one's reference and listeners
            if (this._dialog !== dialog) return;
            this.tabs.presets.dispose(dialog.element);
            this.tabs.overlays.dispose();
            this._dialog = null;
            this._dialogAbortCtrl?.abort();
            this._dialogAbortCtrl = null;
            this._characters.reset();
        });
        this._dialog = dialog;
        await dialog.render({ force: true });
    }

    close() {
        this._showToken = (this._showToken ?? 0) + 1;
        const dialog = this._dialog;
        this._dialog = null;
        if (dialog) { this.tabs.presets.dispose(dialog.element); this.tabs.overlays.dispose(); }
        this._dialogAbortCtrl?.abort();
        this._dialogAbortCtrl = null;
        this._characters.reset();
        try { dialog?.close(); } catch {}
    }

    // ══════════════════════════════════════════════════════════
    // Submit
    // ══════════════════════════════════════════════════════════

    _applyScene(dialog, backgroundOnly) {
        const root = dialog.element;
        const form = root.querySelector('.vn-scene-dialog--tabs');
        const isEdit = form.dataset.mode === 'edit' && this.state.isActive;
        const result = this._handleSubmit(root, isEdit, backgroundOnly);
        if (result === false || dialog.options.form.closeOnSubmit) return;
        if (backgroundOnly) this._characters.moveTokensToPositions(root, this.state);
        if (!isEdit) this._setMode(dialog, true);
    }

    _setMode(dialog, isEdit) {
        const root = dialog.element;
        const form = root.querySelector('.vn-scene-dialog--tabs');
        form.dataset.mode = isEdit ? 'edit' : 'create';
        root.classList.toggle('vn-scene-window--edit', isEdit);
        const loc = key => game.i18n.localize(key);
        this._baseTitle = loc(isEdit ? 'vn.dialog.editTitle' : 'vn.dialog.createTitle');
        this._syncTitle(form.dataset.tab);
        if (dialog.window?.icon) dialog.window.icon.className = isEdit ? 'window-icon fas fa-edit fa-fw' : 'window-icon fas fa-theater-masks fa-fw';
        const create = root.querySelector('.form-footer button[data-action="create"]');
        create.querySelector('i').className = isEdit ? 'fas fa-sync' : 'fas fa-play';
        create.querySelector('span').textContent = loc(isEdit ? 'vn.dialog.btnUpdate' : 'vn.dialog.btnCreate');
        const backgroundOnly = root.querySelector('.form-footer button[data-action="background-only"]');
        backgroundOnly.querySelector('span').textContent = loc(isEdit ? 'vn.dialog.btnRemoveCharacters' : 'vn.dialog.btnBackgroundOnly');
        this._syncFooter(root, form.dataset.tab);
    }

    sceneClosed() {
        const dialog = this._dialog;
        if (dialog?.rendered && !dialog.options.form.closeOnSubmit) this._setMode(dialog, false);
    }

    _handleSubmit(root, isEdit, backgroundOnly = false) {
        const payload = this._gatherDialogPayload(root, { backgroundOnly });
        // A layout edit retains live transforms unless a preset supplied replacements.
        // Global scale and speakers keep their existing submit behavior; saved presets include both.
        delete payload.portraitScale;
        delete payload.speakers;
        payload.flipped = this._pendingFlipped == null ? (isEdit ? null : {}) : payload.flipped;
        payload.portraitScales = this._pendingScales == null ? (isEdit ? null : {}) : payload.portraitScales;
        payload.gmOnly = root.querySelector('#vn-gm-only-toggle')?.checked ?? false;
        this._pendingFlipped = null;
        this._pendingScales = null;
        this._pendingSpeakers = null;
        return isEdit ? this._actions.updateSceneLayout(payload) : this._actions.createScene(payload);
    }

    async _saveDefaults(dialog) {
        try {
            await saveSceneDefaults(this._gatherDialogPayload(dialog.element));
        } catch (error) {
            console.error(`${MODULE_ID} | Could not save scene defaults`, error);
            ui.notifications.error(game.i18n.localize('settingsApp.saveFailed'));
            return;
        }
        ui.notifications.info(game.i18n.localize('settingsApp.sceneDefaultsSaved'));
        await dialog.close({ submitted: true });
    }

    // ══════════════════════════════════════════════════════════
    // Dialog Interactions Setup
    // ══════════════════════════════════════════════════════════

    _attachMaximizeButton(root) {
        const header = root.querySelector('.window-header');
        if (!header || header.querySelector('[data-action="vn-toggle-maximize"]')) return;

        const button = root.ownerDocument.createElement('button');
        button.type = 'button';
        button.dataset.action = 'vn-toggle-maximize';
        const syncButton = maximized => {
            const label = game.i18n.localize(maximized ? 'vn.dialog.restoreSize' : 'vn.dialog.maximize');
            button.className = `header-control icon fa-solid ${maximized ? 'fa-compress' : 'fa-expand'}`;
            button.dataset.tooltip = label;
            button.setAttribute('aria-label', label);
        };
        syncButton(false);
        header.querySelector('[data-action="close"]').before(button);

        const signal = this._dialogAbortCtrl.signal;
        button.addEventListener('click', () => syncButton(root.classList.toggle('vn-scene-window--maximized')), { signal });

        // Keep Foundry's drag and double-click minimize handlers from changing the windowed geometry.
        const blockWindowGestures = event => {
            if (root.classList.contains('vn-scene-window--maximized') && !event.target.closest('.header-control')) {
                event.stopImmediatePropagation();
            }
        };
        header.addEventListener('pointerdown', blockWindowGestures, { capture: true, signal });
        header.addEventListener('dblclick', blockWindowGestures, { capture: true, signal });
    }

    _setupInteractions(root, isEdit, defaults = {}, isDefaults = false) {
        this._characters.attachListeners(root, { saveNameplatePreferences: !isDefaults });
        this.tabs.background.attachListeners(root);
        const create = root.querySelector('.form-footer button[data-action=create]');
        if (create && !isDefaults) {
            create.insertAdjacentHTML('beforeend', `<small class="vn-private-label"> · ${game.i18n.localize('vn.dialog.gmOnlyLabel')}</small>
                <small class="vn-public-label"> · ${game.i18n.localize('vn.dialog.publicAudience')}</small>`);
        }
        const framePanel = root.querySelector('.vn-tab-panel[data-tab="frame"]');
        framePanel?.addEventListener('input', event => updateFrameRange(event.target));
        framePanel?.querySelector('[data-frame-control="tintColor"]')?.addEventListener('change', event => frameControlPatch(event.target));
        framePanel?.querySelector('.vn-frame-reset')?.addEventListener('click', () => applyFrameControls(framePanel, FRAME_SETTINGS_DEFAULTS));
        framePanel?.querySelector('.vn-framing-reset')?.addEventListener('click', event =>
            applyFrameControls(event.currentTarget.closest('[data-frame-group="framing"]'), { frame: FRAMING_DEFAULTS }));
        for (const type of ['change', 'input', 'click']) {
            framePanel?.addEventListener(type, () => this._previewFrame(root));
        }
        this.tabs.effects.attachListeners(root);
        this.tabs.overlays.attachListeners(root, { getBackground: () => this.tabs.background.readState(root).background });
        this.tabs.music.attachListeners(root);
        this._setupTabs(root);
        if (!isEdit && defaults.leftIds) {
            this._characters.applyPreset(root, defaults);
            this._pendingFlipped = defaults.flipped ?? null;
            this._pendingScales = defaults.portraitScales ?? null;
        }
        if (isDefaults) return;
        this.tabs.presets.attachListeners(root, {
            gatherState: (root) => this._gatherDialogState(root),
            applyPreset: async (root, preset) => {
                if (!await this._canReplaceStep()) return;
                this.endStepEdit(root);
                this.applyPreset(root, withPresetDefaults(preset));
            },
            launchScene: async (preset, stepIndex = null, preview = false) => {
                const dialog = this._dialog;
                if (!await this._canReplaceStep()) return;
                const gmOnly = preview || !!root.querySelector('#vn-gm-only-toggle')?.checked;
                if (!await this._actions.launchPreset(preset, { stepIndex, gmOnly }) || this._dialog !== dialog) return;
                this.endStepEdit(root);
                if (dialog.options.form.closeOnSubmit) return dialog.close();
                this.applyPreset(root, this.state.toPayload());
                this._pendingFlipped = this._pendingScales = this._pendingSpeakers = null;
                this._setMode(dialog, true);
                this.syncPrivacy();
            },
            getLiveState: () => (this.state.isActive ? this.state : null),
            onSequenceChanged: (preset) => this._actions.syncSequence(preset),
            onPresetCreated: (preset) => {
                if (root.querySelector('.vn-scene-dialog--tabs').dataset.mode === 'edit') this._actions.bindPreset(preset);
            },
            canLoadStep: () => this._canReplaceStep(),
            beginStepEdit: (root, edit) => this.beginStepEdit(root, edit),
            syncPresetActors: ids => this._actions.syncPresetActors(ids),
            onChanged: (root) => this.tabs.adventureIO.refreshExportList(root),
        });
        this.tabs.adventureIO.attachListeners(root, {
            onImported: (root) => this.tabs.presets.refresh(root),
        });
        this._syncFooter(root, 'characters');
        this._setupStepEditBanner(root);

        if (isEdit && this.state.isActive) {
            this.syncPrivacy();
            const signal = this._dialogAbortCtrl.signal;
            requestAnimationFrame(() => {
                if (signal.aborted || !root.isConnected) return;
                this._characters.moveTokensToPositions(root, this.state);
                this._setDefaults(root);
            });
        }
    }

    syncPrivacy() {
        const form = this._dialog?.element?.querySelector('.vn-scene-dialog--tabs[data-mode="edit"]');
        if (form) form.querySelector('#vn-gm-only-toggle').checked = this._actions.isPrivate?.() ?? false;
    }

    _setupTabs(root) {
        root.querySelectorAll('.vn-tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const tab = btn.dataset.tab;
                root.querySelectorAll('.vn-tab-btn').forEach(b => b.classList.remove('active'));
                root.querySelectorAll('.vn-tab-panel').forEach(p => p.classList.remove('active'));
                btn.classList.add('active');
                root.querySelector(`.vn-tab-panel[data-tab="${tab}"]`)?.classList.add('active');
                // The active tab is mirrored on the dialog root so CSS can adapt the footer to it
                const dialogRoot = root.querySelector('.vn-scene-dialog--tabs');
                if (dialogRoot) dialogRoot.dataset.tab = tab;
                if (tab === 'frame') this._previewFrame(root);
                if (tab === 'overlays') this.tabs.overlays.refreshBackdrop(root);
                this._syncTitle(tab);
                this._syncFooter(root, tab);
            });
        });
    }

    // Presets and import/export have their own launch/apply buttons: the footer's "update/create scene" and
    // "remove characters / background only" would apply the half-edited form behind those tabs, so they are
    // hidden and disabled there (disabled also stops Enter in a text field from submitting the form through the default button).
    // Cancel turns into "Close" since nothing is being cancelled on those tabs.
    static _NO_APPLY_TABS = new Set(['presets', 'adventure-io']);

    _previewFrame(root) {
        const screen = root.querySelector('.vn-frame-screen');
        if (!screen) return;
        const { background } = this.tabs.background.readState(root);
        const { frame, backgroundOverlay, vignette } = readFrameControls(root);
        screen.style.aspectRatio = innerWidth + ' / ' + innerHeight;
        screen.style.backgroundColor = frame.matte;
        screen.style.setProperty('--vn-frame-bars', frame.bars + '%');
        const image = screen.querySelector('.vn-frame-image');
        const video = VNBackgroundManager.isVideo(background || '');
        if (video) {
            let media = image.querySelector('video');
            if (!media) {
                media = document.createElement('video');
                media.muted = true;
                media.preload = 'metadata';
                image.append(media);
            }
            if (media.getAttribute('src') !== background) media.src = background;
            media.style.objectFit = frame.fit;
        } else image.replaceChildren();
        image.style.backgroundImage = !video && background && background !== 'none' ? 'url(' + JSON.stringify(background) + ')' : 'none';
        image.style.backgroundSize = frame.fit;
        image.style.transform = `translate(${frame.x}%, ${frame.y}%) scale(${frame.scale / 100})`;
        const blur = frame.blur * screen.clientWidth / innerWidth;
        const grade = frameGrade({ ...frame, blur }, temperatureFilter(frame.temperature));
        image.style.filter = backgroundOverlay ? (grade === 'none' ? '' : grade) + ' brightness(.55)' : grade;
        screen.classList.toggle('has-vignette', !!vignette);
    }

    _syncFooter(root, tab) {
        const footer = root.querySelector('.form-footer');
        if (!footer) return;
        const off = !!this._stepEdit || VNDialogBuilder._NO_APPLY_TABS.has(tab);
        for (const action of ['create', 'background-only']) {
            const btn = footer.querySelector(`button[data-action="${action}"]`);
            if (btn) { btn.hidden = off; btn.disabled = off; }
        }
        const bgOnly = footer.querySelector('button[data-action="background-only"]');
        if (bgOnly) bgOnly.title = game.i18n.localize(root.querySelector('.vn-scene-dialog--tabs')?.dataset.mode === 'edit' ? 'vn.dialog.btnRemoveCharactersHint' : 'vn.dialog.btnBackgroundOnlyHint');
        const label = footer.querySelector('button[data-action="cancel"] span');
        if (label) {
            label.dataset.label ??= label.textContent;
            label.textContent = off ? game.i18n.localize('vn.dialog.btnClose') : label.dataset.label;
        }
    }

    // ── Editing one step of a composite preset in the regular form ──
    // The step is loaded into the form, a banner says what is being edited, and "Save to step" writes the form back
    // and returns to the presets tab — instead of hopping between tabs to find the right button.

    _canReplaceStep() {
        return !this._stepEdit || foundry.applications.api.DialogV2.confirm({
            window: { title: game.i18n.localize('vn.sequence.editCurrent') },
            classes: ['vn-confirm-dialog'],
            content: `<p>${game.i18n.localize('vn.sequence.discard')}</p>`,
        });
    }

    beginStepEdit(root, { preset, step, stepId, index }) {
        const draft = this._stepEdit?.draft ?? this._gatherDialogPayload(root);
        const transforms = [this._pendingFlipped, this._pendingScales, this._pendingSpeakers];
        this.applyPreset(root, step);
        this._stepEdit = { presetId: preset.id, stepId, index, name: preset.name, draft,
            transforms: this._stepEdit?.transforms ?? transforms };
        root.querySelector('.vn-edit-banner-prev').hidden = index === 0;
        root.querySelector('.vn-edit-banner-next').hidden = index === preset.steps.length - 1;
        const banner = root.querySelector('.vn-edit-banner');
        if (banner) {
            banner.querySelector('.vn-edit-banner-text').textContent = game.i18n.format('vn.sequence.editBanner', { n: index + 1, name: preset.name }) + (step.title ? ` · ${step.title}` : '');
            banner.hidden = false;
        }
        const dialogRoot = root.querySelector('.vn-scene-dialog--tabs');
        if (dialogRoot) dialogRoot.dataset.editing = 'step';
        const tab = dialogRoot?.dataset.tab;
        if (!tab || VNDialogBuilder._NO_APPLY_TABS.has(tab)) {
            root.querySelector('.vn-tab-btn[data-tab="characters"]')?.click();
        } else if (tab === 'overlays') {
            this.tabs.overlays.refreshBackdrop(root);
        }
    }

    endStepEdit(root) {
        this._stepEdit = null;
        const banner = root.querySelector('.vn-edit-banner');
        if (banner) banner.hidden = true;
        root.querySelector('.vn-scene-dialog--tabs')?.removeAttribute('data-editing');
    }

    _setupStepEditBanner(root) {
        root.querySelector('.vn-edit-banner')?.addEventListener('click', async (e) => {
            const button = e.target.closest('.vn-edit-banner-save, .vn-edit-banner-prev, .vn-edit-banner-next');
            if (!button) return;
            e.preventDefault();
            if (!this._stepEdit) return;
            const edit = this._stepEdit;
            const delta = Number(button.dataset.offset || 0);
            const buttons = root.querySelectorAll('.vn-edit-banner button');
            buttons.forEach(btn => btn.disabled = true);
            let saved;
            try { saved = await this.tabs.presets.saveFormToStep(root, edit); }
            finally { buttons.forEach(btn => btn.disabled = false); }
            if (edit !== this._stepEdit || !saved) return;
            const preset = await VNPresets.load(edit.presetId);
            const index = preset?.steps?.findIndex(step => step.id === edit.stepId) ?? -1;
            if (!delta && index >= 0) ui.notifications.info(game.i18n.format('vn.sequence.stepUpdated', { n: index + 1 }));
            const next = index >= 0 && delta && preset.steps[index + delta];
            this.endStepEdit(root);
            if (next) {
                this.applyPreset(root, edit.draft);
                [this._pendingFlipped, this._pendingScales, this._pendingSpeakers] = edit.transforms;
                await this.tabs.presets.showStep(root, edit.presetId, next.id, 'load');
                return;
            }
            root.querySelector('.vn-tab-btn[data-tab="presets"]')?.click();
            await this.tabs.presets.showStep(root, edit.presetId, edit.stepId);
        });
        root.querySelector('.vn-edit-banner-cancel')?.addEventListener('click', (e) => {
            e.preventDefault();
            const edit = this._stepEdit;
            if (!edit) return;
            this.applyPreset(root, edit.draft);
            [this._pendingFlipped, this._pendingScales, this._pendingSpeakers] = edit.transforms;
            this.endStepEdit(root);
            root.querySelector('.vn-tab-btn[data-tab="presets"]')?.click();
            this.tabs.presets.showStep(root, edit.presetId, edit.stepId);
        });
    }

    /** Presets and import/export are not "creating a scene" — the window title says what the tab is for. */
    _syncTitle(tab) {
        const key = { presets: 'vn.dialog.titlePresets', 'adventure-io': 'vn.dialog.titleIO' }[tab];
        const heading = this._dialog?.window?.title;
        if (heading) heading.textContent = key ? game.i18n.localize(key) : this._baseTitle;
    }

    // ══════════════════════════════════════════════════════════
    // Apply form values
    // ══════════════════════════════════════════════════════════

    _setDefaults(root) {
        const state = this.state;
        this._setEntrances(root, state);

        this.tabs.background.applyState(root, state);
        applyFrameControls(root, state);
        this.tabs.effects.applyState(root, state);
        this.tabs.overlays.applyState(root, state);
        this._characters.applyDefaults(root, state);
        this.tabs.music.applyState(root, state);
    }

    applyPreset(root, preset) {
        preset = readSceneSnapshot(preset);
        this._setEntrances(root, preset);
        this._pendingFlipped = preset.flipped || {};
        this._pendingScales = preset.portraitScales || {};
        this._pendingSpeakers = preset.speakers || {};
        this._characters.applyPreset(root, preset);
        this.tabs.background.applyState(root, preset);
        applyFrameControls(root, preset);
        this.tabs.effects.applyState(root, preset);
        this.tabs.overlays.applyState(root, preset);
        this.tabs.music.applyState(root, preset);
    }

    /**
     * Active speakers for a saved preset: the ones of the preset just loaded into the form, otherwise those of the running scene.
     * The form has no speaker control, so without this every saved preset lost them. A speaker only stays if
     * that character is still in the same zone of the form.
     */
    _gatherSpeakers(idsByPosition) {
        const source = this._pendingSpeakers ?? (this.state.isActive ? this.state.speakers : null);
        return Object.fromEntries(VNSceneState.POSITIONS.map(pos => {
            const id = source?.[pos] ?? null;
            return [pos, id && idsByPosition[pos].includes(id) ? id : null];
        }));
    }

    _gatherDialogState(root) {
        const state = new VNSceneState();
        state.fromPayload(this._gatherDialogPayload(root));
        return state;
    }

    _gatherDialogPayload(root, { backgroundOnly = false } = {}) {
        const characters = collectCharacterForm(root, { backgroundOnly });
        const { ids, portraitImages, portraitNames, visibility, charFx, charFxSettings, portraitNameplates } = characters;
        const rawScales = this._pendingScales ?? (this.state.isActive ? this.state.portraitScales : {});
        const rawFlipped = this._pendingFlipped ?? this.state.flipped;
        const remappedScales = characters.remap(rawScales);
        const remappedFlipped = characters.remap(rawFlipped);

        return readScenePatch({
            leftIds: ids.left,
            centerIds: ids.center,
            rightIds: ids.right,
            ...this.tabs.background.readState(root),
            ...readFrameControls(root),
            ...this._gatherEntrances(root),
            ...this.tabs.effects.readState(root),
            ...this.tabs.overlays.readState(root),
            portraitScale: this.state.portraitScale,
            portraitScales: remappedScales,
            speakers: this._gatherSpeakers(ids),
            visibility,
            charFx,
            charFxSettings,
            portraitNameplates,
            ...this.tabs.music.readState(root),
            flipped: Object.fromEntries(Object.entries(remappedFlipped).filter(([, value]) => value)),
            portraitImages,
            portraitNames,
            presetActors: [...root.querySelectorAll('#scene-participants .vn-token-option')]
                .map(el => el.dataset.actorId ? `actor-${el.dataset.actorId}` : el.dataset.tokenId || null).filter(Boolean),
        });
    }

    // ══════════════════════════════════════════════════════════
    // Portrait Scale Dialog
    // ══════════════════════════════════════════════════════════

    openScaleDialog() {
        if (!game.user.isGM) return;
        if (this._scaleDialog) { try { this._scaleDialog.close(); } catch {} }

        const currentPercent = Math.round(this.state.portraitScale * 100);
        const presets = [50, 75, 100, 125, 150, 200];
        const debouncedScale = debounce(val => this._actions.setPortraitScale(val / 100, false), 30);

        const dialog = new foundry.applications.api.DialogV2({
            classes: ['vn-scale-window'],
            window: { title: game.i18n.localize('vn.dialog.portraitSizeTitle'), icon: 'fas fa-expand-arrows-alt' },
            position: { width: 380, height: 'auto' },
            content: `<div class="vn-scale-dialog">
                <div class="vn-scale-header"><label>${game.i18n.localize('vn.dialog.scaleLabel')}</label><span class="vn-scale-value" id="scale-value">${currentPercent}%</span></div>
                <input type="range" id="portrait-scale-slider" name="scaleSlider" min="50" max="200" step="5" value="${currentPercent}">
                <div class="vn-scale-presets">${presets.map(v => `<button type="button" class="vn-btn vn-scale-preset ${v === currentPercent ? 'active' : ''}" data-scale="${v}">${v}%</button>`).join('')}</div>
            </div>`,
            buttons: [
                { action: 'apply', label: game.i18n.localize('vn.dialog.btnApplyForAll'), icon: 'fas fa-check', default: true,
                    callback: (_, button) => this._actions.setPortraitScale(parseInt(button.form.elements.scaleSlider.value) / 100, true) },
                { action: 'cancel', label: game.i18n.localize('vn.dialog.btnCancel'), icon: 'fas fa-times' }
            ]
        });

        dialog.addEventListener('render', () => {
            const root = dialog.element;
            const slider = root.querySelector('#portrait-scale-slider');
            const display = root.querySelector('#scale-value');

            slider?.addEventListener('input', () => {
                display.textContent = slider.value + '%';
                debouncedScale(parseInt(slider.value));
                root.querySelectorAll('.vn-scale-preset').forEach(btn =>
                    btn.classList.toggle('active', btn.dataset.scale === slider.value));
            });

            root.querySelectorAll('.vn-scale-preset').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const s = parseInt(btn.dataset.scale);
                    slider.value = s;
                    display.textContent = s + '%';
                    this._actions.setPortraitScale(s / 100, false);
                    root.querySelectorAll('.vn-scale-preset').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                });
            });
        });

        dialog.addEventListener('close', () => {
            debouncedScale.cancel();
            if (this._scaleDialog === dialog) this._scaleDialog = null;
        });
        this._scaleDialog = dialog;
        dialog.render({ force: true });
    }

    // ══════════════════════════════════════════════════════════
    // HTML Generation
    // ══════════════════════════════════════════════════════════

    _gatherEntrances(root) {
        return Object.fromEntries(['initialEntrance', 'characterEntrance'].map(key =>
            [key, VNTransitions.resolveEntrance(root.querySelector(`[name="${key}"]`)?.value)]));
    }

    _setEntrances(root, source) {
        for (const key of ['initialEntrance', 'characterEntrance']) {
            const select = root.querySelector(`[name="${key}"]`);
            if (select) select.value = VNTransitions.resolveEntrance(source[key]);
        }
    }

    _entrancesHTML(source) {
        return `<fieldset class="vn-entrances">
            <legend><i class="fas fa-person-walking-arrow-right"></i> ${game.i18n.localize('vn.entrance.title')}</legend>
            ${['initialEntrance', 'characterEntrance'].map(key => `<label class="vn-entrance-field">
                <span>${game.i18n.localize(`vn.entrance.${key}`)}</span>
                <select name="${key}" title="${game.i18n.localize(`vn.entrance.${key}Hint`)}">
                    ${VNTransitions.ENTER_TYPES.map(type => `<option value="${type}"${VNTransitions.resolveEntrance(source?.[key]) === type ? ' selected' : ''}>${game.i18n.localize(`vn.entrance.types.${type}`)}</option>`).join('')}
                </select>
            </label>`).join('')}
        </fieldset>`;
    }

    _generateContent(tokens, sceneState, presetsHTML = '', ioHTML = '', customDefaults = {}, isDefaults = false) {
        const defaults = sceneState ?? { ...SCENE_EDITOR_DEFAULTS, ...customDefaults };
        const currentBg = defaults.background || null;
        const currentParticle = defaults.particleEffect || 'none';
        const currentVisual = defaults.visualEffect || 'none';
        const currentMusicTracks = sceneMusicTracks(defaults);
        const currentSoundCues = defaults.soundCues || [];

        return `<div class="vn-scene-dialog vn-scene-dialog--tabs" data-tab="characters" data-mode="${isDefaults ? 'defaults' : sceneState ? 'edit' : 'create'}">
            ${isDefaults ? '' : `<div class="vn-edit-banner" hidden>
                <i class="fas fa-pen-to-square"></i>
                <span class="vn-edit-banner-text"></span>
                <button type="button" class="vn-btn vn-btn-sm vn-btn-accent vn-edit-banner-save"><i class="fas fa-floppy-disk"></i> ${game.i18n.localize('vn.sequence.editSave')}</button>
                <button type="button" class="vn-btn vn-btn-sm vn-edit-banner-prev" data-offset="-1" title="${game.i18n.localize('vn.sequence.savePrev')}" aria-label="${game.i18n.localize('vn.sequence.savePrev')}"><i class="fas fa-backward-step"></i></button>
                <button type="button" class="vn-btn vn-btn-sm vn-edit-banner-next" data-offset="1" title="${game.i18n.localize('vn.sequence.saveNext')}" aria-label="${game.i18n.localize('vn.sequence.saveNext')}"><i class="fas fa-forward-step"></i></button>
                <button type="button" class="vn-btn vn-btn-sm vn-edit-banner-cancel">${game.i18n.localize('vn.sequence.editCancel')}</button>
            </div>`}
            <div class="vn-tabs">
                <button type="button" class="vn-tab-btn active" data-tab="characters" title="${game.i18n.localize('vn.dialog.tabCharacters')}"><i class="fas fa-users"></i><span class="vn-tab-label">${game.i18n.localize('vn.dialog.tabCharacters')}</span></button>
                <button type="button" class="vn-tab-btn" data-tab="background" title="${game.i18n.localize('vn.dialog.tabBackground')}"><i class="fas fa-image"></i><span class="vn-tab-label">${game.i18n.localize('vn.dialog.tabBackground')}</span></button>
                <button type="button" class="vn-tab-btn" data-tab="frame" title="${game.i18n.localize('vn.frame.title')}"><i class="fas fa-film"></i><span class="vn-tab-label">${game.i18n.localize('vn.frame.title')}</span></button>
                <button type="button" class="vn-tab-btn" data-tab="effects" title="${game.i18n.localize('vn.dialog.tabEffects')}"><i class="fas fa-wand-magic-sparkles"></i><span class="vn-tab-label">${game.i18n.localize('vn.dialog.tabEffects')}</span></button>
                ${isDefaults ? '' : `<button type="button" class="vn-tab-btn" data-tab="overlays" title="${game.i18n.localize('vn.dialog.tabOverlays')}"><i class="fas fa-layer-group"></i><span class="vn-tab-label">${game.i18n.localize('vn.dialog.tabOverlays')}</span></button>`}
                <button type="button" class="vn-tab-btn" data-tab="music" title="${game.i18n.localize('vn.dialog.tabMusic')}"><i class="fas fa-music"></i><span class="vn-tab-label">${game.i18n.localize('vn.dialog.tabMusic')}</span></button>
                ${isDefaults ? '' : `<button type="button" class="vn-tab-btn" data-tab="presets" title="${game.i18n.localize('vn.dialog.tabPresets')}"><i class="fas fa-bookmark"></i><span class="vn-tab-label">${game.i18n.localize('vn.dialog.tabPresets')}</span></button>
                <button type="button" class="vn-tab-btn" data-tab="adventure-io" title="${game.i18n.localize('vn.dialog.tabAdventures')}"><i class="fas fa-boxes-stacked"></i><span class="vn-tab-label">${game.i18n.localize('vn.dialog.tabAdventures')}</span></button>
                <label class="vn-gm-only-toggle" title="${game.i18n.localize('vn.dialog.gmOnlyToggleTitle')}">
                    <input type="checkbox" id="vn-gm-only-toggle"><span class="vn-toggle-track"></span>
                    <span class="vn-gm-label"><span class="vn-private-label"><i class="fas fa-eye-slash"></i> ${game.i18n.localize('vn.dialog.gmOnlyLabel')}</span>
                    <span class="vn-public-label"><i class="fas fa-users"></i> ${game.i18n.localize('vn.dialog.publicAudience')}</span></span>
                </label>`}
            </div>
            <div class="vn-tab-panel active" data-tab="characters">
                ${this._characters.generateTab(tokens, sceneState, this._entrancesHTML(defaults))}
            </div>
            <div class="vn-tab-panel" data-tab="background">
                ${this.tabs.background.generateSelector(currentBg, { manageFolders: !isDefaults })}
            </div>
            <div class="vn-tab-panel" data-tab="frame">
                <div class="vn-frame-editor">
                    <div class="vn-frame-sample"><div class="vn-frame-screen"><div class="vn-frame-image"></div><div class="vn-frame-bars"></div></div>
                        <p>${game.i18n.localize('vn.frame.previewNote')}</p>
                    </div>
                    ${renderFrameControls(defaults)}
                </div>
            </div>
            <div class="vn-tab-panel" data-tab="effects">
                ${this.tabs.effects.generateTab(currentParticle, currentVisual, defaults)}
            </div>
            ${isDefaults ? '' : `<div class="vn-tab-panel" data-tab="overlays">
                ${this.tabs.overlays.generateTab(defaults.overlays, defaults.lights)}
            </div>`}
            <div class="vn-tab-panel" data-tab="music">
                ${this.tabs.music.generateTab(currentMusicTracks, currentSoundCues)}
            </div>
            ${isDefaults ? '' : `<div class="vn-tab-panel" data-tab="presets">${presetsHTML}</div>
            <div class="vn-tab-panel" data-tab="adventure-io">${ioHTML}</div>`}
        </div>`;
    }

}
