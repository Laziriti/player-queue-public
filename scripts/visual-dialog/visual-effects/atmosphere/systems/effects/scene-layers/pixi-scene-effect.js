/** Owns one effect's canvas, animation loop and redraw observer. */
export class PixiSceneEffect {
    #lifetime = new AbortController();
    #frame = null;
    #resize;
    surface = null;
    overlay = null;

    constructor({ label, canvasClass, maxDimension }) {
        this.label = label;
        this.canvasClass = canvasClass;
        this.maxDimension = maxDimension;
    }

    get signal() { return this.#lifetime.signal; }

    async mount(overlay, load, initialize) {
        const { signal } = this;
        if (signal.aborted || this.overlay) return;
        this.overlay = overlay;
        let pendingSurface;
        try {
            const [{ PixiSceneSurface }, resource] = await Promise.all([
                import('./pixi-scene-surface.js'), load(),
            ]);
            if (signal.aborted) return;
            pendingSurface = new PixiSceneSurface();
            const onLost = () => this.fail(new Error('WebGL context lost'));
            if (!await pendingSurface.mount(overlay, this.canvasClass, signal, onLost, this.maxDimension)
                || signal.aborted) return;
            this.surface = pendingSurface;
            pendingSurface = null;
            initialize(resource, this.surface);
        } catch (error) {
            this.fail(error);
        } finally {
            pendingSurface?.destroy();
        }
    }

    observeResize(redraw) {
        this.#resize?.disconnect();
        this.#resize = new ResizeObserver(redraw);
        this.#resize.observe(this.overlay);
    }

    startAnimation(draw) {
        this.stopAnimation();
        if (this.signal.aborted) return;
        const tick = now => {
            const frame = this.#frame;
            draw(now);
            // Drawing can stop or replace the loop.
            if (this.#frame === frame) this.#frame = requestAnimationFrame(tick);
        };
        this.#frame = requestAnimationFrame(tick);
    }

    stopAnimation() {
        if (this.#frame !== null) cancelAnimationFrame(this.#frame);
        this.#frame = null;
    }

    fail(error) {
        if (this.signal.aborted) return;
        console.error(`VN: Pixi ${this.label} failed`, error);
        this.stop();
    }

    stop() {
        if (this.signal.aborted) return;
        this.#lifetime.abort();
        this.stopAnimation();
        this.#resize?.disconnect();
        try {
            this.dispose();
        } finally {
            const { surface } = this;
            this.surface = this.overlay = null;
            surface?.destroy();
        }
    }

    /** Effects release meshes and auxiliary layers before the renderer is destroyed. */
    dispose() {}
}
