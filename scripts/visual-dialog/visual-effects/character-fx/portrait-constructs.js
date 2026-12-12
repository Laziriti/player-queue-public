import { ColorMatrixFilter, Container, FillGradient, Graphics } from '../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';
import { orbitPath } from './construct-kit.js';
import { portraitWrap } from './portrait-wraps.js';

const TAU = Math.PI * 2;
const orbiting = new Set(['arcane', 'orbs']);
const LIGHT_COLORS = { arcane: [.5, .55, .95], orbs: [.45, .72, 1], 'orbs:elements': [1, .66, .4], 'orbs:void': [.62, .42, 1] };
const ORBS = {
    mana: [
        [0xd5f8ff, 0x4b9fdb, 0x131e50], [0xece1ff, 0x8d6cdc, 0x251344], [0xd5f8ff, 0x46b8bd, 0x103238]
    ],
    elements: [
        [0xfff0b4, 0xe97632, 0x611724], [0xe2fbff, 0x429dd6, 0x132e62], [0xe6ffbd, 0x71a967, 0x173a32]
    ],
};

export function hasConstructs(base) {
    return orbiting.has(base) || base === 'archmage' || base === 'psionic' || base === 'reality_rift'
        || base === 'astral_orbits' || base === 'binding_seal';
}

const cubeVertices = [
    [-.5,-.5,-.5], [.5,-.5,-.5], [.5,.5,-.5], [-.5,.5,-.5],
    [-.5,-.5,.5], [.5,-.5,.5], [.5,.5,.5], [-.5,.5,.5]
];
const cubeFaces = [
    [[0, 3, 2, 1], 0x171c30], [[4, 5, 6, 7], 0x1e2339],
    [[0, 4, 7, 3], 0x11182e], [[1, 2, 6, 5], 0x383b70],
    [[0, 1, 5, 4], 0x645c98], [[3, 7, 6, 2], 0x101329],
];

function drawCube(graphic, size, spin) {
    const [cx, sx] = [Math.cos(.42 + spin), Math.sin(.42 + spin)];
    const [cy, sy] = [Math.cos(.61 + spin * .87), Math.sin(.61 + spin * .87)];
    const [cz, sz] = [Math.cos(.21 + spin * .42), Math.sin(.21 + spin * .42)];
    const points = cubeVertices.map(([x, y, z]) => {
        const vx = x * cy + z * sy, depth = z * cy - x * sy;
        const vy = y * cx - depth * sx, vz = depth * cx + y * sx;
        const perspective = size / (1 - vz * size / 600);
        return [(vx * cz - vy * sz) * perspective, (vy * cz + vx * sz) * perspective, vz];
    });
    graphic.clear();
    for (const [indices, color] of cubeFaces) {
        const [a, b, c, d] = indices.map(index => points[index]);
        const facing = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
        if (facing <= 0) continue;
        graphic.poly([a[0],a[1],b[0],b[1],c[0],c[1],d[0],d[1]])
            .fill(color).stroke({ color: 0xaedaff, width: .9, alpha: .88 });
    }
}

function orb(index, variant, gradients) {
    const isVoid = variant === 'void';
    const [light, mid, dark] = isVoid ? [0xe2dcff, 0x9872ee, 0x090719] : (ORBS[variant] ?? ORBS.mana)[index];
    const glowColor = `#${mid.toString(16).padStart(6, '0')}`;
    const corona = new FillGradient({
        type: 'radial', textureSize: 64,
        colorStops: [
            { offset: 0, color: `${glowColor}66` }, { offset: .62, color: `${glowColor}66` },
            { offset: .86, color: `${glowColor}20` }, { offset: 1, color: `${glowColor}00` },
        ],
    });
    const surface = new FillGradient({
        type: 'radial', textureSize: 64,
        center: isVoid ? { x: .53, y: .54 } : { x: .38, y: .34 },
        outerCenter: isVoid ? undefined : { x: .5, y: .5 },
        colorStops: isVoid ? [
            { offset: 0, color: 0x03040b }, { offset: .62, color: dark }, { offset: .84, color: 0x352254 },
            { offset: .96, color: mid }, { offset: 1, color: light },
        ] : [
            { offset: 0, color: 0xffffff }, { offset: .16, color: light },
            { offset: .56, color: mid }, { offset: 1, color: dark },
        ],
    });
    gradients.push(corona, surface);
    return new Graphics().circle(0,0,72).fill(corona).circle(0,0,50).fill(surface);
}

