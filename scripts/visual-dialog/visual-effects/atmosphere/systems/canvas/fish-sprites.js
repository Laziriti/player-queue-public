// ============================================================
// canvas/fish-sprites.js — рыбы, нарисованные кодом: по кадрам изгиба тела, вид сбоку или сверху
// Картинок на диске нет. Кадры запекаются один раз на палитру и вид; рыба всегда смотрит вправо, а поворачивает её полёт (particle-motion.js).
// Не использует document/window: работает в воркере.
// ============================================================

export const FISH_FRAMES = 8;
const W = 160, H = 64;
// Кадры запекаются в двойном разрешении: рыба на сцене может быть крупнее базового размера
const SS = 2;
const TAU = Math.PI * 2;
const SAMPLES = 28;
// Тело кончается у стебля хвоста, дальше идёт хвостовой плавник
const BODY_END = 0.84;

// Цвета — #rrggbb (их смешивают); patches — пятна по телу: s вдоль тела, y от -1 (спина) до 1 (брюхо) в долях толщины, rx — длина в долях тела, ry — в долях толщины
export const FISH_PALETTES = {
    koi_orange: {
        back: '#d9561f', belly: '#f2a15a', fin: 'rgba(245,140,70,0.72)',
        patches: [{ s: 0.26, y: 0.1, rx: 0.12, ry: 0.9, c: '#fff1dc' }, { s: 0.56, y: -0.15, rx: 0.15, ry: 0.8, c: '#fff1dc' },
            { s: 0.4, y: 0.45, rx: 0.07, ry: 0.35, c: '#1e1b1a' }],
    },
    koi_white: {
        back: '#f1ece2', belly: '#ffffff', fin: 'rgba(255,255,255,0.7)',
        patches: [{ s: 0.2, y: 0.05, rx: 0.13, ry: 0.85, c: '#e0472b' }, { s: 0.5, y: -0.1, rx: 0.14, ry: 0.75, c: '#e0472b' },
            { s: 0.66, y: 0.3, rx: 0.06, ry: 0.3, c: '#26211f' }],
    },
    koi_gold: {
        back: '#e8b43c', belly: '#fbe3a0', fin: 'rgba(255,214,110,0.7)',
        patches: [{ s: 0.34, y: -0.1, rx: 0.16, ry: 0.75, c: '#d9561f' }, { s: 0.7, y: 0.2, rx: 0.07, ry: 0.4, c: '#f6f0e4' }],
    },
    goldfish: {
        back: '#f2761c', belly: '#ffc27a', fin: 'rgba(255,150,60,0.62)',
        patches: [{ s: 0.3, y: -0.5, rx: 0.2, ry: 0.4, c: '#ff9a3c' }],
    },
    minnow: {
        back: '#5f7d78', belly: '#e8f0ec', fin: 'rgba(205,222,214,0.5)',
        patches: [{ s: 0.46, y: -0.05, rx: 0.4, ry: 0.2, c: '#2e4b47' }],
    },
    tropical: {
        back: '#2b8bd6', belly: '#8ddcf2', fin: 'rgba(255,205,60,0.78)',
        patches: [{ s: 0.3, y: 0, rx: 0.035, ry: 1.3, c: '#ffd23c' }, { s: 0.52, y: 0, rx: 0.035, ry: 1.3, c: '#ffd23c' }],
    },
};

function makeCanvas(w, h) {
    if (typeof OffscreenCanvas !== 'undefined') return new OffscreenCanvas(w, h);
    return Object.assign(document.createElement('canvas'), { width: w, height: h });
}

export function shade(hex, k) {
    const mix = (c) => Math.round(Math.max(0, Math.min(255, k < 0 ? c * (1 + k) : c + (255 - c) * k)));
    const n = parseInt(hex.slice(1), 16);
    return `rgb(${mix(n >> 16)},${mix((n >> 8) & 255)},${mix(n & 255)})`;
}

/** Толщина (половина) тела на доле s вдоль него; у носа закруглена, у стебля хвоста — тонкая */
function halfThickness(s, T) {
    const t = Math.min(1, s / BODY_END);
    return T * (0.15 * t + 0.85 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.62)), 0.7));
}

