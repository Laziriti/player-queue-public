// ============================================================
// visual-novel-scene.js — v4.0 (refactored core)
// ============================================================

import { VNSceneState } from './scene/vn-scene-state.js';
import { VNPresets } from './presets/vn-presets.js';
import { VNFolders } from './presets/vn-folders.js';
import { PARTICLE_LAYERS, PARTICLE_DEPTHS, isScenePayload, isParticleSettingsPatch, isVisualSettingsPatch, isFrameSettingsPatch,
    isSupportedParticleEffect, isSupportedVisualEffect, SCALE_LIMITS, SCENE_FIELDS, resolveVisualAngle } from './scene/vn-scene-contract.js';
import { VNAtmosphere } from './visual-effects/atmosphere/index.js';
import { normalizeParticleEffect } from './visual-effects/atmosphere/config/particle-types.js';
import { normalizeVisualEffect } from './visual-effects/atmosphere/config/visual-types.js';
import { QueueBridge } from './scene/vn-queue-bridge.js';
import { VNTransitions } from './visual-effects/vn-transitions.js';
import { PORTRAIT_EXITS } from './visual-effects/vn-transition-config.js';
import { CHAR_FX } from './visual-effects/character-fx/config.js';
import { normalizePortraitSettings } from './visual-effects/character-fx/portrait-effect-settings.js';
import { openPortraitEffectPicker } from './effect-controls/vn-portrait-effect-picker.js';
import { VNDialogBuilder } from './dialog/vn-dialog-builder.js';
import { VNSocketHandler } from './scene/vn-socket-handler.js';
import { stripDupSuffix, parseActorId } from './scene/vn-id-utils.js';
import { VNSceneLayout, applySceneLayoutPayload, particleSettingsChanges } from './scene/vn-scene-layout.js';
import { VNSceneAudio } from './scene/vn-scene-audio.js';
import { VNSceneEffectsUI } from './overlay/vn-scene-effects-ui.js';
import { VNChatPanel } from './overlay/vn-chat-panel.js';
import { VNSceneHTML } from './overlay/vn-scene-html.js';
import { VNSequence } from './scene/vn-sequence.js';
import { resolveStep, musicForStep } from './presets/vn-sequence-model.js';
import { normalizeMusicTracks, sceneMusicTracks } from './media/vn-audio-utils.js';
import { withPresetDefaults } from './scene/vn-scene-preferences.js';
import { applyCaptionStyle, resolveCaptionStyle } from './overlay/vn-caption.js';
import { applyOverlays } from './overlay/vn-overlays.js';
import { VNOverlayLiveEditor } from './overlay/vn-overlay-live-editor.js';
import { VNPresetLink } from './overlay/vn-preset-link.js';
import { VNPreloader } from './media/vn-preload.js';
import { fitNameplates } from './overlay/vn-nameplate.js';
import { NAMEPLATE_PREFERENCES_CHANGED } from './scene/vn-nameplate-preferences.js';
import { VNScenePortraits } from './overlay/vn-scene-portraits.js';
import { VNMinimizedOverlay } from './overlay/vn-minimized-overlay.js';
import { VNSceneLifetime } from './scene/vn-scene-lifetime.js';
import { VNSceneChanges, SCENE_SOURCE } from './scene/vn-scene-changes.js';
import { VNSceneBackground } from './scene/vn-scene-background.js';
import { applySceneFrame, shakeSceneFrame } from './scene/vn-scene-frame.js';
import { debounce } from '../utils/timing.js';
import { clamp } from '../utils/math.js';
import { promptDialog } from '../utils/dialog.js';

const UNKNOWN_NAME = 'vn.actor.unknown';

class VisualNovelScene {
    static ID = 'player-queue';
    static NS = '.vnScene';
    static MINIMIZED_POS_KEY = 'player-queue-vn-minimized-pos';

    static ROW_CONFIG = {
        left:   { enabled: true, maxPerRow: 3, maxRows: 3 },
        center: { enabled: true, maxPerRow: 3, maxRows: 3 },
        right:  { enabled: true, maxPerRow: 3, maxRows: 3 }
    };

    static DEFAULTS = {
        PORTRAIT_SCALE: SCENE_FIELDS.portraitScale.value,
        SCALE_LIMITS: { ...SCALE_LIMITS, STEP: 0.1 },
        ANIMATION_DELAY: 100,
    };

    static SEL = {
        OVERLAY: '#vn-scene-overlay',
        CHARACTER: '.vn-character',
        QUEUE_ITEM: '.vn-queue-item.gm-clickable',
        QUEUE_HAND: '.vn-queue-hand',
    };

    constructor() {
        this.state = new VNSceneState();
        this.favoriteActors = [];
        this._$overlay = null;
        this._creating = false;
        this._atmosphere = new VNAtmosphere();
        this._background = new VNSceneBackground();
        this._portraits = new VNScenePortraits(this.state, () => this.$overlay[0]);
        this._minimizedOverlay = new VNMinimizedOverlay(VisualNovelScene.MINIMIZED_POS_KEY);
        this._dialogBuilder = new VNDialogBuilder({
            getState: () => this.state,
            actions: {
                createScene: payload => this.createScene(payload),
                updateSceneLayout: payload => this.updateSceneLayout(payload),
                launchPreset: (preset, options) => this.launchPreset(preset, options),
                isPrivate: () => this._gmOnly,
                bindPreset: preset => this.bindPreset(preset),
                syncSequence: preset => this._sequence.syncPreset(preset),
                syncPresetActors: ids => { if (this.state.isActive) this.state.presetActors = [...ids]; },
                setPortraitScale: (value, source) => this.setPortraitScale(value, source),
            },
            favorites: {
                list: () => this.favoriteActors,
                load: () => this.loadFavoriteActors(),
                add: id => this.addToFavorites(id),
                remove: id => this.removeFromFavorites(id),
            },
        });
        this._socketHandler = null; // initialized after socket is ready
        this._audio = new VNSceneAudio(this);
        this._effectsUI = new VNSceneEffectsUI(this);
        this._overlayEditor = new VNOverlayLiveEditor(this);
        this._gmOnly = false;      // true = scene hidden from players until "broadcast"
        this._closing = false;

        this._chatPanel = new VNChatPanel(() => this.$overlay);
        this._sequence = new VNSequence(this);
        this._presetLink = new VNPresetLink(this);
        this._html = new VNSceneHTML(this, VisualNovelScene.ROW_CONFIG);
        this._layout = new VNSceneLayout({
            state: this.state, getOverlay: () => this.$overlay, html: this._html,
            resolveTokens: (...args) => VisualNovelScene.resolveTokens(...args),
            atmosphere: this._atmosphere, background: this._background, effectsUI: this._effectsUI,
            applyFrame: () => this._applyFrame(),
            applyVignette: () => this._applyVignetteUI(false),
            particleLook: () => this._particleLook(), applyLayerUI: () => this._applyParticlesLayerUI(),
            applyCharFx: () => this._portraits.applyEffects(),
            settlePortraits: speakers => {
                this._portraits.applyTransforms();
                this._portraits.applyAllVisibility();
                this._portraits.applyEffects();
                this._portraits.applyNameplates();
                this._restoreSpeakers(speakers);
            },
            applyCaption: () => this._applyCaption(),
            applyOverlays: fade => this._applyOverlays(fade),
        });
        this._changes = new VNSceneChanges(this);
        this._persistStateDebounced = () => this._changes.persist(true, { defer: true });
        this._persistStateDebounced.cancel = () => this._changes.cancelPending();
    }

    // ══════════════════════════════════════════════════════════
    // Init
    // ══════════════════════════════════════════════════════════

    async initialize() {
        this._registerSettings();
        VNPresets.register();
        VNFolders.register();
        this._nameplatePreferencesHook ??= Hooks.on(NAMEPLATE_PREFERENCES_CHANGED, () => this._portraits.applyNameplates());
        await this.loadFavoriteActors();
    }

