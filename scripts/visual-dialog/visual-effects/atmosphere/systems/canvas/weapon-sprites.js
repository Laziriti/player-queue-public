// ============================================================
// canvas/weapon-sprites.js — мечи и стрелы, нарисованные кодом: кадры вращения вокруг продольной оси
// Картинок на диске нет. Остриё смотрит вправо; поворот по траектории делает particle-motion.js (weapon).
// Объём даёт крен: клинок сужается до кромки, гарда и оперение сжимаются, блик скользит по граням.
// Не использует document/window: работает в воркере.
// ============================================================

import { shade } from './fish-sprites.js';

// Крен идёт до 1.2 оборота в секунду, поэтому кадров достаточно, чтобы соседние отличались на несколько градусов
export const WEAPON_FRAMES = 48;
const SS = 2;
const TAU = Math.PI * 2;
const SIZE = { sword: [192, 64], arrow: [192, 48], spear: [224, 48], dagger: [128, 48], axe: [160, 96] };
// Свет падает сверху-спереди: яркость грани зависит от угла крена
const LIGHT = 0.8;

// Цвета — #rrggbb (их смешивают); glow — свечение вокруг оружия, rune — знаки на клинке, gem — камень в гарде
export const WEAPON_PALETTES = {
    sword_steel: { kind: 'sword', blade: '#c9d1d9', edge: '#f5f8fb', dark: '#5d6772', guard: '#8a6a3a', grip: '#3a2a22', pommel: '#9a7a44' },
    sword_iron: { kind: 'sword', blade: '#8d949b', edge: '#cfd5da', dark: '#444b52', guard: '#5a4a3a', grip: '#2b2420', pommel: '#6b5a46' },
    sword_magic: { kind: 'sword', blade: '#7aa6ff', edge: '#e4f0ff', dark: '#2c3f8f', guard: '#4a3a8a', grip: '#22204a', pommel: '#8fb4ff',
        glow: 'rgba(110,160,255,0.95)', rune: '#d8ecff' },
    sword_legend: { kind: 'sword', blade: '#fff0c4', edge: '#ffffff', dark: '#c79a3a', guard: '#e2b13c', grip: '#6a1f2a', pommel: '#ffd86a',
        glow: 'rgba(255,200,80,0.95)', rune: '#fff6d0', gem: '#ff3b5c' },
    arrow_wood: { kind: 'arrow', shaft: '#a97c50', dark: '#6b4a2a', head: '#b8c0c8', vane: '#e8e0cf', nock: '#5a3a22' },
    arrow_magic: { kind: 'arrow', shaft: '#6c4fb8', dark: '#3a2a80', head: '#9fd0ff', vane: '#7ad7ff', nock: '#2c2060', glow: 'rgba(120,180,255,0.95)' },
    arrow_golden: { kind: 'arrow', shaft: '#e2b13c', dark: '#a8761c', head: '#fff0c4', vane: '#ffffff', nock: '#8a5a1c', glow: 'rgba(255,200,80,0.95)' },
    // cloth — вымпел под наконечником копья
    spear_wood: { kind: 'spear', shaft: '#9a6f45', dark: '#5f4126', head: '#c4ccd4', cloth: '#a32b2b', ring: '#7a5a2e' },
    spear_magic: { kind: 'spear', shaft: '#5a4aa8', dark: '#2c2468', head: '#9fd0ff', cloth: '#5fd0ff', ring: '#8fb4ff', glow: 'rgba(120,180,255,0.95)' },
    spear_golden: { kind: 'spear', shaft: '#e2b13c', dark: '#a8761c', head: '#fff0c4', cloth: '#d6203c', ring: '#ffd86a', glow: 'rgba(255,200,80,0.95)' },
    dagger_steel: { kind: 'dagger', blade: '#bcc5cd', edge: '#f2f6fa', dark: '#566069', guard: '#7a5c34', grip: '#33261f', pommel: '#8a6c3c' },
    dagger_magic: { kind: 'dagger', blade: '#8a7aff', edge: '#e8e2ff', dark: '#3a2c9a', guard: '#3a2c7a', grip: '#1f1a44', pommel: '#a99cff', glow: 'rgba(150,130,255,0.95)' },
    dagger_legend: { kind: 'dagger', blade: '#ffe9b0', edge: '#ffffff', dark: '#c79a3a', guard: '#e2b13c', grip: '#6a1f2a', pommel: '#ffd86a', glow: 'rgba(255,200,80,0.95)', gem: '#ff3b5c' },
    axe_iron: { kind: 'axe', blade: '#9aa2aa', edge: '#e6ebef', dark: '#4a5158', haft: '#7a5636', band: '#5a4a3a' },
    axe_magic: { kind: 'axe', blade: '#6f9cff', edge: '#e4f0ff', dark: '#2c3f8f', haft: '#3a3070', band: '#8fb4ff', glow: 'rgba(110,160,255,0.95)' },
    axe_legend: { kind: 'axe', blade: '#ffe9b0', edge: '#ffffff', dark: '#c79a3a', haft: '#6a1f2a', band: '#ffd86a', glow: 'rgba(255,200,80,0.95)', gem: '#ff3b5c' },
};

