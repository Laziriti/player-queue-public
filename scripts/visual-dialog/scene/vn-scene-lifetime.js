// Deferred work belongs to one overlay, never to whichever overlay happens to be current later.
export class VNSceneLifetime {
    constructor(overlay) {
        this.overlay = overlay;
        this.active = true;
        this._abort = new AbortController();
        this._tasks = new Map();
    }

    get signal() { return this._abort.signal; }

    timeout(fn, ms, onCancel = () => {}) {
        if (!this.active) return;
        const id = setTimeout(() => {
            this._tasks.delete(id);
            if (this.active) fn();
        }, ms);
        this._tasks.set(id, onCancel);
        return id;
    }

    dispose() {
        this.active = false;
        this._abort.abort();
        for (const [id, onCancel] of this._tasks) {
            clearTimeout(id);
            onCancel();
        }
        this._tasks.clear();
    }
}
