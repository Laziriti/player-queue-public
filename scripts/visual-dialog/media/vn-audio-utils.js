export function sceneMusicTracks(scene) {
    return scene.musicTracks ?? (scene.musicUuid ? [{ uuid: scene.musicUuid, loop: true }] : []);
}

export function normalizeMusicTracks(tracks) {
    const seen = new Set();
    return tracks.filter(({ uuid }) => uuid && !seen.has(uuid) && seen.add(uuid)).map(({ uuid, loop, volume, muted }) => ({
        uuid, loop, ...(Number.isFinite(volume) ? { volume: Math.max(0, Math.min(1, volume)) } : {}),
        ...(muted === true ? { muted } : {}),
    }));
}

export function parsePlaylistUuid(uuid) {
    try {
        const parts = uuid.split('.');
        if (parts.length !== 4 || parts[0] !== 'Playlist' || parts[2] !== 'PlaylistSound') return null;
        const playlist = game.playlists.get(parts[1]);
        const sound = playlist?.sounds.get(parts[3]) ?? null;
        return sound ? { playlist, sound } : null;
    } catch { return null; }
}

// Foundry stores gain and displays a curved slider. Use the same conversion as PlaylistSound.
export function volumePercent(level) {
    return Math.round((globalThis.foundry?.audio?.AudioHelper?.volumeToInput?.(level) ?? level) * 100);
}

export function volumeFromPercent(percent) {
    return globalThis.foundry?.audio?.AudioHelper?.inputToVolume?.(percent / 100) ?? percent / 100;
}

export function trackVolume(track) {
    return track.volume ?? parsePlaylistUuid(track.uuid)?.sound.volume ?? 1;
}

// Each layer owns a separate Foundry Sound, even when two layers reference the same file.
export class SceneVoice {
    paused = false;
    offset = 0;

    get duration() {
        const duration = this.sound?.duration;
        return Number.isFinite(duration) && duration > 0 ? duration : 0;
    }

    get position() {
        if (this.paused || !this.sound?.playing) return this.offset;
        return this.sound.element?.currentTime ?? this.sound.currentTime ?? this.offset;
    }

    async play(track, ended) {
        this.track = track;
        this.ended = ended;
        const { uuid } = track;
        const { sound, playlist } = parsePlaylistUuid(uuid) ?? {};
        if (!sound?.path) {
            if (game.user.isGM) globalThis.ui?.notifications?.warn(game.i18n.localize('vn.sounds.trackNotFound'));
            return ended();
        }
        this.level = track.volume ?? sound.volume ?? 1;
        try {
            const audio = game.audio;
            const channel = sound.channel || playlist.channel || 'music';
            if (audio.locked) await audio.unlock;
            if (this.cancelled) return;
            const voice = this.sound = audio.create({
                src: sound.path, context: audio[channel] ?? audio.music, singleton: false,
            });
            voice.addEventListener('end', ended, { once: true });
            await voice.load();
            if (this.cancelled) return;
            if (voice.failed) throw new Error('Foundry could not load this sound');
            this.ready = true;
            this.pending = this._applyPosition();
            await this.pending;
        } catch (error) {
            if (!this.cancelled) console.warn('[VN] Audio unavailable', uuid, error);
            ended();
        }
    }

    // A seek during loading changes the pending start. Serialize subsequent commands on this Sound.
    transport(offset, paused) {
        this.offset = offset;
        this.paused = paused;
        if (!this.ready || this.cancelled) return;
        this.pending = this.pending.then(() => this._applyPosition()).catch(error => {
            if (!this.cancelled) console.warn('[VN] Playback command failed', error);
            this.stop();
            this.ended();
        });
        return this.pending;
    }

    async _applyPosition() {
        if (this.cancelled) return;
        const offset = this.duration ? Math.min(this.offset, Math.max(0, this.duration - .01)) : this.offset;
        // A streamed element can only be bound to one MediaElementAudioSourceNode.
        // Keep Foundry’s pipeline attached while controlling its existing media element.
        const media = this.sound.element;
        if (media && this.sound.playing) {
            if (this.paused) media.pause();
            media.currentTime = offset;
            if (!this.paused && media.paused) await media.play();
            return;
        }
        if (this.sound.playing) this.sound.pause();
        if (this.paused) return;
        // Foundry v14 adds pausedTime to the supplied offset. We send absolute positions.
        if (Number.isFinite(this.sound.pausedTime)) this.sound.pausedTime = undefined;
        await this.sound.play({ loop: this.track.loop, volume: this.level, offset });
        if (this.cancelled) await this.sound.stop();
    }

    setVolume(level) {
        this.level = level;
        if (this.sound?.playing) this.sound.volume = level;
    }

    stop() {
        this.cancelled = true;
        if (this.sound) this.sound.stop().catch(error => console.warn('[VN] Audio stop', error));
    }
}