function makeCanvas(w, h) {
    if (typeof OffscreenCanvas !== 'undefined') return new OffscreenCanvas(w, h);
    return Object.assign(document.createElement('canvas'), { width: w, height: h });
}

// Яркость грани, чья нормаль повёрнута на angle: от -0.4 (тень) до 0.45 (блик)
const lit = angle => -0.4 + 0.85 * (0.5 + 0.5 * Math.cos(angle - LIGHT));

function paintSword(ctx, p, roll) {
    const [, H] = SIZE.sword;
    const cy = H / 2;
    const face = Math.abs(Math.cos(roll));
    const glow = p.glow;
    const blur = glow ? 8 * SS : 0;
    // Лезвие: ромбовидное сечение, видимая ширина = ширина * |cos|, но не уже кромки
    const half = x => {
        const t = (x - 48) / 134;
        const w = t < 0.78 ? 9 - 2 * t : 7.4 * (1 - (t - 0.78) / 0.22) ** 0.9;
        return Math.max(0, w) * face + (w > 0 ? 1.1 : 0);
    };
    const xs = Array.from({ length: 28 }, (_, i) => 48 + i * 134 / 27);
    const outline = (sign) => xs.map(x => [x, cy + sign * half(x)]);

    if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = blur; }
    for (const [sign, angle] of [[-1, roll + 1.1], [1, roll - 1.1]]) {
        ctx.fillStyle = shade(p.blade, lit(angle));
        ctx.beginPath();
        ctx.moveTo(48, cy);
        outline(sign).forEach(([x, y]) => ctx.lineTo(x, y));
        ctx.lineTo(182, cy);
        ctx.closePath();
        ctx.fill();
    }
    ctx.shadowBlur = 0;
    ctx.shadowColor = 'transparent';

    // Гребень, кромки и долы
    ctx.lineCap = 'round';
    ctx.strokeStyle = p.dark;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 0.7 + 1.1 * face;
    ctx.beginPath();
    ctx.moveTo(56, cy);
    ctx.lineTo(148, cy);
    ctx.stroke();
    ctx.globalAlpha = 0.55 + 0.45 * face;
    ctx.strokeStyle = p.edge;
    ctx.lineWidth = 0.9;
    for (const sign of [-1, 1]) {
        ctx.beginPath();
        outline(sign).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.stroke();
    }
    if (p.rune) {
        ctx.globalAlpha = face * face;
        ctx.strokeStyle = p.rune;
        ctx.shadowColor = p.glow;
        ctx.shadowBlur = 5 * SS;
        ctx.lineWidth = 1.1;
        for (let x = 66; x < 140; x += 14) {
            ctx.beginPath();
            ctx.moveTo(x, cy - 2.6 * face);
            ctx.lineTo(x + 4, cy + 2.6 * face);
            ctx.moveTo(x + 4, cy - 2.6 * face);
            ctx.lineTo(x, cy + 2.6 * face);
            ctx.stroke();
        }
        ctx.shadowBlur = 0;
    }
    ctx.globalAlpha = 1;

    // Рукоять: цилиндр с обмоткой
    const grip = ctx.createLinearGradient(0, cy - 3.4, 0, cy + 3.4);
    grip.addColorStop(0, shade(p.grip, 0.3));
    grip.addColorStop(0.5, shade(p.grip, 0));
    grip.addColorStop(1, shade(p.grip, -0.45));
    ctx.fillStyle = grip;
    ctx.fillRect(12, cy - 3.4, 31, 6.8);
    ctx.strokeStyle = shade(p.grip, -0.6);
    ctx.lineWidth = 1;
    for (let x = 15; x < 42; x += 4.5) {
        ctx.beginPath();
        ctx.moveTo(x, cy - 3.4);
        ctx.lineTo(x + 2.6, cy + 3.4);
        ctx.stroke();
    }

    // Гарда: брус поперёк клинка, при крене к зрителю сжимается до торца
    const reach = 2.6 + 13 * face;
    const guard = ctx.createLinearGradient(0, cy - reach, 0, cy + reach);
    guard.addColorStop(0, shade(p.guard, lit(roll + 1.1)));
    guard.addColorStop(1, shade(p.guard, lit(roll - 1.1)));
    if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = blur * 0.6; }
    ctx.fillStyle = guard;
    ctx.beginPath();
    ctx.roundRect(41, cy - reach, 8, reach * 2, 2.5);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(45, cy - reach, 3.1, 0, TAU);
    ctx.arc(45, cy + reach, 3.1, 0, TAU);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.shadowColor = 'transparent';
    if (p.gem) {
        ctx.fillStyle = p.gem;
        ctx.shadowColor = p.gem;
        ctx.shadowBlur = 5 * SS;
        ctx.beginPath();
        ctx.arc(45, cy, 2.6, 0, TAU);
        ctx.fill();
        ctx.shadowBlur = 0;
    }

    // Навершие
    const pommel = ctx.createRadialGradient(6.2, cy - 2, 1, 8.5, cy, 6);
    pommel.addColorStop(0, shade(p.pommel, 0.55));
    pommel.addColorStop(1, shade(p.pommel, -0.4));
    ctx.fillStyle = pommel;
    ctx.beginPath();
    ctx.arc(8.5, cy, 5.4, 0, TAU);
    ctx.fill();
}