    initSocket(socket) {
        this._socketHandler = new VNSocketHandler(this, socket);
    }

    _registerSettings() {
        for (const [key, type, def] of [['activeScene', Object, {}], ['privateActiveScene', Object, {}], ['favoriteActors', Array, []]]) {
            try {
                game.settings.register(VisualNovelScene.ID, key, {
                    name: key, scope: key === VNSceneChanges.PRIVATE_KEY ? 'client' : 'world', config: false, type, default: def
                });
            } catch { /* already registered */ }
        }
    }

    // ══════════════════════════════════════════════════════════
    // Utilities
    // ══════════════════════════════════════════════════════════

    static clamp = clamp;
    static debounce(fn, ms = 50) { return debounce(fn, ms); }

    _cancelSceneWork() {
        this._portraitExitPrompt?.abort();
        this._portraitExitPrompt = null;
        const overlay = this._sceneLifetime?.overlay;
        this._sceneLifetime?.dispose();
        overlay?.querySelectorAll('.vn-character').forEach(el => { el.style.visibility = ''; });
        this._sceneLifetime = null;
        this._persistStateDebounced.cancel();
        this._cancelScaleEmits();
    }

    _cancelScaleEmits() {
        for (const slot of Object.values(this._scaleEmit ?? {})) clearTimeout(slot.timer);
        this._scaleEmit = {};
    }

    _finishClosing(lifetime = this._closingLifetime) {
        if (!lifetime) return;
        lifetime.dispose();
        VNTransitions.releaseVideos(lifetime.overlay);
        lifetime.overlay?.remove();
        this._atmosphere.destroyFor(lifetime.overlay);
        if (this._closingLifetime === lifetime) {
            this._closingLifetime = null;
            this._closing = false;
        }
    }
    static _sidePosition($el) {
        const $side = $el.closest('.vn-side');
        if ($side.hasClass('vn-left-side')) return 'left';
        if ($side.hasClass('vn-center-side')) return 'center';
        if ($side.hasClass('vn-right-side')) return 'right';
        return null;
    }

    get $overlay() {
        if (!this._$overlay?.length || !document.contains(this._$overlay[0])) {
            this._$overlay = $(VisualNovelScene.SEL.OVERLAY);
        }
        return this._$overlay;
    }

    _invalidateOverlayCache() { this._$overlay = null; }

    /** `keepAtmosphere`: the scene is closing and its effects must stay until the overlay has faded out with them. */
    _cleanupListeners({ keepAtmosphere = false } = {}) {
        $(document).off(VisualNovelScene.NS);
        this._overlayEditor.reset();
        this._minimizedOverlay.detach();
        if (this._wheelListener) {
            document.removeEventListener('wheel', this._wheelListener);
            this._wheelListener = null;
        }
        this._effectsUI.detachListeners();
        this._audio.detachListeners();
        if (!keepAtmosphere) this._atmosphere.destroy();
    }

    // ══════════════════════════════════════════════════════════
    // Socket (delegated)
    // ══════════════════════════════════════════════════════════

    emitSocketEvent(action, payload, source = true) {
        return this._changes.emit(action, payload, source);
    }

    handleSocketEvent(data, senderId) {
        this._socketHandler?.handle(data, senderId);
    }

    setParallaxOptions(opts) {
        this._atmosphere._parallax.setOptions(opts);
    }

    setCameraEnabled(enabled) {
        this._atmosphere?._camera?.setEnabled(enabled && !this.liteMode);
        this._reapplyCameraDof();
    }

    _reapplyCameraDof() {
        const overlay = this.$overlay?.[0];
        if (!overlay) return;
        const hasSpeaker = Object.values(this.state.speakers).some(Boolean);
        const cameraOn = game.settings.get(VisualNovelScene.ID, 'cameraEnabled');
        const dofOn = game.settings.get(VisualNovelScene.ID, 'cameraDoF');
        overlay.classList.toggle('vn-camera-dof', hasSpeaker && cameraOn && dofOn && !this.liteMode);
    }

    /** Client setting `liteMode`: this client draws no particles / visual effects / parallax / camera and drops heavy CSS filters. */
    get liteMode() {
        try { return !!game.settings.get(VisualNovelScene.ID, 'liteMode'); }
        catch { return false; }
    }

    /** World settings `dimInactive` / `blurInactive`: false = inactive characters are not darkened / not blurred (the GM's choice, same on every client). */
    get inactiveLook() {
        const on = key => { try { return game.settings.get(VisualNovelScene.ID, key) !== false; } catch { return true; } };
        return { dim: on('dimInactive'), blur: on('blurInactive') };
    }

    applyInactiveLook() {
        const overlay = this.$overlay?.[0];
        if (!overlay) return;
        const { dim, blur } = this.inactiveLook;
        overlay.classList.toggle('vn-no-dim', !dim);
        overlay.classList.toggle('vn-no-blur', !blur);
    }

    /** Applies a changed `liteMode` to a scene that is already open on this client. */
    applyLiteMode() {
        const overlay = this.$overlay?.[0];
        if (!overlay) return;
        overlay.classList.toggle('vn-lite', this.liteMode);
        this._reinitAtmosphere();
        this._reapplyCameraDof();
        // destroy() resets the camera target; point it at the current speaker again
        this._atmosphere.onSpeakerChange(overlay.querySelector('.vn-character.active'));
    }

    /**
     * Applies changed effect filters (client settings `fxDisabled` / `particleIntensityMax`, edited in the "effectFilters"
     * settings menu) to a scene that is already open on this client: background and particle effects are rebuilt,
     * portrait effects are re-evaluated.
     */
    applyEffectFilters() {
        const overlay = this.$overlay?.[0];
        if (!overlay) return;
        this._reinitAtmosphere();
        this._portraits.applyEffects();
        this._reapplyCameraDof();
        this._atmosphere.onSpeakerChange(overlay.querySelector('.vn-character.active'));
    }

    // ══════════════════════════════════════════════════════════
    // Token Resolution
    // ══════════════════════════════════════════════════════════

    static resolveTokens(ids, portraitImages = {}, portraitNames = {}) {
        return ids.map(id => {
            const baseId = stripDupSuffix(id);
            const actorId = parseActorId(baseId);
            if (actorId) {
                const actor = game.actors.get(actorId);
                if (!actor) {
                    const img = portraitImages[id] || portraitImages[baseId];
                    if (!img) return null;
                    const name = portraitNames[id] || portraitNames[baseId] || game.i18n.localize(UNKNOWN_NAME);
                    return { id, actor: { img, id: actorId, name }, name, document: { texture: { src: img } } };
                }
                return { id, actor, name: actor.name, document: { texture: { src: actor.prototypeToken?.texture?.src || actor.img } } };
            }
            const canvasToken = canvas?.tokens?.get(baseId);
            if (canvasToken) {
                if (id === baseId) return canvasToken;
                return { id, actor: canvasToken.actor, name: canvasToken.name, document: canvasToken.document };
            }
            for (const scene of (game.scenes?.contents ?? [])) {
                const td = scene.tokens.get(baseId);
                if (td?.actor) return { id, actor: td.actor, name: td.name || td.actor.name,
                    document: { texture: { src: td.texture?.src || td.actor?.img } } };
            }
            const img = portraitImages[id] || portraitImages[baseId];
            if (img) {
                const name = portraitNames[id] || portraitNames[baseId] || game.i18n.localize(UNKNOWN_NAME);
                return { id, actor: { img, id: baseId, name }, name, document: { texture: { src: img } } };
            }
            return null;
        }).filter(Boolean);
    }

    // ══════════════════════════════════════════════════════════
    // State Persistence
    // ══════════════════════════════════════════════════════════

    _persistState(source = true) { return this._changes.persist(source); }

