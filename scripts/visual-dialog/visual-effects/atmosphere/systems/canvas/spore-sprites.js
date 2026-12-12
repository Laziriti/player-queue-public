const TAU = Math.PI * 2;
const FRAMES = 48;
const SIZE = 72;
const cache = new Map();

function oval(ctx, x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
    ctx.fillStyle = fill;
    ctx.fill();
}

function paint(ctx, iris, phase) {
    const t = TAU * phase;
    const pulse = (0.5 - 0.5 * Math.cos(t)) ** 4;
    const light = iris ? '#acff94' : '#73ffec';
    const rim = iris ? '#34e8ac' : '#c08aff';
    const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, 44);
    halo.addColorStop(0, light);
    halo.addColorStop(0.35, rim + '68');
    halo.addColorStop(1, rim + '00');
    ctx.globalAlpha = 0.62 + 0.38 * pulse;
    oval(ctx, 0, 0, 44, 44, halo);

    // A travelling bend runs down each filament, with luminous beads at the tips.
    for (let i = -2; i <= 2; i++) {
        const sway = t + i * 1.7;
        const x = i * (11 + pulse * 4) + 7 * Math.sin(sway);
        const y = 46 - i * i * 6 + 4 * Math.cos(sway);
        ctx.beginPath();
        ctx.moveTo(i * 3, 5);
        ctx.bezierCurveTo(i * 14, 14, x - 14 * Math.cos(sway), y - 10, x, y);
        ctx.bezierCurveTo(x - 14 * Math.cos(sway) - 3, y - 10, i * 14 - 4, 14, i * 3 - 5, 5);
        ctx.fillStyle = i % 2 ? light : rim;
        ctx.fill();
        oval(ctx, x, y, 1.65, 1.65, light);
    }

    // Seeds leave the crown on contraction and fade before the next cycle.
    for (let i = -3; i <= 3; i++) {
        const age = (phase + 0.64 - Math.abs(i) * 0.05) % 1;
        const angle = i * 0.7 + 0.18 * Math.sin(t + i);
        const radius = 10 + (39 - Math.abs(i % 3) * 6) * age * (2 - age);
        ctx.globalAlpha = Math.sin(Math.PI * age);
        oval(ctx, radius * Math.sin(angle), -radius * Math.cos(angle), 2.4, 2.4, i % 2 ? light : rim);
    }
    ctx.globalAlpha = 1;
    ctx.scale(1 - 0.17 * pulse, 1 + 0.1 * pulse);
    const shell = ctx.createRadialGradient(0, 0, 2, 0, 0, 17);
    shell.addColorStop(0, '#041023');
    shell.addColorStop(0.62, iris ? '#0c4343' : '#352353');
    shell.addColorStop(1, rim);
    for (let i = 0; i < (iris ? 8 : 5); i++) {
        ctx.save();
        ctx.rotate(i * TAU / (iris ? 8 : 5) + 0.25 * Math.sin(t));
        const tip = (iris ? 19 : 23) + 4 * pulse;
        ctx.beginPath();
        ctx.moveTo(-8, -5);
        ctx.quadraticCurveTo(-8, -14, 3, -tip);
        ctx.quadraticCurveTo(0, -14, 8, -5);
        ctx.fillStyle = shell;
        ctx.fill();
        ctx.restore();
    }
    oval(ctx, 0, 0, 15, 15, shell);
    oval(ctx, 0, 0, 10, 10, '#051225');
    oval(ctx, 0, 0, 8, 4 + 5 * pulse, light);
    if (iris) oval(ctx, 1.6 * Math.sin(t), 0, 2.3, 6 + 3 * pulse, '#041121');
    else oval(ctx, 0, 0, 4, 3 + 3 * pulse, '#efffff');
    oval(ctx, -5, -6, 2, 1.6, '#ffffff');
}

export function bakeSporeFrames(_, palette) {
    if (!cache.has(palette)) {
        const frames = Array.from({ length: FRAMES }, (_, i) => {
            const canvas = typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(SIZE, SIZE)
                : Object.assign(document.createElement('canvas'), { width: SIZE, height: SIZE });
            const ctx = canvas.getContext('2d');
            ctx.translate(SIZE / 2, SIZE / 2);
            ctx.scale(SIZE / 112, SIZE / 112);
            paint(ctx, palette === 'iris', i / FRAMES);
            return canvas.transferToImageBitmap?.() ?? canvas;
        });
        cache.set(palette, frames);
    }
    return cache.get(palette);
}
