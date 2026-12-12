import { Graphics } from '../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';
import { TAU, arc, placeInOrbit, plane, wrapLayers } from './construct-kit.js';
import { archmage } from './portrait-archmage.js';
import { astralOrbits } from './portrait-astral.js';
import { bindingSeal } from './portrait-seal.js';
import { psionic } from './portrait-psionic.js';
import { realityRift } from './portrait-rift.js';

function runeCircle(back, front, glyphs) {
    const layers = wrapLayers(back, front, .55);
    const surfaces = plane(layers, -.17, .37);
    const color = 0x9b8eff;
    const rim = 0xc5c6ff;
    const halves = surfaces.map((surface, index) => {
        const start = index * Math.PI;
        const end = start + Math.PI;
        const ring = surface.addChild(new Graphics());
        arc(ring, 119, start, end, { color, width: 28, alpha: .055 });
        arc(ring, 119, start, end, { color, width: 20, alpha: .14 });
        arc(ring, 131, start, end, { color, width: 5, alpha: .17 });
        arc(ring, 131, start, end, { color: rim, width: 1.35, alpha: .82 });
        arc(ring, 107, start, end, { color: rim, width: 1.4, alpha: .62 });
        for (let i = 0; i < 20; i++) {
            const from = start + (i + .22) * Math.PI / 20;
            arc(ring, 136, from, from + .045, { color: rim, width: 2, alpha: .48 });
        }
        return ring;
    });
    const runes = Array.from({ length: 24 }, (_, i) => {
        const glyph = new Graphics();
        surfaces[0].addChild(glyph);
        for (const line of glyphs[i % glyphs.length]) {
            glyph.moveTo(line[0] * 1.5, line[1] * 1.5);
            for (let j = 2; j < line.length; j += 2) glyph.lineTo(line[j] * 1.5, line[j + 1] * 1.5);
            glyph.stroke({ color: 0xe1e8ff, width: 1.75, cap: 'round', join: 'round' });
        }
        return glyph;
    });
    const flare = Array.from({ length: 12 }, (_, i) => {
        const spark = new Graphics().ellipse(0, 0, 8, 7).fill({ color, alpha: .32 })
            .ellipse(0, 0, 5.5 - i * .18, 3.4 - i * .14).fill(0xe9f9ff);
        surfaces[0].addChild(spark);
        return spark;
    });
    const light = { x: 0, y: 0, rx: 1, ry: 1, color: [.6, .55, 1], amount: 0 };
    let wasActive = false;
    let activatedAt = -Infinity;
    return {
        light,
        setActive(active, { now, motion }) {
            if (active && !wasActive && motion) activatedAt = now;
            if (!active || !motion) activatedAt = -Infinity;
            wasActive = active;
        },
        update(frame) {
            layers.place(frame);
            const phase = frame.seconds * TAU / 23;
            const flash = Math.max(0, 1 - (frame.now - activatedAt) / 1100);
            Object.assign(light, { x: .5 * frame.width, y: .55 * frame.height, rx: .75 * frame.width, ry: .3 * frame.height,
                amount: (frame.active ? .4 : .2) + .3 * flash });
            halves[0].alpha = frame.active ? .88 + .12 * flash : .68;
            halves[1].alpha = frame.active ? .57 + .21 * flash : .44;
            runes.forEach((glyph, i) => {
                const angle = phase + TAU * i / runes.length;
                const depth = placeInOrbit(glyph, surfaces, 119, angle);
                glyph.rotation = angle + Math.PI / 2;
                glyph.alpha = (frame.active ? .82 : .62) + .18 * depth;
            });
            flare.forEach((spark, i) => {
                spark.visible = flash > 0;
                if (!spark.visible) return;
                const angle = (1 - flash) * TAU * 1.14 - i * .046 - .17;
                const depth = placeInOrbit(spark, surfaces, 131, angle);
                spark.rotation = angle + Math.PI / 2;
                spark.alpha = flash * (1 - i / flare.length) * (.84 + .16 * depth);
            });
        },
    };
}

export function portraitWrap(base, variant, back, front, glyphs) {
    if (base === 'archmage') return variant === 'rune_circle' ? runeCircle(back, front, glyphs) : archmage(back, front, glyphs);
    if (base === 'astral_orbits') return astralOrbits(back, front);
    if (base === 'binding_seal') return bindingSeal(back, front, glyphs);
    if (base === 'psionic') return psionic(back, front);
    if (base === 'reality_rift') return realityRift(back, front);
    return null;
}
