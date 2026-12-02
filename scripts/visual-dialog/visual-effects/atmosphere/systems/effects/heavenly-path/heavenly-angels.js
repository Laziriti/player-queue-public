import { fill, gradient, paintTexture } from './heavenly-art.js';

function drawWing(ctx) {
    const coverts = gradient(ctx, 20, 70, 166, 155, [
        [0, '#dcc496'], [0.40, '#fffbe2'], [0.76, '#e6cda6'], [1, '#a27479']
    ]);
    fill(ctx, 'M2 118 C23 93 28 61 64 48 C111 30 158 24 218 8 C195 40 163 59 150 88 C127 138 68 157 10 153 Z', coverts);

    const featherTips = [
        [223, 10], [226, 39], [218, 67], [205, 92], [188, 117], [169, 139],
        [148, 157], [124, 173], [100, 184], [76, 188], [52, 183], [31, 168]
    ];
    ctx.lineWidth = 1.25;
    for (let i = featherTips.length - 1; i >= 0; i--) {
        const [x, y] = featherTips[i];
        const rootX = 81 - i * 5.8;
        const rootY = 61 + i * 6.7;
        const feather = `M${rootX} ${rootY}
            C${x * 0.74} ${y - 46} ${x * 0.85} ${y - 10} ${x} ${y}
            C${x * 0.93} ${y + 22} ${rootX + 15} ${rootY + 39} ${rootX} ${rootY + 25} Z`;
        fill(ctx, feather, gradient(ctx, rootX, rootY, x, y, [
            [0, '#e2b978'], [0.48, '#fff5d6'], [0.82, '#fbefde'], [1, '#d9b8a4']
        ]));
        ctx.strokeStyle = '#ffe6ad99';
        ctx.stroke(new Path2D(feather));
        ctx.strokeStyle = '#a8766d61';
        ctx.stroke(new Path2D(`M${rootX + 6} ${rootY + 8}
            Q${x * 0.75} ${y + 10} ${x - 7} ${y + 1}`));
    }
    fill(ctx, 'M4 118 C18 98 21 73 57 63 C98 59 127 50 153 40 C137 68 108 83 83 98 C75 121 36 140 8 147 Z', coverts);
    ctx.strokeStyle = '#fff4d4';
    ctx.stroke(new Path2D('M8 130 C25 113 32 89 71 79 C100 72 125 61 141 50'));
}

