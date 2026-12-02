import { Container, Sprite, Texture } from '../../../../../../assets/vendor/pixi-8.23.0/pixi.min.mjs';
import { AstralStreams } from './astral-streams.js';

const CLOUD_COUNT = 18;
const STAR_COUNTS = [108, 84, 48];
const CLOUD_COLORS = [0xd4e4f1, 0x9fcee3, 0xc1aacd, 0xb7c9e4];
const STAR_COLORS = [0xe3edff, 0xffffff, 0xb5e0fb, 0xe7dfff];

function paintRadial(context, x, y, radius, stops) {
    const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
    for (const [position, opacity] of stops) gradient.addColorStop(position, `rgba(255,255,255,${opacity})`);
    context.fillStyle = gradient;
    context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

function cloudTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 192;
    const context = canvas.getContext('2d');
    const stops = [[0, 0.68], [0.40, 0.37], [0.78, 0.065], [1, 0]];
    paintRadial(context, 93, 96, 82, stops);
    paintRadial(context, 64, 85, 59, stops);
    paintRadial(context, 127, 112, 60, stops);
    return Texture.from(canvas);
}

function starTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 48;
    paintRadial(canvas.getContext('2d'), 24, 24, 23,
        [[0, 1], [0.19, 0.96], [0.32, 0.43], [0.48, 0.085], [1, 0]]);
    return Texture.from(canvas);
}

function addSprite(layer, texture, tint) {
    const sprite = layer.addChild(new Sprite(texture));
    sprite.anchor.set(0.5);
    sprite.tint = tint;
    return sprite;
}

const phase = () => Math.random() * Math.PI * 2;
const wrap = value => value - Math.floor(value);

export class AstralScene {
    constructor(stage) {
        this.root = stage.addChild(new Container());
        this.cloudLayer = this.root.addChild(new Container());
        this.cloudTexture = cloudTexture();
        this.starTexture = starTexture();
        this.clouds = Array.from({ length: CLOUD_COUNT }, (_, i) => {
            const sprite = addSprite(this.cloudLayer, this.cloudTexture, CLOUD_COLORS[i % CLOUD_COLORS.length]);
            sprite.blendMode = 'screen';
            return {
                sprite, x: (i % 6 + Math.random()) / 6, y: (Math.floor(i / 6) + Math.random()) / 3,
                phase: phase(), size: 0.38 + 0.41 * Math.random(), opacity: 0.08 + 0.07 * Math.random(),
            };
        });
        this.starLayers = STAR_COUNTS.map((count, depth) => {
            const layer = this.root.addChild(new Container());
            const stars = Array.from({ length: count }, (_, i) => ({
                sprite: addSprite(layer, this.starTexture, STAR_COLORS[i % STAR_COLORS.length]),
                x: Math.random(), y: Math.random(), phase: phase(), tempo: 0.49 + 1.2 * Math.random(),
                size: (2.8 + depth * 1.6) * (0.63 + 0.78 * Math.random()),
                opacity: (0.52 + 0.2 * depth) * (0.62 + 0.36 * Math.random()),
            }));
            return { layer, stars };
        });
        this.streams = new AstralStreams(this.root);
    }

    render(surface, time, pointer) {
        const { width, height, dpr } = surface;
        this.root.scale.set(dpr);
        this.cloudLayer.position.set(pointer.x * 7, pointer.y * 5);
        for (const { sprite, x, y, phase, size, opacity } of this.clouds) {
            sprite.position.set(
                width * (x + 0.037 * Math.sin(time * 0.105 + phase)),
                height * (y + 0.07 * Math.cos(time * 0.072 + phase)),
            );
            sprite.width = height * size * 1.6;
            sprite.height = height * size * 0.62;
            sprite.rotation = -0.33 + 0.42 * Math.sin(phase + time * 0.055);
            sprite.alpha = opacity * (0.84 + 0.16 * Math.sin(time * 0.27 + phase));
        }
        for (const [depth, { layer, stars }] of this.starLayers.entries()) {
            layer.position.set(pointer.x * (5 + depth * 10), pointer.y * (3 + depth * 7));
            for (const star of stars) {
                const { sprite, x, y, phase, tempo, size, opacity } = star;
                const twinkle = Math.sin(time * tempo + phase);
                const rate = 0.0012 + 0.0017 * depth;
                const px = wrap(x + time * rate);
                const py = wrap(y - time * rate * 0.62 + Math.sin(time * 0.093 + phase) * 0.008);
                // A small margin keeps the wrap offscreen even with full pointer displacement.
                sprite.position.set(px * (width + 62) - 31, py * (height + 46) - 23);
                sprite.width = sprite.height = size * (1 + 0.12 * twinkle);
                sprite.alpha = opacity * (0.72 + 0.28 * twinkle);
            }
        }
        this.streams.update(width, height, time, pointer);
        surface.present();
    }

    destroy() {
        this.streams.destroy();
        this.root.destroy({ children: true });
        this.cloudTexture.destroy(true);
        this.starTexture.destroy(true);
    }
}
