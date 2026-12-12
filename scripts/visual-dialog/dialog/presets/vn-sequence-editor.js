// ============================================================
// vn-sequence-editor.js — step editor for composite presets (Presets tab detail panel)
// ============================================================

import { VNSceneState } from '../../scene/vn-scene-state.js';
import { VNPresets } from '../../presets/vn-presets.js';
import { hasActors, retainInheritedStage, resolveStep } from '../../presets/vn-sequence-model.js';
import { sceneMusicTracks } from '../../media/vn-audio-utils.js';
import { VNTransitions } from '../../visual-effects/vn-transitions.js';
import { buildActorPipsHtml } from './vn-preset-card-html.js';
import { escapeHtml } from '../../../utils/text.js';
import { captionStyleHtml, refreshCaptionPreviews, readCaptionControls } from '../vn-caption-editor.js';

const loc = (key) => game.i18n.localize(key);
const fmt = (key, data) => game.i18n.format(key, data);

const stepIds = (step) => [...(step.leftIds ?? []), ...(step.centerIds ?? []), ...(step.rightIds ?? [])];

/**
 * Renders the step list inside the preset detail panel and edits it.
 * Steps are embedded copies of scene payloads: a cell is filled by dragging a preset in, by capturing the dialog form
 * or the running scene, and an existing cell is edited by loading it into the dialog form and saving the form back.
 */
export class VNSequenceEditor {
    constructor({ getHooks, refresh, renderPanel, confirm }) {
        this._getHooks = getHooks;
        this._refresh = refresh;
        this._renderPanel = renderPanel;
        this._confirm = confirm;
        this._loadedStepId = null;
        this._dropIndex = null;
        this._openSettings = new Set();
    }

    get _hooks() { return this._getHooks() ?? {}; }

    // ══════════════════════════════════════════════════════════
    // Rendering
    // ══════════════════════════════════════════════════════════

    optionsHtml(preset) {
        const options = (values, current, prefix) => values
            .map(v => `<option value="${v}"${v === current ? ' selected' : ''}>${loc(prefix + v)}</option>`).join('');
        return `<hr class="vn-panel-section-divider">
            <div class="vn-panel-section">
                <label class="vn-panel-label">${loc('vn.sequence.optionsLabel')}</label>
                <div class="vn-seqed-options">
                    <label class="vn-seqed-field vn-seqed-field--wide">
                        <span title="${loc('vn.sequence.transition')}">${loc('vn.sequence.transition')}</span>
                        <select data-seqopt="transition">${options(VNTransitions.TRANSITION_TYPES, preset.transition || 'dissolve', 'vn.sequence.transitions.')}</select>
                    </label>
                    <label class="vn-seqed-field">
                        <span title="${loc('vn.sequence.speedLabel')}">${loc('vn.sequence.speedLabel')}</span>
                        <select data-seqopt="transitionSpeed">${options(Object.keys(VNTransitions.SPEEDS), preset.transitionSpeed || 'normal', 'vn.sequence.speeds.')}</select>
                    </label>
                    <label class="vn-seqed-check vn-seqed-check--row" title="${loc('vn.sequence.preloadHint')}">
                        <input type="checkbox" data-seqopt="preload"${preset.preload === false ? '' : ' checked'}> <span>${loc('vn.sequence.preload')}</span>
                    </label>
                </div>
            </div>
            ${captionStyleHtml(preset.captionStyle)}`;
    }