    async restoreStateIfNeeded() {
        if (this.state.isActive) return;
        try {
            const s = this._changes.savedScene();
            if (!s || (!s.leftIds?.length && !s.centerIds?.length && !s.rightIds?.length && !s.background)) return;
            this.createScene(s, SCENE_SOURCE.RESTORE);
            if (s.sequence && game.user.isGM) this._sequence.restore(s.sequence);
            else if (s.presetLink && game.user.isGM) this._presetLink.restore(s.presetLink);
        } catch { /* no saved state */ }
    }

    // ══════════════════════════════════════════════════════════
    // Favorites
    // ══════════════════════════════════════════════════════════

    async loadFavoriteActors() {
        try { this.favoriteActors = await game.settings.get(VisualNovelScene.ID, 'favoriteActors') || []; }
        catch { this.favoriteActors = []; }
    }

    async saveFavoriteActors() {
        try { await game.settings.set(VisualNovelScene.ID, 'favoriteActors', this.favoriteActors); }
        catch (e) { console.error('Error saving favorite actors:', e); }
    }

    async addToFavorites(actorId) {
        if (this.favoriteActors.includes(actorId)) return;
        this.favoriteActors.push(actorId);
        await this.saveFavoriteActors();
    }

    async removeFromFavorites(actorId) {
        const idx = this.favoriteActors.indexOf(actorId);
        if (idx === -1) return;
        this.favoriteActors.splice(idx, 1);
        await this.saveFavoriteActors();
    }

    // ══════════════════════════════════════════════════════════
    // Portrait Scale
    // ══════════════════════════════════════════════════════════

    setPortraitScale(scale, emit = true) {
        if (!this._changes.canApply(emit)) return;
        if (!SCENE_FIELDS.portraitScale.check(scale)) return;
        this.state.portraitScale = SCENE_FIELDS.portraitScale.normalize(scale);
        this._portraits.applyTransforms();
        const resetBtn = document.getElementById('reset-size');
        if (resetBtn) resetBtn.textContent = Math.round(this.state.portraitScale * 100) + '%';
        this._changes.commit('setPortraitScale', { scale: this.state.portraitScale }, emit);
    }

    setCharacterScale(tokenId, scale, emit = true) {
        if (!this._changes.canApply(emit)) return;
        if (!SCENE_FIELDS.portraitScale.check(scale)) return;
        const { MIN, MAX } = VisualNovelScene.DEFAULTS.SCALE_LIMITS;
        scale = VisualNovelScene.clamp(Math.round(scale * 20) / 20, MIN, MAX);
        // Колесо упёрлось в границу: масштаб не меняется, сообщение остальным не нужно
        if (this._changes.isLocal(emit) && this.state.portraitScales[tokenId] === scale) return;
        this.state.portraitScales[tokenId] = scale;
        this._portraits.applyScale(tokenId, scale);
        if (this._changes.canBroadcast(emit)) this._emitCharacterScale(tokenId, scale);
        this._changes.commit(null, null, emit, { defer: true });
    }

    /** Колесо мыши шлёт десятки тиков в секунду: первое значение уходит сразу, остальные склеиваются в одно раз в 60 мс. */
    _emitCharacterScale(tokenId, scale) {
        const slots = (this._scaleEmit ??= {});
        if (slots[tokenId]) { slots[tokenId].pending = scale; return; }
        this.emitSocketEvent('setCharacterScale', { tokenId, scale });
        slots[tokenId] = {
            pending: null,
            timer: setTimeout(() => {
                const { pending } = slots[tokenId];
                delete slots[tokenId];
                if (pending !== null) this._emitCharacterScale(tokenId, pending);
            }, 60)
        };
    }

    // Normalize scale/flip maps: for legacy presets where scales are stored under canvas token IDs
    // instead of actor-based IDs, add actor-based aliases so character() can find the scale.
    // Handles single-actor case only — multi-instance (same actor N times) requires re-saving the preset.
    static _normalizePortraitMap(values) {
        if (!values) return {};
        const result = { ...values };
        if (!canvas?.tokens) return result;
        for (const [key, val] of Object.entries(values)) {
            const base = stripDupSuffix(key);
            if (!parseActorId(base)) {
                const actorId = canvas.tokens.get(base)?.actor?.id;
                if (actorId && result[`actor-${actorId}`] === undefined) {
                    result[`actor-${actorId}`] = val;
                }
            }
        }
        return result;
    }

    applyFlip(tokenId, flip, source = true) {
        if (!this._changes.canApply(source)) return;
        this.state.flipped[tokenId] = flip;
        this._portraits.applyTransforms();
        this._changes.commit('flipPortrait', { tokenId, flip }, source);
    }

    applyVisibility(tokenId, visibility, emit = true) {
        if (!this._changes.canApply(emit)) return;
        if (visibility && visibility !== 'visible') this.state.visibility[tokenId] = visibility;
        else delete this.state.visibility[tokenId];
        this._portraits.applyVisibility(tokenId);
        this._changes.commit('setVisibility', { tokenId, visibility: visibility ?? 'visible' }, emit);
    }

    setPortraitEffect(tokenId, fx, source = true, settings = undefined) {
        if (!this._changes.canApply(source) || !this.state.hasToken(tokenId) || !CHAR_FX.includes(fx)) return;
        const previous = this.state.charFxSettings[tokenId] ?? {};
        const portraitSettings = settings === undefined ? previous : normalizePortraitSettings(settings);
        if ((this.state.charFx[tokenId] ?? 'none') === fx && JSON.stringify(previous) === JSON.stringify(portraitSettings)) return;
        if (Object.keys(portraitSettings).length) this.state.charFxSettings[tokenId] = portraitSettings;
        else delete this.state.charFxSettings[tokenId];
        if (fx === 'none') delete this.state.charFx[tokenId];
        else this.state.charFx[tokenId] = fx;
        this._portraits.applyEffects(tokenId);
        this._changes.commit('setPortraitEffect', { tokenId, fx, portraitSettings }, source);
    }

    // Scene music and the sound toolbar are owned by VNSceneAudio.
    startSceneMusic(uuid) { if (this._changes.canPlayAudio()) return this._audio.start(uuid); }
    stopSceneMusic(resumePaused = false) { if (this._changes.canPlayAudio()) return this._audio.stop(resumePaused); }
    playSoundCue(uuid) { if (this._changes.canPlayAudio()) return this._audio.playCue(uuid); }
    _syncSceneMusic(source = true, replayOnce = false) {
        this._audio.clearDraft();
        if (this._changes.canPlayAudio(source)) {
            this._audio.transition(sceneMusicTracks(this.state), { replayOnce });
        } else if ([SCENE_SOURCE.RESTORE, SCENE_SOURCE.SOCKET].includes(source)) {
            const published = this._gmOnly ? game.settings.get(VisualNovelScene.ID, VNSceneChanges.PUBLIC_KEY) : this.state;
            this._audio.observe(sceneMusicTracks(published ?? {}), { restore: source === SCENE_SOURCE.RESTORE, replayOnce });
        }
    }

    _generateSoundsWrapHTML() { return this._audio.buildToolbarHTML(); }

    // ══════════════════════════════════════════════════════════
    // Background Overlay & Atmosphere
    // ══════════════════════════════════════════════════════════

    setBackgroundOverlay(enabled, emit = true) {
        if (!this._changes.canApply(emit)) return;
        this.state.backgroundOverlay = enabled;
        this._background.setOverlay(this.$overlay, this.state.background, enabled);
        this._effectsUI.syncSettings();
        this._changes.commit('setBackgroundOverlay', { enabled }, emit);
    }

    setVignette(enabled, emit = true) {
        if (!this._changes.canApply(emit)) return;
        this.state.vignette = enabled;
        this._applyVignetteUI();
        this._changes.commit('setVignette', { enabled }, emit);
    }

