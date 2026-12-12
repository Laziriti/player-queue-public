import { Container, Graphics } from '../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';
import { GLOW_SIZE, GlowKit, TAU, clamp01 } from './construct-kit.js';
import { VOID_GLASS, crystalShape, drawCrystal } from './crystal-3d.js';
import { seededRandom } from '../../../utils/seeded-random.js';

const FLASH_MS = 900;
const radians = degrees => degrees * Math.PI / 180;
// Position in the portrait box, resting tilt (degrees), sway delay, length multiplier, kind.
const SHARDS = [
    [-.12, .12, 0, 0, 1, 'blade'], [1.05, .22, 27, 3, .8, 'needle'],
    [.14, -.08, -28, 6, .9, 'blade'], [.81, -.04, 48, 4, .7, 'stub'],
];

function tint(from, to, t) {
    let color = 0;
    for (const shift of [16, 8, 0]) {
        const a = from >> shift & 255, b = to >> shift & 255;
        color |= Math.round(a + (b - a) * t) << shift;
    }
    return color;
}

/** A dark aperture behind the head: a lit rim circles it, ripples leave it and glass fragments hang beside it. */
export function realityRift(back) {
    const glow = new GlowKit();
    const random = seededRandom('reality-rift');
    const root = back.addChild(new Container());
    const halo = root.addChild(glow.sprite(0x7c5cff, 150, .2));
    const ripples = Array.from({ length: 2 }, () =>
        root.addChild(new Graphics().circle(0, 0, 100).stroke({ color: 0x9f8cc3, width: 1 })));
    const burst = root.addChild(new Graphics().circle(0, 0, 100).stroke({ color: 0xd5e8ff, width: 1.6 }));
    const disk = root.addChild(new Graphics().circle(0, 0, 104).fill({ color: 0x8e6ae3, alpha: .17 }));
    for (let i = 0; i <= 16; i++) {
        disk.circle(i * .16, i * .16, 100 - i * 3.8).fill(tint(0x302444, 0x04050c, i / 16));
    }

    // A few motes drift inside the aperture, clipped to it.
    const inner = root.addChild(new Container());
    inner.mask = root.addChild(new Graphics().circle(0, 0, 100).fill(0xffffff));
    const motes = Array.from({ length: 16 }, () => ({
        sprite: inner.addChild(glow.sprite(0xcfc4ff, 3, .6)),
        angle: random() * TAU, radius: 12 + random() * 78, rate: (.2 + random() * .5) * (random() < .5 ? -1 : 1),
        size: 1.6 + random() * 2.4, twinkle: 1 + random() * 3,
    }));

    const rim = root.addChild(new Graphics());
    for (let i = 0; i < 48; i++) {
        const angle = i * TAU / 48;
        const color = tint(0x382653, 0xd5e8ff, Math.pow(.5 + .5 * Math.cos(angle * 2.0), 2.0));
        rim.arc(0, 0, 100, angle, angle + TAU / 48 + .002).stroke({ color, width: 1.35 });
    }

    const shapes = SHARDS.map(([, , , , , kind], i) => crystalShape(kind, i));
    const shards = SHARDS.map(() => back.addChild(new Graphics()));
    const light = { x: 0, y: 0, rx: 1, ry: 1, color: [.66, .58, 1], amount: 0 };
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
            const { seconds: t, now, active, width: w, height: h, viewportWidth } = frame;
            const snap = clamp01(1 - (now - activatedAt) / FLASH_MS);
            const flash = snap * snap;
            const x = .5 * w, y = -.07 * h + .56 * w, size = 1.12 * w / 200;
            root.position.set(x, y);
            root.scale.set(size);
            halo.alpha = .16 + .05 * Math.sin(t * TAU / 7) + .3 * flash;
            rim.rotation = t * TAU / 26;
            rim.alpha = .85 + .15 * flash;
            ripples.forEach((ring, i) => {
                const phase = (t / 10 + i * .5) % 1;
                ring.scale.set(.95 + .32 * phase);
                ring.alpha = .48 * Math.sin(Math.PI * phase) * (1 - phase);
            });
            burst.visible = snap > 0;
            burst.scale.set(1 + .2 * (1 - snap));
            burst.alpha = .8 * flash;
            motes.forEach(mote => {
                const angle = mote.angle + t * mote.rate * .25;
                mote.sprite.position.set(Math.cos(angle) * mote.radius, Math.sin(angle) * mote.radius * .9);
                mote.sprite.scale.set(mote.size * 2 / GLOW_SIZE * 2);
                mote.sprite.alpha = .25 + .4 * (.5 + .5 * Math.sin(t * mote.twinkle + mote.angle));
            });

            const length = Math.min(46, Math.max(24, viewportWidth * .028));
            shards.forEach((graphic, i) => {
                const [sx, sy, angle, delay, scale] = SHARDS[i];
                const sway = Math.cos((t + delay) * TAU / 9);
                graphic.position.set(sx * w, sy * h - 3 * sway);
                graphic.alpha = active ? 1 : .8;
                drawCrystal(graphic, shapes[i], length * scale, t * (.35 + i * .11) * (i % 2 ? -1 : 1) + i,
                    radians(angle * .5) + .25 * Math.sin(t * .5 + i), radians(angle) - radians(8) * sway, flash, VOID_GLASS);
            });

            light.x = x;
            light.y = y;
            light.rx = .75 * w;
            light.ry = .5 * h;
            light.amount = (active ? .34 : .16) + .3 * flash;
        },
        destroy() { glow.destroy(); },
    };
}
