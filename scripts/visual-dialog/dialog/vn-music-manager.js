// ============================================================
// vn-music-manager.js — вкладка "Музыка": автозапуск и звуковые реплики
// ============================================================

import { promptDialog } from '../../utils/dialog.js';
import { volumePercent, volumeFromPercent, parsePlaylistUuid, sceneMusicTracks } from '../media/vn-audio-utils.js';
import { escapeHtml } from '../../utils/text.js';

const loc = (key) => game.i18n.localize(key);

export class VNMusicManager {
    applyState(root, state) {
        const list = root.querySelector('#vn-music-list');
        if (list) list.innerHTML = sceneMusicTracks(state).map(track => this._buildTrackHtml(track)).join('');
        this.applyCues(root, state.soundCues || []);
    }

    readState(root) {
        return {
            musicTracks: Array.from(root.querySelectorAll('#vn-music-list .vn-music-selected'), row => ({
                uuid: row.dataset.uuid,
                loop: row.querySelector('select').value === 'loop',
                volume: Number(row.dataset.volume),
                ...(row.dataset.muted === 'true' ? { muted: true } : {}),
            })),
            soundCues: this.gatherCues(root),
        };
    }

    _resolveSoundFromUuid(uuid) {
        return parsePlaylistUuid(uuid)?.sound ?? null;
    }

    _pickButton(target) {
        return `<button type="button" class="vn-btn vn-btn-xs vn-music-pick" data-target="${target}"><i class="fas fa-list-music"></i> ${loc('vn.dialog.pickFromPlaylist')}</button>`;
    }

