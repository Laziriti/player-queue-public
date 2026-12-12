import { Container, Graphics } from '../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';
import { GLOW_SIZE, GlowKit, TAU, arc, clamp01, placeInOrbit, plane, wrapLayers } from './construct-kit.js';
import { seededRandom } from '../../../utils/seeded-random.js';

const COMET = 16;
const DUST = 7;
const FLASH_MS = 1100;
const ORBITS = [
    { tilt: -.42, depth: .30, radius: 134, color: 0x74c9ff, hot: 0xe6f8ff, period: 10, offset: .12 },
    { tilt: .38, depth: .27, radius: 120, color: 0xc09bff, hot: 0xf3e8ff, period: -13, offset: .46 },
    { tilt: .04, depth: .22, radius: 104, color: 0xffd98a, hot: 0xfff4d6, period: 17, offset: .75 },
];

/** Glow sprites live in squashed planes; undo the squash so they stay round. */
function disc(sprite, radius, depth) {
    const size = radius * 2 / GLOW_SIZE;
    sprite.scale.set(size, size / depth);
}

function star() {
    return new Graphics().poly([0, -14, 2.2, -2.2, 14, 0, 2.2, 2.2, 0, 14, -2.2, 2.2, -14, 0, -2.2, -2.2])
        .fill({ color: 0xffffff, alpha: .92 });
}

/** Three tilted orbits with a comet each; dust drifts along the tracks. */
export function astralOrbits(back, front) {
    const glow = new GlowKit();
    const layers = wrapLayers(back, front, .52);
    const random = seededRandom('astral-orbits');
    const orbits = ORBITS.map(orbit => {
        const { tilt, depth, radius, color, hot } = orbit;
        const surfaces = plane(layers, tilt, depth);
        const tracks = surfaces.map((surface, index) => {
            const track = surface.addChild(new Graphics());
            const start = index * Math.PI, end = start + Math.PI;
            arc(track, radius, start, end, { color, width: 8, alpha: .08 });
            arc(track, radius, start, end, { color, width: 2.8, alpha: .2 });
            arc(track, radius, start, end, { color: hot, width: 1.1, alpha: .62 });
            for (let i = 0; i < 18; i++) {
                const angle = start + (i + .5) * Math.PI / 18;
                track.moveTo((radius - 3.5) * Math.cos(angle), (radius - 3.5) * Math.sin(angle))
                    .lineTo((radius + 3.5) * Math.cos(angle), (radius + 3.5) * Math.sin(angle));
            }
            track.stroke({ color: hot, width: .8, alpha: .38 });
            return track;
        });
        const body = surfaces[0].addChild(new Container());
        const halo = body.addChild(glow.sprite(color, 34, .75));
        const core = body.addChild(glow.sprite(hot, 11, .95));
        const flare = body.addChild(star());
        const comet = Array.from({ length: COMET }, () => surfaces[0].addChild(glow.sprite(color, 8, .5)));
        const dust = Array.from({ length: DUST }, () => ({
            sprite: surfaces[0].addChild(glow.sprite(hot, 4, .5)),
            angle: random() * TAU, rate: .5 + random() * 1.1, drift: (random() - .5) * 20, size: 2.2 + random() * 2.6,
            twinkle: 2 + random() * 3,
        }));
        return { ...orbit, surfaces, tracks, body, halo, flare, comet, dust };
    });
    const light = { x: 0, y: 0, rx: 1, ry: 1, color: [.55, .75, 1], amount: 0 };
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
            const { seconds: t, now, active, width: w, height: h } = frame;
            const flash = clamp01(1 - (now - activatedAt) / FLASH_MS) ** 2;
            const bright = active ? 1 : .62;
            for (const orbit of orbits) {
                const { radius, period, offset, depth, surfaces, tracks, body, halo, flare, comet, dust } = orbit;
                const direction = Math.sign(period);
                const phase = (t / period + offset) * TAU;
                tracks[0].alpha = bright * (.9 + .1 * flash);
                tracks[1].alpha = bright * .5;
                const z = placeInOrbit(body, surfaces, radius, phase);
                const near = .85 + .3 * z;
                body.scale.set(near, near / depth);
                halo.scale.set((1 + .5 * flash) * 34 * 2 / GLOW_SIZE);
                body.alpha = bright;
                flare.rotation = phase * 2;
                flare.scale.set(.55 + .5 * flash);
                comet.forEach((dot, k) => {
                    const angle = phase - (k + 1) * .052 * direction;
                    const dz = placeInOrbit(dot, surfaces, radius, angle);
                    const fade = 1 - (k + 1) / (COMET + 1);
                    disc(dot, 9 * fade * (.8 + .3 * dz), depth);
                    dot.alpha = bright * (.55 + .25 * flash) * fade ** 1.4 * (.6 + .4 * (dz + 1) / 2);
                });
                dust.forEach(mote => {
                    const angle = mote.angle + t * TAU / period * mote.rate;
                    const dz = placeInOrbit(mote.sprite, surfaces, radius + mote.drift, angle);
                    disc(mote.sprite, mote.size * (.8 + .3 * dz), depth);
                    mote.sprite.alpha = bright * (.25 + .3 * Math.sin(t * mote.twinkle + mote.angle)) * (.6 + .4 * (dz + 1) / 2);
                });
            }
            light.x = .5 * w;
            light.y = .5 * h;
            light.rx = .75 * w;
            light.ry = .4 * h;
            light.amount = (active ? .5 : .25) + .3 * flash;
        },
        destroy() { glow.destroy(); },
    };
}