function paintArrow(ctx, p, roll) {
    const [, H] = SIZE.arrow;
    const cy = H / 2;
    const glow = p.glow;
    if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = 7 * SS; }

    // Три пера под 120°: проекция на экран — cos, глубина — sin. Дальние рисуем под древком, ближние над ним.
    const vanes = [0, 1, 2].map(k => {
        const a = roll + k * TAU / 3;
        return { y: 9.5 * Math.cos(a), z: Math.sin(a), a };
    }).sort((u, v) => u.z - v.z);
    const drawVane = ({ y, z, a }) => {
        ctx.fillStyle = shade(p.vane, lit(a) * (0.55 + 0.45 * Math.abs(Math.cos(a))));
        // Перо самое высокое у хвоста и сходит на нет к наконечнику
        ctx.beginPath();
        ctx.moveTo(19, cy);
        ctx.lineTo(16, cy + y);
        ctx.lineTo(48, cy + y * 0.55);
        ctx.lineTo(62, cy);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = shade(p.vane, -0.35);
        ctx.globalAlpha = 0.5;
        ctx.lineWidth = 0.7;
        ctx.stroke();
        ctx.globalAlpha = 1;
    };
    for (const v of vanes) if (v.z < 0) drawVane(v);

    const shaft = ctx.createLinearGradient(0, cy - 2, 0, cy + 2);
    shaft.addColorStop(0, shade(p.shaft, 0.4));
    shaft.addColorStop(0.45, shade(p.shaft, 0));
    shaft.addColorStop(1, shade(p.dark, -0.1));
    ctx.fillStyle = shaft;
    ctx.fillRect(14, cy - 1.9, 140, 3.8);
    ctx.fillStyle = p.nock;
    ctx.beginPath();
    ctx.roundRect(8, cy - 2.4, 9, 4.8, 1.8);
    ctx.fill();
    for (const v of vanes) if (v.z >= 0) drawVane(v);

    // Наконечник: листовидный, граней две, блик перетекает с одной на другую
    const face = Math.abs(Math.cos(roll));
    const spread = 2.2 + 3.6 * face;
    for (const [sign, angle] of [[-1, roll + 1.1], [1, roll - 1.1]]) {
        ctx.fillStyle = shade(p.head, lit(angle));
        ctx.beginPath();
        ctx.moveTo(150, cy);
        ctx.lineTo(158, cy + sign * spread);
        ctx.lineTo(184, cy);
        ctx.closePath();
        ctx.fill();
    }
    ctx.shadowBlur = 0;
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = shade(p.head, 0.6);
    ctx.globalAlpha = 0.6;
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(152, cy);
    ctx.lineTo(182, cy);
    ctx.stroke();
    ctx.globalAlpha = 1;
}

