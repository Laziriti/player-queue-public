import { disc, fill, gradient, paintTexture, stroke } from './heavenly-art.js';

const WIDTH = 540;
const HEIGHT = 355;
const LANDING = 342;

function lantern(ctx, x, y, size = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size, size);
    const glow = ctx.createRadialGradient(0, 13, 0, 0, 13, 22);
    glow.addColorStop(0, '#ffcb7477');
    glow.addColorStop(1, '#f9a15800');
    disc(ctx, 0, 13, 22, glow);
    stroke(ctx, 'M0 -8 V4 M0 19 V27', '#e5b372', 1.3);
    fill(ctx, 'M-6 6 Q0 2 6 6 L7 16 Q0 22 -7 16Z', '#ef9a56');
    fill(ctx, 'M-3 6 Q0 5 3 6 L3.8 17 Q0 20 -3.8 17Z', '#ffe0a0');
    stroke(ctx, 'M-5 5 H5 M-6 18 H6', '#82524c', 2);
    ctx.restore();
}

function drawFloor(ctx, width, top, bottom) {
    const side = width + 17;
    const wall = `M${-side} ${top - 5} L${-width} ${top} H${width} L${side} ${top - 5}
        V${bottom - 7} L${width} ${bottom} H${-width} L${-side} ${bottom - 7}Z`;
    fill(ctx, wall, gradient(ctx, -side, top, side, bottom, [
        [0, '#304f55'], [0.15, '#594549'], [0.50, '#744d46'], [0.79, '#986957'], [0.91, '#694a48'], [1, '#293d48']
    ]));
    const shutters = Math.floor(width / 24);
    const bayWidth = width / shutters;
    for (let i = -shutters; i < shutters; i++) {
        const x = i * bayWidth;
        const color = i === -1 || i === 0 ? '#e2b681' : '#779482';
        fill(ctx, `M${x + 5} ${top + 7} H${x + bayWidth - 4} V${bottom - 4} H${x + 5}Z`, '#2f3c45');
        fill(ctx, `M${x + 8} ${top + 10} H${x + bayWidth - 7} V${bottom - 6} H${x + 8}Z`, color);
        stroke(ctx, `M${x + bayWidth / 2} ${top + 8} V${bottom - 4} M${x + 6} ${top + 17} H${x + bayWidth - 5}
            M${x + 6} ${bottom - 10} H${x + bayWidth - 5}`, '#563d42', 1.8);
        stroke(ctx, `M${x + 1} ${top + 2} V${bottom - 2}`, '#c98d65', 2.1);
    }
    fill(ctx, `M${-width - 3} ${bottom - 3} H${width + 3} V${bottom + 3} H${-width - 3}Z`, '#455c5b');
    stroke(ctx, `M${-width} ${bottom + 1} H${width} M${-width} ${top + 1} H${width}`, '#deae7d', 1.5);
}

function drawRoof(ctx, width, ridge, eave, rise) {
    const lip = eave - rise;
    const hip = width * 0.54;
    const ridgeY = ridge - 9;
    const roof = `M${-width} ${lip} C${-width * 0.83} ${eave + 5} ${-hip - 19} ${ridge + 9} ${-hip} ${ridge}
        Q${-hip * 0.91} ${ridgeY} 0 ${ridgeY + 3} Q${hip * 0.91} ${ridgeY} ${hip} ${ridge}
        C${hip + 19} ${ridge + 9} ${width * 0.83} ${eave + 5} ${width} ${lip}
        Q${width * 0.87} ${eave + 6} 0 ${eave + 4} Q${-width * 0.87} ${eave + 6} ${-width} ${lip}Z`;
    fill(ctx, roof, gradient(ctx, 0, ridgeY, 0, eave + 6, [
        [0, '#243b48'], [0.33, '#385a62'], [0.58, '#537f7b'], [0.82, '#6c9d8c'], [1, '#294852']
    ]));

    ctx.save();
    ctx.clip(new Path2D(roof));
    for (let i = -15; i <= 15; i++) {
        const start = i * hip / 16;
        const end = i * width / 16;
        const curve = `M${start} ${ridgeY - 2} C${start * 1.08} ${ridge + 6} ${end * 0.75} ${eave - 2} ${end} ${eave + 5}`;
        stroke(ctx, curve, '#203b4aad', Math.max(1.6, width / 60));
        stroke(ctx, `M${start + 1.6} ${ridgeY - 2} C${start * 1.08 + 1.6} ${ridge + 6}
            ${end * 0.75 + 1.6} ${eave - 2} ${end + 1.6} ${eave + 5}`, '#c3c88f89', 0.85);
    }
    ctx.restore();

    fill(ctx, `M${-width} ${lip} Q${-width * 0.76} ${eave + 4} 0 ${eave + 4} Q${width * 0.76} ${eave + 4}
        ${width} ${lip} Q${width * 0.82} ${eave + 9} 0 ${eave + 10} Q${-width * 0.82} ${eave + 9} ${-width} ${lip}Z`, '#25383f');
    stroke(ctx, `M${-width} ${lip} Q${-width * 0.76} ${eave + 4} 0 ${eave + 4} Q${width * 0.76}
        ${eave + 4} ${width} ${lip} M${-hip} ${ridge} Q0 ${ridgeY - 4} ${hip} ${ridge}`, '#e4bc83', 2.25);
    for (const side of [-1, 1]) {
        ctx.save();
        ctx.scale(side, 1);
        stroke(ctx, `M${width - 25} ${eave - 3} Q${width + 3} ${lip - 1} ${width + 3} ${lip - 10}
            Q${width + 2} ${lip - 18} ${width - 4} ${lip - 15} L${width - 8} ${lip - 10}`, '#f0c58b', 2.3);
        disc(ctx, width + 2, lip - 13, 2.3, '#f5dba1');
        lantern(ctx, width * 0.78, eave + 1, width / 153);
        ctx.restore();
    }
}

