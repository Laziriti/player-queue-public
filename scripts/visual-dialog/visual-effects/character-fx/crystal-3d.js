import { seededRandom } from '../../../utils/seeded-random.js';

const TAU = Math.PI * 2;
const normalize = ([x, y, z]) => { const n = Math.hypot(x, y, z); return [x / n, y / n, z / n]; };
// Screen axes: x right, y down, z toward the viewer. The key light comes from the upper left, in front.
const LIGHT = normalize([-.45, -.62, .64]);
const HALF = normalize([LIGHT[0], LIGHT[1], LIGHT[2] + 1]);
export const AMETHYST = { shadow: 0x2a0a52, mid: 0x9a40f0, bright: 0xf2bcff, edge: 0xffe3ff };
export const ICE = { shadow: 0x0a1a40, mid: 0x4a86dc, bright: 0xd6f2ff, edge: 0xeaf8ff };
export const VOID_GLASS = { shadow: 0x06040d, mid: 0x2b1f58, bright: 0xc9b8ff, edge: 0xd9ccff };

function mix(from, to, t) {
    let color = 0;
    for (const shift of [16, 8, 0]) {
        const a = from >> shift & 255, b = to >> shift & 255;
        color |= Math.round(a + (b - a) * t) << shift;
    }
    return color;
}

const subtract = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

// Outline per kind: ring radius, ring heights, apex heights (null leaves a flat, broken cap), flattening in depth and lean.
const KINDS = {
    crystal: { sides: 6, radius: .27, upper: -.38, lower: .52, top: -1.1, bottom: .95, squash: 1, lean: 0 },
    needle: { sides: 6, radius: .15, upper: -.75, lower: .6, top: -1.35, bottom: 1.05, squash: 1, lean: .06 },
    blade: { sides: 4, radius: .34, upper: -.25, lower: .3, top: -1.05, bottom: .8, squash: .38, lean: .18 },
    stub: { sides: 5, radius: .4, upper: -.45, lower: .3, top: null, bottom: .85, squash: .85, lean: -.1 },
};

/** A seeded crystal of one kind; the same kind still comes out irregular and different per seed. */
export function crystalShape(kind, seed) {
    const random = seededRandom(`psionic-crystal|${kind}|${seed}`);
    const { sides, radius, upper, lower, top, bottom, squash, lean } = KINDS[kind];
    const vertices = [];
    // Both rings follow one irregular outline, so the prism sides stay nearly parallel instead of twisting.
    const offset = random() * TAU / sides;
    const outline = Array.from({ length: sides }, (_, i) => [offset + i * TAU / sides + (random() - .5) * .3, .78 + random() * .44]);
    const ring = (y, scale) => {
        const start = vertices.length;
        for (const [turn, reach] of outline) {
            const angle = turn + (random() - .5) * .08, r = radius * scale * reach * (.94 + random() * .12);
            vertices.push([Math.cos(angle) * r, y + (random() - .5) * .08, Math.sin(angle) * r]);
        }
        return start;
    };
    const high = ring(upper, 1), low = ring(lower, .85 + random() * .3);
    const loops = [];
    const cap = (start, y, flip) => {
        const wrap = i => start + i % sides;
        if (y === null) {
            loops.push(Array.from({ length: sides }, (_, i) => wrap(flip ? sides - i : i)));
            return;
        }
        const apex = vertices.push([(random() - .5) * .1, y + (random() - .5) * .15, (random() - .5) * .1]) - 1;
        for (let i = 0; i < sides; i++) loops.push([apex, wrap(i + 1), wrap(i)]);
    };
    cap(high, top);
    for (let i = 0; i < sides; i++) loops.push([high + i, high + (i + 1) % sides, low + (i + 1) % sides, low + i]);
    cap(low, bottom);
    for (const vertex of vertices) {
        vertex[0] += vertex[1] * lean;
        vertex[2] *= squash;
    }
    const heights = vertices.map(vertex => vertex[1]);
    const middle = vertices.reduce((sum, vertex) => sum.map((v, k) => v + vertex[k] / vertices.length), [0, 0, 0]);
    // Orient every face outward once, so later only rotation is needed.
    const faces = loops.map(face => {
        const [a, b, c] = face.map(index => vertices[index]);
        const centroid = face.reduce((sum, index) => sum.map((v, k) => v + vertices[index][k] / face.length), [0, 0, 0]);
        return dot(cross(subtract(b, a), subtract(c, a)), subtract(centroid, middle)) < 0 ? face.toReversed() : face;
    });
    // Every edge with the faces on its two sides: facet borders are drawn from this, not as an outline per face.
    const borders = new Map();
    faces.forEach((face, f) => face.forEach((from, i) => {
        const to = face[(i + 1) % face.length], key = from < to ? `${from}|${to}` : `${to}|${from}`;
        if (!borders.has(key)) borders.set(key, { from, to, faces: [] });
        borders.get(key).faces.push(f);
    }));
    // Each facet is a little brighter or darker, the way inclusions and uneven polish do it in real stone.
    const tints = faces.map(() => (random() - .5) * .2);
    return { vertices, faces, tints, edges: [...borders.values()], extent: Math.max(...heights) - Math.min(...heights) };
}