    setGroundFog(enabled, emit = true) {
        if (!this._changes.canApply(emit)) return;
        this.state.groundFog = enabled;
        this._applyVignetteUI();
        this._changes.commit('setGroundFog', { enabled }, emit);
    }

    setFrameSettings(patch, source = true) {
        if (!this.state.isActive || !this._changes.canApply(source) || !isFrameSettingsPatch(patch)) return;
        const { frame, ...toggles } = patch;
        Object.assign(this.state, toggles);
        if (Object.hasOwn(toggles, 'backgroundOverlay')) {
            this._background.setOverlay(this.$overlay, this.state.background, toggles.backgroundOverlay);
        }
        if (frame) {
            this.state.frame = SCENE_FIELDS.frame.normalize({ ...this.state.frame, ...frame });
            this._applyFrame();
        }
        this._applyVignetteUI();
        this._changes.commit('setFrameSettings', { frameSettings: patch }, source);
    }

    shakeFrame(source = true) {
        if (!this.state.isActive || !this._changes.canApply(source)) return;
        shakeSceneFrame(this.$overlay?.[0]);
        this._changes.emit('shakeFrame', {}, source);
    }

    _applyFrame() {
        applySceneFrame(this.$overlay?.[0], this.state.frame);
        this._atmosphere.setFrameMotion(this.state.frame);
    }

    /** The vignette and ground-fog layers stay in the DOM (every visual effect restyles them); the classes only hide them. */
    _applyVignetteUI(syncSettings = true) {
        const overlay = this.$overlay?.[0];
        overlay?.classList.toggle('vn-no-vignette', this.state.vignette === false);
        overlay?.classList.toggle('vn-no-fog', this.state.groundFog === false);
        if (syncSettings) this._effectsUI.syncSettings();
    }

    setParticleIntensity(intensity, emit = true) {
        this._setParticleSetting('particleIntensity', intensity, 'setParticleIntensity', 'intensity', emit);
    }

    _particleLook() {
        const { particleDepth, particleWind, particleGusts, particleWrap, particleScale, particleOpacity,
            particleTempo, particleTintColor, particleTintStrength, particleSolidTexture, particleEffectSettings } = this.state;
        return { depth: particleDepth, wind: particleWind, gusts: particleGusts, wrap: particleWrap,
            scale: particleScale, opacity: particleOpacity, tempo: particleTempo, solidTexture: particleSolidTexture,
            tintColor: particleTintColor, tintStrength: particleTintStrength, effectSettings: particleEffectSettings };
    }

    setParticleSettings(settings, emit = true) {
        if (!this._changes.canApply(emit) || !isParticleSettingsPatch(settings)) return;
        const patch = this._applyParticleSettings(settings);
        if (patch) this._changes.commit('setParticleSettings', { settings: patch }, emit);
    }

    _setParticleSetting(key, value, action, payloadKey, source) {
        if (!this._changes.canApply(source) || !SCENE_FIELDS[key].check(value)) return;
        const patch = this._applyParticleSettings({ [key]: value });
        if (patch) this._changes.commit(action, { [payloadKey]: patch[key] }, source);
    }

    _applyParticleSettings(settings) {
        const previous = { ...this.state };
        const patch = {};
        for (const [key, value] of Object.entries(settings)) {
            const next = SCENE_FIELDS[key].normalize(value);
            if (previous[key] !== next) patch[key] = key === 'particleEffectSettings' ? structuredClone(next) : next;
        }
        if (!Object.keys(patch).length) return;
        Object.assign(this.state, patch);
        this._layout.applyParticles(particleSettingsChanges(previous, this.state));
        this._effectsUI.syncSettings();
        return patch;
    }

    setParticleDepth(depth, emit = true) {
        if (!PARTICLE_DEPTHS.includes(depth)) return;
        this._setParticleSetting('particleDepth', depth, 'setParticleDepth', 'depth', emit);
    }

    setParticleWind(wind, emit = true) {
        this._setParticleSetting('particleWind', wind, 'setParticleWind', 'wind', emit);
    }

    setParticleGusts(gusts, emit = true) {
        this._setParticleSetting('particleGusts', !!gusts, 'setParticleGusts', 'gusts', emit);
    }

    setParticleWrap(wrap, emit = true) {
        this._setParticleSetting('particleWrap', wrap, 'setParticleWrap', 'wrap', emit);
    }

    setParticleEffect(particle, emit = true) {
        if (!this._changes.canApply(emit) || typeof particle !== 'string') return;
        const effect = normalizeParticleEffect(particle);
        if (!isSupportedParticleEffect(effect)) return;
        this.state.particleEffect = effect;
        // Только частицы: параллакс, камера и визуальный эффект продолжают работать (полный _reinitAtmosphere сбрасывал зум фона и фокус камеры)
        this._atmosphere.setParticles(this.state.particleEffect, this.state.particleIntensity, this.state.particlesLayer, this._particleLook());
        this._syncAtmosphereUI();
        this._changes.commit('setParticleEffect', { particle: effect }, emit);
    }

    setVisualEffect(visual, emit = true) {
        if (!this._changes.canApply(emit)) return;
        visual = normalizeVisualEffect(visual);
        if (!isSupportedVisualEffect(visual)) return;
        this.state.visualEffect = visual;
        this._atmosphere.setVisual(this.state.visualEffect);
        this._syncAtmosphereUI();
        this._changes.commit('setVisualEffect', { visual }, emit);
    }

    setVisualAngle(angle, emit = true) {
        if (!this._changes.canApply(emit)) return;
        this.state.visualAngle = resolveVisualAngle(angle);
        this._atmosphere.setVisualAngle(this.state.visualAngle);
        this._effectsUI.syncSettings();
        this._changes.commit('setVisualAngle', { angle: this.state.visualAngle }, emit);
    }

    setVisualSettings(settings, emit = true) {
        if (!this._changes.canApply(emit) || !isVisualSettingsPatch(settings)) return;
        const patch = {};
        for (const [key, value] of Object.entries(settings)) {
            const next = SCENE_FIELDS[key].normalize(value);
            if (this.state[key] !== next) patch[key] = next;
        }
        if (!Object.keys(patch).length) return;
        Object.assign(this.state, patch);
        this._atmosphere.setVisualAppearance(this.state);
        if (Object.hasOwn(patch, 'visualAngle')) this._atmosphere.setVisualAngle(this.state.visualAngle);
        this._effectsUI.syncSettings();
        this._changes.commit('setVisualSettings', { visualSettings: patch }, emit);
    }

    setParticlesLayer(layer, emit = true) {
        if (!PARTICLE_LAYERS.includes(layer)) return;
        this._setParticleSetting('particlesLayer', layer, 'setParticlesLayer', 'layer', emit);
    }

    _applyParticlesLayerUI() {
        const overlay = this.$overlay?.[0];
        if (!overlay) return;
        const layer = this.state.particlesLayer;
        overlay.classList.toggle('vn-particles-fg', layer === 'front');
    }

    _reinitAtmosphere() {
        this._atmosphere.destroy();
        this._initAtmosphere();
    }

    _initAtmosphere() {
        const overlayEl = this.$overlay?.[0];
        if (!overlayEl) return;
        this._atmosphere.init(overlayEl, this.state.particleEffect, this.state.visualEffect, this.state.particleIntensity, this.state.particlesLayer, this._particleLook(), this.state.visualAngle, this.state);
        this._syncAtmosphereUI();
    }

    _syncAtmosphereUI() {
        this._applyParticlesLayerUI();
        this._effectsUI.syncButtons();
        this._effectsUI.syncSettings();
    }

    // ══════════════════════════════════════════════════════════
    // GM-Only mode
    // ══════════════════════════════════════════════════════════

