import { Container, Graphics } from '../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';
import { GlowKit, TAU, arc, clamp01, placeInOrbit, plane, wrapLayers } from './construct-kit.js';

const CRIMSON = 0xff3f66;
const ROSE = 0xff9fb0;
const HOT = 0xffe6dc;
const INK = 0x1a050c;
const SNAP_MS = 900;

function glyphBand(graphic, glyphs, radius, count, scale) {
    for (let i = 0; i < count; i++) {
        const angle = i * TAU / count;
        const c = Math.cos(angle), s = Math.sin(angle);
        for (const line of glyphs[i % glyphs.length]) {
            for (let n = 0; n < line.length; n += 2) {
                const x = line[n] * scale, y = line[n + 1] * scale - radius;
                if (n === 0) graphic.moveTo(x * c - y * s, x * s + y * c);
                else graphic.lineTo(x * c - y * s, x * s + y * c);
            }
            graphic.stroke({ color: ROSE, width: 1.25, alpha: .85, cap: 'round', join: 'round' });
        }
    }
}

/** A frontal ward behind the figure: rings, a glyph band and a counter-rotating octagram. */
function sigil(glyphs, glow) {
    const root = new Container();
    const halo = glow.sprite(CRIMSON, 122, .26);
    const core = glow.sprite(0xff6b88, 52, .3);
    const face = new Graphics().circle(0, 0, 100).fill({ color: INK, alpha: .26 });

    const rings = new Graphics();
    for (const [radius, width, alpha] of [[97, 14, .05], [97, 6, .12]]) {
        rings.circle(0, 0, radius).stroke({ color: CRIMSON, width, alpha });
    }
    for (const [radius, width, alpha, color] of [[100, 1.7, .92, ROSE], [92, .8, .55, ROSE], [70, 1, .7, ROSE], [63, .8, .4, ROSE]]) {
        rings.circle(0, 0, radius).stroke({ color, width, alpha });
    }
    for (let i = 0; i < 72; i++) {
        const angle = i * TAU / 72;
        const length = i % 6 === 0 ? 9 : 4.5;
        rings.moveTo(92 * Math.cos(angle), 92 * Math.sin(angle))
            .lineTo((92 - length) * Math.cos(angle), (92 - length) * Math.sin(angle));
        if (i % 6 === 5 || i === 71) rings.stroke({ color: ROSE, width: .9, alpha: .6 });
    }

    const ring = new Container();
    const band = new Graphics();
    glyphBand(band, glyphs, 80, 16, 1.25);
    ring.addChild(band);
    for (let i = 0; i < 4; i++) {
        const angle = i * TAU / 4;
        const lock = new Graphics().poly([0, -6, 4.2, 0, 0, 6, -4.2, 0])
            .fill(HOT).stroke({ color: INK, width: 1.6 });
        lock.position.set(100 * Math.cos(angle), 100 * Math.sin(angle));
        lock.rotation = angle + Math.PI / 2;
        ring.addChild(lock);
    }
    const scanner = new Graphics();
    arc(scanner, 100, -.5, .1, { color: HOT, width: 3.2, alpha: .95, cap: 'round' });
    arc(scanner, 100, -1.1, .1, { color: ROSE, width: 7, alpha: .22, cap: 'round' });

    const star = new Container();
    const lines = new Graphics();
    const points = Array.from({ length: 8 }, (_, i) => [62 * Math.cos(i * TAU / 8 - Math.PI / 2), 62 * Math.sin(i * TAU / 8 - Math.PI / 2)]);
    for (const [width, alpha, color] of [[6, .08, CRIMSON], [1.5, .9, ROSE]]) {
        for (let i = 0; i <= 8; i++) {
            const [x, y] = points[i * 3 % 8];
            if (i === 0) lines.moveTo(x, y);
            else lines.lineTo(x, y);
        }
        lines.stroke({ color, width, alpha, join: 'miter' });
    }
    lines.poly(points.flat()).stroke({ color: ROSE, width: .9, alpha: .5 });
    lines.circle(0, 0, 30).stroke({ color: ROSE, width: 1, alpha: .75 });
    lines.circle(0, 0, 19).stroke({ color: CRIMSON, width: 3, alpha: .35 });
    lines.poly([0, -11, 7, 0, 0, 11, -7, 0]).fill(HOT).stroke({ color: INK, width: 1.4 });
    star.addChild(lines);

    // Closing rings leave the rim and sink toward the figure, so they never reach the edge of the bitmap.
    const closing = [0, 1].map(() => new Graphics().circle(0, 0, 100).stroke({ color: HOT, width: 2.6 })
        .circle(0, 0, 100).stroke({ color: CRIMSON, width: 9, alpha: .3 }));
    root.addChild(halo, face, rings, ring, scanner, star, core, ...closing);
    return { root, ring, scanner, star, closing, halo, core };
}