    stepsHtml(preset) {
        const steps = preset.steps ?? [];
        const liveOk = !!this._hooks.getLiveState?.();
        return `<div class="vn-panel-section vn-seqed">
                <label class="vn-panel-label">${loc('vn.sequence.stepsLabel')} <span class="vn-badge">${steps.length}</span></label>
                <div class="vn-seqed-add">
                    <button type="button" class="vn-btn vn-btn-sm" data-seqed="choose"><i class="fas fa-bookmark"></i> ${loc('vn.sequence.fromPreset')}</button>
                    <button type="button" class="vn-btn vn-btn-sm vn-btn-accent" data-seqed="add-form" title="${loc('vn.sequence.addFromFormTitle')}"><i class="fas fa-plus"></i> ${loc('vn.sequence.addFromForm')}</button>
                    <button type="button" class="vn-btn vn-btn-sm" data-seqed="add-live" title="${loc(liveOk ? 'vn.sequence.addLiveTitle' : 'vn.sequence.noLiveScene')}"${liveOk ? '' : ' disabled'}><i class="fas fa-plus"></i> ${loc('vn.sequence.addLive')}</button>
                </div>
                <select class="vn-seqed-source" hidden aria-label="${loc('vn.sequence.chooseSource')}"></select>
                <div class="vn-seqed-steps">
                    ${steps.map((step, i) => this._stepHtml(step, i, resolveStep(steps, i), preset.captionStyle ?? {}, steps)).join('')}
                    <div class="vn-seqed-drop-hint"><i class="fas fa-arrow-down-long"></i> ${loc('vn.sequence.dropHint')}</div>
                </div>
            </div>`;
    }

    _titleOf(step, index) {
        return (step.title || '').trim() || this._autoTitleOf(step, index);
    }

    /** The title a step gets without a name of its own: first caption line, else the characters, else "Step N". */
    _autoTitleOf(step, index) {
        const caption = (step.caption || '').trim();
        if (caption) return caption.split('\n')[0];
        const names = stepIds(step).map(id => step.portraitNames?.[id]).filter(Boolean);
        return names.length ? names.join(', ') : fmt('vn.sequence.stepTitle', { n: index + 1 });
    }

    _metaHtml(step) {
        const count = stepIds(step).length;
        const parts = [];
        if (count) parts.push(`<span title="${loc('vn.sequence.metaCharacters')}"><i class="fas fa-users"></i> ${count}</span>`);
        if (sceneMusicTracks(step).length) parts.push(`<span title="${loc('vn.sequence.metaMusic')}"><i class="fas fa-music"></i></span>`);
        if ((step.caption || '').trim()) parts.push(`<span title="${loc('vn.sequence.metaCaption')}"><i class="fas fa-closed-captioning"></i></span>`);
        if (Number(step.autoAdvance) > 0) parts.push(`<span title="${loc('vn.sequence.metaAutoAdvance')}"><i class="fas fa-clock"></i> ${Number(step.autoAdvance)}${loc('vn.sequence.secShort')}</span>`);
        return parts.join('');
    }

    /** `shown` is the step as it is displayed (cast inherited from the previous step, if enabled); `step` is the stored one. */
    _stepHtml(step, index, shown = step, captionStyle = {}, steps = []) {
        const thumb = step.thumbnailData || (step.background && step.background !== 'none' ? step.background : null);
        const thumbHtml = thumb
            ? `<img src="${escapeHtml(thumb)}" alt="" loading="lazy" decoding="async" draggable="false">`
            : '<div class="vn-seqed-thumb-empty"><i class="fas fa-image"></i></div>';
        const pips = buildActorPipsHtml(stepIds(shown), shown.portraitImages ?? {}, shown.portraitNames ?? {}, 3);
        const btn = (action, icon, key, extra = '') =>
            `<button type="button" class="vn-btn vn-btn-xs ${extra}" data-step-action="${action}" title="${loc(key)}" aria-label="${loc(key)}"><i class="fas ${icon}"></i></button>`;
        const menuItem = (action, icon, key, extra = '') =>
            `<button type="button" class="vn-menu-item ${extra}" data-step-action="${action}"><i class="fas ${icon}"></i> ${loc(key)}</button>`;
        const open = this._openSettings.has(step.id);

        return `<div class="vn-seqed-step${step.id === this._loadedStepId ? ' --loaded' : ''}" data-step-id="${step.id}">
            <div class="vn-seqed-step-main" draggable="true">
                <span class="vn-seqed-step-n">${index + 1}</span>
                <div class="vn-seqed-thumb">${thumbHtml}${pips}</div>
                <div class="vn-seqed-step-info">
                    <div class="vn-seqed-step-title">${escapeHtml(this._titleOf(shown, index))}</div>
                    <div class="vn-seqed-step-meta">${this._metaHtml(shown)}</div>
                </div>
                <div class="vn-seqed-step-actions">
                    ${btn('play', 'fa-play', 'vn.sequence.stepPlay', 'vn-btn-accent')}
                    ${btn('load', 'fa-pen-to-square', 'vn.sequence.stepLoad')}
                    ${btn('settings', 'fa-sliders', 'vn.sequence.stepSettings')}
                    <details class="vn-menu vn-seqed-menu">
                        <summary class="vn-btn vn-btn-xs" title="${loc('vn.sequence.stepMore')}" aria-label="${loc('vn.sequence.stepMore')}"><i class="fas fa-ellipsis"></i></summary>
                        <div class="vn-menu-body">
                            ${menuItem('save', 'fa-floppy-disk', 'vn.sequence.stepSave')}
                            ${menuItem('duplicate', 'fa-clone', 'vn.sequence.stepDuplicate')}
                            ${index ? menuItem('up', 'fa-arrow-up', 'vn.sequence.moveUp') : ''}
                            ${index < steps.length - 1 ? menuItem('down', 'fa-arrow-down', 'vn.sequence.moveDown') : ''}
                            ${menuItem('delete', 'fa-trash', 'vn.sequence.stepDelete', 'vn-menu-item--danger')}
                        </div>
                    </details>
                </div>
            </div>
            <div class="vn-seqed-settings"${open ? '' : ' hidden'}>${this._settingsHtml(step, index, shown, captionStyle, steps)}</div>
        </div>`;
    }