function paintFrame(ctx, view, palette, phase) {
    const side = view === 'side';
    const amp = side ? 9 : 13;
    const T = H * (side ? 0.215 : 0.19);
    const x0 = W - 7, length = W - 14;
    const spine = s => ({ x: x0 - s * length, y: H / 2 + amp * Math.pow(s, 1.7) * Math.sin(phase - 2.6 * s) });
    // Нормаль смотрит на спину (вверх у вида сбоку)
    const at = (s, off) => {
        const a = spine(Math.max(0, s - 0.012)), b = spine(Math.min(1, s + 0.012));
        const tx = b.x - a.x, ty = b.y - a.y, k = Math.hypot(tx, ty) || 1;
        const p = spine(s);
        return { x: p.x - ty / k * off, y: p.y + tx / k * off };
    };
    const poly = (points, close = true) => {
        ctx.beginPath();
        points.forEach(([s, off], i) => { const q = at(s, off); if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); });
        if (close) ctx.closePath();
    };
    const body = [];
    for (let i = 0; i <= SAMPLES; i++) { const s = i / SAMPLES * 0.9; body.push([s, halfThickness(s, T)]); }
    for (let i = SAMPLES; i >= 0; i--) { const s = i / SAMPLES * 0.9; body.push([s, -halfThickness(s, T)]); }
    const finColor = palette.fin;

    // Хвост
    ctx.fillStyle = finColor;
    poly([[0.84, 0.16 * T], [0.93, 0.55 * T], [1, 1.25 * T], [0.955, 0.35 * T], [0.915, 0], [0.955, -0.35 * T], [1, -1.25 * T], [0.93, -0.55 * T], [0.84, -0.16 * T]]);
    ctx.fill();

    if (side) {
        // Спинной и анальный плавники сидят на краю тела
        ctx.fillStyle = finColor;
        const dorsal = [[0.3, 0], [0.36, 0.95], [0.44, 0.8], [0.6, 0]].map(([s, h]) => [s, halfThickness(s, T) - 1 + h * T]);
        poly(dorsal);
        ctx.fill();
        const anal = [[0.62, 0], [0.7, 0.55], [0.78, 0]].map(([s, h]) => [s, -(halfThickness(s, T) - 1 + h * T)]);
        poly(anal);
        ctx.fill();
    } else {
        // Сверху брюшные плавники выглядывают по бокам
        ctx.fillStyle = finColor;
        for (const sign of [1, -1]) {
            const flap = 1 + 0.2 * Math.sin(phase + (sign > 0 ? 0 : Math.PI * 0.5));
            poly([[0.52, sign * (halfThickness(0.52, T) - 1)], [0.6, sign * (halfThickness(0.6, T) + 0.55 * T * flap)], [0.66, sign * (halfThickness(0.66, T) - 1)]]);
            ctx.fill();
        }
    }

    // Тело
    const grad = ctx.createLinearGradient(0, H / 2 - T, 0, H / 2 + T);
    if (side) {
        grad.addColorStop(0, shade(palette.back, -0.18));
        grad.addColorStop(0.5, palette.back);
        grad.addColorStop(1, palette.belly);
    } else {
        grad.addColorStop(0, shade(palette.back, -0.22));
        grad.addColorStop(0.5, shade(palette.back, 0.12));
        grad.addColorStop(1, shade(palette.back, -0.22));
    }
    poly(body);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.save();
    poly(body);
    ctx.clip();
    for (const patch of palette.patches ?? []) {
        const c = at(patch.s, -patch.y * halfThickness(patch.s, T));
        ctx.fillStyle = patch.c;
        ctx.beginPath();
        ctx.ellipse(c.x, c.y, patch.rx * length, Math.max(1.5, patch.ry * halfThickness(patch.s, T)), 0, 0, TAU);
        ctx.fill();
    }
    // Блик вдоль спины / по хребту
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = side ? 2.4 : 2;
    ctx.lineCap = 'round';
    const ridge = side ? 0.45 : 0;
    poly(Array.from({ length: 14 }, (_, i) => { const s = 0.12 + i * 0.05; return [s, ridge * halfThickness(s, T)]; }), false);
    ctx.stroke();
    ctx.restore();

    poly(body);
    ctx.strokeStyle = 'rgba(0,0,0,0.2)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Грудной плавник
    ctx.fillStyle = finColor;
    if (side) {
        const root = at(0.22, -0.35 * halfThickness(0.22, T));
        ctx.save();
        ctx.translate(root.x, root.y);
        ctx.rotate(0.5 + 0.28 * Math.sin(phase));
        ctx.beginPath();
        ctx.ellipse(-length * 0.07, 0, length * 0.09, T * 0.3, 0, 0, TAU);
        ctx.fill();
        ctx.restore();
    } else {
        for (const sign of [1, -1]) {
            const flap = 1 + 0.25 * Math.sin(phase + (sign > 0 ? Math.PI : 0));
            poly([[0.2, sign * (halfThickness(0.2, T) - 1)], [0.3, sign * (halfThickness(0.3, T) + 0.8 * T * flap)], [0.35, sign * (halfThickness(0.35, T) - 1)]]);
            ctx.fill();
        }
    }

    // Жабры и глаза
    ctx.strokeStyle = 'rgba(0,0,0,0.22)';
    ctx.lineWidth = 1;
    poly([[0.21, halfThickness(0.21, T) * 0.85], [0.235, 0], [0.21, -halfThickness(0.21, T) * 0.85]], false);
    ctx.stroke();
    ctx.fillStyle = '#14110f';
    const eyes = side ? [0.3] : [0.62, -0.62];
    for (const e of eyes) {
        const q = at(0.1, e * halfThickness(0.1, T));
        ctx.beginPath();
        ctx.arc(q.x, q.y, T * (side ? 0.2 : 0.15), 0, TAU);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.fillRect(q.x + 0.3, q.y - T * 0.12, 1.2, 1.2);
        ctx.fillStyle = '#14110f';
    }
}

const cache = new Map();

/** Кадры одной палитры и вида: массив из FISH_FRAMES картинок (ImageBitmap, а без воркера — холсты) */
export function bakeFishFrames(view, paletteId) {
    const palette = FISH_PALETTES[paletteId];
    const key = `${view}|${paletteId}`;
    let frames = cache.get(key);
    if (!frames) {
        frames = Array.from({ length: FISH_FRAMES }, (_, i) => {
            const canvas = makeCanvas(W * SS, H * SS);
            const ctx = canvas.getContext('2d');
            ctx.scale(SS, SS);
            paintFrame(ctx, view, palette, TAU * i / FISH_FRAMES);
            return typeof canvas.transferToImageBitmap === 'function' ? canvas.transferToImageBitmap() : canvas;
        });
        cache.set(key, frames);
    }
    return frames;
}
