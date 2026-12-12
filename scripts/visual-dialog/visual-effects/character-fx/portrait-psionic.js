import { Container, Graphics } from '../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';
import { GlowKit, TAU, arc } from './construct-kit.js';
import { crystalShape, drawCrystal } from './crystal-3d.js';

const CYCLE = 9.5;
const WAVE_LIFE = 2.5;
const TRAIL = 5;
const TRAIL_STEP = .055;
const LIGHT = 0xe9a8ff;
const MID = 0xc45cff;
const DEEP = 0x7a2ed0;
const CORE = 0xfff0ff;
// kind, orbit radius (head radii), turns per second, phase, squash, tilt, length (head radii), spin
const SHARDS = [
    ['needle', 2.5, .050, .00, .46, -.35, 1.55, .9],
    ['crystal', 3.1, -.037, .19, .42, .28, 1.15, -.7],
    ['blade', 2.2, .064, .38, .54, .55, 1.2, .5],
    ['stub', 3.4, -.030, .55, .38, -.12, .8, 1.1],
    ['crystal', 2.8, .044, .71, .50, .12, .72, -.9],
    ['needle', 3.25, -.047, .88, .44, -.50, .85, .8],
    ['blade', 2.65, -.058, .30, .48, .35, .58, 1.3],
    ['stub', 3.0, .040, .62, .40, -.25, .46, -1.2],
    ['crystal', 2.35, -.045, .80, .52, .45, .42, 1.0],
];
// Offset in cycles, strength: the two strong waves leave when the fragments let go.
const WAVES = [[.90, 1], [.925, .62], [.40, .32]];

/** Gather toward the head, then release; the dip below zero is the overshoot. */
function focus(phase) {
    if (phase < .6) return 0;
    if (phase < .87) return ((phase - .6) / .27) ** 2.2;
    if (phase < .93) return 1 - (phase - .87) / .06 * 1.35;
    return -.35 * (1 - (phase - .93) / .07);
}

const easeOut = x => 1 - (1 - x) ** 3;

function wave() {
    const graphic = new Graphics();
    graphic.circle(0, 0, 100).stroke({ color: MID, width: .8, alpha: .3 });
    for (const [from, to] of [[0, .9], [1.15, 2.2], [2.5, 3.1], [3.45, 4.6], [4.9, 6.1]]) {
        arc(graphic, 100, from, to, { color: MID, width: 7, alpha: .16, cap: 'round' });
        arc(graphic, 100, from, to, { color: LIGHT, width: 1.8, alpha: .95, cap: 'round' });
    }
    return graphic;
}

/** Telekinetic fragments around the head, orbiting in a loose crown and snapping inward in rhythm. */
export function psionic(back, front) {
    const glow = new GlowKit();
    const aura = glow.sprite(MID, 100, .3);
    const wideAura = glow.sprite(DEEP, 100, .2);
    back.addChild(wideAura, aura);
    const waves = WAVES.map(() => back.addChild(wave()));
    const shapes = SHARDS.map(([kind], i) => crystalShape(kind, i));
    const shards = SHARDS.map(() => {
        const holder = new Container();
        const trail = Array.from({ length: TRAIL }, () => holder.addChild(glow.sprite(MID, 10)));
        const body = holder.addChild(new Container());
        const halo = body.addChild(glow.sprite(MID, 40, .6));
        const gem = body.addChild(new Graphics());
        back.addChild(holder);
        return { holder, trail, body, halo, gem };
    });
    const light = { x: 0, y: 0, rx: 1, ry: 1, color: [.9, .42, 1], amount: 0 };

    const at = (spec, t, cx, cy, radius) => {
        const [, orbit, speed, phase, squash, tilt] = spec;
        const f = focus(((t / CYCLE) % 1 + 1) % 1);
        const angle = (phase + speed * t) * TAU;
        const r = radius * orbit * (f >= 0 ? 1 - .36 * f : 1 - 1.1 * f);
        const x = Math.cos(angle) * r, y = Math.sin(angle) * r * squash;
        const c = Math.cos(tilt), s = Math.sin(tilt);
        return [cx + x * c - y * s, cy + x * s + y * c, Math.sin(angle)];
    };

    return {
        light,
        padding(w, h) {
            return [Math.ceil(w * .23 + 28), Math.ceil(Math.max(w * .15 + h * .08 + 16, w * .56 - h * .11 + 14))];
        },
        update(frame) {
            const { seconds: t, active, width: w, height: h, image } = frame;
            const known = image[2] > 0;
            const left = known ? image[0] : 0, top = known ? image[1] : 0;
            const imageW = known ? image[2] : w, imageH = known ? image[3] : h;
            const radius = Math.min(imageW, imageH * .72) * .185;
            const cx = left + imageW / 2, cy = top + imageH * .115;
            const cycle = t / CYCLE;
            const f = focus(cycle % 1);
            const charge = Math.max(0, f);

            aura.position.set(cx, cy);
            wideAura.position.set(cx, cy);
            glow.resize(aura, radius * (3.1 + .5 * charge));
            glow.resize(wideAura, radius * 5);
            aura.alpha = .24 + .06 * Math.sin(t * TAU / 4) + .42 * charge;
            wideAura.alpha = .14 + .14 * charge;

            waves.forEach((ring, i) => {
                const [offset, strength] = WAVES[i];
                const age = (((cycle - offset) % 1) + 1) % 1 * CYCLE;
                ring.visible = age < WAVE_LIFE;
                if (!ring.visible) return;
                const progress = age / WAVE_LIFE;
                ring.position.set(cx, cy);
                ring.scale.set(radius * (1.3 + 2.4 * easeOut(progress)) / 100);
                ring.scale.y *= .8;
                ring.rotation = i * 1.7 + progress * (i % 2 ? -.5 : .5);
                ring.alpha = strength * (1 - progress) ** 1.6 * Math.min(1, progress * 14);
            });

            shards.forEach((shard, i) => {
                const spec = SHARDS[i];
                const [x, y, depth] = at(spec, t, cx, cy + radius * .45, radius);
                const parent = depth >= 0 ? front : back;
                if (shard.holder.parent !== parent) parent.addChild(shard.holder);
                const size = radius * spec[6] * (1 + .2 * depth);
                const bob = Math.sin(t * TAU / 5.5 + i * 1.3) * radius * .06;
                shard.body.position.set(x, y + bob);
                drawCrystal(shard.gem, shapes[i], size, t * spec[7] + i * 1.9,
                    .5 * Math.sin(t * .6 + i * 2) + spec[5] * .5, .35 * Math.sin(t * .45 + i * 1.7) - spec[5] * .4, charge);
                shard.halo.alpha = .4 + .35 * charge;
                glow.resize(shard.halo, radius * spec[6] * (1.1 + .4 * charge));
                shard.trail.forEach((dot, k) => {
                    const [tx, ty] = at(spec, t - (k + 1) * TRAIL_STEP, cx, cy + radius * .45, radius);
                    const fade = 1 - (k + 1) / (TRAIL + 1);
                    dot.position.set(tx, ty + bob);
                    dot.alpha = .5 * fade ** 1.7 * (.55 + .45 * (depth + 1) / 2);
                    glow.resize(dot, radius * spec[6] * .3 * fade + 1.5);
                });
            });

            light.x = cx;
            light.y = cy + radius * 1.4;
            light.rx = .8 * w;
            light.ry = .42 * h;
            light.amount = (active ? .6 : .3) + .3 * charge + (f < 0 ? -f * .7 : 0);
        },
        destroy() { glow.destroy(); },
    };
}