    _settingsHtml(step, index, shown = step, captionStyle = {}, steps = []) {
        let cast = index;
        while (cast > 0 && steps[cast].inheritActors && !hasActors(steps[cast])) cast--;
        let music = index;
        while (music > 0 && steps[music].musicTracks == null && !steps[music].musicUuid) music--;
        const tracks = sceneMusicTracks(step).length > 0;
        const muted = step.musicTracks?.length === 0;
        const inherited = music < index && sceneMusicTracks(steps[music]).some(track => track.loop);
        const transitionOptions = ['', ...VNTransitions.TRANSITION_TYPES]
            .map(v => `<option value="${v}"${v === (step.transition || '') ? ' selected' : ''}>${loc(v ? `vn.sequence.transitions.${v}` : 'vn.sequence.transitionDefault')}</option>`)
            .join('');
        return `<span class="vn-seqed-status" role="status">${loc('vn.sequence.autosave')}</span>
            <label class="vn-seqed-field">
                <span>${loc('vn.sequence.stepName')}</span>
                <input type="text" maxlength="80" data-field="title" value="${escapeHtml(step.title || '')}" placeholder="${escapeHtml(this._autoTitleOf(shown, index))}" title="${loc('vn.sequence.stepNameHint')}">
            </label>
            <label class="vn-seqed-field">
                <span>${loc('vn.sequence.caption')}</span>
                <textarea rows="2" maxlength="500" data-field="caption" placeholder="${loc('vn.sequence.captionPlaceholder')}">${escapeHtml(step.caption || '')}</textarea>
            </label>
            ${captionStyleHtml(step.captionStyle, captionStyle, step.caption)}
            <div class="vn-seqed-field-row">
                <label class="vn-seqed-field">
                    <span>${loc('vn.sequence.autoAdvance')}</span>
                    <input type="number" min="0" max="3600" step="1" data-field="autoAdvance" value="${Number(step.autoAdvance) || 0}" title="${loc('vn.sequence.autoAdvanceHint')}">
                </label>
                <label class="vn-seqed-field">
                    <span>${loc('vn.sequence.transitionIn')}</span>
                    <select data-field="transition" title="${loc('vn.sequence.transitionInHint')}">${transitionOptions}</select>
                </label>
            </div>
            ${index > 0 ? hasActors(step) ? `<p class="vn-seqed-hint">${loc('vn.sequence.ownCast')}</p>` : `<label class="vn-seqed-check" title="${loc('vn.sequence.inheritActorsHint')}">
                <input type="checkbox" data-field="inheritActors"${step.inheritActors ? ' checked' : ''}> ${cast < index ? fmt('vn.sequence.inheritedCast', { n: cast + 1 }) : loc('vn.sequence.inheritActors')}
            </label>` : ''}
            <label class="vn-seqed-field">
                <span>${loc('vn.sequence.musicMode')}</span>
                <select data-field="musicMode">
                    <option value="inherit"${!tracks && !muted ? ' selected' : ''}>${inherited ? fmt('vn.sequence.inheritedMusic', { n: music + 1 }) : loc('vn.sequence.continueMusic')}</option>
                    <option value="mute"${muted ? ' selected' : ''}>${loc('vn.sequence.silence')}</option>
                    <option value="form"${tracks ? ' selected' : ''}>${tracks ? loc('vn.sequence.metaMusic') : loc('vn.sequence.ownMusic')}</option>
                </select>
            </label>`;
    }