// Две грани клинка с разным светом: при крене блик перетекает с одной на другую
function facets(ctx, color, roll, cy, xs, half, tip) {
    for (const [sign, angle] of [[-1, roll + 1.1], [1, roll - 1.1]]) {
        ctx.fillStyle = shade(color, lit(angle));
        ctx.beginPath();
        ctx.moveTo(xs[0], cy);
        xs.forEach(x => ctx.lineTo(x, cy + sign * half(x)));
        ctx.lineTo(tip, cy);
        ctx.closePath();
        ctx.fill();
    }
}

const span = (from, to, n = 24) => Array.from({ length: n }, (_, i) => from + i * (to - from) / (n - 1));

function paintDagger(ctx, p, roll) {
    const [, H] = SIZE.dagger;
    const cy = H / 2;
    const face = Math.abs(Math.cos(roll));
    const half = x => {
        const t = (x - 40) / 84;
        const w = t < 0.7 ? 5.2 - 0.6 * t : 4.8 * (1 - (t - 0.7) / 0.3) ** 0.9;
        return Math.max(0, w) * face + (w > 0 ? 0.9 : 0);
    };
    if (p.glow) { ctx.shadowColor = p.glow; ctx.shadowBlur = 7 * SS; }
    facets(ctx, p.blade, roll, cy, span(40, 124), half, 124);
    ctx.shadowBlur = 0;
    ctx.shadowColor = 'transparent';

    ctx.lineCap = 'round';
    ctx.strokeStyle = p.dark;
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 0.6 + 0.9 * face;
    ctx.beginPath();
    ctx.moveTo(44, cy);
    ctx.lineTo(100, cy);
    ctx.stroke();
    ctx.globalAlpha = 0.55 + 0.45 * face;
    ctx.strokeStyle = p.edge;
    ctx.lineWidth = 0.8;
    for (const sign of [-1, 1]) {
        ctx.beginPath();
        span(40, 124).forEach((x, i) => (i ? ctx.lineTo(x, cy + sign * half(x)) : ctx.moveTo(x, cy + sign * half(x))));
        ctx.stroke();
    }
    ctx.globalAlpha = 1;

    const grip = ctx.createLinearGradient(0, cy - 2.8, 0, cy + 2.8);
    grip.addColorStop(0, shade(p.grip, 0.3));
    grip.addColorStop(0.5, p.grip);
    grip.addColorStop(1, shade(p.grip, -0.45));
    ctx.fillStyle = grip;
    ctx.fillRect(13, cy - 2.8, 22, 5.6);
    ctx.strokeStyle = shade(p.grip, -0.6);
    ctx.lineWidth = 0.9;
    for (let x = 16; x < 34; x += 3.8) {
        ctx.beginPath();
        ctx.moveTo(x, cy - 2.8);
        ctx.lineTo(x + 2.2, cy + 2.8);
        ctx.stroke();
    }

    const reach = 2.2 + 8 * face;
    const guard = ctx.createLinearGradient(0, cy - reach, 0, cy + reach);
    guard.addColorStop(0, shade(p.guard, lit(roll + 1.1)));
    guard.addColorStop(1, shade(p.guard, lit(roll - 1.1)));
    ctx.fillStyle = guard;
    ctx.beginPath();
    ctx.roundRect(34, cy - reach, 6, reach * 2, 2);
    ctx.fill();
    if (p.gem) {
        ctx.fillStyle = p.gem;
        ctx.shadowColor = p.gem;
        ctx.shadowBlur = 4 * SS;
        ctx.beginPath();
        ctx.arc(37, cy, 1.9, 0, TAU);
        ctx.fill();
        ctx.shadowBlur = 0;
    }
    const pommel = ctx.createRadialGradient(7, cy - 1.6, 0.8, 9, cy, 5);
    pommel.addColorStop(0, shade(p.pommel, 0.55));
    pommel.addColorStop(1, shade(p.pommel, -0.4));
    ctx.fillStyle = pommel;
    ctx.beginPath();
    ctx.arc(9, cy, 4.4, 0, TAU);
    ctx.fill();
}

