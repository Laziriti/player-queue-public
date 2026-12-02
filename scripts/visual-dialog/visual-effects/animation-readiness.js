/** Resolve to the prepared resource, or undefined when it fails, expires or is cancelled. */
export function waitForAnimationAssets(task, { signal, timeout } = {}) {
    return new Promise(resolve => {
        let timer;
        const finish = value => {
            clearTimeout(timer);
            signal?.removeEventListener('abort', cancel);
            resolve(value);
        };
        const cancel = () => finish(undefined);
        Promise.resolve(task).then(finish, cancel);
        if (signal?.aborted) return cancel();
        signal?.addEventListener('abort', cancel, { once: true });
        if (timeout != null) timer = setTimeout(cancel, timeout);
    });
}

/** Elapsed milliseconds from the first draw. Consecutive draws can share the same timestamp. */
export function animationElapsed(isReady = () => true) {
    let lastFrame;
    let elapsed = 0;
    return now => {
        if (lastFrame === undefined && !isReady()) return 0;
        if (lastFrame !== undefined) elapsed += Math.min(Math.max(0, now - lastFrame), 100);
        lastFrame = Math.max(lastFrame ?? now, now);
        return elapsed;
    };
}
