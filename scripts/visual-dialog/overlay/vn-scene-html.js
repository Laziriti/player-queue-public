// ============================================================
// vn-scene-html.js — HTML generation for VisualNovelScene
// ============================================================

import { QueueBridge } from '../scene/vn-queue-bridge.js';
import { VNSceneState } from '../scene/vn-scene-state.js';
import { renderLiveParticleSettings } from '../effect-controls/vn-particle-effect-settings-ui.js';
import { renderEffectTiles, effectButtonIcon, effectPickerLabel } from '../effect-controls/vn-effect-picker.js';
import { portraitEffectButton } from '../effect-controls/vn-portrait-effect-picker.js';
import { VNCharFx } from '../visual-effects/character-fx/vn-character-fx.js';
import { renderVisualSettings } from '../effect-controls/vn-visual-settings-ui.js';
import { FALLBACK_AVATAR } from '../scene/vn-id-utils.js';
import { escapeHtml } from '../../utils/text.js';
import { renderFrameControls } from '../scene/vn-frame-controls.js';
import { renderFrameLayers } from '../scene/vn-scene-frame.js';
import { overlayLayerHTML } from './vn-overlays.js';

const esc = escapeHtml;

class VNSceneHTML {
    constructor(scene, rowConfig) {
        this._scene = scene;
        this._rowConfig = rowConfig;
    }

    // ──────────────────────────────────────────────────────────
    // Row layout
    // ──────────────────────────────────────────────────────────

    computeRowLayout(count, position) {
        const cfg = this._rowConfig[position];
        if (!cfg?.enabled || count <= cfg.maxPerRow || cfg.maxRows <= 1) {
            return { rows: [count], useMultiRow: false };
        }

        const numRows = Math.min(cfg.maxRows, Math.ceil(count / cfg.maxPerRow));
        const rows = new Array(numRows).fill(0);
        let remaining = count;

        for (let r = numRows - 1; r >= 0; r--) {
            if (r === 0) { rows[r] = remaining; }
            else { const perRow = Math.ceil(remaining / (r + 1)); rows[r] = perRow; remaining -= perRow; }
        }
        return { rows, useMultiRow: rows.length > 1 };
    }

    sideCharacters(tokens, position, queueData, layout) {
        const { rows, useMultiRow } = layout || this.computeRowLayout(tokens.length, position);
        if (!useMultiRow || tokens.length <= 1) {
            return tokens.map(t => this.character(t, queueData)).join('');
        }

        let html = '', idx = 0;
        const totalRows = rows.length;
        for (let r = 0; r < totalRows; r++) {
            const rowTokens = tokens.slice(idx, idx + rows[r]);
            idx += rows[r];
            const isFront = r === totalRows - 1;
            let rowClass = 'vn-row';
            if (isFront) rowClass += ' vn-front-row';
            else if (totalRows === 2) rowClass += ' vn-back-row';
            else rowClass += ` vn-back-row vn-row-depth-${totalRows - 1 - r}`;
            const rowType = isFront ? 'front' : 'back';
            html += `<div class="${rowClass}" data-depth="${r}">${rowTokens.map(t => this.character(t, queueData, rowType)).join('')}</div>`;
        }
        return html;
    }

    // ──────────────────────────────────────────────────────────
    // Character
    // ──────────────────────────────────────────────────────────

