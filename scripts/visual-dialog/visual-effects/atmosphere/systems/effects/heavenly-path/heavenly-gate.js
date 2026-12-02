import { disc, fill, gradient, paintTexture, stroke } from './heavenly-art.js';

const WIDTH = 620;
const HEIGHT = 455;
const LANDING = 426;
const DOOR_WIDTH = 142;
const SPRING = 205;

function molding(ctx, path, width) {
    stroke(ctx, path, '#4c3542', width + 3);
    stroke(ctx, path, gradient(ctx, 105, 70, 510, 414, [
        [0, '#806153'], [0.24, '#fff0c6'], [0.48, '#b58a62'], [0.70, '#f4d79c'], [1, '#78524f']
    ]), width);
    stroke(ctx, path, '#fff0caaa', 1.4);
}

function drawColumn(ctx, x) {
    ctx.save();
    ctx.translate(x, 0);
    fill(ctx, 'M-27 399 L-27 184 -19 173 -19 153 0 125 19 153 19 173 27 184 27 399Z',
        gradient(ctx, -30, 205, 28, 210, [
            [0, '#4c414f'], [0.19, '#9e7d79'], [0.43, '#f3dfbd'], [0.60, '#d0ad95'], [1, '#5b4855']
        ]));
    fill(ctx, 'M-30 206 H30 V218 L23 225 H-23 L-30 218Z', '#c9a985');
    fill(ctx, 'M-33 197 H33 V207 H-33Z M-32 379 H32 V395 H-32Z', '#976c58');
    stroke(ctx, 'M-32 200 H32 M-30 209 H30 M-32 381 H32', '#ffe7b9', 2);
    for (let i = -18; i <= 18; i += 9) {
        stroke(ctx, `M${i} 237 Q${i - 1} 230 ${i + 2} 228 M${i} 238 V369`, '#80646b', 2.2);
        stroke(ctx, `M${i + 2} 240 V369`, '#fff1d080', 1);
    }
    fill(ctx, 'M-32 185 Q-27 177 -15 175 L0 143 15 175 Q27 177 32 185 L20 194 H-20Z', '#d5b694');
    stroke(ctx, 'M-30 186 Q-23 179 -13 180 L0 155 13 180 Q23 179 30 186 M-22 190 H22', '#fff2c5', 1.7);
    fill(ctx, 'M0 132 L-9 115 0 97 9 115Z', '#e2be84');
    stroke(ctx, 'M0 133 V102', '#fff3bb', 1.9);
    disc(ctx, 0, 94, 3, '#fff1c8');
    ctx.restore();
}

function drawFrame(ctx) {
    const wall = new Path2D('M105 396 V205 A205 173 0 0 1 515 205 V396 H452 V205 A142 142 0 0 0 168 205 V396Z');
    fill(ctx, wall, gradient(ctx, 165, 112, 463, 378, [
        [0, '#847383'], [0.22, '#dfc7aa'], [0.39, '#b7968c'], [0.53, '#e7cfaf'], [0.75, '#968392'], [1, '#665667']
    ]));
    for (let i = 0; i <= 24; i++) {
        const a = Math.PI * i / 24;
        const x = Math.cos(a);
        const y = Math.sin(a);
        stroke(ctx, `M${310 + x * 200} ${205 - y * 169} L${310 + x * 146} ${205 - y * 146}`, '#523c4c9e', 2);
        stroke(ctx, `M${312 + x * 200} ${204 - y * 169} L${312 + x * 148} ${204 - y * 146}`, '#ffeaca80', 1);
    }
    for (let y = 232; y < 390; y += 24) {
        stroke(ctx, `M109 ${y} H169 M451 ${y} H511`, '#5e45525e', 2);
        stroke(ctx, `M109 ${y + 2} H169 M451 ${y + 2} H511`, '#f3e3d463', 1);
    }
    molding(ctx, 'M107 394 V205 A203 170 0 0 1 513 205 V394', 8);
    molding(ctx, 'M131 395 V205 A179 162 0 0 1 489 205 V395', 4.5);
    molding(ctx, 'M159 395 V205 A151 151 0 0 1 461 205 V395', 7);
    molding(ctx, 'M168 395 V205 A142 142 0 0 1 452 205 V395', 3);
    for (let i = 1; i < 18; i++) {
        const a = Math.PI * i / 18;
        const x = 310 + Math.cos(a) * 165;
        const y = 205 - Math.sin(a) * 156;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(-a + Math.PI * 0.5);
        fill(ctx, 'M0 -8 6 0 0 8 -6 0Z', '#73515c');
        stroke(ctx, 'M0 -7 5 0 0 7 -5 0Z', '#f7da99', 1.4);
        disc(ctx, 0, 0, 1.45, '#fff1c8');
        ctx.restore();
    }

    drawColumn(ctx, 111);
    drawColumn(ctx, 509);
    fill(ctx, 'M310 19 L329 36 320 67 310 75 300 67 291 36Z', '#534252');
    fill(ctx, 'M310 20 L323 38 310 65 297 38Z', '#d5a76b');
    fill(ctx, 'M310 26 L309 48 300 39Z M310 50 L320 39 311 59Z', '#ffebad');
    stroke(ctx, 'M289 39 Q282 34 277 50 M331 39 Q338 34 343 50', '#e7c895', 2.6);

    fill(ctx, 'M72 393 H548 L574 413 H46Z', gradient(ctx, 70, 400, 548, 404, [
        [0, '#6b5564'], [0.34, '#c4a897'], [0.50, '#f1dfba'], [0.72, '#ae8e85'], [1, '#6b5564']
    ]));
    fill(ctx, 'M46 413 H574 V426 H46Z', gradient(ctx, 0, 413, 0, 426, [
        [0, '#fff0c4'], [0.25, '#b9957d'], [0.8, '#81636a'], [1, '#4e4257']
    ]));
    stroke(ctx, 'M60 409 H560 M72 397 H548 M46 420 H574', '#e7cd9f', 1.4);
    for (let x = 74; x < 570; x += 23) {
        fill(ctx, `M${x - 4} 416 l4 -2 4 2 -4 2Z`, '#634254');
    }
}