function tag(index, glyphs) {
    const plaque = new Graphics().roundRect(-12, -7, 24, 14, 2.5)
        .fill({ color: INK, alpha: .9 }).stroke({ color: HOT, width: 1.1, alpha: .9 });
    for (const line of glyphs[index % glyphs.length]) {
        plaque.moveTo(line[0] * 1.05, line[1] * 1.05);
        for (let j = 2; j < line.length; j += 2) plaque.lineTo(line[j] * 1.05, line[j + 1] * 1.05);
        plaque.stroke({ color: ROSE, width: .9, cap: 'round', join: 'round' });
    }
    return plaque;
}

/** A thin tilted band that circles the torso; its plaques travel along it. */
function band(back, front, glyphs, { ratio, radius, tilt, depth, period, count }) {
    const layers = wrapLayers(back, front, ratio);
    const surfaces = plane(layers, tilt, depth);
    const halves = surfaces.map((surface, index) => {
        const start = index * Math.PI, end = start + Math.PI;
        const graphic = surface.addChild(new Graphics());
        arc(graphic, radius, start, end, { color: INK, width: 12, alpha: .5 });
        arc(graphic, radius, start, end, { color: CRIMSON, width: 20, alpha: .1 });
        arc(graphic, radius, start, end, { color: CRIMSON, width: 8, alpha: .3 });
        arc(graphic, radius, start, end, { color: ROSE, width: 3.4, alpha: .55 });
        arc(graphic, radius, start, end, { color: HOT, width: 1.8, alpha: .98 });
        arc(graphic, radius + 6, start, end, { color: ROSE, width: .7, alpha: .5 });
        arc(graphic, radius - 6, start, end, { color: ROSE, width: .7, alpha: .5 });
        return graphic;
    });
    const tags = Array.from({ length: count }, (_, i) => surfaces[0].addChild(tag(i, glyphs)));
    return {
        layers,
        update(frame, tightness, flash) {
            layers.place(frame);
            surfaces.forEach(surface => {
                surface.scale.x = tightness;
                surface.scale.y = depth * tightness;
            });
            halves[0].alpha = frame.active ? .9 + .1 * flash : .78;
            halves[1].alpha = frame.active ? .55 + .2 * flash : .5;
            const phase = frame.seconds * TAU / period;
            tags.forEach((plaque, i) => {
                const angle = phase + i * TAU / count;
                const z = placeInOrbit(plaque, surfaces, radius, angle);
                plaque.rotation = angle + Math.PI / 2;
                plaque.alpha = (frame.active ? .82 : .6) + .18 * z;
            });
        },
    };
}

/** A ward that closes around the figure: it tightens and flares when the portrait becomes active. */
export function bindingSeal(back, front, glyphs) {
    const glow = new GlowKit();
    const ward = sigil(glyphs, glow);
    back.addChild(ward.root);
    const bands = [
        band(back, front, glyphs, { ratio: .49, radius: 88, tilt: -.07, depth: .25, period: 27, count: 6 }),
        band(back, front, glyphs, { ratio: .65, radius: 82, tilt: .08, depth: .23, period: -35, count: 5 }),
    ];
    const light = { x: 0, y: 0, rx: 1, ry: 1, color: [1, .26, .4], amount: 0 };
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
            const { seconds: t, now, active, width: w, height: h } = frame;
            const snap = clamp01(1 - (now - activatedAt) / SNAP_MS);
            const flash = snap * snap;
            const tightness = (active ? 1 : 1.05) + .013 * Math.sin(t * TAU / 4.3) + .15 * flash;
            ward.root.position.set(.5 * w, .44 * h);
            ward.root.scale.set(.72 * w / 100 * (1 + .012 * Math.sin(t * TAU / 6)));
            ward.root.alpha = active ? 1 : .86;
            ward.ring.rotation = t * TAU / 72;
            ward.scanner.rotation = ward.ring.rotation * 2 + t * TAU / 11;
            ward.star.rotation = -t * TAU / 48 + .9 * flash;
            ward.halo.alpha = .24 + .22 * flash + .03 * Math.sin(t * TAU / 3.7);
            ward.core.alpha = .26 + .5 * flash;
            ward.closing.forEach((ring, i) => {
                const progress = clamp01((1 - snap) * 1.25 - i * .22);
                const eased = 1 - (1 - progress) ** 3;
                ring.visible = snap > 0 && progress > 0 && progress < 1;
                ring.scale.set(1 - .5 * eased);
                ring.alpha = .9 * (1 - progress) ** 1.3;
            });
            bands.forEach(b => b.update(frame, tightness, flash));
            light.x = .5 * w;
            light.y = .56 * h;
            light.rx = .7 * w;
            light.ry = .42 * h;
            light.amount = active ? .85 + .4 * flash : .4;
        },
        destroy() { glow.destroy(); },
    };
}
