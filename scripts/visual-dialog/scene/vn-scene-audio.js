// Scene music playback, paused-track restoration and the GM sound-cue toolbar.
import { parsePlaylistUuid, SceneVoice, sceneMusicTracks, trackVolume, volumeFromPercent, volumePercent } from '../media/vn-audio-utils.js';
import { escapeHtml } from '../../utils/text.js';
import { VNOverlayPickers } from '../overlay/vn-overlay-pickers.js';

const loc = key => game.i18n.localize(key);
const time = seconds => Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');

export class VNSceneAudio {
    constructor(scene) {
        this._scene = scene;
        this._playing = new Map();
        this._draftMusic = new Map();
        this._draftCues = new Map();
        this._monitor = new Map();
        this._cues = new Map();
        this._once = new Set();
        this._pausedSounds = null; // null until the first scene track pauses other sounds
        this._playback = Promise.resolve();
        this._playbackRevision = 0;
        this._pickers = new VNOverlayPickers();
        this._namespace = null;
    }

    get music() { return this._scene._gmOnly ? this._draftMusic : this._playing; }
    get cues() { return this._scene._gmOnly ? this._draftCues : this._cues; }

    // Keep monitoring the public timeline until the GM takes local control.
    _voice(uuid, cue = false) {
        const shared = (cue ? this._cues : this._playing).get(uuid);
        if (!this._scene._gmOnly) return shared;
        return (cue ? this._draftCues : this._draftMusic).get(uuid)
            ?? (this._monitor.get(shared)?.hidden ? undefined : shared);
    }

    _override(uuid, cue, level) {
        const shared = (cue ? this._cues : this._playing).get(uuid);
        const saved = this._monitor.get(shared);
        if (!shared || saved?.hidden) return;
        this._monitor.set(shared, { level: saved?.level ?? shared.level, hidden: level === undefined });
        shared.setVolume(level ?? 0);
    }

    clearDraft() {
        for (const map of [this._draftMusic, this._draftCues]) {
            for (const voice of map.values()) voice.stop();
            map.clear();
        }
        for (const [voice, saved] of this._monitor) voice.setVolume(saved.level);
        this._monitor.clear();
    }

    get currentMusicUuid() { return [...this._playing.values()].find(voice => voice.track.loop)?.track.uuid ?? null; }

    start(uuid) {
        if (uuid) return this.transition([{ uuid, loop: true }]);
    }

    stop(resumePaused = false) {
        this.silence();
        return this._schedule([], { resumePaused });
    }

    transition(tracks, { replayOnce = false } = {}) {
        if (typeof tracks === 'string') tracks = [{ uuid: tracks, loop: true }];
        return this._schedule(tracks ?? [], { resumePaused: true, replayOnce });
    }

    // Socket recipients render locally. Only the controlling GM writes playlist documents.
    observe(tracks, { restore = false, replayOnce = false } = {}) {
        ++this._playbackRevision;
        if (restore && game.user.isGM && tracks.some(t => t.loop && !t.muted) && !this._pausedSounds) {
            try {
                const paused = JSON.parse(sessionStorage.getItem(this._pauseKey()));
                if (Array.isArray(paused)) this._pausedSounds = paused;
            } catch { /* Session storage may be unavailable. */ }
        }
        this._render(tracks, { restore, replayOnce });
    }

    _set(map, track, playing) {
        const { uuid } = track;
        map.get(uuid)?.stop();
        map.delete(uuid);
        if (playing) {
            const voice = new SceneVoice();
            map.set(uuid, voice);
            voice.play(track, () => {
                if (map.get(uuid) !== voice) return;
                this._monitor.delete(voice);
                map.delete(uuid);
                this.updatePanel();
            });
        }
        this.updatePanel();
    }

    _render(tracks, { replayOnce, restore } = {}) {
        for (const uuid of this._playing.keys()) {
            if (!tracks.some(t => t.uuid === uuid && !t.muted)) this._set(this._playing, { uuid }, false);
        }
        this.syncCues(replayOnce);
        this._renderTracks(tracks, replayOnce, restore);
        this.updatePanel();
    }

    syncCues(replayOnce = false, cues = this._cues) {
        for (const uuid of cues.keys()) {
            if (replayOnce || !this._scene.state.soundCues?.some(c => c.uuid === uuid)) this._set(cues, { uuid }, false);
        }
    }

