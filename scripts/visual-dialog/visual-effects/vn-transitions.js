// ============================================================
// vn-transitions.js — Character & Background transitions
// ============================================================

import { VNPreloader } from '../media/vn-preload.js';
import { createBackgroundVideo, releaseVideo, waitForVideoFrame } from '../media/vn-media-utils.js';
import { cssUrl } from '../../utils/paths.js';
import { VNStageTransition } from './vn-stage-transition.js';
import { ensurePortraitLayer, preparePortraitMotion, startPortraitMotion, stopPortraitMotion } from './character-fx/portrait-effects.js';
import { waitForAnimationAssets } from './animation-readiness.js';
import { ENTER_TYPES, DEFAULT_ENTRANCE, PORTRAIT_EXITS, TRANSITION_TYPES, TRANSITION_SPEEDS,
    PIXI_ENTRANCE_DURATIONS, isPixiEntrance } from './vn-transition-config.js';

class VNTransitions {

    static ENTER_TYPES = ENTER_TYPES;
    static DEFAULT_ENTRANCE = DEFAULT_ENTRANCE;

    static resolveEntrance(value) { return this.ENTER_TYPES.includes(value) ? value : this.DEFAULT_ENTRANCE; }

    static _running = new WeakMap();
    static _characterRuns = new WeakMap();

    static _start(overlay, type) {
        this.cancel(overlay);
        const run = new AbortController();
        this._running.set(overlay, { run, type });
        return run;
    }

    static _finish(overlay, run) {
        if (this._running.get(overlay)?.run === run) this._running.delete(overlay);
    }

    static cancel(overlay) {
        this._running.get(overlay)?.run.abort();
        VNStageTransition.cancel(overlay);
    }

    static BG_DURATIONS = {
        dissolve: 1000, zoom: 1200, blur: 1400,
        flash: 1000, black: 1800, sweep: 1000, orbit: 1400, teleport: 1500
    };

    static ENTER_DURATIONS = {
        left: 800, right: 800, dramatic: 1200,
        shadow: 1000, rise: 1000, fade: 800, drop: 1000, pop: 800
    };

    // ═══════════════════════════════════════════
    // Тайминг смены шага (составные пресеты)
    //
    // Любая смена сцены (ручная правка или шаг составного пресета) запускает фон, выход и вход
    // персонажей одновременно; тайминг задаётся одним выбором: тип перехода фона + скорость.
    // ═══════════════════════════════════════════

    /** 'cut' — фон меняется мгновенно, остальное как обычно. */
    static TRANSITION_TYPES = TRANSITION_TYPES;

    static SPEEDS = TRANSITION_SPEEDS;

    /**
     * «Занавесные» переходы. Когда вместе с фоном меняются и персонажи, они накрывают всю сцену слоем-занавесом
     * (см. cover()), а не только слой фона; остальные типы — плавные перетекания, там персонажи справляются сами.
     */
    static COVER_TYPES = ['flash', 'black', 'sweep'];
    static STAGE_TYPES = ['orbit', 'teleport'];
    static LOOK_TYPES = ['dissolve', 'zoom', 'blur'];

    /** Доля общей длительности, которую занавес закрывается (остальное — открывается). */
    static COVER_SPLIT = { black: 0.4, flash: 0.18, sweep: 0.5 };

    static STEP_EXIT_MS = 400;
    static STEP_ENTER_MS = 600;
    static STEP_STAGGER_MS = 70;

    /** Spec `{ type, speed, direction }` (it also arrives over the socket) → concrete timings. */
    static timing(spec, entrance) {
        if (!spec || typeof spec !== 'object') spec = {};
        const type = this.TRANSITION_TYPES.includes(spec.type) ? spec.type : 'dissolve';
        const k = this.SPEEDS[spec.speed] ?? 1;
        return {
            type,
            direction: spec.direction === -1 ? -1 : 1,
            cover: this.COVER_TYPES.includes(type),
            bg: type === 'cut' ? 0 : Math.round(this.BG_DURATIONS[type] * k),
            exit: Math.round(this.STEP_EXIT_MS * k),
            enter: Math.round((isPixiEntrance(entrance) ? PIXI_ENTRANCE_DURATIONS[entrance] : this.STEP_ENTER_MS) * k),
            stagger: Math.round(this.STEP_STAGGER_MS * k),
        };
    }