    // ══════════════════════════════════════════════════════════
    // Listeners
    // ══════════════════════════════════════════════════════════

    attach(panel, root) {
        if (panel._seqEditorAttached) return;
        panel._seqEditorAttached = true;

        panel.addEventListener('click', (e) => this._onClick(e, panel, root));
        // The "⋯" menu of a step closes after choosing an item and on a click anywhere else
        panel.addEventListener('click', (e) => {
            panel.querySelectorAll('.vn-seqed-menu[open]').forEach(menu => {
                if (e.target.closest('.vn-menu-item') || !menu.contains(e.target)) menu.removeAttribute('open');
            });
        });
        panel.addEventListener('input', e => {
            const status = e.target.closest('.vn-seqed-settings')?.querySelector('.vn-seqed-status');
            if (status) status.textContent = loc('vn.sequence.autosave');
        });
        panel.addEventListener('change', (e) => this._onChange(e, panel, root));
        panel.addEventListener('keydown', (e) => {
            // Enter in a settings input would submit the surrounding DialogV2 form
            if (e.key === 'Enter' && e.target.matches?.('input[data-field]')) { e.preventDefault(); e.target.blur(); }
        });

        panel.addEventListener('dragstart', (e) => {
            const row = e.target.matches?.('.vn-seqed-step-main') ? e.target : null;
            const cell = row?.closest('.vn-seqed-step');
            if (!cell) return;
            e.dataTransfer.setData('text/plain', `step:${cell.dataset.stepId}`);
            e.dataTransfer.effectAllowed = 'move';
            cell.classList.add('--dragging');
        });
        panel.addEventListener('dragend', () => {
            panel.querySelectorAll('.vn-seqed-step.--dragging').forEach(el => el.classList.remove('--dragging'));
            this._clearDrop(panel);
        });
        // The whole steps section is the drop target; the insertion point comes from the pointer's Y position
        panel.addEventListener('dragover', (e) => {
            if (!e.target.closest?.('.vn-seqed')) return;
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            this._markDrop(panel.querySelector('.vn-seqed-steps'), e.clientY);
        });
        panel.addEventListener('dragleave', (e) => {
            if (!panel.querySelector('.vn-seqed')?.contains(e.relatedTarget)) this._clearDrop(panel);
        });
        panel.addEventListener('drop', (e) => this._onDrop(e, panel, root));
    }

    _markDrop(list, clientY) {
        const cells = [...list.querySelectorAll('.vn-seqed-step')];
        cells.forEach(c => c.classList.remove('--drop-before', '--drop-after'));
        list.classList.toggle('--drop-empty', !cells.length);
        let index = cells.length;
        for (let i = 0; i < cells.length; i++) {
            const rect = cells[i].getBoundingClientRect();
            if (clientY < rect.top + rect.height / 2) { index = i; break; }
        }
        this._dropIndex = index;
        if (!cells.length) return;
        if (index < cells.length) cells[index].classList.add('--drop-before');
        else cells[cells.length - 1].classList.add('--drop-after');
    }

    _clearDrop(panel) {
        this._dropIndex = null;
        panel.querySelectorAll('.vn-seqed-step').forEach(c => c.classList.remove('--drop-before', '--drop-after'));
        panel.querySelector('.vn-seqed-steps')?.classList.remove('--drop-empty');
    }

    // ══════════════════════════════════════════════════════════
    // Data helpers
    // ══════════════════════════════════════════════════════════

    async _load(panel) {
        const preset = await VNPresets.load(panel.dataset.presetId);
        return VNPresets.isSequence(preset) ? preset : null;
    }