function drawTerrace(ctx) {
    fill(ctx, 'M60 304 H480 L521 328 H19Z', gradient(ctx, 30, 324, 475, 307, [
        [0, '#455959'], [0.31, '#a29980'], [0.50, '#bbb997'], [0.78, '#819586'], [1, '#51685e']
    ]));
    fill(ctx, 'M19 328 H521 L470 342 H70Z', gradient(ctx, 0, 328, 0, 344, [
        [0, '#adad91'], [0.33, '#616c66'], [0.8, '#475e5e'], [1, '#344c55']
    ]));
    stroke(ctx, 'M19 328 H521 M60 326 H480 M68 310 H472 M70 339 H470 M79 316 H461', '#dec999a2', 1.7);
    // Balustrades leave the central landing clear where the airborne stair meets the terrace.
    for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(270, 0);
        ctx.scale(side, 1);
        fill(ctx, 'M96 317 H221 L185 299 H79 V294 H187 L226 311 V320 H96Z', '#495e58');
        for (let x = 101; x < 225; x += 24) {
            fill(ctx, `M${x} 304 h5 v20 h-5Z`, '#abac89');
            stroke(ctx, `M${x + 1} 304 v18`, '#e7d2a4', 1);
        }
        stroke(ctx, 'M80 294 H187 L226 311 H96 M97 320 H226', '#d0bf90', 1.6);
        fill(ctx, 'M215 321 H241 V325 H215Z M221 302 H235 V322 H221Z M218 300 L228 292 238 300Z', '#354d50');
        fill(ctx, 'M224 304 H232 V312 H224Z', '#f4c98e');
        stroke(ctx, 'M219 300 H237 M227 304 V313', '#bda074', 1.1);
        ctx.restore();
    }
    fill(ctx, 'M199 329 H341 L347 340 H193Z', '#b4ae8a');
    stroke(ctx, 'M197 334 H343 M194 338 H346', '#e3d3a3', 1.2);
}

function drawPavilion(ctx) {
    drawTerrace(ctx);
    ctx.save();
    ctx.translate(WIDTH / 2, 0);
    drawFloor(ctx, 124, 230, 308);
    drawFloor(ctx, 95, 151, 219);
    drawFloor(ctx, 62, 93, 150);
    drawRoof(ctx, 92, 70, 107, 12);
    drawRoof(ctx, 137, 124, 175, 17);
    drawRoof(ctx, 183, 188, 250, 19);
    fill(ctx, 'M-8 67 -4 55 0 47 4 55 8 67Z', '#c09c70');
    fill(ctx, 'M-3 54 0 34 3 54Z', '#f1d19a');
    disc(ctx, 0, 47, 4.2, '#e9c386');
    stroke(ctx, 'M-32 69 Q-13 66 -6 68 M6 68 Q13 66 32 69', '#e1be87', 2.1);
    ctx.restore();
}

export class HeavenlyPavilion {
    #texture = paintTexture(WIDTH, HEIGHT, drawPavilion);

    scale(width, height) {
        return Math.min(height * 0.380, width * 0.66) / WIDTH;
    }

    draw(surface, landing, scale, _open, opacity) {
        const { width, height, dpr } = surface;
        const size = scale * dpr;
        surface.globalAlpha = opacity;
        surface.setTransform(size, 0, 0, size, width * dpr / 2, height * landing * dpr);
        surface.drawImage(this.#texture, -WIDTH / 2, -LANDING, WIDTH, HEIGHT);
    }
}
