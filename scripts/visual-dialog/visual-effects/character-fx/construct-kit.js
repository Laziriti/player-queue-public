import { CanvasSource, Container, Sprite, Texture } from '../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';

export const TAU = Math.PI * 2;
export const GLOW_SIZE = 128;

/** Soft additive glows from one radial texture. Each construct owns a kit and destroys it. */
export class GlowKit {
    constructor() {
        const canvas = new OffscreenCanvas(GLOW_SIZE, GLOW_SIZE);
        const context = canvas.getContext('2d');
        const gradient = context.createRadialGradient(GLOW_SIZE / 2, GLOW_SIZE / 2, 0, GLOW_SIZE / 2, GLOW_SIZE / 2, GLOW_SIZE / 2);
        for (const [stop, alpha] of [[0, 1], [.16, .6], [.4, .23], [.7, .055], [1, 0]]) {
            gradient.addColorStop(stop, `rgba(255,255,255,${alpha})`);
        }
        context.fillStyle = gradient;
        context.fillRect(0, 0, GLOW_SIZE, GLOW_SIZE);
        this.texture = new Texture({ source: new CanvasSource({ resource: canvas }) });
    }

    sprite(color, radius, alpha = 1) {
        const sprite = new Sprite(this.texture);
        sprite.anchor.set(.5);
        sprite.tint = color;
        sprite.blendMode = 'add';
        sprite.alpha = alpha;
        this.resize(sprite, radius);
        return sprite;
    }

    resize(sprite, radius) {
        sprite.width = sprite.height = radius * 2;
    }

    destroy() { this.texture.destroy(true); }
}

export function wrapLayers(back, front, heightRatio) {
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

/** A tilted plane around the torso as [near, rear] surfaces. */
export function plane(layers, tilt, depth) {
    return [layers.near, layers.rear].map(layer => {
        const surface = layer.addChild(new Container({ rotation: tilt }));
        surface.scale.y = depth;
        return surface;
    });
}

export function arc(graphic, radius, start, end, style) {
    return graphic.moveTo(radius * Math.cos(start), radius * Math.sin(start))
        .arc(0, 0, radius, start, end).stroke(style);
}

/** Put an object on the orbit and move it to the near or far surface by its depth. */
export function placeInOrbit(graphic, surfaces, radius, angle) {
    const depth = Math.sin(angle);
    const layer = surfaces[depth >= 0 ? 0 : 1];
    if (graphic.parent !== layer) layer.addChild(graphic);
    graphic.position.set(radius * Math.cos(angle), radius * depth);
    return depth;
}

export const clamp01 = x => Math.min(1, Math.max(0, x));

/** Sample once per resize, then advance each object by distance along the ellipse. */
export function orbitPath(rx, ry) {
    const samples = 256;
    const distances = new Float32Array(samples + 1);
    let x = rx, y = 0;
    for (let i = 1; i <= samples; i++) {
        const angle = i * TAU / samples;
        const nextX = rx * Math.cos(angle), nextY = ry * Math.sin(angle);
        distances[i] = distances[i - 1] + Math.hypot(nextX - x, nextY - y);
        x = nextX;
        y = nextY;
    }
    return phase => {
        const distance = ((phase % 1) + 1) % 1 * distances[samples];
        let from = 0, to = samples;
        while (to - from > 1) {
            const middle = (from + to) >> 1;
            if (distances[middle] <= distance) from = middle;
            else to = middle;
        }
        const angle = (from + (distance - distances[from]) / (distances[to] - distances[from])) * TAU / samples;
        return [Math.cos(angle) * rx, Math.sin(angle) * ry, angle < Math.PI];
    };
}