    // ═══════════════════════════════════════════
    // Вход персонажа
    // ═══════════════════════════════════════════

    static async enterCharacter(charEl, type = this.DEFAULT_ENTRANCE, duration = null) {
        if (!charEl) return Promise.resolve();
        type = this.resolveEntrance(type);
        this._cleanAnimClasses(charEl);
        const img = charEl.querySelector('img.vn-character-img');
        if (img) img.style.opacity = '';
        const pixiEntrance = isPixiEntrance(type);
        if (type === 'none' || duration === 0
            || (pixiEntrance && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
            charEl.style.visibility = '';
            return;
        }

        if (type === 'auto') {
            const side = charEl.closest('.vn-side');
            // ▼ ИСПРАВЛЕНО: было vn-side-left, стало vn-left-side
            if (side?.classList.contains('vn-left-side')) type = 'left';
            else if (side?.classList.contains('vn-right-side')) type = 'right';
            else type = 'left'; // center → left entrance
        }

        const timed = Number.isFinite(duration);
        const ms = timed ? duration : (PIXI_ENTRANCE_DURATIONS[type] ?? this.ENTER_DURATIONS[type] ?? 800);
        let motionReady = false;
        if (img?.getAttribute('src') && charEl.isConnected) {
            charEl.dataset.entrancePending = '';
            charEl.style.visibility = 'hidden';
            img.loading = 'eager';
            const abort = new AbortController();
            const run = { finish: () => abort.abort() };
            this._characterRuns.set(charEl, run);
            const prepared = preparePortraitMotion(charEl).catch(() => false);
            const decoded = await waitForAnimationAssets(img.decode().then(() => true), { signal: abort.signal });
            if (decoded) motionReady = await waitForAnimationAssets(prepared, { signal: abort.signal, timeout: 1500 });
            if (this._characterRuns.get(charEl) !== run) return;
            this._characterRuns.delete(charEl);
            delete charEl.dataset.entrancePending;
            charEl.style.visibility = '';
            if (!motionReady) stopPortraitMotion(charEl);
            if (!decoded) return;
        }
        charEl.style.visibility = '';
        if (!charEl.isConnected) return;
        if (pixiEntrance && !motionReady) type = 'fade';
        if (timed || pixiEntrance) this._applyTimed(charEl, ms);
        charEl.classList.add('vn-entering', `vn-entering-${type}`);

        const finished = this._waitCharacter(charEl, ms + 50, true);
        if (motionReady) {
            const run = this._characterRuns.get(charEl);
            run.isRendering = startPortraitMotion(charEl, type, ms, run.complete);
        }
        return finished;
    }

    // ═══════════════════════════════════════════
    // Выход персонажа
    // ═══════════════════════════════════════════

    static exitCharacter(charEl, duration = null, type = null) {
        if (!charEl) return Promise.resolve();
        if (duration === 0) {
            this._cleanAnimClasses(charEl);
            return Promise.resolve();
        }

        const cue = Object.hasOwn(PORTRAIT_EXITS, type) ? PORTRAIT_EXITS[type] : null;
        const ms = cue?.duration ?? (Number.isFinite(duration) ? duration : 600);
        const useCss = charEl.closest('.vn-lite') || matchMedia('(prefers-reduced-motion: reduce)').matches;
        const style = useCss ? 'fade' : cue ? type : null;
        const motion = useCss ? null : cue ? cue.motion : 'exit';
        const key = cue ? type : 'exit';
        const previous = this._characterRuns.get(charEl);
        if (previous?.type === key) return previous.promise;
        this._cleanAnimClasses(charEl);
        if (!motion) return this._playExit(charEl, style, null, key, useCss && cue ? PORTRAIT_EXITS.fade.duration : ms);

        const abort = new AbortController();
        charEl.dataset.exitPending = '';
        const promise = waitForAnimationAssets(preparePortraitMotion(charEl), { signal: abort.signal, timeout: 1500 })
            .then(ready => {
                if (abort.signal.aborted || !charEl.isConnected) return;
                delete charEl.dataset.exitPending;
                if (!ready) stopPortraitMotion(charEl);
                return this._playExit(charEl, style ?? (ready ? null : 'fade'), ready ? motion : null, key, ms);
            });
        this._characterRuns.set(charEl, { type: key, promise, finish: () => abort.abort() });
        return promise;
    }

    static _playExit(el, style, motion, type, ms) {
        ensurePortraitLayer(el);
        this._applyTimed(el, ms);
        el.classList.add('vn-exiting');
        if (style) el.classList.add(`vn-exiting-${style}`);
        el.style.visibility = '';
        const finished = this._waitCharacter(el, ms + 32, false, type);
        if (motion) {
            const run = this._characterRuns.get(el);
            run.isRendering = startPortraitMotion(el, motion, ms, run.complete);
        }
        return finished;
    }

    static _waitCharacter(el, ms, entering, type = null) {
        const run = { type };
        run.promise = new Promise(resolve => {
            let timer;
            run.finish = () => {
                clearTimeout(timer);
                resolve();
            };
            run.complete = () => {
                run.finish();
                // Keep a completed cue reusable until the layout actually removes its portrait.
                if (entering) this._cleanAnimClasses(el);
                else if (!type) this._characterRuns.delete(el);
            };
            const check = () => {
                if (run.isRendering?.()) timer = setTimeout(check, 250);
                else run.complete();
            };
            timer = setTimeout(check, ms);
        });
        this._characterRuns.set(el, run);
        return run.promise;
    }

    // ═══════════════════════════════════════════
    // Смена фона
    // ═══════════════════════════════════════════

    /**
     * Останавливает и отпускает видео внутри элемента, который сейчас будет убран из DOM: оторванный <video> с autoplay
     * продолжает декодироваться и держать память до сборки мусора.
     */
    static releaseVideos(root) {
        const videos = [...(root?.querySelectorAll?.('video') ?? [])];
        if (root?.matches?.('video')) videos.unshift(root);
        videos.forEach(releaseVideo);
    }

    static async switchBackground(overlayEl, newImageUrl, type = 'dissolve', duration = null, isCurrent = () => true,
        { start, direction = 1 } = {}) {
        if (!overlayEl || !newImageUrl) return;

        const run = this._start(overlayEl);
        const { signal } = run;
        let video;
        let revealed = false;
        try {
            // Load video off-screen; the outgoing background stays visible until the incoming media is ready.
            if (VNPreloader.isVideo(newImageUrl)) video = await this._loadVideo(newImageUrl, signal);
            else await VNPreloader.ready(newImageUrl, null, signal);
            const oldBg = overlayEl.querySelector('.vn-bg-layer');
            if (signal.aborted || !isCurrent() || !oldBg) return;
            duration = duration || this.BG_DURATIONS[type] || 1000;

            const newBg = document.createElement('div');
            newBg.className = 'vn-bg-layer vn-bg-transitioning';
            newBg.style.visibility = 'hidden';
            newBg.style.transform = oldBg.style.transform;
            if (video) newBg.appendChild(video);
            else newBg.style.backgroundImage = cssUrl(newImageUrl);
            oldBg.insertAdjacentElement('afterend', newBg);

            const promote = () => {
                newBg.className = 'vn-bg-layer';
                newBg.style.visibility = '';
                if (oldBg.parentNode) { this.releaseVideos(oldBg); oldBg.remove(); }
            };
            const reveal = () => {
                if (revealed) return;
                revealed = true;
                start?.();
            };
            signal.addEventListener('abort', () => {
                if (revealed) promote();
                else newBg.remove();
            }, { once: true });
            try {
                const { playPixiBackground } = await import('./vn-pixi-transitions.js');
                if (!signal.aborted) await playPixiBackground(newBg, newImageUrl, video, type, duration, signal, reveal, direction);
            } catch (error) {
                if (!signal.aborted) console.error('VN: Pixi background transition failed', error);
            }
            if (!revealed && !signal.aborted && isCurrent()) {
                // Keep native playback for animated images and preserve the wipe direction without Pixi.
                const closed = direction === -1 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)';
                const animation = type === 'sweep'
                    ? newBg.animate([{ clipPath: closed }, { clipPath: 'inset(0)' }],
                        { duration, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'both' })
                    : newBg.animate([{ opacity: 0 }, { opacity: 1 }], { duration, fill: 'both' });
                newBg.style.visibility = '';
                reveal();
                await waitForAnimationAssets(animation.finished, { signal });
                animation.cancel();
            }
            if (!signal.aborted && isCurrent()) {
                promote();
                reveal();
            } else if (!signal.aborted) {
                newBg.remove();
            }
        } finally {
            if (video && !video.isConnected) this.releaseVideos(video);
            this._finish(overlayEl, run);
        }
    }