    async _save(panel, preset, steps, field) {
        const saved = await VNPresets.setSteps(preset.id, steps, preset.steps);
        if (!saved) ui.notifications.warn(loc('vn.sequence.conflict'));
        else {
            const status = field?.closest('.vn-seqed-settings')?.querySelector('.vn-seqed-status');
            if (status) status.textContent = loc('vn.sequence.saved');
        }
        return saved;
    }

    async _commit(root, panel, preset, steps, focusId) {
        const scroller = () => panel.querySelector('.vn-panel-body');
        const top = scroller()?.scrollTop ?? 0;
        const saved = await this._save(panel, preset, steps);
        if (!saved) return;
        this._hooks.onSequenceChanged?.(saved);
        await this._refresh(root);
        const body = scroller();
        if (body) body.scrollTop = top;
        if (focusId) {
            const row = [...panel.querySelectorAll('.vn-seqed-step')].find(el => el.dataset.stepId === focusId);
            row?.scrollIntoView({ block: 'nearest' });
            row?.querySelector('[data-step-action="load"]')?.focus({ preventScroll: true });
        }
        return true;
    }

    /**
     * Writes the dialog form into steps[index]. The form has no speaker / caption / timer fields, so those are kept
     * from the old step (the speaker only if that character is still on stage).
     */
    async _writeFormToStep(root, panel, preset, steps, index) {
        const step = steps[index];
        const payload = this._hooks.gatherState(root).toPayload();
        const speakers = Object.fromEntries(VNSceneState.POSITIONS.map(pos => {
            const old = step.speakers?.[pos] ?? null;
            return [pos, old && payload[`${pos}Ids`].includes(old) ? old : null];
        }));
        const updated = await VNPresets.makeStep({
            ...payload, speakers,
            caption: step.caption, captionStyle: step.captionStyle ?? {}, autoAdvance: step.autoAdvance, transition: step.transition,
            inheritActors: step.inheritActors, title: step.title,
            thumbnailData: payload.background === step.background ? step.thumbnailData : undefined,
        });
        updated.id = step.id;
        retainInheritedStage(steps, index, updated);
        if (!updated.musicTracks?.length && step.musicTracks?.length !== 0) updated.musicTracks = null;
        steps[index] = updated;
        this._loadedStepId = updated.id;
        return this._commit(root, panel, preset, steps);
    }

    /** "Save to step" of the edit banner: the step being edited is replaced by the current form. */
    async saveFormToStep(root, edit) {
        const preset = await VNPresets.load(edit?.presetId);
        if (!VNPresets.isSequence(preset)) {
            ui.notifications.warn(loc('vn.sequence.editLost'));
            return false;
        }
        const steps = [...(preset.steps ?? [])];
        const index = steps.findIndex(step => step.id === edit.stepId);
        const panel = root.querySelector('.vn-preset-detail-panel');
        if (index < 0 || !panel) {
            ui.notifications.warn(loc('vn.sequence.editLost'));
            return false;
        }
        if (!await this._writeFormToStep(root, panel, preset, steps, index)) return false;
        return true;
    }

    // ══════════════════════════════════════════════════════════
    // Actions
    // ══════════════════════════════════════════════════════════

