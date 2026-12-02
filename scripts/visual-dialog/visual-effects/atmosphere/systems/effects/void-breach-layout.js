import { VOID_BREACH_LIMIT } from '../../config/visual-effect-settings.js';

export const VOID_KINDS = Object.freeze({ nebula: 0, dark: 1, fissure: 2, fire: 3, water: 4, earth: 5, air: 6 });
export const VOID_PLANES = [VOID_KINDS.fire, VOID_KINDS.water, VOID_KINDS.earth, VOID_KINDS.air];

const TIERS = [
    { span: 0.216, weight: 1 },
    { span: 0.310, weight: 2 },
    { span: 0.418, weight: 4 },
];
const BUDGET = 6;

export function makeVoidBreach({ width, height }, open, kind, featured, limit = VOID_BREACH_LIMIT.initial, random = Math.random) {
    if (!width || !height || open.length >= limit) return null;
    const budget = BUDGET + 2 * Math.max(0, limit - VOID_BREACH_LIMIT.initial);
    const free = budget - open.reduce((sum, portal) => sum + portal.weight, 0);
    if (free < 1) return null;
    const roll = random();
    const preferred = featured ? 2 : roll < 0.38 ? 0 : roll < 0.86 ? 1 : 2;
    const tier = TIERS.slice(0, preferred + 1).findLast(item => item.weight <= free);
    const size = Math.min(height, width * 0.93);
    const span = tier.span * (0.91 + 0.17 * random());
    const angle = (random() < 0.5 ? -1 : 1) * (0.13 + (kind === VOID_KINDS.fissure ? 0.53 : 0.83) * random());
    const xPad = Math.min(0.40, (Math.cos(angle) + Math.abs(Math.sin(angle)) * 0.25) * span * size / width + 0.046);
    const yPad = Math.min(0.42, (Math.abs(Math.sin(angle)) + Math.cos(angle) * 0.25) * span * size / height + 0.069);
    const minY = Math.max(0.19, yPad);
    const maxY = featured ? Math.max(minY + 0.04, Math.min(0.41, 1 - yPad)) : Math.min(0.77, 1 - yPad);
    let best = null;
    let room = -Infinity;
    for (let i = 0; i < 14; i++) {
        const x = xPad + random() * (1 - 2 * xPad);
        const y = minY + random() * (maxY - minY);
        const distance = open.reduce((min, portal) => {
            const gap = Math.hypot((x - portal.x) * width, (y - portal.y) * height) / size;
            return Math.min(min, gap - (portal.span + span) * 0.55);
        }, Infinity);
        if (distance > room) {
            room = distance;
            best = { x, y };
        }
    }
    if (room < 0.035) return null;
    return { ...best, span, angle, weight: tier.weight, kind, seed: random() * 96.0 + 1 };
}