function drawDoor(ctx) {
    const panel = new Path2D('M0 142 A142 142 0 0 1 142 0 V331 H0Z');
    ctx.clip(panel);
    fill(ctx, panel, gradient(ctx, 0, 125, 144, 197, [
        [0, '#674441'], [0.24, '#ab754b'], [0.46, '#d6a365'], [0.67, '#945d46'], [0.92, '#c49562'], [1, '#ecc88a']
    ]));
    stroke(ctx, 'M10 324 V143 A132 132 0 0 1 132 11 V324Z', '#523540', 7);
    stroke(ctx, 'M10 324 V143 A132 132 0 0 1 132 11 V324Z', '#e3b77e', 2.4);
    stroke(ctx, 'M19 315 V146 A122 122 0 0 1 124 21 V315Z', '#6b4242', 1.8);
    fill(ctx, 'M29 305 V148 Q48 110 76 85 Q104 113 115 148 V305Z', '#694348');
    stroke(ctx, 'M33 300 V149 Q48 118 76 92 Q100 118 111 149 V300Z', '#f0c787', 2);
    for (let y = 168; y <= 276; y += 27) {
        fill(ctx, `M76 ${y - 13} l23 13 -23 13 -23 -13Z`, '#a47055');
        stroke(ctx, `M76 ${y - 12} l21 12 -21 12 -21 -12Z`, '#e1b984', 1.6);
        stroke(ctx, `M56 ${y} H96 M76 ${y - 11} v22`, '#513240', 1);
        disc(ctx, 76, y, 2.4, '#f1ca86');
    }
    stroke(ctx, 'M76 111 Q67 128 75 151 Q82 135 76 111 M75 151 Q55 150 51 134 Q66 133 75 151 M75 151 Q94 150 100 134 Q83 133 75 151', '#f1c582', 2.6);
    disc(ctx, 128, 225, 5.5, '#4a3441');
    disc(ctx, 128, 225, 3.1, '#ffdc99');
}

export class HeavenlyGate {
    #frame = paintTexture(WIDTH, HEIGHT, drawFrame);
    #door = paintTexture(DOOR_WIDTH, LANDING - SPRING + DOOR_WIDTH, drawDoor);

    scale(width, height) {
        return Math.min(height * 0.392, width * 0.55) / WIDTH;
    }

    draw(surface, landing, scale, open, opacity) {
        const { width, height, dpr } = surface;
        const x = width * dpr / 2;
        const y = height * landing * dpr;
        const size = scale * dpr;
        const swing = open * Math.PI * 0.455;
        const projectedWidth = Math.cos(swing);
        surface.globalAlpha = opacity;
        for (const side of [1, -1]) {
            surface.setTransform(size * projectedWidth * side, size * Math.sin(swing) * 0.08,
                0, size, x - side * DOOR_WIDTH * size, y + (SPRING - DOOR_WIDTH - LANDING) * size);
            surface.drawImage(this.#door, 0, 0, DOOR_WIDTH, LANDING - SPRING + DOOR_WIDTH);
        }
        surface.setTransform(size, 0, 0, size, x, y);
        surface.drawImage(this.#frame, -WIDTH / 2, -LANDING, WIDTH, HEIGHT);
    }
}
