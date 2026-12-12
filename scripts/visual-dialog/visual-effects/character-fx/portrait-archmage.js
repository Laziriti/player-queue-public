import { Container, Graphics } from '../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';
import { GLOW_SIZE, GlowKit, TAU, clamp01, orbitPath } from './construct-kit.js';
import { ICE, crystalShape, drawCrystal } from './crystal-3d.js';

const FLASH_MS = 1000;
const TRAIL = 6;
const radians = degrees => degrees * Math.PI / 180;
// kind, length multiplier
const CRYSTALS = [['crystal', 1], ['needle', .85], ['blade', .7]];

/** A rune ring: two outlines, ticks, sixteen glyphs and a bright quarter arc. */
function sigil(index, glyphs) {
    const color = index ? 0xc5abfa : 0xa5ccff;
    const graphic = new Graphics().circle(0, 0, 82).stroke({ color, width: 22, alpha: .06 })
        .circle(0, 0, 94).circle(0, 0, 70).stroke({ color, width: 1 });
    for (let i = 0; i < 40; i++) {
        const angle = i * TAU / 40;
        graphic.moveTo(65 * Math.cos(angle), 65 * Math.sin(angle))
            .arc(0, 0, 65, angle, angle + .027).stroke({ color, width: 1.6, alpha: .72 });
    }
    for (let i = 0; i < 16; i++) {
        const angle = i * TAU / 16;
        const c = Math.cos(angle), s = Math.sin(angle);
        for (const line of glyphs[i % glyphs.length]) {
            for (let n = 0; n < line.length; n += 2) {
                const x = line[n], y = line[n + 1] - 82;
                if (n === 0) graphic.moveTo(x * c - y * s, x * s + y * c);
                else graphic.lineTo(x * c - y * s, x * s + y * c);
            }
            graphic.stroke({ color, width: 1.25 });
        }
    }
    // Pixi retains the previous stroke's endpoint, so start the arc on the ring.
    graphic.moveTo(0, -94).arc(0, 0, 94, -Math.PI / 2, 0).stroke({ color: 0xeffaff, width: 2.5 });
    return graphic;
}

/** Two crossed rune rings behind the figure and three ice-blue crystals circling the shoulders. */
export function archmage(back, front, glyphs) {
    const glow = new GlowKit();
    const rings = [0, 1].map(index => {
        const tilt = back.addChild(new Container({ rotation: radians(index ? 32 : -28) }));
        tilt.scale.y = index ? .5 : .56;
        return tilt.addChild(sigil(index, glyphs));
    });
    const shapes = CRYSTALS.map(([kind], i) => crystalShape(kind, i));
    const gems = CRYSTALS.map(() => {
        const holder = back.addChild(new Container());
        const trail = Array.from({ length: TRAIL }, () => holder.addChild(glow.sprite(0x7fb8ff, 6)));
        const body = holder.addChild(new Container());
        const halo = body.addChild(glow.sprite(0x6fb2ff, 40, .55));
        const gem = body.addChild(new Graphics());
        return { holder, trail, halo, body, gem };
    });
    const light = { x: 0, y: 0, rx: 1, ry: 1, color: [.5, .72, 1], amount: 0 };
    let orbit, orbitW, orbitH;
    let wasActive = false;
    let activatedAt = -Infinity;

    return {
        light,
        rings,
        setActive(active, { now, motion }) {
            if (active && !wasActive && motion) activatedAt = now;
            if (!active || !motion) activatedAt = -Infinity;
            wasActive = active;
        },
        update(frame) {
            const { seconds: t, now, active, width: w, height: h, viewportWidth } = frame;
            const flash = clamp01(1 - (now - activatedAt) / FLASH_MS) ** 2;
            if (orbitW !== w || orbitH !== h) {
                orbit = orbitPath(w * .6, h * .15);
                orbitW = w;
                orbitH = h;
            }
            rings.forEach((ring, i) => {
                ring.parent.position.set(.5 * w, (i ? .13 : .03) * h + .7 * w);
                ring.scale.set(w * 1.4 / 200);
                ring.rotation = t * (i ? -TAU / 44 : TAU / 36);
                ring.alpha = .72 + .25 * flash;
            });

            const length = Math.min(60, Math.max(30, viewportWidth * .034));
            gems.forEach((item, i) => {
                const phase = (t + 2) / 24 + i / 3;
                const [x, y, near] = orbit(phase);
                const parent = near ? front : back;
                if (item.holder.parent !== parent) parent.addChild(item.holder);
                const sway = Math.cos((t + 2.7 * i) * TAU / 8);
                const size = length * CRYSTALS[i][1] * (1 + .18 * y / (h * .15));
                item.body.position.set(.5 * w + x, .38 * h + y - 3 * sway);
                drawCrystal(item.gem, shapes[i], size, t * (.55 + .2 * i) * (i === 1 ? -1 : 1) + i * 2,
                    .35 * Math.sin(t * .6 + i * 2) - radians(8) * sway, .3 * Math.sin(t * .45 + i * 1.7), flash, ICE);
                item.halo.scale.set(size * .9 * 2 / GLOW_SIZE * (1 + .4 * flash));
                item.trail.forEach((dot, k) => {
                    const [tx, ty] = orbit(phase - (k + 1) * .0035);
                    const fade = 1 - (k + 1) / (TRAIL + 1);
                    dot.position.set(.5 * w + tx, .38 * h + ty - 3 * sway);
                    dot.scale.set(size * .22 * fade * 2 / GLOW_SIZE * 2);
                    dot.alpha = .5 * fade ** 1.6;
                });
            });

            light.x = .5 * w;
            light.y = .4 * h;
            light.rx = .7 * w;
            light.ry = .42 * h;
            light.amount = (active ? .42 : .2) + .3 * flash;
        },
        destroy() { glow.destroy(); },
    };
}