    _renderTracks(tracks, replayOnce, restore) {
        for (const track of tracks) {
            const old = this._playing.get(track.uuid);
            if (track.muted) continue;
            if (old && old.track.volume !== track.volume) {
                old.setVolume(trackVolume(track));
                old.track = { ...old.track, volume: track.volume };
            }
            if (!track.loop && (restore || (!replayOnce && this._once.has(track.uuid)))) continue;
            if (track.loop && old?.track.loop) continue;
            this._set(this._playing, track, true);
        }
        this._once = new Set(tracks.filter(t => !t.loop).map(t => t.uuid));
    }

    silence() {
        ++this._playbackRevision;
        for (const voice of [...this._playing.values(), ...this._cues.values()]) voice.stop();
        this._playing.clear();
        this._cues.clear();
        this._once.clear();
    }

    _schedule(tracks, options) {
        const revision = ++this._playbackRevision;
        const snapshot = structuredClone(tracks);
        this._playback = this._playback.then(() => {
            if (revision !== this._playbackRevision) return;
            return this._applyTracks(snapshot, options);
        }).catch(error => console.error('[VN] Failed to update scene audio:', error));
        return this._playback;
    }

    async _updateSound(sound, update) {
        try {
            if (update.playing) {
                // Use Foundry's playlist update path so clients with locked audio can sync after their first gesture.
                await sound.parent.update({ playing: true, sounds: [{ _id: sound.id, ...update }] });
            } else await sound.update(update);
            return true;
        } catch (error) {
            console.error('[VN] Failed to update playlist sound:', sound.id, error);
            return false;
        }
    }

    _pauseKey() {
        return `player-queue.audio.${game.world?.id}.${game.user.id}`;
    }

    _savePaused() {
        try {
            if (this._pausedSounds?.length) sessionStorage.setItem(this._pauseKey(), JSON.stringify(this._pausedSounds));
            else sessionStorage.removeItem(this._pauseKey());
        } catch { /* In-memory restoration still works. */ }
    }

    async _applyTracks(tracks, { resumePaused, replayOnce }) {
        const loops = tracks.some(t => t.loop && !t.muted && parsePlaylistUuid(t.uuid)?.sound.path);
        this._render(tracks, { replayOnce });
        if (loops && this._pausedSounds === null) {
            this._pausedSounds = [];
            for (const playlist of game.playlists.contents) {
                for (const sound of playlist.sounds.contents) {
                    const uuid = `Playlist.${playlist.id}.PlaylistSound.${sound.id}`;
                    if (!sound.playing) continue;
                    const pausedTime = sound.sound?.currentTime ?? sound.pausedTime ?? null;
                    if (await this._updateSound(sound, { playing: false, pausedTime })) {
                        this._pausedSounds.push({ uuid, pausedTime });
                        this._savePaused();
                    }
                }
            }
        }

        if (resumePaused && !loops && this._pausedSounds) {
            const remaining = [];
            for (const entry of this._pausedSounds) {
                const sound = parsePlaylistUuid(entry.uuid)?.sound;
                // Respect playlist edits made manually during the scene.
                if (!sound || sound.playing || sound.pausedTime !== entry.pausedTime) continue;
                if (!await this._updateSound(sound, { playing: true, pausedTime: entry.pausedTime })) remaining.push(entry);
            }
            this._pausedSounds = remaining.length ? remaining : null;
            this._savePaused();
        }
    }

    _musicRow(track) {
        const uuid = escapeHtml(track.uuid);
        const voice = this._voice(track.uuid);
        const playing = voice && !voice.paused;
        const name = escapeHtml(parsePlaylistUuid(track.uuid)?.sound.name || loc('vn.dialog.cueMissing'));
        const action = loc(playing ? 'vn.sounds.pause' : voice ? 'vn.sounds.resume' : 'vn.sounds.play');
        const volume = volumePercent(voice?.level ?? trackVolume(track));
        return `<div class="vn-live-track" data-uuid="${uuid}">
            <div class="vn-live-title"><span title="${name}">${name}</span><small>${loc(track.loop ? 'vn.dialog.musicLoop' : 'vn.dialog.musicOnce')}</small></div>
            <div class="vn-live-controls">
                <button type="button" class="vn-sound-item${playing ? ' playing' : ''}" data-cue="false" data-uuid="${uuid}" title="${action}" aria-label="${action}">
                    <i class="fas ${playing ? 'fa-pause' : 'fa-play'}"></i></button>
                <button type="button" class="vn-track-stop" title="${loc('vn.sounds.stop')}" aria-label="${loc('vn.sounds.stop')}"${voice ? '' : ' disabled'}><i class="fas fa-stop"></i></button>
                <input class="vn-track-seek" type="range" min="0" max="1" value="0" step="any" disabled aria-label="${loc('vn.sounds.seek')}">
                <output>0:00 / –:–</output>
            </div>
            <label class="vn-live-volume" title="${loc('vn.dialog.layerVolume')}"><i class="fas fa-volume-low"></i>
                <input type="range" min="0" max="100" value="${volume}" data-uuid="${uuid}" aria-label="${loc('vn.dialog.layerVolume')}"><output>${volume}%</output>
            </label>
        </div>`;
    }