function drawAngel(ctx) {
    const cloth = gradient(ctx, 34, 139, 115, 153, [
        [0, '#a87d8b'], [0.29, '#ddbaab'], [0.53, '#fff1cc'], [0.77, '#f4d694'], [1, '#bc8d79']
    ]);
    const metal = gradient(ctx, 40, 80, 106, 140, [
        [0, '#95604e'], [0.45, '#ffffd6'], [0.70, '#ecc07d'], [1, '#a37363']
    ]);
    ctx.shadowColor = '#ffcb72bb';
    ctx.shadowBlur = 13;
    ctx.lineWidth = 2.8;
    ctx.strokeStyle = '#ffeeb3';
    ctx.beginPath();
    ctx.ellipse(74, 30, 24, 8, -0.10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(74, 30, 30, 11, -0.10, 0, Math.PI * 2);
    ctx.stroke();

    fill(ctx, 'M58 51 C64 36 88 37 94 52 C100 67 88 81 87 97 L51 105 C52 84 47 70 58 51 Z', metal);
    fill(ctx, 'M66 60 Q73 50 83 57 Q84 64 90 67 L86 71 Q84 82 77 81 L80 90 L65 88 L69 78 Q63 74 66 60 Z', '#fce8c4');
    fill(ctx, 'M63 88 C50 89 42 95 39 111 C36 132 31 149 20 158 C35 166 49 156 58 144 C52 167 49 196 20 219 C43 221 52 231 72 221 C94 209 110 211 130 218 C113 188 100 172 95 146 C103 158 115 157 131 149 C117 143 111 123 103 106 Q95 91 80 89 Z', cloth);
    fill(ctx, 'M55 96 Q63 104 74 106 Q88 102 93 95 L99 112 L86 137 Q73 147 59 138 L51 113 Z', metal);
    fill(ctx, 'M67 106 L75 99 L84 106 L75 124 Z', '#ffebaa');
    fill(ctx, 'M57 134 Q78 149 95 128 L96 139 Q78 159 54 145 Z', '#d5976b');
    ctx.strokeStyle = '#fff0c7aa';
    ctx.lineWidth = 1.7;
    ctx.stroke(new Path2D('M66 146 C69 175 59 199 41 221 M76 151 Q76 198 61 222 M88 145 Q92 185 109 211 M47 113 Q44 145 30 155 M103 113 Q112 144 123 149'));
    ctx.strokeStyle = '#aa69786f';
    ctx.stroke(new Path2D('M69 154 Q76 182 65 206 M90 152 C95 186 100 198 111 210 M55 196 Q50 210 44 215'));
    fill(ctx, 'M58 113 Q69 121 76 129 L87 121 L91 126 Q86 138 75 138 Q67 136 54 127 Z', '#fff1d3');
}

function drawFeather(ctx) {
    fill(ctx, 'M3 32 C13 21 11 6 42 3 C39 18 22 32 3 32 Z', gradient(ctx, 2, 25, 39, 4, [
        [0, '#b98d71'], [0.6, '#fff1be'], [1, '#fff9ec']
    ]));
    ctx.strokeStyle = '#fff8da';
    ctx.stroke(new Path2D('M2 37 Q17 19 36 8'));
}

export class HeavenlyAngels {
    #wing = paintTexture(232, 204, drawWing);
    #angel = paintTexture(150, 236, drawAngel);
    #feather = paintTexture(46, 40, drawFeather);

    draw(surface, seconds, opening) {
        const { width, height, dpr } = surface;
        const fade = Math.min(1, Math.max(0, (opening - 0.31) * 2.7));
        surface.globalAlpha = fade * fade;
        const spread = Math.min(height * 0.365, width * 0.31);
        const scale = Math.min(height / 850, width / 970) * dpr;
        for (const side of [-1, 1]) {
            const phase = seconds * 0.94 + side;
            const x = (width * 0.5 + side * spread) * dpr;
            const y = height * (0.294 + 0.012 * Math.sin(phase)) * dpr;
            const flap = Math.cos(phase) * 0.16;
            surface.setTransform(scale, 0, 0, scale, x, y);
            surface.translate(-13, 0);
            surface.scale(-1, 1);
            surface.rotate(flap + 0.10);
            surface.drawImage(this.#wing, -6, -114, 185, 163);
            surface.setTransform(scale, 0, 0, scale, x + 13 * scale, y);
            surface.rotate(flap - 0.08);
            surface.drawImage(this.#wing, -6, -114, 185, 163);
            surface.setTransform(scale * -side, 0, 0, scale, x, y);
            surface.drawImage(this.#angel, -53, -83, 106, 167);
        }

        for (let i = 0; i < 27; i++) {
            const side = i % 2 === 0 ? -1 : 1;
            const life = (seconds * (0.068 + i % 4 * 0.01) + i * 0.371) % 1;
            const drift = Math.sin(life * 5.2 + i * 2.4);
            const x = width * 0.5 + side * (spread + height * (0.084 * drift + life * 0.25));
            const y = height * (0.22 + life * 0.66);
            const size = (7 + i % 5 * 1.8) * scale;
            surface.globalAlpha = Math.sin(life * Math.PI) * fade * (0.38 + i % 7 * 0.072);
            surface.setTransform(size, 0, 0, size, x * dpr, y * dpr);
            surface.rotate(i + drift * 2.8);
            surface.drawImage(this.#feather, -0.5, -0.5, 1, 0.87);
        }
    }
}