    character(token, queueData, row = null) {
        const state = this._scene.state;
        const tokenId = token.id || `actor-${token.actor.id}`;
        const imgSrc = token.actor.img || token.document?.texture?.src || FALLBACK_AVATAR;
        const pd = QueueBridge.resolveActorPriority(token.actor, queueData);
        const priorityClass = pd ? `queue-priority-${pd.priority}` : '';
        const rowClass = row ? `vn-row-${row}` : '';
        const visibility = state.visibility?.[tokenId] ?? 'visible';
        const hiddenClass = visibility === 'hidden' ? 'vn-character-hidden'
                          : visibility === 'name-hidden' ? 'vn-character-name-hidden' : '';
        const displayName = (visibility !== 'visible') ? '???' : token.name;

        // Inline transform vars so element starts at correct values — prevents transition flash on insertion
        const charScale = state.portraitScales[tokenId];
        const flipX = state.flipped[tokenId] ? '-1' : '1';
        const charStyle = (pd ? `--queue-color: ${pd.color};` : '')
            + (charScale !== undefined ? `--char-scale: ${charScale};` : '')
            + `--flip-x: ${flipX};`;
        // VNScenePortraits keeps accessible names and titles in sync with visibility after render.
        const known = visibility === 'visible';
        const imgHTML = `<img class="vn-character-img" src="${esc(imgSrc)}" alt="${known ? esc(token.name) : ''}" loading="lazy" style="--flip-x: ${flipX}">`;
        const removeLabel = game.user.isGM ? esc(game.i18n.localize('vn.portraitExit.button')) : '';

        return `<div class="vn-character ${priorityClass} ${rowClass} ${hiddenClass}" data-token-id="${esc(tokenId)}" data-actor-id="${esc(token.actor.id)}" data-name="${esc(token.name)}"${known ? ` title="${esc(token.name)}"` : ''} style="${charStyle}">
            <div class="vn-speaking-indicator"><span></span><span></span><span></span></div>
            ${VNCharFx.wrapHTML(imgHTML)}
            <div class="vn-character-nameplate"><span class="vn-nameplate-text">${esc(displayName)}</span></div>
            <div class="vn-character-glow"></div>${this.queueMark(pd?.priority)}
            ${game.user.isGM ? portraitEffectButton('vn-portrait-control vn-portrait-fx', state.charFx[tokenId]) : ''}
            ${removeLabel ? `<button type="button" class="vn-portrait-control vn-portrait-remove" aria-haspopup="dialog" title="${removeLabel}" aria-label="${removeLabel}"><i class="fas fa-person-walking-arrow-right" aria-hidden="true"></i></button>` : ''}</div>`;
    }

    /** Exclamation badge (request0..2.webp) over the portrait of a character whose player is in the queue. */
    queueMark(priority) {
        if (priority == null) return '';
        return `<img class="vn-queue-mark" data-priority="${priority}" src="${QueueBridge.getPriorityIcon(priority)}" alt="" draggable="false">`;
    }

    // ──────────────────────────────────────────────────────────
    // Queue display
    // ──────────────────────────────────────────────────────────