    async _onClick(e, panel, root) {
        const addBtn = e.target.closest('[data-seqed]');
        const stepBtn = e.target.closest('[data-step-action]');
        if (!addBtn && !stepBtn) return;
        e.preventDefault();

        const preset = await this._load(panel);
        if (!preset) return;
        const steps = [...(preset.steps ?? [])];

        if (addBtn) {
            let source;
            if (addBtn.dataset.seqed === 'choose') {
                const select = panel.querySelector('.vn-seqed-source');
                const sources = (await VNPresets.getSorted()).filter(p => !VNPresets.isSequence(p));
                select.replaceChildren(new Option(loc('vn.sequence.chooseSource'), ''), ...sources.map(p => new Option(p.name, p.id)));
                select.hidden = !select.hidden;
                if (!select.hidden) select.focus();
                return;
            }
            if (addBtn.dataset.seqed === 'add-form') {
                source = this._hooks.gatherState(root).toPayload();
            } else {
                const live = this._hooks.getLiveState?.();
                if (!live) { ui.notifications.warn(loc('vn.sequence.noLiveScene')); return; }
                source = live.toPayload();
            }
            const step = await VNPresets.makeStep(source);
            if (!step.musicTracks?.length) step.musicTracks = null;
            steps.push(step);
            await this._commit(root, panel, preset, steps, step.id);
            return;
        }

        const cell = stepBtn.closest('.vn-seqed-step');
        const index = steps.findIndex(s => s.id === cell?.dataset.stepId);
        if (index < 0) return;
        const step = steps[index];

        switch (stepBtn.dataset.stepAction) {
            case 'play':
                await this._hooks.launchScene(preset, index);
                break;
            case 'settings': {
                const box = cell.querySelector('.vn-seqed-settings');
                box.hidden = !box.hidden;
                if (box.hidden) this._openSettings.delete(step.id);
                else {
                    this._openSettings.add(step.id);
                    box.scrollIntoView({ block: 'nearest' });
                    box.querySelector('textarea')?.focus({ preventScroll: true });
                }
                break;
            }
            case 'load': {
                if (!await this._hooks.canLoadStep?.()) return;
                this._loadedStepId = step.id;
                this._hooks.beginStepEdit(root, { preset, step: resolveStep(steps, index), stepId: step.id, index });
                this._renderPanel(root, preset);
                break;
            }
            case 'save': {
                const confirmed = await this._confirm(
                    loc('vn.sequence.overwriteTitle'),
                    `<p>${fmt('vn.sequence.overwriteConfirm', { n: index + 1 })}</p>`,
                    loc('vn.dialog.btnUpdate'), 'fas fa-floppy-disk'
                );
                if (!confirmed) return;
                if (!await this._writeFormToStep(root, panel, preset, steps, index)) return;
                ui.notifications.info(fmt('vn.sequence.stepUpdated', { n: index + 1 }));
                break;
            }
            case 'up':
            case 'down': {
                const target = index + (stepBtn.dataset.stepAction === 'up' ? -1 : 1);
                if (!steps[target]) return;
                [steps[target], steps[index]] = [step, steps[target]];
                return this._commit(root, panel, preset, steps, step.id);
            }
            case 'duplicate': {
                const copy = foundry.utils.deepClone(step);
                copy.id = foundry.utils.randomID();
                steps.splice(index + 1, 0, copy);
                await this._commit(root, panel, preset, steps, copy.id);
                break;
            }
            case 'delete': {
                const confirmed = await this._confirm(
                    loc('vn.sequence.deleteTitle'),
                    `<p>${fmt('vn.sequence.deleteConfirm', { n: index + 1 })}</p>`,
                    loc('vn.dialog.btnDelete'), 'fas fa-trash'
                );
                if (!confirmed) return;
                steps.splice(index, 1);
                this._openSettings.delete(step.id);
                if (this._loadedStepId === step.id) this._loadedStepId = null;
                await this._commit(root, panel, preset, steps);
                break;
            }
        }
    }