    broadcastToPlayers() {
        if (!game.user.isGM || !this.state.isActive) return;
        this._changes.setPrivate(false);
        this._dialogBuilder.syncPrivacy();
        this._changes.commit('open', this.state.toPayload());
        this._sequence.preload();
        this._syncSceneMusic(true, true);
        this._updateGmOnlyUI();
    }

    /** Socket `preload`: warm the browser cache with the images of upcoming sequence steps. */
    preloadImages(urls) {
        if (!Array.isArray(urls)) return;
        VNPreloader.enqueue(urls.filter(url => typeof url === 'string').slice(0, 300));
    }

    _updateGmOnlyUI() {
        const overlay = this.$overlay?.[0];
        if (!overlay) return;
        const broadcastBtn = overlay.querySelector('.vn-broadcast-button');
        if (broadcastBtn) broadcastBtn.style.display = this._gmOnly ? '' : 'none';
        overlay.classList.toggle('vn-gm-only', this._gmOnly);
    }

    // ══════════════════════════════════════════════════════════
    // Minimize / Maximize
    // ══════════════════════════════════════════════════════════

    setMinimized(value, emit = true, forAll = true, fromSocket = false) {
        if (forAll && !game.user.isGM && !fromSocket) return;
        const overlay = this.$overlay[0];
        if (value) {
            overlay?.querySelector('.vn-fx-menu:popover-open')?.hidePopover();
            VNTransitions.cancelStage(overlay);
        }
        this.state.minimized = value;
        this._minimizedOverlay.setMinimized(overlay, value);
        if (forAll) this._changes.commit(value ? 'minimize' : 'maximize', {}, emit, { persist: false });
        QueueBridge.refreshFloating();
    }

    _setMinimizedSelf(value) {
        if (!game.user.isGM) return;
        this.setMinimized(value, false, false);
    }

    // ══════════════════════════════════════════════════════════
    // Dialog (delegated)
    // ══════════════════════════════════════════════════════════

    openSceneDialog() {
        if (game.user.isGM) this._dialogBuilder.openSceneDialog();
    }

    editSceneDialog() {
        if (game.user.isGM) this._dialogBuilder.editSceneDialog();
    }

    openPortraitSizeDialog() { this._dialogBuilder.openScaleDialog(); }

    // ══════════════════════════════════════════════════════════
    // Create / Update / Close Scene
    // ══════════════════════════════════════════════════════════

    createScene(payload, emit = true) {
        if (this._creating || !this._changes.canApply(emit)) return false;
        if (!isScenePayload(payload)) throw new TypeError('Invalid VN scene payload');
        this._creating = true;
        this._closing = false;
        try { this._doCreateScene(payload, emit); }
        finally { this._creating = false; }
        return true;
    }

    /**
     * Launches any preset: a regular one as a single scene; a sequence from `stepIndex` with the step controls.
     * Without an explicit `stepIndex` the GM is asked which step to start from (a one-step sequence just starts).
     * Resolves to true if a scene was started, false if the GM cancelled or the preset is empty.
     */
    async launchPreset(preset, { gmOnly = false, stepIndex = null } = {}) {
        if (!VNPresets.isSequence(preset)) {
            if (!this.createScene(withPresetDefaults(gmOnly ? { ...preset, gmOnly } : preset))) return false;
            this._presetLink.start(preset);
            return true;
        }
        const steps = preset.steps ?? [];
        if (!steps.length) { ui.notifications.warn(game.i18n.localize('vn.sequence.emptyWarn')); return false; }

        let index = stepIndex === null || stepIndex === undefined ? (steps.length > 1 ? await VNSequence.promptStart(preset) : 0) : Number(stepIndex);
        if (index === null) return false;
        index = Math.min(Math.max(Math.trunc(index) || 0, 0), steps.length - 1);

        const step = resolveStep(steps, index);
        const musicTracks = musicForStep(steps, index);
        const captionStyle = resolveCaptionStyle(preset.captionStyle, step.captionStyle);
        if (!this.createScene(withPresetDefaults({ ...step, captionStyle, musicUuid: null, musicTracks, gmOnly }))) return false;
        this._sequence.start(preset, index);
        return true;
    }

    /** A preset was just saved from the live scene: the scene now counts as opened from it (not while a composite preset runs). */
    bindPreset(preset) {
        if (!this.state.isActive || this._sequence.active) return;
        this._presetLink.start(preset);
    }

    _doCreateScene(payload, emit) {
        if (payload.gmOnly && this._changes.isLocal(emit)) this._changes.flushPending();
        this._cancelSceneWork();
        this._finishClosing();
        this._layout.invalidate(true);
        this._sequence.stop();
        this._presetLink.stop();
        this._atmosphere.destroy();
        this.state.reset();
        this.state.fromPayload(payload);

        // Normalize portrait scales and flip state: add actor-based aliases for any canvas token ID keys
        this.state.portraitScales = VisualNovelScene._normalizePortraitMap(this.state.portraitScales);
        this.state.flipped = VisualNovelScene._normalizePortraitMap(this.state.flipped);

        this._changes.setPrivate(payload.gmOnly, emit);
        this._syncSceneMusic(emit, true);

        this._closeChatPanel();

        const previousOverlay = this.$overlay[0];
        if (previousOverlay) VNTransitions.releaseVideos(previousOverlay);
        $(VisualNovelScene.SEL.OVERLAY).remove();
        this._invalidateOverlayCache();
        this._cleanupListeners();

        const tokens = Object.fromEntries(
            VNSceneState.POSITIONS.map(pos => [pos, VisualNovelScene.resolveTokens(
                this.state[`${pos}Ids`], this.state.portraitImages, this.state.portraitNames)])
        );

        $('body').append(this._html.scene(tokens));
        this._invalidateOverlayCache();
        const lifetime = this._sceneLifetime = new VNSceneLifetime(this.$overlay[0]);
        this._portraits.applyNameplates();
        fitNameplates(this.$overlay[0]);
        this._portraits.applyTransforms();
        QueueBridge.refreshFloating();

        if (this.state.initialEntrance !== 'none') {
            this.$overlay[0].querySelectorAll('.vn-character').forEach(el => el.style.visibility = 'hidden');
        }
        this._applyFrame();
        this._applyOverlays(false);
        this._background.applyBackground(this.$overlay, this.state.background, this.state.backgroundOverlay);

        const start = () => lifetime.timeout(() => {
            this.activateSceneListeners();
            this._portraits.applyTransforms();
            this._initAtmosphere();
            this._animateInitialCharacters();
            this._restoreSpeakers({ ...this.state.speakers });
            this._portraits.applyEffects();
            this._applyCaption();
            if (game.user.isGM) this._updateGmOnlyUI();
        }, VisualNovelScene.DEFAULTS.ANIMATION_DELAY);
        const overlaysReady = VNPreloader.readyOverlays(this.state.overlays, lifetime.signal);
        if (overlaysReady) {
            lifetime.overlay.dataset.vnPreparingOverlays = '';
            overlaysReady.then(() => {
                if (!lifetime.active) return;
                delete lifetime.overlay.dataset.vnPreparingOverlays;
                start();
            });
        } else start();

        this._changes.commit('open', this.state.toPayload(), emit);
    }