    _items() {
        const { state } = this._scene;
        const music = sceneMusicTracks(state).map(track => this._musicRow(track)).join('');
        const cues = (state.soundCues ?? []).map(track => {
            const playing = !!this._voice(track.uuid, true);
            const label = escapeHtml(track.label || parsePlaylistUuid(track.uuid)?.sound.name || loc('vn.dialog.cueMissing'));
            return `<button type="button" class="vn-sound-item${playing ? ' playing' : ''}" data-cue="true" data-uuid="${escapeHtml(track.uuid)}" title="${label}" aria-pressed="${playing}">
                <i class="fas ${playing ? 'fa-stop-circle' : 'fa-play-circle'}"></i><span>${label}</span></button>`;
        }).join('');
        if (!music && !cues) return '';
        const heading = (icon, label) => `<div class="vn-sounds-picker-header"><i class="fas ${icon}"></i> ${loc(label)}</div>`;
        return (this._scene._gmOnly ? `<div class="vn-live-private">${loc('vn.sounds.private')}</div>` : '')
            + (music ? `<section>${heading('fa-music', 'vn.sounds.music')}${music}</section>` : '')
            + (cues ? `<section>${heading('fa-volume-up', 'vn.sounds.cues')}${cues}</section>` : '');
    }

    buildToolbarHTML() {
        const items = this._items();
        return `<div class="vn-sounds-wrap"${!items ? ' hidden' : ''}>
            <button type="button" class="vn-toolbar-btn vn-sounds-btn" title="${loc('vn.sounds.buttonTitle')}"><i class="fas fa-volume-up"></i></button>
            <div class="vn-sounds-picker" hidden><div class="vn-sounds-list">${items}</div></div>
        </div>`;
    }

    _progress(picker) {
        for (const row of picker.querySelectorAll('.vn-live-track')) {
            const voice = this._voice(row.dataset.uuid);
            const seek = row.querySelector('.vn-track-seek');
            if (seek.dataset.scrubbing) continue;
            const duration = voice?.duration ?? 0;
            const position = voice?.position ?? 0;
            seek.disabled = !duration;
            seek.max = duration || 1;
            seek.value = position;
            seek.nextElementSibling.textContent = time(position) + ' / ' + (duration ? time(duration) : '–:–');
        }
    }

    updatePanel() {
        const wrap = this._scene.$overlay?.[0]?.querySelector('.vn-sounds-wrap');
        if (!wrap) return;
        const items = this._items();
        wrap.hidden = !items;
        const picker = wrap.querySelector('.vn-sounds-picker');
        if (!items) picker.hidden = true;
        wrap.querySelector('.vn-sounds-list').innerHTML = items;
        if (!picker.hidden) this._progress(picker);
    }

    transport({ uuid, offset, paused }, local = false) {
        const { state, _gmOnly } = this._scene;
        if (!state.isActive || (local ? !game.user.isGM : _gmOnly)) return;
        const track = sceneMusicTracks(state).find(t => t.uuid === uuid);
        if (!track) return;
        if (!this.music.has(uuid)) {
            if (!this._voice(uuid) && (paused || track.muted)) return;
            if (_gmOnly) this._override(uuid, false);
            this._set(this.music, track, true);
        }
        const pending = this.music.get(uuid)?.transport(offset, paused);
        if (local && !_gmOnly) this._scene.emitSocketEvent('sceneTransport', { uuid, offset, paused });
        this.updatePanel();
        return pending;
    }

    _monitorVolume(uuid, level) {
        const voice = this.music.get(uuid);
        if (voice) voice.setVolume(level);
        else if (this._scene._gmOnly) this._override(uuid, false, level);
    }

