export function clamp(value, min, max) {
    return Math.max(min, Math.min(value, max));
}

export function lerp(start, end, progress) {
    return start + (end - start) * progress;
}

export function smoothstep(start, end, value) {
    const t = clamp((value - start) / (end - start), 0, 1);
    return t * t * (3 - 2 * t);
}
