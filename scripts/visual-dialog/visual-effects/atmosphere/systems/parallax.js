// ============================================================
// systems/parallax.js — Параллакс-эффект и медленный zoom
// ============================================================

export class ParallaxSystem {
    // Дефолтные настройки
    static DEFAULT_SHIFT = 12;      // Максимальное смещение (px) при depth=50
    static BASE_SCALE = 1.03;       // Базовый масштаб
    static MAX_ZOOM_EXTRA = 0.05;   // Дополнительный zoom за время
    static ZOOM_DURATION = 120;     // Время полного zoom (секунды)
    static LERP_FACTOR = 0.03;      // Плавность следования за мышью
    static KB_SPEED = 0.0000006;    // Скорость дрейфа Ken Burns за тик
    static KB_MAX = 0.25;           // Макс. смещение KB (доля maxShift)

    constructor() {
        this._overlayEl = null;
        this._bgLayer = null;
        this._mouseX = 0.5;
        this._mouseY = 0.5;
        this._currentX = 0.5;
        this._currentY = 0.5;
        this._zoomStart = 0;
        this._active = false;
        this._rafId = null;
        this._boundMouseMove = null;
        this._enabled = true;
        this._maxShift = ParallaxSystem.DEFAULT_SHIFT;
        this._frameZoom = 'inherit';
        this._frameDrift = 'inherit';
        this._motionPreference = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');

        // Camera system
        this._camera = null;

        // Ken Burns drift
        this._kbEnabled = false;
        this._kbDirectionX = 0;
        this._kbDirectionY = 0;
        this._kbOffsetX = 0;
        this._kbOffsetY = 0;
    }

    /**
     * Подключить камеру (вызывается из VNAtmosphere)
     */
    setCameraSystem(camera) {
        this._camera = camera;
    }

    /**
     * Обновить параметры на лету (вызывается из onChange настроек)
     * @param {{ enabled?: boolean, depth?: number, kenBurns?: { enabled: boolean, direction: string } }} options
     */
    setOptions({ enabled, depth, kenBurns } = {}) {
        if (enabled !== undefined) this._enabled = enabled;
        if (depth !== undefined) this._maxShift = depth * 0.24; // 50→12px, 100→24px
        if (kenBurns !== undefined) {
            this._kbEnabled = kenBurns.enabled;
            if (!kenBurns.enabled || kenBurns.direction === 'none') {
                this._kbDirectionX = 0;
                this._kbDirectionY = 0;
            } else if (kenBurns.direction === 'random') {
                this._kbDirectionX = Math.random() > 0.5 ? 1 : -1;
                this._kbDirectionY = (Math.random() - 0.5) * 0.6;
            } else if (kenBurns.direction === 'left') {
                this._kbDirectionX = -1;
                this._kbDirectionY = 0.15;
            } else if (kenBurns.direction === 'right') {
                this._kbDirectionX = 1;
                this._kbDirectionY = -0.15;
            }
            this._kbOffsetX = 0;
            this._kbOffsetY = 0;
        }
    }

    setFrameMotion({ zoom = 'inherit', drift = 'inherit' } = {}) {
        if (zoom === this._frameZoom && drift === this._frameDrift) return;
        this._frameZoom = zoom;
        this._frameDrift = drift;
        this.resetZoom();
    }

    /**
     * Запустить параллакс для overlay
     * @param {HTMLElement} overlayEl — корневой overlay-элемент
     * @param {{ enabled?: boolean, depth?: number }} options
     */
    start(overlayEl, options = {}) {
        this.setOptions(options);
        this._overlayEl = overlayEl;
        this._bgLayer = overlayEl.querySelector('.vn-bg-layer');
        if (!this._bgLayer) return;

        this._active = true;
        this._zoomStart = Date.now();
        this._isAnimated = this._checkAnimatedBg();
        this._lastTransform = '';

        this._boundMouseMove = (e) => {
            this._mouseX = e.clientX / window.innerWidth;
            this._mouseY = e.clientY / window.innerHeight;
        };
        document.addEventListener('mousemove', this._boundMouseMove, { passive: true });

        this._tick();
    }

    /**
     * Остановить параллакс
     */
    stop() {
        this._active = false;

        if (this._boundMouseMove) {
            document.removeEventListener('mousemove', this._boundMouseMove);
            this._boundMouseMove = null;
        }

        if (this._rafId) {
            cancelAnimationFrame(this._rafId);
            this._rafId = null;
        }

        this._overlayEl = null;
        this._bgLayer = null;
    }

    /**
     * Сбросить zoom (начать заново)
     */
    resetZoom() {
        this._zoomStart = Date.now();
        this._isAnimated = this._checkAnimatedBg();
        this._kbOffsetX = 0;
        this._kbOffsetY = 0;
    }