    updateSceneLayout(payload, emit = true, { replaySceneSounds = false } = {}) {
        if (!this.state.isActive || !this._changes.canApply(emit)) return false;
        if (!isScenePayload(payload)) throw new TypeError('Invalid VN scene payload');
        // Transition cues travel with the update and are absent from the saved snapshot.
        const transition = payload.transition ?? null;
        const revision = this._layout.invalidate();
        const changes = this._layout.prepare(
            applySceneLayoutPayload(this.state, payload, VisualNovelScene._normalizePortraitMap), transition?.portraitExit);

        const timing = VNTransitions.timing(transition, this.state.characterEntrance);
        const wasPrivate = this._gmOnly;
        if ('gmOnly' in payload && this._changes.isLocal(emit)) this._changes.setPrivate(payload.gmOnly, emit);
        const previousMusic = JSON.stringify(sceneMusicTracks(this.state));
        if (Array.isArray(payload.musicTracks) || payload.musicUuid !== undefined) {
            this.state.musicTracks = Array.isArray(payload.musicTracks) ? normalizeMusicTracks(payload.musicTracks) : null;
            this.state.musicUuid = payload.musicUuid ?? null;
        }
        if (payload.soundCues != null) {
            this.state.soundCues = structuredClone(payload.soundCues);
            if (this._gmOnly) this._audio.syncCues(false, this._audio.cues);
            else if (emit === SCENE_SOURCE.SOCKET || this._changes.canPlayAudio(emit)) this._audio.syncCues();
        }
        const publishing = wasPrivate && !this._gmOnly;
        if (publishing || replaySceneSounds || previousMusic !== JSON.stringify(sceneMusicTracks(this.state))) {
            this._syncSceneMusic(emit, publishing || replaySceneSounds);
        }
        this._audio.updatePanel();
        this._updateGmOnlyUI();
        const action = publishing ? 'open' : 'updateScene';
        this._changes.commit(action, { ...this.state.toPayload(), transition, ...(replaySceneSounds ? { replaySceneSounds } : {}) }, emit);
        const queueData = QueueBridge.getQueue();
        requestAnimationFrame(() => this._layout.render(changes, timing, revision, queueData));
        return true;
    }

    async _promptPortraitExit(portrait) {
        if (!game.user.isGM || !portrait || this._portraitExitPrompt) return;
        const tokenId = portrait.dataset.tokenId;
        const position = VisualNovelScene._sidePosition($(portrait));
        if (!this.state.getIdsForPosition(position).includes(tokenId)) return;

        const prompt = this._portraitExitPrompt = new AbortController();
        const { signal } = prompt;
        const loc = key => game.i18n.localize(key);
        const buttons = Object.entries(PORTRAIT_EXITS).map(([action, { icon }]) =>
            ({ action, label: loc(`vn.portraitExit.types.${action}`), icon: `fas ${icon}` }));
        buttons.push({ action: 'cancel', label: loc('vn.dialog.btnCancel'), icon: 'fas fa-times', default: true });
        try {
            const type = await promptDialog({
                classes: ['vn-confirm-dialog', 'vn-portrait-exit-dialog'],
                window: { title: game.i18n.format('vn.portraitExit.title', { name: portrait.dataset.name }), icon: 'fas fa-person-walking-arrow-right' },
                position: { width: 440 },
                modal: true,
                buttons,
            }, {
                onRender: dialog => {
                    const close = () => dialog.close();
                    if (signal.aborted) { close(); return; }
                    signal.addEventListener('abort', close, { once: true });
                    dialog.addEventListener('close', () => signal.removeEventListener('abort', close), { once: true });
                },
            });
            if (signal.aborted || !portrait.isConnected || !Object.hasOwn(PORTRAIT_EXITS, type)
                || !this.state.getIdsForPosition(position).includes(tokenId)) return;

            const payload = Object.fromEntries(VNSceneState.POSITIONS.map(side => [`${side}Ids`, this.state.getIdsForPosition(side)]));
            payload[`${position}Ids`] = payload[`${position}Ids`].filter(id => id !== tokenId);
            payload.speakers = { ...this.state.speakers };
            if (payload.speakers[position] === tokenId) payload.speakers[position] = null;
            payload.transition = { type: 'cut', portraitExit: { tokenId, position, type } };
            this.updateSceneLayout(payload);
        } finally {
            if (this._portraitExitPrompt === prompt) this._portraitExitPrompt = null;
        }
    }

    _restoreSpeakers(prevSpeakers) {
        let focused = null;
        for (const pos of VNSceneState.POSITIONS) {
            const id = prevSpeakers[pos];
            const speaker = this.state.getIdsForPosition(pos).includes(id) ? id : null;
            this.state.speakers[pos] = speaker;
            const portrait = this._renderSpeaker(pos, speaker);
            if (speaker) focused = portrait;
        }
        this._focusSpeaker(focused);
    }

    _applyOverlays(fade = true) {
        applyOverlays(this.$overlay?.[0], this.state.overlays, { fade });
        this._atmosphere.setLights(this.state.lights);
        if (this._overlayEditor.active) this._overlayEditor.refresh();
    }

    _applyCaption() {
        const box = this.$overlay?.[0]?.querySelector('.vn-caption');
        const textEl = box?.querySelector('.vn-caption-text');
        if (!box || !textEl) return;
        applyCaptionStyle(textEl, this.state.captionStyle);
        const text = this.state.caption || '';
        if (!text) { box.hidden = true; textEl.textContent = ''; return; }
        if (!box.hidden && textEl.textContent === text) return;
        textEl.textContent = text;
        box.hidden = false;
        box.classList.remove('vn-caption--in');
        void box.offsetWidth; // restart the entrance animation
        box.classList.add('vn-caption--in');
    }

    closeScene(emit = true) {
        if (!this._changes.canApply(emit)) return;
        if (this._closing) return;
        this._cancelSceneWork();
        this._layout.invalidate(true);
        this._closing = true;
        this._handPickerOpen = false;

        this._audio.clearDraft();
        if (this._changes.canPlayAudio(emit)) this.stopSceneMusic(true);
        else if (emit === SCENE_SOURCE.SOCKET) this._audio.silence();
        this._sequence.stop();
        this._presetLink.stop();
        this._closeChatPanel();

        const $ov = this.$overlay;
        // Particles, the visual effect, parallax and camera are part of the picture: they go away together with the
        // background (the overlay fade), not at the first frame of closing while the background is still on screen
        this._cleanupListeners({ keepAtmosphere: !!$ov.length });

        if ($ov.length) {
            const overlayEl = $ov[0];
            const lifetime = this._closingLifetime = new VNSceneLifetime(overlayEl);
            const characters = overlayEl.querySelectorAll('.vn-character');
            characters.forEach((charEl, i) => lifetime.timeout(() => VNTransitions.exitCharacter(charEl), i * 50));
            const exitDelay = Math.min(characters.length * 50 + 600, 900);
            lifetime.timeout(() => {
                $ov.addClass('vn-closing');
                lifetime.timeout(() => this._finishClosing(lifetime), 600);
            }, exitDelay);
            lifetime.timeout(() => QueueBridge.refreshFloating(), 200);
        } else {
            this._closing = false;
        }

        this._invalidateOverlayCache();
        this.state.reset();
        this._dialogBuilder.sceneClosed();
        this._changes.commit('close', {}, emit);
        // Bring the floating queue back now that the VN scene is closed
        if (!$ov.length) QueueBridge.refreshFloating();
    }

    // ══════════════════════════════════════════════════════════
    // Active Speaker
    // ══════════════════════════════════════════════════════════

    setActiveSpeaker(tokenId, emit = true, position = null) {
        if (!this._changes.canApply(emit)) return;
        position ??= VisualNovelScene._sidePosition(this._speakerPortrait(tokenId));
        if (!VNSceneState.POSITIONS.includes(position) || !this.state.getIdsForPosition(position).includes(tokenId)) return;

        const activated = this.state.toggleSpeaker(tokenId, position);
        this._focusSpeaker(this._renderSpeaker(position, this.state.speakers[position]));
        this._changes.commit('setSpeaker', { tokenId, position, active: activated }, emit, { defer: true });
    }

    _applyExplicitSpeaker(tokenId, position, active) {
        if (!VNSceneState.POSITIONS.includes(position)) return;
        if (active && !this.state.getIdsForPosition(position).includes(tokenId)) return;
        this.state.speakers[position] = active ? tokenId : null;
        this._focusSpeaker(this._renderSpeaker(position, this.state.speakers[position]));
    }