function paintSpear(ctx, p, roll) {
    const [, H] = SIZE.spear;
    const cy = H / 2;
    const face = Math.abs(Math.cos(roll));
    if (p.glow) { ctx.shadowColor = p.glow; ctx.shadowBlur = 7 * SS; }

    const shaft = ctx.createLinearGradient(0, cy - 2.2, 0, cy + 2.2);
    shaft.addColorStop(0, shade(p.shaft, 0.4));
    shaft.addColorStop(0.45, p.shaft);
    shaft.addColorStop(1, shade(p.dark, -0.1));
    ctx.fillStyle = shaft;
    ctx.fillRect(8, cy - 2.1, 170, 4.2);
    // Обмотка у середины и пята
    ctx.strokeStyle = shade(p.dark, -0.3);
    ctx.lineWidth = 0.9;
    for (let x = 86; x < 122; x += 4) {
        ctx.beginPath();
        ctx.moveTo(x, cy - 2.1);
        ctx.lineTo(x + 2, cy + 2.1);
        ctx.stroke();
    }
    ctx.fillStyle = shade(p.ring, -0.2);
    ctx.beginPath();
    ctx.moveTo(10, cy - 2.6);
    ctx.lineTo(2, cy);
    ctx.lineTo(10, cy + 2.6);
    ctx.closePath();
    ctx.fill();

    // Вымпел лежит в плоскости, проходящей через древко: на экране его высота — cos(крена)
    const ky = 10 * Math.cos(roll);
    const ripple = 2.2 * Math.sin(roll * 2 + 1);
    ctx.fillStyle = shade(p.cloth, lit(roll) * 0.9);
    ctx.beginPath();
    ctx.moveTo(166, cy);
    ctx.quadraticCurveTo(148, cy + ky * 0.55 + ripple, 126, cy + ky);
    ctx.quadraticCurveTo(142, cy + ky * 0.15 - ripple, 156, cy);
    ctx.closePath();
    ctx.fill();

    // Втулка и наконечник
    ctx.fillStyle = p.ring;
    ctx.beginPath();
    ctx.roundRect(164, cy - 3.4, 9, 6.8, 2);
    ctx.fill();
    const W = 8.5;
    const half = x => {
        const t = (x - 174) / 48;
        const w = t < 0.3 ? 3 + (W - 3) * (t / 0.3) ** 0.7 : W * (1 - (t - 0.3) / 0.7) ** 0.85;
        return Math.max(0, w) * face + (w > 0 ? 1 : 0);
    };
    facets(ctx, p.head, roll, cy, span(174, 222), half, 222);
    ctx.shadowBlur = 0;
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = shade(p.head, 0.6);
    ctx.globalAlpha = 0.55 + 0.45 * face;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(176, cy);
    ctx.lineTo(220, cy);
    ctx.stroke();
    ctx.globalAlpha = 1;
}

