// ============================================================
// canvas/creature-sprites.js — живые существа, нарисованные кодом: кадры взмаха/изгиба на палитру и вид
// Каждый рисовальщик отдаёт массив кадров одной палитры; частица берёт кадр по часам (flight.frame в particle-motion.js).
// ============================================================

import { bakeFishFrames } from './fish-sprites.js';
import { bakeInsectFrames } from './insect-sprites.js';
import { bakeWeaponFrames } from './weapon-sprites.js';
import { bakeCardFrames } from './card-sprites.js';
import { bakeSporeFrames } from './spore-sprites.js';

const BAKERS = {
    spore: bakeSporeFrames,
    fish: bakeFishFrames, insect: bakeInsectFrames, weapon: bakeWeaponFrames,
    card: (_, id) => bakeCardFrames(id),
    worldCard: (_, { face, back }, images) => {
        const [defaultFace, defaultBack] = bakeCardFrames('A:spades');
        return [images[face] ?? images[back] ?? defaultFace, images[back] ?? defaultBack];
    },
};

export function bakeCreatureFrames(kind, view, palette, images) {
    return BAKERS[kind](view, palette, images);
}