    /** Prepare the video element used by the live scene before starting its transition. */
    static prepareVideo(url, signal) { return this._loadVideo(url, signal); }

    static async _loadVideo(url, signal) {
        const video = createBackgroundVideo(url);
        video.preload = 'auto';
        await waitForVideoFrame(video, { signal, timeoutMs: signal ? undefined : 2500 }).catch(() => {});
        if (!signal?.aborted) video.play().catch(() => {});
        return video;
    }

    // ═══════════════════════════════════════════
    // Занавес поверх всей сцены (flash / black / sweep)
    // ═══════════════════════════════════════════

    /**
     * Накрывает всю сцену, вызывает `swap()` пока она закрыта (там всё меняется мгновенно: фон, персонажи, эффект)
     * и открывает снова. Общая длительность — `timing.bg`.
     */
    static async cover(overlayEl, timing, swap) {
        const run = this._start(overlayEl);
        const { signal } = run;
        const total = Math.max(timing.bg, 300);
        const msIn = Math.round(total * (this.COVER_SPLIT[timing.type] ?? 0.4));
        const msOut = total - msIn;
        try {
            const pixi = await import('./vn-pixi-transitions.js').catch(error => {
                if (!signal.aborted) console.error('VN: Pixi curtain failed to load', error);
            });
            if (signal.aborted || !overlayEl.isConnected) return;
            if (pixi) await pixi.playPixiCover(overlayEl, timing, msIn, msOut, swap, signal);
            else await swap();
        } finally { this._finish(overlayEl, run); }
    }

