// ============================================================
// canvas/insect-sprites.js — мошки, комары и мухи, нарисованные кодом: кадры дрожания крыльев
// Насекомое смотрит вправо, поворачивает его полёт (particle-motion.js). Вид сверху отдельный только у мухи и комара: у мошек это точка.
// Не использует document/window: работает в воркере.
// ============================================================

export const INSECT_FRAMES = 4;
const W = 48, H = 32;
const SS = 3;
const TAU = Math.PI * 2;

// body — цвет тела, wing — крылья (полупрозрачные), size — длина тела (px при W=48), legs — длина ног, kind — форма
export const INSECT_PALETTES = {
    midge: { kind: 'midge', body: '#241f1c', wing: 'rgba(225,235,245,0.4)', size: 10 },
    mosquito: { kind: 'mosquito', body: '#4a4036', wing: 'rgba(225,235,245,0.38)', size: 14 },
    fly: { kind: 'fly', body: '#1b1d1c', wing: 'rgba(205,225,235,0.45)', size: 12, eye: '#8e2a22' },
};

function makeCanvas(w, h) {
    if (typeof OffscreenCanvas !== 'undefined') return new OffscreenCanvas(w, h);
    return Object.assign(document.createElement('canvas'), { width: w, height: h });
}

function wings(ctx, palette, top, x, y, phase, length, width) {
    // Крылья бьются так быстро, что видны размытым веером: каждый кадр — другое положение веера
    const lift = 0.55 + 0.45 * Math.sin(phase);
    ctx.fillStyle = palette.wing;
    for (const sign of top ? [-1, 1] : [1]) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(top ? sign * (0.5 + 0.7 * lift) : 0.35 + 0.9 * lift);
        ctx.beginPath();
        ctx.ellipse(-length * 0.45, 0, length * 0.55, width * (top ? 1 : 0.8), 0, 0, TAU);
        ctx.fill();
        ctx.restore();
    }
}

function paint(ctx, view, palette, phase) {
    const top = view === 'top';
    const cx = W / 2 + 2, cy = H / 2 + (top ? 0 : 3);
    const s = palette.size;
    ctx.lineCap = 'round';
    ctx.strokeStyle = palette.body;

    if (palette.kind === 'midge') {
        wings(ctx, palette, top, cx, cy - (top ? 0 : 1), phase, s * 1.5, s * 0.34);
        ctx.fillStyle = palette.body;
        ctx.beginPath();
        ctx.ellipse(cx, cy, s * 0.55, s * 0.24, 0, 0, TAU);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx + s * 0.5, cy, s * 0.2, 0, TAU);
        ctx.fill();
        return;
    }

    if (palette.kind === 'mosquito') {
        // Длинное тонкое тело, хоботок и длинные ноги, свисающие вниз
        wings(ctx, palette, top, cx + s * 0.15, cy - (top ? 0 : 1.5), phase, s * 1.15, s * 0.19);
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(cx - s * 0.5, cy);
        ctx.quadraticCurveTo(cx - s * 0.1, cy + (top ? 0 : 0.8), cx + s * 0.32, cy);
        ctx.stroke();
        ctx.fillStyle = palette.body;
        ctx.beginPath();
        ctx.ellipse(cx - s * 0.25, cy, s * 0.4, s * 0.09, 0, 0, TAU);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(cx + s * 0.18, cy, s * 0.2, s * 0.12, 0, 0, TAU);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx + s * 0.4, cy, s * 0.1, 0, TAU);
        ctx.fill();
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(cx + s * 0.5, cy);
        ctx.lineTo(cx + s * 0.78, cy + (top ? 0 : 1.5));
        ctx.stroke();
        ctx.lineWidth = 0.55;
        for (let i = 0; i < 3; i++) {
            const leg = (i - 1) * 0.16 * s;
            for (const sign of top ? [-1, 1] : [1]) {
                ctx.beginPath();
                ctx.moveTo(cx + s * 0.15 + leg, cy);
                ctx.lineTo(cx + s * 0.05 + leg * 1.6 - s * 0.2, cy + sign * (top ? s * 0.5 : s * 0.6));
                ctx.stroke();
            }
        }
        return;
    }

    // Муха: коренастое тело, большие красные глаза, крылья над спиной
    wings(ctx, palette, top, cx - s * 0.05, cy - (top ? 0 : s * 0.12), phase, s * 1.05, s * 0.3);
    ctx.fillStyle = palette.body;
    ctx.beginPath();
    ctx.ellipse(cx - s * 0.18, cy, s * 0.46, s * 0.26, 0, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(cx + s * 0.22, cy, s * 0.22, s * 0.2, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = palette.eye;
    if (top) {
        for (const sign of [-1, 1]) {
            ctx.beginPath();
            ctx.ellipse(cx + s * 0.33, cy + sign * s * 0.14, s * 0.12, s * 0.1, 0, 0, TAU);
            ctx.fill();
        }
    } else {
        ctx.beginPath();
        ctx.ellipse(cx + s * 0.3, cy - s * 0.04, s * 0.14, s * 0.13, 0, 0, TAU);
        ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.beginPath();
    ctx.ellipse(cx - s * 0.22, cy - s * 0.1, s * 0.22, s * 0.07, 0, 0, TAU);
    ctx.fill();
    ctx.lineWidth = 0.7;
    for (let i = 0; i < 3; i++) {
        for (const sign of top ? [-1, 1] : [1]) {
            ctx.beginPath();
            ctx.moveTo(cx + s * (0.05 - i * 0.14), cy + sign * (top ? s * 0.2 : s * 0.2));
            ctx.lineTo(cx + s * (-0.05 - i * 0.16), cy + sign * (top ? s * 0.5 : s * 0.5));
            ctx.stroke();
        }
    }
}

const cache = new Map();

/** Кадры одной палитры и вида: массив из INSECT_FRAMES картинок (ImageBitmap, а без воркера — холсты) */
export function bakeInsectFrames(view, paletteId) {
    const key = `${view}|${paletteId}`;
    let frames = cache.get(key);
    if (!frames) {
        const palette = INSECT_PALETTES[paletteId];
        frames = Array.from({ length: INSECT_FRAMES }, (_, i) => {
            const canvas = makeCanvas(W * SS, H * SS);
            const ctx = canvas.getContext('2d');
            ctx.scale(SS, SS);
            paint(ctx, view, palette, TAU * i / INSECT_FRAMES);
            return typeof canvas.transferToImageBitmap === 'function' ? canvas.transferToImageBitmap() : canvas;
        });
        cache.set(key, frames);
    }
    return frames;
}