    /** Searchable window with every playlist track: the alternative to dragging a track in from the sidebar. */
    _pickSound() {
        const playlists = [...game.playlists].filter(pl => pl.sounds.size)
            .sort((a, b) => a.name.localeCompare(b.name));
        if (!playlists.length) { ui.notifications.warn(loc('vn.dialog.pickSoundNoPlaylists')); return Promise.resolve(null); }

        const total = playlists.reduce((n, pl) => n + pl.sounds.size, 0);
        const groups = playlists.map(pl => {
            const sounds = [...pl.sounds].sort((a, b) => a.name.localeCompare(b.name));
            return `<section class="vn-pick-group" data-hay="${escapeHtml(pl.name.toLowerCase())}">
                <header class="vn-pick-group-hdr"><i class="fas fa-list-music"></i><span>${escapeHtml(pl.name)}</span><span class="vn-badge">${sounds.length}</span></header>
                ${sounds.map(s => `<button type="button" class="vn-pick-item" title="${escapeHtml(s.name)}" data-uuid="${escapeHtml(s.uuid)}" data-hay="${escapeHtml(s.name.toLowerCase())}"><i class="fas fa-music"></i><span>${escapeHtml(s.name)}</span></button>`).join('')}
            </section>`;
        }).join('');

        const picked = new Set();
        return promptDialog({
            window: { title: loc('vn.dialog.pickSoundTitle') },
            classes: ['vn-confirm-dialog', 'vn-pick-dialog'],
            position: { width: 680 },
            content: `<div class="vn-pick-sound">
                <div class="vn-pick-search">
                    <i class="fas fa-magnifying-glass"></i>
                    <input type="text" class="vn-pick-search-input" placeholder="${loc('vn.dialog.pickSoundSearch')}" autocomplete="off" spellcheck="false">
                    <span class="vn-pick-count">${total}</span>
                </div>
                <div class="vn-pick-list">${groups}<div class="vn-pick-empty" hidden>${loc('vn.dialog.nothingFound')}</div></div>
            </div>`,
            buttons: [
                { action: 'select', label: loc('vn.dialog.pickSoundConfirm'), icon: 'fas fa-check', default: false },
                { action: 'cancel', label: loc('vn.dialog.btnCancel'), icon: 'fas fa-times' },
            ],
        }, {
            onSubmit: action => action === 'select' ? [...picked] : null,
            onRender: dlg => {
                const el = dlg.element;
                const input = el.querySelector('.vn-pick-search-input');
                const list = el.querySelector('.vn-pick-list');
                const okBtn = el.querySelector('button[data-action="select"]');
                const countEl = el.querySelector('.vn-pick-count');
                okBtn.disabled = true;

                const select = (item, toggle = false) => {
                    if (!item) return;
                    const id = item.dataset.uuid;
                    if (toggle && picked.has(id)) picked.delete(id);
                    else picked.add(id);
                    item.classList.toggle('selected', picked.has(id));
                    item.setAttribute('aria-pressed', String(picked.has(id)));
                    okBtn.disabled = !picked.size;
                    countEl.textContent = loc('vn.dialog.pickCount') + ' ' + picked.size;
                    item.scrollIntoView({ block: 'nearest' });
                };
                const visibleItems = () => [...list.querySelectorAll('.vn-pick-item:not([hidden])')];

                const filter = () => {
                    const q = input.value.trim().toLowerCase();
                    let shown = 0;
                    list.querySelectorAll('.vn-pick-group').forEach(group => {
                        const groupHit = !q || group.dataset.hay.includes(q);
                        let any = 0;
                        group.querySelectorAll('.vn-pick-item').forEach(item => {
                            const hit = groupHit || item.dataset.hay.includes(q);
                            item.hidden = !hit;
                            if (hit) any++;
                        });
                        group.hidden = !any;
                        shown += any;
                    });
                    list.querySelector('.vn-pick-empty').hidden = shown > 0;
                    list.querySelector('.focused')?.classList.remove('focused');
                    countEl.textContent = picked.size ? loc('vn.dialog.pickCount') + ' ' + picked.size : q ? `${shown} / ${total}` : total;
                };

                input.addEventListener('input', filter);
                input.addEventListener('keydown', (ev) => {
                    if (ev.key === 'Enter') {
                        ev.preventDefault();
                        const focused = list.querySelector('.focused:not([hidden])');
                        if (focused || !picked.size) select(focused ?? visibleItems()[0]);
                        if (picked.size) okBtn.click();
                    } else if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
                        ev.preventDefault();
                        const items = visibleItems();
                        if (!items.length) return;
                        const i = items.indexOf(list.querySelector('.vn-pick-item.focused'));
                        const next = ev.key === 'ArrowDown' ? Math.min(i + 1, items.length - 1) : Math.max(i - 1, 0);
                        list.querySelector('.focused')?.classList.remove('focused');
                        items[next].classList.add('focused');
                        items[next].scrollIntoView({ block: 'nearest' });
                    }
                });
                list.addEventListener('click', (ev) => {
                    const item = ev.target.closest('.vn-pick-item');
                    list.querySelector('.focused')?.classList.remove('focused');
                    if (item && ev.detail < 2) select(item, true);
                });
                list.addEventListener('dblclick', (ev) => {
                    if (ev.target.closest('.vn-pick-item')) okBtn.click();
                });
                input.focus();
            },
        });
    }

    _addCue(root, uuid) {
        const sound = this._resolveSoundFromUuid(uuid);
        const list = root.querySelector('#vn-cue-list');
        if (!sound || !list) return;
        const temp = document.createElement('div');
        temp.innerHTML = this._buildCueItemHtml({ id: foundry.utils.randomID(), uuid, label: `${sound.parent.name} — ${sound.name}` });
        list.append(temp.firstElementChild);
    }

    generateTab(musicTracks, soundCues = []) {
        const cuesHtml = soundCues.map(c => this._buildCueItemHtml(c)).join('');
        return `<div class="vn-music-tab"><div class="vn-music-grid">
            ${this._generateMusicSection(musicTracks)}
            <div class="vn-cues-section">
                <div class="vn-music-head">
                    <div class="vn-music-label"><i class="fas fa-play-circle"></i> ${game.i18n.localize('vn.dialog.soundCuesLabel')}</div>
                    <p class="vn-cues-hint">${game.i18n.localize('vn.dialog.soundCuesHint')}</p>
                </div>
                <div class="vn-cue-drop-zone" id="vn-cue-drop">
                    <i class="fas fa-plus-circle vn-drop-icon"></i>
                    <strong class="vn-drop-title">${game.i18n.localize('vn.dialog.cuesEmptyTitle')}</strong>
                    <span class="vn-drop-text">${game.i18n.localize('vn.dialog.dragTracksFromPlaylist')}</span>
                    ${this._pickButton('cue')}
                </div>
                <div class="vn-cue-list" id="vn-cue-list">${cuesHtml}</div>
            </div>
        </div></div>`;
    }

    _buildCueItemHtml(cue) {
        const sound = this._resolveSoundFromUuid(cue.uuid);
        const source = sound
            ? `<span class="vn-cue-source" title="${escapeHtml(`${sound.parent?.name ?? ''} — ${sound.name}`)}"><i class="fas fa-music"></i>${escapeHtml(sound.name)}</span>`
            : `<span class="vn-cue-source vn-cue-missing"><i class="fas fa-triangle-exclamation"></i>${game.i18n.localize('vn.dialog.cueMissing')}</span>`;
        return `<div class="vn-cue-item" data-cue-id="${cue.id}" data-cue-uuid="${escapeHtml(cue.uuid)}">
            <span class="vn-cue-index" aria-hidden="true"></span>
            <input type="text" class="vn-cue-label-input" value="${escapeHtml(cue.label || '')}" placeholder="${game.i18n.localize('vn.dialog.cueLabelPlaceholder')}">
            ${source}
            <button type="button" class="vn-music-clear vn-cue-delete" title="${game.i18n.localize('vn.dialog.btnDelete')}"><i class="fas fa-times"></i></button>
        </div>`;
    }

    _generateMusicSection(tracks) {
        return `<div class="vn-music-section">
            <div class="vn-music-head">
                <div class="vn-music-label"><i class="fas fa-music"></i> ${game.i18n.localize('vn.dialog.musicLabel')}</div>
                <p class="vn-cues-hint">${game.i18n.localize('vn.dialog.musicHint')}</p>
            </div>
            <div class="vn-music-drop-zone" id="vn-music-drop">
                <i class="fas fa-music vn-drop-icon"></i>
                <span class="vn-drop-text">${game.i18n.localize('vn.dialog.dragTracksFromPlaylist')}</span>
                ${this._pickButton('music')}
            </div>
            <div class="vn-music-list" id="vn-music-list">${tracks.map(track => this._buildTrackHtml(track)).join('')}</div>
        </div>`;
    }

    _buildTrackHtml({ uuid, loop, volume, muted = false }) {
        const sound = this._resolveSoundFromUuid(uuid);
        const name = sound ? `${sound.parent.name} — ${sound.name}` : loc('vn.dialog.cueMissing');
        const level = volume ?? sound?.volume ?? 1;
        const percent = volumePercent(level);
        return `<div class="vn-music-selected" data-volume="${level}" data-muted="${muted}" data-uuid="${escapeHtml(uuid)}">
            ${muted ? `<button type="button" class="vn-music-clear vn-resume" title="${loc('vn.dialog.resumeLayer')}"><i class="fas fa-volume-xmark"></i></button>` : ''}
            <span class="vn-music-name" title="${escapeHtml(name)}">${escapeHtml(name)}</span>
            <input type="range" min="0" max="100" value="${percent}" title="${loc('vn.dialog.layerVolume')}" aria-label="${loc('vn.dialog.layerVolume')}"><output>${percent}%</output>
            <select aria-label="${loc('vn.dialog.musicPlayback')}" class="vn-music-mode">
                <option value="loop"${loop ? ' selected' : ''}>${loc('vn.dialog.musicLoop')}</option>
                <option value="once"${loop ? '' : ' selected'}>${loc('vn.dialog.musicOnce')}</option>
            </select>
            <button type="button" class="vn-music-clear vn-music-delete" title="${loc('vn.dialog.clearMusic')}" aria-label="${loc('vn.dialog.clearMusic')}"><i class="fas fa-times"></i></button>
        </div>`;
    }

    gatherCues(root) {
        return Array.from(root.querySelectorAll('#vn-cue-list .vn-cue-item')).map(el => ({
            id: el.dataset.cueId || foundry.utils.randomID(),
            uuid: el.dataset.cueUuid,
            label: el.querySelector('.vn-cue-label-input')?.value?.trim() || '',
        })).filter(c => c.uuid);
    }

    applyCues(root, cues) {
        const list = root.querySelector('#vn-cue-list');
        if (!list) return;
        list.innerHTML = cues.map(c => this._buildCueItemHtml(c)).join('');
    }

    _addTrack(root, uuid) {
        const list = root.querySelector('#vn-music-list');
        if (!list || !this._resolveSoundFromUuid(uuid)) return;
        if (Array.from(list.children).some(row => row.dataset.uuid === uuid)) return;
        list.insertAdjacentHTML('beforeend', this._buildTrackHtml({ uuid, loop: true }));
    }

    attachListeners(root) {
        if (!root || root._vnMusicDelegated) return;
        root._vnMusicDelegated = true;
        root.addEventListener('input', e => {
            const row = e.target.closest('.vn-music-selected');
            if (!row) return;
            if (e.target.matches('select')) row.querySelector('.vn-resume')?.click();
            if (e.target.matches('input[type=range]')) {
                row.dataset.volume = volumeFromPercent(e.target.valueAsNumber);
                row.querySelector('output').textContent = e.target.value + '%';
            }
        });

        const targets = [['#vn-music-drop', uuid => this._addTrack(root, uuid)], ['#vn-cue-drop', uuid => this._addCue(root, uuid)]];
        for (const [selector, add] of targets) {
            const dropZone = root.querySelector(selector);
            if (!dropZone) continue;
            dropZone.addEventListener('dragover', (e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'copy';
                dropZone.classList.add('drag-over');
            });
            dropZone.addEventListener('dragleave', (e) => {
                if (!dropZone.contains(e.relatedTarget)) dropZone.classList.remove('drag-over');
            });
            dropZone.addEventListener('drop', (e) => {
                e.preventDefault();
                dropZone.classList.remove('drag-over');
                try {
                    const data = JSON.parse(e.dataTransfer.getData('text/plain'));
                    if (data.type === 'PlaylistSound' && data.uuid) add(data.uuid);
                } catch {}
            });
        }

        root.addEventListener('click', async (e) => {
            const resume = e.target.closest('.vn-resume');
            if (resume) {
                resume.parentElement.dataset.muted = 'false';
                resume.remove();
                return;
            }
            if (e.target.closest('.vn-music-delete')) e.target.closest('.vn-music-selected')?.remove();
            const pick = e.target.closest('.vn-music-pick');
            if (!pick) return;
            e.preventDefault();
            for (const uuid of await this._pickSound() ?? []) {
                if (pick.dataset.target === 'music') this._addTrack(root, uuid);
                else this._addCue(root, uuid);
            }
        });

        root.querySelector('#vn-cue-list')?.addEventListener('click', (e) => {
            if (e.target.closest('.vn-cue-delete')) e.target.closest('.vn-cue-item')?.remove();
        });
    }
}