function rotation(yaw, pitch, roll) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(pitch), sx = Math.sin(pitch);
    const cz = Math.cos(roll), sz = Math.sin(roll);
    return ([x, y, z]) => {
        const turnedX = x * cy + z * sy, turnedZ = -x * sy + z * cy;
        const tippedY = y * cx - turnedZ * sx, tippedZ = y * sx + turnedZ * cx;
        return [turnedX * cz - tippedY * sz, turnedX * sz + tippedY * cz, tippedZ];
    };
}

/**
 * Draw the crystal at the origin: far faces glass-dark, near faces lit by their normal with a slightly different tint each,
 * glints on the mirror angle. Facets are told apart by shading; only the silhouette and edges that catch the light are lines.
 */
export function drawCrystal(graphic, shape, length, yaw, pitch, roll, energy = 0, palette = AMETHYST) {
    const { shadow, mid, bright, edge } = palette;
    const scale = length / shape.extent;
    const rotate = rotation(yaw, pitch, roll);
    const moved = shape.vertices.map(rotate);
    const faces = shape.faces.map((indices, f) => {
        const points = indices.map(index => moved[index]);
        const normal = normalize(cross(subtract(points[1], points[0]), subtract(points[2], points[0])));
        return { points, normal, front: normal[2] > 0, tint: shape.tints[f], depth: points.reduce((sum, p) => sum + p[2], 0) / points.length };
    });
    const hair = Math.min(1.4, Math.max(.6, length * .01));
    const rim = mix(bright, edge, .5);
    graphic.clear();
    for (const face of faces.toSorted((a, b) => a.depth - b.depth)) {
        const flat = face.points.flatMap(([x, y]) => [x * scale, y * scale]);
        if (!face.front) {
            graphic.poly(flat).fill({ color: mix(shadow, mid, .3), alpha: .3 });
            continue;
        }
        const light = Math.min(1, Math.max(0, .12 + .88 * Math.max(0, dot(face.normal, LIGHT)) ** 1.35 + face.tint + .22 * energy));
        const color = light < .6 ? mix(shadow, mid, light / .6) : mix(mid, bright, (light - .6) / .4 * .7);
        // The stroke in the fill colour closes the antialiasing seam between neighbouring facets.
        graphic.poly(flat).fill({ color, alpha: .94 }).stroke({ color, width: .8, alpha: .94, join: 'round' });
        if (face.points.length === 4) {
            const [p0, p1, p2, p3] = face.points, u = .14 + (face.tint + .1) * .8;
            const at = (across, along) => [0, 1].map(k => ((p0[k] + (p1[k] - p0[k]) * across) * (1 - along) + (p3[k] + (p2[k] - p3[k]) * across) * along) * scale);
            graphic.poly([at(u + .06, .06), at(u + .12, .22), at(u + .12, .72), at(u + .06, .94), at(u, .72), at(u, .22)].flat())
                .fill({ color: mix(color, edge, .6), alpha: .12 + .3 * light });
        }
        const glint = Math.max(0, dot(face.normal, HALF)) ** 34;
        if (glint > .04) graphic.poly(flat).fill({ color: mix(0xffffff, edge, .25), alpha: Math.min(.7, glint) });
    }
    for (const { from, to, faces: sides } of shape.edges) {
        const [a, b] = sides.map(f => faces[f]);
        if (!a.front && !b.front) continue;
        const silhouette = a.front !== b.front;
        const sheen = silhouette ? 0 : Math.max(0, dot(normalize([0, 1, 2].map(k => a.normal[k] + b.normal[k])), HALF)) ** 10;
        graphic.moveTo(moved[from][0] * scale, moved[from][1] * scale).lineTo(moved[to][0] * scale, moved[to][1] * scale)
            .stroke(silhouette ? { color: rim, width: hair, alpha: .5, cap: 'round' } : { color: edge, width: hair, alpha: .04 + .55 * sheen, cap: 'round' });
    }
}