    /**
     * Активен ли параллакс
     */
    get active() {
        return this._active;
    }

    // ─── Private ─────────────────────────────────────────────

    _checkAnimatedBg() {
        if (!this._bgLayer) return false;
        if (this._bgLayer.querySelector('.vn-bg-video')) return true;
        const bgUrl = this._bgLayer.style.backgroundImage || '';
        return /\.gif(\?|"|$)/i.test(bgUrl);
    }

    _tick() {
        if (!this._active) return;

        if (!this._bgLayer?.parentNode) {
            this._bgLayer = this._overlayEl?.querySelector('.vn-bg-layer:not([class*="vn-bg-transition"])');
            if (!this._bgLayer) {
                this._rafId = requestAnimationFrame(() => this._tick());
                return;
            }
            this._isAnimated = this._checkAnimatedBg();
        }

        // Под калейдоскопом слой фона не двигаем: его потомки (клинья с clip-path и анимацией) при покадровом
        // transform родителя мерцают тёмными многоугольниками, а сам эффект и так в постоянном движении
        // То же под «Кубами»: на слое лежит трёхмерная стена с перспективой, покадровый transform родителя заставил бы её перерисовываться
        // Под «Старым телевизором» экран неподвижен: параллакс сдвигал бы чёрные углы кинескопа относительно строк
        // То же под «Дверным глазком»: линза и дверь нарисованы на одном холсте
        const kaleido = ['kaleidoscope', 'cubes', 'old_tv', 'peephole'].some(name => this._overlayEl?.classList.contains(`vn-vfx-${name}`));

        const zoom = this._frameZoom === 'on';
        const drift = this._frameDrift === 'left' || this._frameDrift === 'right';
        const contain = this._overlayEl.hasAttribute('data-frame-contain');
        const follow = this._enabled && !this._isAnimated && !kaleido && !contain;
        if (this._motionPreference?.matches || this._overlayEl.classList.contains('minimized') || !(follow || zoom || drift)) {
            this._currentX = 0.5;
            this._currentY = 0.5;
            // Смотрим на реальный стиль, а не на _lastTransform: после stop()+start() счётчик обнуляется,
            // а старый transform на слое остаётся
            if (this._bgLayer.style.transform !== '') this._bgLayer.style.transform = '';
            this._lastTransform = '';
        } else {
            const elapsed = (Date.now() - this._zoomStart) / 1000;
            const zoomProgress = Math.min(elapsed / ParallaxSystem.ZOOM_DURATION, 1);
            const zoomAmount = zoom || (follow && this._frameZoom === 'inherit') ? zoomProgress * ParallaxSystem.MAX_ZOOM_EXTRA : 0;
            const scale = (contain ? 1 : ParallaxSystem.BASE_SCALE) + zoomAmount;

            const diffX = this._mouseX - this._currentX;
            const diffY = this._mouseY - this._currentY;
            if (follow && (Math.abs(diffX) > 0.0005 || Math.abs(diffY) > 0.0005)) {
                this._currentX += diffX * ParallaxSystem.LERP_FACTOR;
                this._currentY += diffY * ParallaxSystem.LERP_FACTOR;
            }

            // Ken Burns drift
            if (follow && this._frameDrift === 'inherit' && this._kbEnabled && this._kbDirectionX) {
                const kbMax = this._maxShift * ParallaxSystem.KB_MAX;
                this._kbOffsetX += this._kbDirectionX * ParallaxSystem.KB_SPEED * this._maxShift;
                this._kbOffsetY += this._kbDirectionY * ParallaxSystem.KB_SPEED * this._maxShift;
                this._kbOffsetX = Math.max(-kbMax, Math.min(kbMax, this._kbOffsetX));
                this._kbOffsetY = Math.max(-kbMax, Math.min(kbMax, this._kbOffsetY));
            }

            // Camera system
            this._camera?.tick();
            const cam = (follow && this._camera?.getOffset()) || { dx: 0, dy: 0, scale: 1.0 };

            const driftOffset = drift ? (this._frameDrift === 'left' ? 1 : -1) * 12 * Math.min(elapsed / 24, 1) : 0;
            const dx = (follow ? (this._currentX - 0.5) * this._maxShift : 0) + cam.dx + this._kbOffsetX + driftOffset;
            const dy = (follow ? (this._currentY - 0.5) * this._maxShift : 0) + cam.dy + this._kbOffsetY;
            const finalScale = scale * cam.scale;
            const t = `translate3d(${-dx.toFixed(2)}px,${-dy.toFixed(2)}px,0) scale(${finalScale.toFixed(4)})`;
            if (t !== this._lastTransform) {
                this._bgLayer.style.transform = t;
                this._lastTransform = t;
            }
        }

        this._rafId = requestAnimationFrame(() => this._tick());
    }
}