const GLYPHS = [
    [[-3,-5,0,5,3,-5],[-4,0,4,0]], [[-4,4,-4,-4,4,4,4,-4]],
    [[0,-5,0,5],[-4,-2,0,2,4,-2]], [[-4,0,0,-5,4,0,0,5,-4,0]]
];

export class PortraitConstructs {
    constructor(base, variant) {
        this.base = base;
        this.variant = variant;
        this.back = new Container();
        this.front = new Container();
        this.gradients = [];
        this.ownLight = { x: 0, y: 0, rx: 1, ry: 1, amount: 0, color: LIGHT_COLORS[`${base}:${variant}`] ?? LIGHT_COLORS[base] ?? [0, 0, 0] };
        this.wrap = portraitWrap(base, variant, this.back, this.front, GLYPHS);
        if (this.wrap) return;
        if (orbiting.has(base)) {
            this.objects = Array.from({ length: 3 }, (_, i) => {
                if (base === 'arcane') return new Graphics();
                return orb(i, variant, this.gradients);
            });
            this.back.addChild(...this.objects);
        }
    }

    update(frame) {
        const { seconds: t, transitioning, active, width: w, height: h, padX, padY, viewportWidth } = frame;
        this.back.visible = this.front.visible = !transitioning;
        this.wrap?.setActive?.(active && !transitioning, frame);
        if (transitioning) return;
        const { x = 0, y = 0, size = 1, rgb } = frame.options ?? {};
        const [, top, imageWidth, imageHeight] = frame.image ?? [0, 0, w, h];
        const cx = w / 2;
        const cy = this.base === 'psionic' || this.base === 'reality_rift' ? top + imageHeight * .115 : h * .4;
        for (const layer of [this.back, this.front]) {
            layer.position.set(padX + x * imageWidth + cx * (1 - size), padY + y * imageHeight + cy * (1 - size));
            layer.scale.set(size);
        }
        this.setPalette(rgb, frame.options?.strength);
        this.back.alpha = this.front.alpha = active ? 1 : .72;
        if (this.wrap) this.wrap.update(frame);
        else {
            this.updateOrbit(t, w, h, viewportWidth);
            Object.assign(this.ownLight, { x: .5 * w, y: .4 * h, rx: .7 * w, ry: .4 * h, amount: active ? .3 : .15 });
        }
    }

    // Apply the same luminance ramp to geometry on either side of the untouched portrait.
    setPalette(rgb, strength) {
        if (this.palette === rgb) return;
        this.palette = rgb;
        if (rgb) {
            this.filter ??= new ColorMatrixFilter();
            this.filter.alpha = strength;
            this.filter.matrix = [
                ...rgb.flatMap(channel => {
                    const gain = .14 + 1.36 * channel;
                    return [.30 * gain, .52 * gain, .18 * gain, 0, 0];
                }),
                0, 0, 0, 1, 0,
            ];
        }
        this.back.filters = this.front.filters = rgb ? [this.filter] : null;
    }

    updateOrbit(t, w, h, viewportWidth) {
        const cubes = this.base === 'arcane';
        const size = Math.min(42, Math.max(22, viewportWidth*.027));
        if (this.w !== w || this.h !== h) {
            this.orbit = orbitPath(w * (cubes ? .58 : .60), h * (cubes ? .12 : .15));
            this.w = w;
            this.h = h;
        }
        this.objects.forEach((object, i) => {
            const [x, y, near] = this.orbit((t + 2) / 24 + i / 3);
            const parent = near ? this.front : this.back;
            if (object.parent !== parent) parent.addChild(object);
            object.position.set(.5*w+x,(cubes ? .43 : .38)*h+y);
            if (cubes) {
                const length = Math.max(15, size * [1,.79,.65][i]);
                const spin = this.variant === 'floating' ? 0 : (t + 6*i)*TAU/(13+4*i)*(i === 1 ? -1 : 1);
                if (object.spin !== spin || object.length !== length) {
                    drawCube(object, length, spin);
                    object.spin = spin;
                    object.length = length;
                }
            } else {
                const depthScale = this.base === 'orbs' ? 1 + .18 * y / (h * .15) : 1;
                object.scale.set(size/100 * depthScale);
            }
        });
    }

    get light() { return this.wrap?.light ?? this.ownLight; }

    padding(width, height) {
        return this.wrap?.padding?.(width, height)
            ?? [Math.ceil(width * .23 + 28), Math.ceil(width * .15 + height * .08 + 16)];
    }

    destroy() {
        this.filter?.destroy();
        this.wrap?.destroy?.();
        for (const gradient of this.gradients) gradient.destroy();
    }
}