    volume(uuid, level, local = false) {
        const { state } = this._scene;
        if (!state.isActive || (local ? !game.user.isGM : this._scene._gmOnly)) return;
        const tracks = sceneMusicTracks(state);
        if (!tracks.some(track => track.uuid === uuid)) return;
        state.musicTracks = tracks.map(track => track.uuid === uuid ? { ...track, volume: level } : track);
        const voice = this.music.get(uuid);
        if (voice) voice.track = { ...voice.track, volume: level };
        this._monitorVolume(uuid, level);
        if (local) {
            if (!this._scene._gmOnly) this._scene.emitSocketEvent('sceneVolume', { uuid, level });
            this._scene._changes.persist();
        } else this.updatePanel();
    }

    playCue(uuid) { this.toggle(uuid, true); }

    toggle(uuid, cue) {
        if (!game.user.isGM) return;
        const playing = !this._voice(uuid, cue);
        this.control({ uuid, cue, playing }, true);
        if (!this._scene._gmOnly) this._scene.emitSocketEvent('sceneAudio', { uuid, cue, playing });
    }

    control({ uuid, cue, playing }, local = false) {
        const state = this._scene.state;
        if (!state.isActive || (local ? !game.user.isGM : this._scene._gmOnly)) return;
        const tracks = sceneMusicTracks(state);
        const track = (cue ? state.soundCues : tracks)?.find(t => t.uuid === uuid);
        if (!track) return;
        if (this._scene._gmOnly) {
            this._override(uuid, cue);
            this._set(cue ? this.cues : this.music, { ...track, loop: !cue && track.loop }, playing);
        } else if (!cue && track.loop) {
            state.musicTracks = tracks.map(t => t === track ? { ...t, muted: !playing } : t);
            if (local) {
                this.transition(state.musicTracks);
                this._scene._changes.persist();
            } else this.observe(state.musicTracks);
        } else this._set(cue ? this._cues : this._playing, { ...track, loop: false }, playing);
    }

    attachListeners(namespace) {
        this.detachListeners();
        const ns = this._namespace = namespace + 'Audio';
        $(document).on(`click${ns}`, '.vn-sounds-btn', (e) => {
            e.stopPropagation();
            const wrap = e.currentTarget.closest('.vn-sounds-wrap');
            const picker = wrap?.querySelector('.vn-sounds-picker');
            if (!picker) return;
            clearInterval(this._timer);
            this._pickers.toggle(wrap, picker, 'sounds', () => {
                this.updatePanel();
                this._timer = setInterval(() => {
                    if (picker.hidden || !picker.isConnected) clearInterval(this._timer);
                    else this._progress(picker);
                }, 250);
            });
        });

        $(document).on(`input${ns} change${ns}`, '.vn-live-volume input', e => {
            const input = e.currentTarget;
            const uuid = input.dataset.uuid;
            input.nextElementSibling.textContent = input.value + '%';
            const volume = volumeFromPercent(input.valueAsNumber);
            if (e.type === 'input') this._monitorVolume(uuid, volume);
            else this.volume(uuid, volume, true);
        });
        $(document).on(`click${ns}`, '.vn-sound-item', (e) => {
            const { uuid, cue } = e.currentTarget.dataset;
            const voice = cue === 'false' && this._voice(uuid);
            if (voice) this.transport({ uuid, offset: voice.position, paused: !voice.paused }, true);
            else this.toggle(uuid, cue === 'true');
        });
        $(document).on(`click${ns}`, '.vn-track-stop', e => {
            const { uuid } = e.currentTarget.closest('.vn-live-track').dataset;
            if (this._voice(uuid)) this.toggle(uuid, false);
        });
        $(document).on(`input${ns} change${ns}`, '.vn-track-seek', e => {
            const seek = e.currentTarget;
            const { uuid } = seek.closest('.vn-live-track').dataset;
            const voice = this._voice(uuid);
            if (!voice?.duration) return;
            const offset = seek.valueAsNumber;
            if (e.type === 'input') {
                seek.dataset.scrubbing = 'true';
                seek.nextElementSibling.textContent = time(offset) + ' / ' + time(voice.duration);
            } else {
                delete seek.dataset.scrubbing;
                this.transport({ uuid, offset, paused: voice.paused }, true);
            }
        });
    }

    detachListeners() {
        clearInterval(this._timer);
        if (this._namespace) $(document).off(this._namespace);
        this._namespace = null;
        this._pickers.clear();
    }
}