    static async stage(overlay, timing, swap) {
        if (timing.type === 'orbit') return VNStageTransition.run(overlay, timing, swap);
        if (this.LOOK_TYPES.includes(timing.type)) {
            if (overlay?.classList.contains('minimized') || matchMedia('(prefers-reduced-motion: reduce)').matches) return swap();
            if (!document.startViewTransition) return this.cover(overlay, { ...timing, type: 'black' }, swap);
            return VNStageTransition.run(overlay, timing, swap);
        }
        if (!overlay?.isConnected) return;
        if (overlay.classList.contains('minimized') || matchMedia('(prefers-reduced-motion: reduce)').matches
            || !document.startViewTransition || !CSS.supports('view-transition-class: vn-teleport-cast')) return swap();
        const run = this._start(overlay, timing.type);
        let swapped = false, swapping = false;
        const commit = async () => {
            swapped = swapping = true;
            await swap();
            swapping = false;
        };
        try {
            const { playPixiTeleport } = await import('./vn-pixi-transitions.js');
            if (!run.signal.aborted) await playPixiTeleport(overlay, timing, commit, run.signal);
        } catch (error) {
            if (swapping) throw error;
            if (!run.signal.aborted) console.warn('VN: Pixi teleport skipped:', error.message);
        } finally {
            this._finish(overlay, run);
        }
        // The layout revision guard rejects a stale swap after navigation or close.
        if (!swapped && overlay.isConnected) await swap();
    }

    static cancelStage(overlay) {
        const active = this._running.get(overlay);
        if (active?.type === 'teleport') active.run.abort();
        VNStageTransition.cancel(overlay);
    }

    // ═══════════════════════════════════════════
    // Утилиты
    // ═══════════════════════════════════════════

    /** Overrides the CSS animation length of one character (see `.vn-tr-timed` in vn-characters.css). */
    static _applyTimed(el, ms) {
        el.style.setProperty('--vn-tr-ms', `${ms}ms`);
        el.classList.add('vn-tr-timed');
    }

    static _cleanAnimClasses(el) {
        if (!el) return;
        this._characterRuns.get(el)?.finish();
        this._characterRuns.delete(el);
        delete el.dataset.exitPending;
        if (Object.hasOwn(el.dataset, 'entrancePending')) {
            delete el.dataset.entrancePending;
            el.style.visibility = '';
        }
        stopPortraitMotion(el);
        el.style.removeProperty('--vn-tr-ms');
        el.classList.remove(
            'vn-tr-timed',
            'vn-entering', 'vn-exiting',
            ...this.ENTER_TYPES.map(type => `vn-entering-${type}`),
            ...Object.keys(PORTRAIT_EXITS).map(type => `vn-exiting-${type}`)
        );
    }
}

export { VNTransitions };
