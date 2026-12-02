import { Container, Graphics } from '../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';

const TAU = Math.PI * 2;

function wrapLayers(back, front, heightRatio) {
    const rear = back.addChild(new Container());
    const near = front.addChild(new Container());
    return {
        rear, near,
        place({ width: w, height: h }) {
            for (const layer of [rear, near]) {
                layer.position.set(w * .5, h * heightRatio);
                layer.scale.set(w / 200, Math.min(w, h) / 200);
            }
        },
    };
}

function plane(layers, tilt, depth) {
    return [layers.near, layers.rear].map(layer => {
        const surface = layer.addChild(new Container({ rotation: tilt }));
        surface.scale.y = depth;
        return surface;
    });
}

function arc(graphic, radius, start, end, style) {
    return graphic.moveTo(radius * Math.cos(start), radius * Math.sin(start))
        .arc(0, 0, radius, start, end).stroke(style);
}

function placeInOrbit(graphic, surfaces, radius, angle) {
    const depth = Math.sin(angle);
    const layer = surfaces[depth >= 0 ? 0 : 1];
    if (graphic.parent !== layer) layer.addChild(graphic);
    graphic.position.set(radius * Math.cos(angle), radius * depth);
    return depth;
}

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
    let wasActive = false;
    let activatedAt = -Infinity;
    return {
        setActive(active, { now, motion }) {
            if (active && !wasActive && motion) activatedAt = now;
            if (!active || !motion) activatedAt = -Infinity;
            wasActive = active;
        },
        update(frame) {
            layers.place(frame);
            const phase = frame.seconds * TAU / 23;
            const flash = Math.max(0, 1 - (frame.now - activatedAt) / 1100);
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

function astralOrbits(back, front) {
    const layers = wrapLayers(back, front, .53);
    const orbits = [
        { tilt: -.37, depth: .33, radius: 129, color: 0x74c9ff, period: 9, offset: .12 },
        { tilt: .33, depth: .29, radius: 118, color: 0xc09bff, period: -12, offset: .43 },
    ].map(orbit => {
        const { tilt, depth, radius, color } = orbit;
        const surfaces = plane(layers, tilt, depth);
        surfaces.forEach((surface, index) => {
            const track = surface.addChild(new Graphics());
            const start = index * Math.PI;
            for (let i = 0; i < 6; i++) {
                const from = start + i * Math.PI / 6;
                const to = from + [.38, .47, .28][i % 3];
                arc(track, radius, from, to, { color, width: 5, alpha: index ? .07 : .12 });
                arc(track, radius, from, to, { color, width: 1.5, alpha: index ? .28 : .54 });
            }
        });
        const sparks = Array.from({ length: 2 }, () => Array.from({ length: 7 }, (_, i) => {
            const graphic = new Graphics();
            if (i === 0) {
                graphic.ellipse(0, 0, 12, 20).fill({ color, alpha: .12 })
                    .ellipse(0, 0, 7, 12).fill({ color, alpha: .23 })
                    .poly([-4, 0, 0, -11, 4, 0, 0, 11]).fill(color)
                    .poly([-2.5, 0, 0, -7, 2.5, 0, 0, 7]).fill(0xf0f7ff);
            } else {
                graphic.circle(0, 0, 3.4 - i * .32).fill(color);
            }
            surfaces[0].addChild(graphic);
            return graphic;
        }));
        return { ...orbit, surfaces, sparks };
    });
    return {
        update(frame) {
            layers.place(frame);
            for (const { radius, period, offset, surfaces, sparks } of orbits) {
                const phase = (frame.seconds / period + offset) * TAU;
                const direction = Math.sign(period);
                sparks.forEach((trail, i) => trail.forEach((spark, j) => {
                    const angle = phase + i * Math.PI - j * .045 * direction;
                    const depth = placeInOrbit(spark, surfaces, radius, angle);
                    const brightness = .72 + .28 * depth;
                    spark.scale.set(brightness);
                    spark.alpha = brightness * (1 - j / trail.length);
                }));
            }
        },
    };
}

// Both ends of a single turn meet at the front clasp. Split at the sides so the
// portrait itself occludes the middle of the helix, including translucent pixels.
function chainPoint(angle) {
    const depth = Math.sin(angle);
    const x = 131 * Math.cos(angle);
    const rise = 41 * (angle - Math.PI / 2) / TAU;
    return { x, y: 31 * (depth - 1) + rise - 20.5 + x * .14, depth };
}

function chainLink(index) {
    const narrow = index % 2 === 1;
    const h = narrow ? 3.4 : 5.5;
    const graphic = new Graphics().roundRect(-14, -h, 28, 2 * h, h)
        .stroke({ color: 0x241929, width: 4.5 })
        .roundRect(-14, -h, 28, 2 * h, h)
        .stroke({ color: narrow ? 0xb89495 : 0xa98883, width: 2.5 });
    return graphic.moveTo(-9, -h).lineTo(8, -h)
        .stroke({ color: 0xffd6bd, width: 1.1, alpha: .82, cap: 'round' });
}

function bindingSeal(back, front) {
    const layers = wrapLayers(back, front, .64);
    const links = 33;
    const inset = .075;
    const step = (TAU - 2 * inset) / (links - 1);
    for (let i = 0; i < links; i++) {
        const angle = Math.PI / 2 + inset + step * i;
        const { x, y, depth } = chainPoint(angle);
        const before = chainPoint(angle - step / 2);
        const after = chainPoint(angle + step / 2);
        const dx = after.x - before.x;
        const dy = after.y - before.y;
        const link = (depth >= 0 ? layers.near : layers.rear).addChild(chainLink(i));
        link.position.set(x, y);
        link.rotation = Math.atan2(dy, dx);
        link.scale.x = Math.max(.23, Math.hypot(dx, dy) / 24);
        link.alpha = depth >= 0 ? 1 : .77;
    }
    const clasp = layers.near.addChild(new Graphics());
    clasp.circle(-9, -19, 4.5).circle(9, 19, 4.5).stroke({ color: 0xf4bda8, width: 2.2 });
    clasp.poly([0, -23, 14, -12, 17, 6, 7, 16, 0, 23, -14, 12, -17, -6, -7, -16])
        .fill(0x261b2a).stroke({ color: 0x9d6266, width: 3 });
    clasp.poly([0, -17, 11, -9, 12, 6, 0, 17, -11, 9, -12, -6])
        .fill(0x492434).stroke({ color: 0xdf9293, width: 1 });
    const ember = layers.near.addChild(new Graphics()
        .ellipse(0, 0, 19, 17).fill({ color: 0xff477c, alpha: .10 })
        .poly([0, -10, 6, 0, 0, 10, -6, 0]).fill(0xf66b96)
        .poly([0, -6, 3, 0, 0, 5, -3, 0]).fill(0xffe3d5));
    return {
        update(frame) {
            layers.place(frame);
            ember.alpha = (frame.active ? .82 : .57) + .14 * Math.cos(frame.seconds * TAU / 3.7);
        },
    };
}

export function portraitWrap(base, variant, back, front, glyphs) {
    if (base === 'archmage' && variant === 'rune_circle') return runeCircle(back, front, glyphs);
    if (base === 'astral_orbits') return astralOrbits(back, front);
    if (base === 'binding_seal') return bindingSeal(back, front);
    return null;
}