function paintAxe(ctx, p, roll) {
    const [, H] = SIZE.axe;
    const cy = H / 2;
    const c = Math.cos(roll);
    const R = 38;
    if (p.glow) { ctx.shadowColor = p.glow; ctx.shadowBlur = 7 * SS; }

    // Топорище с обмоткой, навершие-шип на конце
    const haft = ctx.createLinearGradient(0, cy - 2.6, 0, cy + 2.6);
    haft.addColorStop(0, shade(p.haft, 0.4));
    haft.addColorStop(0.45, p.haft);
    haft.addColorStop(1, shade(p.haft, -0.5));
    ctx.fillStyle = haft;
    ctx.fillRect(8, cy - 2.6, 128, 5.2);
    ctx.strokeStyle = shade(p.haft, -0.65);
    ctx.lineWidth = 1;
    for (let x = 14; x < 54; x += 4.2) {
        ctx.beginPath();
        ctx.moveTo(x, cy - 2.6);
        ctx.lineTo(x + 2.4, cy + 2.6);
        ctx.stroke();
    }
    ctx.fillStyle = p.band;
    ctx.fillRect(56, cy - 3, 3, 6);
    ctx.beginPath();
    ctx.moveTo(134, cy - 2.6);
    ctx.lineTo(154, cy);
    ctx.lineTo(134, cy + 2.6);
    ctx.closePath();
    ctx.fill();

    // Лезвие уходит вбок от топорища; высота на экране — R·cos(крена), при cos<0 оно переворачивается
    const edge = (u, v) => [u, cy - v * c];
    // reach — вынос лезвия от топорища в долях R; широкая «борода» тянется вперёд, к острию, а обух сзади короткий и тупой
    const blade = (side, reach, color, flare) => {
        const [hx, hy] = edge(92 - flare * 4, side * R * reach), [tx, ty] = edge(136 + flare * 8, side * R * reach * 0.95);
        const [mx, my] = edge(114 + flare * 6, side * R * reach * 1.45);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(100, cy);
        ctx.lineTo(hx, hy);
        ctx.quadraticCurveTo(mx, my, tx, ty);
        ctx.lineTo(128, cy);
        ctx.closePath();
        ctx.fill();
        return [hx, hy, mx, my, tx, ty];
    };
    blade(-1, 0.28, shade(p.dark, lit(roll + Math.PI) * 0.5), 0);
    const grad = ctx.createLinearGradient(0, cy, 0, cy - R * c);
    grad.addColorStop(0, shade(p.blade, lit(roll) - 0.25));
    grad.addColorStop(1, shade(p.blade, lit(roll) + 0.1));
    const [hx, hy, mx, my, tx, ty] = blade(1, 0.95, grad, 1);
    ctx.shadowBlur = 0;
    ctx.shadowColor = 'transparent';
    // Режущая кромка
    ctx.strokeStyle = p.edge;
    ctx.globalAlpha = 0.5 + 0.5 * Math.abs(c);
    ctx.lineWidth = 1.3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.quadraticCurveTo(mx, my, tx, ty);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Проух и накладка вокруг топорища — видна при любом крене
    const eye = ctx.createLinearGradient(0, cy - 5, 0, cy + 5);
    eye.addColorStop(0, shade(p.blade, 0.3));
    eye.addColorStop(1, shade(p.dark, -0.2));
    ctx.fillStyle = eye;
    ctx.beginPath();
    ctx.roundRect(96, cy - 5.2, 36, 10.4, 3);
    ctx.fill();
    if (p.gem) {
        ctx.fillStyle = p.gem;
        ctx.shadowColor = p.gem;
        ctx.shadowBlur = 4 * SS;
        ctx.beginPath();
        ctx.arc(114, cy, 2.4, 0, TAU);
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

const PAINTERS = { sword: paintSword, arrow: paintArrow, dagger: paintDagger, spear: paintSpear, axe: paintAxe };
const cache = new Map();

/** Кадры одной палитры: массив из WEAPON_FRAMES картинок (ImageBitmap, а без воркера — холсты); вид не влияет на результат */
export function bakeWeaponFrames(_view, paletteId) {
    let frames = cache.get(paletteId);
    if (!frames) {
        const palette = WEAPON_PALETTES[paletteId];
        const [w, h] = SIZE[palette.kind];
        frames = Array.from({ length: WEAPON_FRAMES }, (_, i) => {
            const canvas = makeCanvas(w * SS, h * SS);
            const ctx = canvas.getContext('2d');
            ctx.scale(SS, SS);
            PAINTERS[palette.kind](ctx, palette, TAU * i / WEAPON_FRAMES);
            return typeof canvas.transferToImageBitmap === 'function' ? canvas.transferToImageBitmap() : canvas;
        });
        cache.set(paletteId, frames);
    }
    return frames;
}