    setExclusiveSpeaker(tokenId, emit = true) {
        if (!this._changes.canApply(emit)) return;
        const position = VisualNovelScene._sidePosition(this._speakerPortrait(tokenId));
        if (!position || !this.state.getIdsForPosition(position).includes(tokenId)) return;
        let focused;
        for (const pos of VNSceneState.POSITIONS) {
            const speaker = pos === position ? tokenId : null;
            this.state.speakers[pos] = speaker;
            const portrait = this._renderSpeaker(pos, speaker);
            if (speaker) focused = portrait;
        }
        this._focusSpeaker(focused);
        this._changes.commit('setExclusiveSpeaker', { tokenId }, emit, { defer: true });
    }

    _speakerPortrait(tokenId, $root = this.$overlay) {
        return $root.find(`.vn-character[data-token-id="${CSS.escape(tokenId)}"]`);
    }

    _renderSpeaker(position, tokenId) {
        const $side = this.$overlay.find(`.vn-${position}-side`);
        $side.find('.vn-character.active').removeClass('active');
        $side.find('.vn-row-promoted').removeClass('vn-row-promoted');
        if (!tokenId) return null;
        const $portrait = this._speakerPortrait(tokenId, $side);
        $portrait.addClass('active').closest('.vn-back-row').addClass('vn-row-promoted');
        return $portrait[0];
    }

    _focusSpeaker(portrait) {
        this._atmosphere?.onSpeakerChange(portrait ?? null);
        this._reapplyCameraDof();
    }

    // ══════════════════════════════════════════════════════════
    // Queue Display
    // ══════════════════════════════════════════════════════════

    /**
     * GM announced a queued player: if that player's character stands on the scene, they become the active
     * speaker and the characters of other players lose the highlight. NPCs keep whatever state they have.
     * Returns true if the scene was changed.
     */
    focusQueuedSpeaker(userId) {
        if (!game.user.isGM || !this.state.isActive) return false;

        const actorOf = (tokenId) => {
            const base = stripDupSuffix(tokenId);
            return parseActorId(base) ?? canvas.tokens?.get(base)?.actor?.id ?? null;
        };

        const targetActorId = game.users.get(userId)?.character?.id;
        if (!targetActorId) return false;

        let target = null;
        for (const pos of VNSceneState.POSITIONS) {
            const tokenId = this.state.getIdsForPosition(pos).find(id => actorOf(id) === targetActorId);
            if (tokenId) { target = { tokenId, pos }; break; }
        }
        if (!target) return false;

        const playerActorIds = new Set(game.users.map(u => u.character?.id).filter(Boolean));
        for (const pos of VNSceneState.POSITIONS) {
            const current = this.state.speakers[pos];
            if (!current || pos === target.pos) continue;
            if (playerActorIds.has(actorOf(current))) this.setActiveSpeaker(current, true, pos);
        }

        if (this.state.speakers[target.pos] !== target.tokenId) {
            this.setActiveSpeaker(target.tokenId, true, target.pos);
        }
        return true;
    }

    // Runs on every client from the `playerQueueUpdated` hook — each client already holds the queue state
    updateQueueDisplay() {
        if (!this.state.isActive) return;
        const queueData = QueueBridge.getQueue();

        // The panel is rebuilt on every queue change; keep keyboard focus on the same control
        const focused = document.activeElement?.closest?.('.vn-queue-display') ? document.activeElement : null;
        const focusSelector = !focused ? null
            : focused.matches('.vn-queue-pick') ? `.vn-queue-pick[data-priority="${focused.dataset.priority}"]`
            : focused.matches('.vn-queue-lower') ? '.vn-queue-lower'
            : focused.matches('.vn-queue-hand') ? '.vn-queue-hand' : null;

        $('.vn-queue-display').html(this._html.queueDisplay(queueData));
        if (focusSelector) document.querySelector(`.vn-queue-display ${focusSelector}`)?.focus();
        this._updateCharacterBorders();
    }

    _updateCharacterBorders() {
        if (!this.state.isActive || !QueueBridge.available) return;
        const index = QueueBridge.buildActorIndex(QueueBridge.getQueue());
        document.querySelectorAll('.vn-character').forEach(charEl => {
            const tokenId = stripDupSuffix(charEl.dataset.tokenId);
            const aid = parseActorId(tokenId);
            const actor = aid ? game.actors.get(aid) : canvas.tokens.get(tokenId)?.actor;
            charEl.classList.remove('queue-priority-0', 'queue-priority-1', 'queue-priority-2');
            const pd = QueueBridge.resolveActorPriority(actor, index);
            if (pd) { charEl.style.setProperty('--queue-color', pd.color); charEl.classList.add(`queue-priority-${pd.priority}`); }
            else charEl.style.removeProperty('--queue-color');

            // Keep the existing badge when the priority is unchanged so its animation doesn't restart
            const mark = charEl.querySelector(':scope > .vn-queue-mark');
            if (!pd) mark?.remove();
            else if (!mark) charEl.insertAdjacentHTML('beforeend', this._html.queueMark(pd.priority));
            else if (Number(mark.dataset.priority) !== pd.priority) {
                mark.dataset.priority = pd.priority;
                mark.src = QueueBridge.getPriorityIcon(pd.priority);
            }
        });
    }

    // ══════════════════════════════════════════════════════════
    // Animations
    // ══════════════════════════════════════════════════════════

    _animateInitialCharacters(staggerMs = 120) {
        const overlay = this.$overlay[0];
        if (!overlay) return;
        const entrance = this.state.initialEntrance;
        if (entrance === 'none') return;
        const revision = this._layout._revision;
        overlay.querySelectorAll('.vn-character').forEach((charEl, index) => {
            if (charEl.classList.contains('vn-exiting')) return;
            charEl.style.visibility = 'hidden';
            this._sceneLifetime?.timeout(() => {
                if (this._layout.isCurrent(revision) && charEl.isConnected && !charEl.classList.contains('vn-exiting')) VNTransitions.enterCharacter(charEl, entrance);
                else charEl.style.visibility = '';
            }, index * staggerMs, () => { charEl.style.visibility = ''; });
        });
    }

    // ══════════════════════════════════════════════════════════
    // Scene Listeners
    // ══════════════════════════════════════════════════════════

    activateSceneListeners() {
        this._cleanupListeners();
        const ns = VisualNovelScene.NS;

        $(document).on(`click${ns}`, '.vn-close-button', () => this.closeScene(true));
        $(document).on(`click${ns}`, '.vn-chat-button', () => this._toggleChat());
        this._setupHandListeners(ns);
        this._minimizedOverlay.attach(this.$overlay[0]);

        $(document).on(`keydown${ns}`, (e) => {
            if (e.key === 'Escape') {
                if (document.querySelector('.vn-fx-menu:popover-open')) return;
                if (this._sequence.closePicker()) return;
                if (this._overlayEditor.active) { this._overlayEditor.set(false); return; }
                if (this._handPickerOpen) { this._setHandPicker(false, true); return; }
                const openPicker = document.querySelector('#vn-scene-overlay .vn-atmosphere-picker:not([hidden])');
                if (openPicker) { openPicker.hidden = true; return; }
                if (!this.state.minimized) this.closeScene(true);
            }
        });

        if (game.user.isGM) this._setupGMListeners(ns);
        this._setupCharacterListeners();
    }