    queueDisplay(queueData) {
        const isGM = game.user.isGM;
        // Players always get the panel (with the hand button) so they can raise a hand when the queue is empty
        if (!QueueBridge.queueInScene || (!queueData?.length && isGM)) return '';
        const hand = isGM ? '' : this.handControl(queueData);
        return `<div class="vn-queue-container">
            <div class="vn-queue-title"><i class="fas fa-users"></i> ${game.i18n.localize('vn.queue.title')}</div>
            <div class="vn-queue-items">${queueData.map((player, i) => {
            const pd = QueueBridge.getPriorityData(player.priority);
            const hint = isGM ? `&#10;${game.i18n.localize('vn.queue.itemHint')}` : '';
            return `<div class="vn-queue-item${isGM ? ' gm-clickable' : ''}" title="${esc(player.name)} — ${game.i18n.localize(pd.name)}${hint}" data-user-id="${esc(player.id)}" style="border-color: ${pd.color};">
                    <img class="vn-queue-portrait" src="${esc(player.avatar)}" alt="${esc(player.name)}" onerror="this.onerror=null;this.src='${FALLBACK_AVATAR}'" loading="lazy" draggable="false">
                    <img class="vn-queue-flag" src="${QueueBridge.getPriorityIcon(player.priority)}" alt="" draggable="false">
                    <span class="vn-queue-number">${i + 1}</span></div>`;
        }).join('')}</div>${hand}</div>`;
    }

    /** Player's hand button; when open (`scene._handPickerOpen`) it unfolds the three priorities (+ "lower hand" if raised). */
    handControl(queueData) {
        const loc = (key) => game.i18n.localize(key);
        const mine = queueData.find(p => p.id === game.user.id);
        const open = !!this._scene._handPickerOpen;
        const label = loc(mine ? 'vn.queue.raisedHand' : 'vn.queue.raiseHand');

        const titleKeys = ['Low', 'Medium', 'High'];
        const picker = open ? `<div class="vn-queue-picker" role="group" aria-label="${loc('playerQueue.dialog.yourPriority')}">
            ${titleKeys.map((suffix, priority) => {
                const active = mine?.priority === priority;
                const title = loc(`playerQueue.dialog.${mine ? 'changeTitle' : 'joinTitle'}${suffix}`);
                return `<button type="button" class="vn-queue-pick${active ? ' active' : ''}" data-priority="${priority}"
                    style="--c: ${QueueBridge.getPriorityData(priority).color};" title="${title}" aria-label="${title}" aria-pressed="${active}">
                    <img src="${QueueBridge.getPriorityIcon(priority)}" alt="" draggable="false"></button>`;
            }).join('')}
            ${mine ? `<button type="button" class="vn-queue-lower" title="${loc('vn.queue.lowerHand')}" aria-label="${loc('vn.queue.lowerHand')}"><i class="fas fa-xmark"></i></button>` : ''}
        </div>` : '';

        return `<div class="vn-queue-hand-wrap${open ? ' open' : ''}">
            <button type="button" class="vn-queue-hand${mine ? ' raised' : ''}" title="${label}" aria-label="${label}"
                aria-haspopup="true" aria-expanded="${open}"><i class="fas fa-hand"></i></button>${picker}</div>`;
    }

    // ──────────────────────────────────────────────────────────
    // Full scene skeleton
    // ──────────────────────────────────────────────────────────

    scene(tokens) {
        const state = this._scene.state;
        const qd = QueueBridge.getQueue();
        const isGM = game.user.isGM;
        const loc = key => game.i18n.localize(key);

        const sides = VNSceneState.POSITIONS.map(side => {
            const t = tokens[side] || [];
            const layout = this.computeRowLayout(t.length, side);
            return `<div class="vn-side vn-${side}-side ${t.length ? '' : 'empty'} ${layout.useMultiRow ? 'vn-multi-row' : ''}">${this.sideCharacters(t, side, qd, layout)}</div>`;
        }).join('');

        const sizeButtons = isGM ? `
            <button type="button" class="vn-size-button" id="decrease-size" title="${game.i18n.localize('vn.toolbar.sizeDecrease')}"><i class="fas fa-minus"></i></button>
            <button type="button" class="vn-size-button vn-size-reset" id="reset-size" title="${game.i18n.localize('vn.toolbar.sizeReset')}">${Math.round(state.portraitScale * 100)}%</button>
            <button type="button" class="vn-size-button" id="increase-size" title="${game.i18n.localize('vn.toolbar.sizeIncrease')}"><i class="fas fa-plus"></i></button>
            <button type="button" class="vn-size-button" id="size-dialog" title="${game.i18n.localize('vn.toolbar.sizeSettings')}"><i class="fas fa-sliders-h"></i></button>
        ` : '';

        const mkHint = (key, detail) => `<div class="vn-help-hint"><kbd class="vn-help-key">${key}</kbd><span>${loc(detail)}</span></div>`;
        const helpHints = isGM
            ? mkHint(loc('vn.help.k_click'), 'vn.help.d_click')
            + mkHint(loc('vn.help.k_ctrlClick'), 'vn.help.d_ctrlClick')
            + mkHint(loc('vn.help.k_shiftClick'), 'vn.help.d_shiftClick')
            + mkHint(loc('vn.help.k_midClick'), 'vn.help.d_midClick')
            + mkHint(loc('vn.help.k_rightClick'), 'vn.help.d_rightClick')
            + mkHint(loc('vn.help.k_altWheel'), 'vn.help.d_altWheel')
            : mkHint(loc('vn.help.k_close'), 'vn.help.d_close')
            + mkHint(loc('vn.help.k_chat'), 'vn.help.d_chat');
        const overlayHelp = isGM ? `<section class="vn-help-section vn-help-overlays" aria-labelledby="vn-help-overlays-title">
            <div class="vn-help-popup-title" id="vn-help-overlays-title">${loc('vn.help.overlays.title')}</div>
            <p class="vn-help-note"><i class="fas fa-layer-group" aria-hidden="true"></i> ${loc('vn.help.overlays.enable')}</p>
            ${mkHint(loc('vn.help.overlays.shiftWheel'), 'vn.help.overlays.scale')}
            ${mkHint(loc('vn.help.k_altWheel'), 'vn.help.overlays.rotate')}
            ${mkHint('V', 'vn.help.overlays.visibility')}
            ${mkHint('Delete', 'vn.help.overlays.remove')}
        </section>` : '';

        const controls = `<div class="vn-size-controls" data-private-label="${loc('vn.dialog.gmOnlyLabel')}">${sizeButtons}<div class="vn-help-wrap">
            <button type="button" class="vn-size-button" title="${game.i18n.localize('vn.help.btnTitle')}"><i class="fas fa-question"></i></button>
            <div class="vn-help-popup">
                <div class="vn-help-popup-title">${loc(isGM ? 'vn.help.titleGM' : 'vn.help.titlePlayer')}</div>
                ${helpHints}
                ${overlayHelp}
            </div>
        </div></div>`;

        const particleEffect = state.particleEffect || 'particles';
        const [particleType] = particleEffect.split(':');
        const visualEffect = state.visualEffect || 'none';
        const [visualType] = visualEffect.split(':');

        const particlePickerItems = renderEffectTiles('particle', particleEffect);
        const visualPickerItems = renderEffectTiles('visual', visualEffect);

        const btn = (cls, icon, title) => `<button type="button" class="vn-toolbar-btn ${cls}" title="${title}"><i class="fas ${icon}"></i></button>`;

        const frameSettings = `<div class="vn-atmo-wrap vn-frame-wrap">
                    ${btn('vn-frame-btn', 'fa-film', loc('vn.frame.title'))}
                    <div class="vn-atmosphere-picker vn-frame-picker" hidden>
                        <div class="vn-atmosphere-picker-header"><i class="fas fa-film"></i> ${loc('vn.frame.title')}</div>
                        ${renderFrameControls(state)}
                    </div>
                </div>`;

        const picker = (axis, button, icon, heading, items, settingsHeading, settings) => `
                <div class="vn-atmo-wrap vn-atmo-settings-wrap">
                    ${button}
                    <div class="vn-atmosphere-picker vn-${axis}-picker vn-atmo-settings-picker" hidden>
                        <div class="vn-atmo-settings-columns">
                            <div class="vn-atmo-settings-list">
                                <div class="vn-atmosphere-picker-header"><i class="fas ${icon}"></i> ${loc(heading)} <span class="vn-effects-current" data-axis="${axis}">${esc(effectPickerLabel(axis, axis === 'particle' ? particleEffect : visualEffect))}</span></div>
                                <div class="vn-atmosphere-picker-grid">${items}</div>
                            </div>
                            <div class="vn-atmo-settings-panel">
                                <div class="vn-atmosphere-picker-header"><i class="fas fa-sliders"></i> ${loc(settingsHeading)}</div>
                                ${settings}
                            </div>
                        </div>
                    </div>
                </div>`;

        const toolbar = isGM
            ? `<div class="vn-toolbar">
                ${btn('vn-settings-button', 'fa-cog', game.i18n.localize('vn.toolbar.settings'))}
                ${picker('particle', btn('vn-particle-cycle-btn' + (particleType === 'none' ? '' : ' active'), effectButtonIcon('particle', particleType),
                    game.i18n.format('vn.atmosphere.particleButtonTitle', { effect: effectPickerLabel('particle', particleEffect) })),
                    'fa-star', 'vn.atmosphere.particlesHeader', particlePickerItems, 'vn.bg.particleSettings',
                    renderLiveParticleSettings(state))}
                ${picker('visual', btn('vn-visual-cycle-btn' + (visualType === 'none' ? '' : ' active'), effectButtonIcon('visual', visualType),
                    game.i18n.format('vn.atmosphere.visualButtonTitle', { effect: effectPickerLabel('visual', visualEffect) })),
                    'fa-wand-sparkles', 'vn.atmosphere.visualHeader', visualPickerItems, 'vn.bg.visualSettings', renderVisualSettings(state, { scope: 'live' }))}
                ${frameSettings}
                ${btn('vn-frame-shake-now', 'fa-wave-square', loc('vn.frame.shakeNow'))}
                ${btn('vn-overlays-edit-button', 'fa-layer-group', loc('vn.toolbar.editOverlays'))}
                ${this._scene._generateSoundsWrapHTML()}
                ${btn('vn-minimize-all-button', 'fa-window-minimize', game.i18n.localize('vn.toolbar.minimizeAll'))}
                ${btn('vn-minimize-self-button', 'fa-eye-slash', game.i18n.localize('vn.toolbar.minimizeSelf'))}
                ${btn('vn-epicrolls-button', 'fa-dice-d20', game.i18n.localize('vn.toolbar.epicRolls'))}
                <button type="button" class="vn-toolbar-btn vn-broadcast-button" title="${game.i18n.localize('vn.toolbar.broadcast')}" style="display:none"><i class="fas fa-broadcast-tower"></i></button>
                ${btn('vn-chat-button', 'fa-comments', game.i18n.localize('vn.toolbar.showChat'))}
                ${btn('vn-close-button', 'fa-times', game.i18n.localize('vn.toolbar.closeScene'))}
            </div>`
            : `<div class="vn-toolbar">
                ${btn('vn-chat-button', 'fa-comments', game.i18n.localize('vn.toolbar.showChat'))}
                ${btn('vn-close-button', 'fa-times', game.i18n.localize('vn.toolbar.closePlayer'))}
            </div>`;

        const maxBar = isGM ? `<div class="vn-maximized-actions">
            <button type="button" class="vn-toolbar-btn vn-maximize-all-button" title="${game.i18n.localize('vn.toolbar.maximizeAll')}"><i class="fas fa-window-maximize"></i></button>
            <button type="button" class="vn-toolbar-btn vn-maximize-self-button" title="${game.i18n.localize('vn.toolbar.maximizeSelf')}"><i class="fas fa-eye"></i></button>
        </div>` : '';

        const look = this._scene.inactiveLook ?? {};
        const overlayClasses = [
            this._scene.liteMode && 'vn-lite', look.dim === false && 'vn-no-dim', look.blur === false && 'vn-no-blur',
            state.vignette === false && 'vn-no-vignette', state.groundFog === false && 'vn-no-fog',
            state.particlesLayer === 'front' && 'vn-particles-fg',
        ].filter(Boolean).join(' ');
        return `<div id="vn-scene-overlay"${overlayClasses ? ` class="${overlayClasses}"` : ''}>
            ${renderFrameLayers()}<div class="vn-background-overlay"></div>
            <div class="vn-fx-tint"></div><div class="vn-fx-rays"></div><div class="vn-fx-edges"></div><div class="vn-fx-scan"></div><div class="vn-fx-flash"></div>
            <div class="vn-vignette"></div><div class="vn-ambient-light"></div><div class="vn-particles"></div><div class="vn-particles vn-particles-upper"></div><div class="vn-ground-fog"></div>
            <div class="vn-fx-bloom"></div>${overlayLayerHTML('back')}
            ${controls}
            <div class="vn-queue-display">${this.queueDisplay(qd)}</div>
            ${sides}${overlayLayerHTML('front')}<div class="vn-caption" hidden><div class="vn-caption-text"></div></div><div class="vn-fx-grain"></div>${toolbar}
            <div class="vn-maximized-bar"><span class="vn-scene-title"><i class="fas fa-theater-masks"></i> ${game.i18n.localize('vn.scene.title')}</span>${maxBar}</div>
            <div class="vn-chat-panel" hidden>
                <div class="vn-chat-panel-header"><i class="fas fa-comments"></i> ${game.i18n.localize('vn.chat.header')}</div>
            </div>
        </div>`;
    }
}

export { VNSceneHTML };