    /** Caption / timer / transition edits are saved in place without re-rendering, so typing focus is not lost. */
    async _onChange(e, panel, root) {
        if (e.target.matches('.vn-seqed-source')) {
            const preset = await this._load(panel);
            const source = await VNPresets.load(e.target.value);
            if (!preset || !source || VNPresets.isSequence(source)) return;
            const step = await VNPresets.makeStep(source);
            return this._commit(root, panel, preset, [...preset.steps, step], step.id);
        }
        const captionControl = e.target.closest?.('[data-caption-key]');
        if (captionControl) {
            const editor = captionControl.closest('[data-caption-scope]');
            const style = readCaptionControls(editor);
            const preset = await this._load(panel);
            if (!preset) return;
            let saved;
            if (editor.dataset.captionScope === 'sequence') {
                saved = await VNPresets.setSequenceOptions(preset.id, { captionStyle: style });
            } else {
                const stepId = editor.closest('.vn-seqed-step').dataset.stepId;
                const steps = preset.steps.map(step => step.id === stepId ? { ...step, captionStyle: style } : step);
                saved = await this._save(panel, preset, steps, captionControl);
            }
            if (saved) {
                this._hooks.onSequenceChanged?.(saved);
                refreshCaptionPreviews(panel, saved);
            }
            return;
        }
        const option = e.target.closest?.('[data-seqopt]');
        if (option) {
            const value = option.type === 'checkbox' ? option.checked : option.value;
            const saved = await VNPresets.setSequenceOptions(panel.dataset.presetId, { [option.dataset.seqopt]: value });
            if (saved) this._hooks.onSequenceChanged?.(saved);
            return;
        }

        const field = e.target.closest?.('[data-field]');
        const cell = field?.closest('.vn-seqed-step');
        if (!field || !cell) return;

        const preset = await this._load(panel);
        if (!preset) return;
        const steps = [...(preset.steps ?? [])];
        const index = steps.findIndex(s => s.id === cell.dataset.stepId);
        if (index < 0) return;
        const step = { ...steps[index] };

        switch (field.dataset.field) {
            case 'title': {
                const title = field.value.replace(/\s+/g, ' ').trim().slice(0, 80);
                if (title) step.title = title;
                else delete step.title;
                field.value = title;
                break;
            }
            case 'caption':
                step.caption = field.value.replace(/\r/g, '').trim().slice(0, 500);
                break;
            case 'autoAdvance':
                step.autoAdvance = Math.min(Math.max(Math.round(Number(field.value) || 0), 0), 3600);
                field.value = step.autoAdvance;
                break;
            case 'transition':
                if (field.value && VNTransitions.TRANSITION_TYPES.includes(field.value)) step.transition = field.value;
                else delete step.transition;
                break;
            case 'musicMode': {
                const tracks = field.value === 'form' ? sceneMusicTracks(this._hooks.gatherState(root)) : [];
                if (field.value === 'form' && !tracks.length) {
                    field.value = step.musicTracks?.length === 0 ? 'mute' : 'inherit';
                    ui.notifications.warn(loc('vn.sequence.noTracks'));
                    return;
                }
                step.musicUuid = null;
                step.musicTracks = field.value === 'inherit' ? null : tracks;
                steps[index] = step;
                return this._commit(root, panel, preset, steps);
            }
            case 'inheritActors':
                // The cast shown for this step (and the ones after it) changes, so the whole list is redrawn
                if (field.checked) step.inheritActors = true;
                else delete step.inheritActors;
                steps[index] = step;
                await this._commit(root, panel, preset, steps);
                return;
            default:
                return;
        }
        steps[index] = step;
        const saved = await this._save(panel, preset, steps, field);
        if (!saved) return;
        this._hooks.onSequenceChanged?.(saved);
        const shown = resolveStep(saved.steps, index);
        cell.querySelector('.vn-seqed-step-title').textContent = this._titleOf(shown, index);
        cell.querySelector('.vn-seqed-step-meta').innerHTML = this._metaHtml(shown);
        refreshCaptionPreviews(panel, saved);
    }

    async _onDrop(e, panel, root) {
        if (!e.target.closest?.('.vn-seqed')) return;
        e.preventDefault();
        e.stopPropagation();
        const at = this._dropIndex;
        this._clearDrop(panel);

        const raw = e.dataTransfer.getData('text/plain') ?? '';
        const preset = await this._load(panel);
        if (!preset) return;
        const steps = [...(preset.steps ?? [])];
        let target = Math.min(at ?? steps.length, steps.length);

        if (raw.startsWith('preset:')) {
            const source = await VNPresets.load(raw.slice(7));
            if (!source) return;
            if (VNPresets.isSequence(source)) { ui.notifications.warn(loc('vn.sequence.nestedWarn')); return; }
            steps.splice(target, 0, await VNPresets.makeStep(source));
        } else if (raw.startsWith('step:')) {
            const from = steps.findIndex(s => s.id === raw.slice(5));
            if (from < 0) return;
            const [moved] = steps.splice(from, 1);
            if (from < target) target--;
            if (from === target) return;
            steps.splice(target, 0, moved);
        } else {
            return;
        }
        await this._commit(root, panel, preset, steps, steps[target]?.id);
    }
}