    // Player's hand button and its priority picker. Registered for everybody (not in _setupGMListeners).
    _setupHandListeners(ns) {
        const { QUEUE_HAND } = VisualNovelScene.SEL;

        $(document).on(`click${ns}`, QUEUE_HAND, (e) => {
            e.stopPropagation();
            this._setHandPicker(!this._handPickerOpen, !this._handPickerOpen);
        });
        $(document).on(`click${ns}`, '.vn-queue-pick', (e) => {
            e.stopPropagation();
            QueueBridge.joinWithPriority(Number(e.currentTarget.dataset.priority));
            this._setHandPicker(false, true);
        });
        $(document).on(`click${ns}`, '.vn-queue-lower', (e) => {
            e.stopPropagation();
            QueueBridge.leaveQueue();
            this._setHandPicker(false, true);
        });
        // mousedown, not click: characters stop click propagation
        $(document).on(`mousedown${ns}`, (e) => {
            if (this._handPickerOpen && !e.target.closest('.vn-queue-hand-wrap')) this._setHandPicker(false);
        });
    }

    /** Opens / closes the priority picker. `moveFocus`: on open focus the first choice, on close return focus to the hand. */
    _setHandPicker(open, moveFocus = false) {
        if (this._handPickerOpen === open) return;
        this._handPickerOpen = open;
        this.updateQueueDisplay();
        if (!moveFocus) return;
        const target = open
            ? document.querySelector('.vn-queue-pick.active') ?? document.querySelector('.vn-queue-pick')
            : document.querySelector('.vn-queue-hand');
        target?.focus();
    }

    _setupGMListeners(ns) {
        this._effectsUI.attachListeners(ns);
        this._audio.attachListeners(ns);
        const { STEP } = VisualNovelScene.DEFAULTS.SCALE_LIMITS;
        const actions = {
            '.vn-settings-button': () => this.editSceneDialog(),
            '.vn-overlays-edit-button': () => this._overlayEditor.toggle(),
            '.vn-minimize-all-button': () => this.setMinimized(true, true, true),
            '.vn-minimize-self-button': () => this._setMinimizedSelf(true),
            '.vn-maximize-all-button': () => this.setMinimized(false, true, true),
            '.vn-maximize-self-button': () => this._setMinimizedSelf(false),
            '#decrease-size': () => this.setPortraitScale(this.state.portraitScale - STEP, true),
            '#increase-size': () => this.setPortraitScale(this.state.portraitScale + STEP, true),
            '#reset-size': () => this.setPortraitScale(VisualNovelScene.DEFAULTS.PORTRAIT_SCALE, true),
            '#size-dialog': () => this.openPortraitSizeDialog(),
        };
        for (const [sel, fn] of Object.entries(actions)) $(document).on(`click${ns}`, sel, fn);
        $(document).on(`click${ns}`, '#vn-scene-overlay .vn-portrait-fx', e => {
            e.preventDefault();
            e.stopPropagation();
            const button = e.currentTarget;
            const tokenId = button.closest(VisualNovelScene.SEL.CHARACTER).dataset.tokenId;
            if (!this.state.hasToken(tokenId)) return;
            openPortraitEffectPicker(this.$overlay[0], button, this.state.charFx[tokenId], fx => this.setPortraitEffect(tokenId, fx), {
                image: button.closest(VisualNovelScene.SEL.CHARACTER).querySelector('img.vn-character-img'),
                actions: [
                    ['fa-arrows-left-right', 'vn.overlay.flip', () => this.applyFlip(tokenId, !this.state.flipped[tokenId])],
                    ['fa-eye', 'vn.overlay.visibility', () => {
                        const cycle = VNSceneState.VISIBILITY_CYCLE;
                        this.applyVisibility(tokenId, cycle[(cycle.indexOf(this.state.visibility[tokenId] ?? 'visible') + 1) % cycle.length]);
                    }],
                    ...[-1, 1].map(direction => [direction > 0 ? 'fa-magnifying-glass-plus' : 'fa-magnifying-glass-minus',
                        direction > 0 ? 'vn.dialog.larger' : 'vn.dialog.smaller',
                        () => this.setCharacterScale(tokenId, (this.state.portraitScales[tokenId] ?? 1) + direction * .05)]),
                ],
                settings: this.state.charFxSettings[tokenId],
                onChange: settings => this.setPortraitEffect(tokenId, this.state.charFx[tokenId] ?? 'none', true, settings),
            });
        });
        $(document).on(`click${ns}`, '#vn-scene-overlay .vn-portrait-remove', e => {
            e.stopPropagation();
            return this._promptPortraitExit(e.currentTarget.closest(VisualNovelScene.SEL.CHARACTER));
        });

        $(document).on(`click${ns}`, '.vn-broadcast-button', () => this.broadcastToPlayers());
        this._sequence.attachListeners(ns);
        this._presetLink.attachListeners(ns);

        $(document).on(`click${ns}`, '.vn-epicrolls-button', () => {
            if (!game.modules.get('epic-rolls-5e')?.active) return;
            if (ui.EpicRolls5e?.GetRollData) new ui.EpicRolls5e.GetRollData({ actors: [], contestants: [], type: '', contest: null, options: {} }).render(true);
        });

        $(document).on(`click${ns}`, VisualNovelScene.SEL.QUEUE_ITEM, (e) => { e.stopPropagation(); QueueBridge.announceAndRemove($(e.currentTarget).data('user-id')); });
        $(document).on(`contextmenu${ns}`, VisualNovelScene.SEL.QUEUE_ITEM, (e) => { e.preventDefault(); e.stopPropagation(); QueueBridge.removeFromQueue($(e.currentTarget).data('user-id')); });

    }

    // ══════════════════════════════════════════════════════════
    // Chat Panel (delegated to VNChatPanel)
    // ══════════════════════════════════════════════════════════

    _toggleChat() { this._chatPanel.toggle(); }
    _closeChatPanel() { this._chatPanel.close(); }

    _openActorSheet(tokenId) {
        const actorId = parseActorId(tokenId);
        const actor = actorId ? game.actors.get(actorId) : canvas.tokens?.get(tokenId)?.actor;
        actor?.sheet?.render(true);
    }

    _setupCharacterListeners() {
        const ns = VisualNovelScene.NS;
        const sel = VisualNovelScene.SEL.CHARACTER;

        $(document).on(`click${ns}`, sel, (e) => {
            e.preventDefault(); e.stopPropagation();
            const tokenId = $(e.currentTarget).data('token-id');
            if (game.user.isGM && e.shiftKey) this._openActorSheet(tokenId);
            else if (e.ctrlKey) this.setExclusiveSpeaker(tokenId, true);
            else this.setActiveSpeaker(tokenId, true);
        });
        $(document).on(`mousedown${ns}`, sel, (e) => {
            if (!game.user.isGM || e.button !== 1) return;
            e.preventDefault(); e.stopImmediatePropagation();
            const tokenId = $(e.currentTarget).data('token-id');
            const newFlip = !this.state.flipped[tokenId];
            this.applyFlip(tokenId, newFlip);
        });
        $(document).on(`contextmenu${ns}`, sel, (e) => {
            if (!game.user.isGM) return;
            e.preventDefault(); e.stopImmediatePropagation();
            const tokenId = $(e.currentTarget).data('token-id');
            const current = this.state.visibility[tokenId] ?? 'visible';
            const cycle = VNSceneState.VISIBILITY_CYCLE;
            const next = cycle[(cycle.indexOf(current) + 1) % cycle.length];
            this.applyVisibility(tokenId, next, true);
        });
        this._wheelListener = (e) => {
            if (!game.user.isGM || !e.altKey) return;
            const charEl = e.target.closest(sel);
            if (!charEl) return;
            e.preventDefault(); e.stopImmediatePropagation();
            const tokenId = charEl.dataset.tokenId;
            const current = this.state.portraitScales[tokenId] ?? 1;
            const delta = e.deltaY > 0 ? -0.05 : 0.05;
            this.setCharacterScale(tokenId, current + delta);
        };
        document.addEventListener('wheel', this._wheelListener, { passive: false });
    }
}

window.VisualNovelScene = VisualNovelScene;
window.VNSceneState = VNSceneState;
window.QueueBridge = QueueBridge;
window.VNPresets = VNPresets;

export { VisualNovelScene };
