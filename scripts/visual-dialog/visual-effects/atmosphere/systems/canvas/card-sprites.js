// Card faces and the shared back are painted once, in the worker or on the main thread.
export const CARD_ASPECT = 5 / 7;
const WIDTH = 80;
const HEIGHT = WIDTH / CARD_ASPECT;
const SUITS = {
    spades: { color: '#202531', shape: 'M0 -9 C3 -5 9 -2 9 2 C9 7 3 8 1 4 Q1 7 4 9 H-4 Q-1 7 -1 4 C-3 8 -9 7 -9 2 C-9 -2 -3 -5 0 -9Z' },
    hearts: { color: '#a92032', shape: 'M0 9 C-3 5 -9 1 -9 -4 C-9 -9 -3 -11 0 -6 C3 -11 9 -9 9 -4 C9 1 3 5 0 9Z' },
    clubs: { color: '#202531', shape: 'M0 -9 C5 -9 7 -4 4 0 C8 -2 12 3 8 7 C6 9 2 8 1 5 Q1 8 4 9 H-4 Q-1 8 -1 5 C-2 8 -6 9 -8 7 C-12 3 -8 -2 -4 0 C-7 -4 -5 -9 0 -9Z' },
    diamonds: { color: '#a92032', shape: 'M0 -10 L8 0 0 10 -8 0Z' },
};
const COURT_RANKS = ['J', 'Q', 'K'];
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', ...COURT_RANKS];
const suits = Object.keys(SUITS);
const STANDARD_FACES = suits.flatMap(suit => RANKS.map(rank => `${rank}:${suit}`));
export const CARD_FACES = [
    ...STANDARD_FACES,
    ...suits.flatMap(suit => COURT_RANKS.map(rank => `${rank}:${suit}:alternate`)),
];
const CENTER = [40, 56];
const HIGH = [[26, 26], [54, 26]];
const MIDDLE = [[26, 56], [54, 56]];
const LOW = [[26, 86], [54, 86]];
const PIPS = {
    2: [[40, 26], [40, 86]],
    3: [[40, 26], CENTER, [40, 86]],
    4: [...HIGH, ...LOW],
    5: [...HIGH, CENTER, ...LOW],
    6: [...HIGH, ...MIDDLE, ...LOW],
    7: [...HIGH, [40, 41], ...MIDDLE, ...LOW],
    8: [...HIGH, [40, 41], ...MIDDLE, [40, 71], ...LOW],
    9: [...HIGH, [26, 46], [54, 46], CENTER, [26, 66], [54, 66], ...LOW],
    10: [...HIGH, [40, 36], [26, 46], [54, 46], [26, 66], [54, 66], [40, 76], ...LOW],
};

const FRAMES = new Map();
let back;

function cardSurface() {
    const canvas = new OffscreenCanvas(WIDTH * 2, Math.round(HEIGHT * 2));
    const ctx = canvas.getContext('2d');
    ctx.scale(canvas.width / WIDTH, canvas.height / HEIGHT);
    ctx.beginPath();
    ctx.roundRect(1, 1, WIDTH - 2, HEIGHT - 2, 5);
    ctx.fillStyle = '#fff8e9';
    ctx.fill();
    ctx.strokeStyle = '#a29581';
    ctx.stroke();
    return ctx;
}

function drawSuit(ctx, suit, x, y, scale, upsideDown = false) {
    ctx.save();
    ctx.translate(x, y);
    if (upsideDown) ctx.rotate(Math.PI);
    ctx.scale(scale, scale);
    ctx.fill(new Path2D(suit.shape));
    ctx.restore();
}

function drawIndex(ctx, rank, suit) {
    ctx.fillStyle = suit.color;
    ctx.font = 'bold 16px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(rank, 11, 19, 16);
    drawSuit(ctx, suit, 11, 28, 0.39);
}

const HEADWEAR = {
    J: 'M23 39 Q25 26 39 28 L45 31 Q54 19 58 22 Q55 34 47 37 L25 40Z',
    Q: 'M24 37 L23 28 31 32 35 25 40 31 47 24 51 35 47 39Z',
    K: 'M24 36 L22 25 30 30 35 23 41 30 51 24 48 37Z',
};

function drawCourtHalf(ctx, rank, suit, alternate) {
    ctx.save();
    if (alternate) {
        ctx.translate(WIDTH, 0);
        ctx.scale(-1, 1);
    }
    ctx.fillStyle = alternate ? '#c1d5ca' : '#f2d795';
    ctx.fillRect(18, 19, 44, 37);
    ctx.fillStyle = suit.color;
    ctx.fill(new Path2D('M18 56 L23 50 32 46 45 45 57 50 62 56Z'));
    ctx.fillStyle = '#e4ac73';
    ctx.fill(new Path2D('M31 33 H45 L46 40 41 44 40 47 H34 L33 43 29 40Z'));
    ctx.fillStyle = alternate ? '#512734' : '#23374e';
    ctx.fill(new Path2D(HEADWEAR[rank]));
    ctx.fillRect(25, 36, 22, 2);
    ctx.fillRect(38, 39, 3, 1.4);
    if (rank === 'K') ctx.fill(new Path2D('M33 42 L42 43 40 48 35 48Z'));
    ctx.fillStyle = alternate ? '#bc9d5b' : '#e9bc57';
    ctx.fill(new Path2D('M21 56 L31 48 35 49 29 56Z M45 56 L42 47 46 46 53 56Z'));
    ctx.fillStyle = '#fff8e9';
    drawSuit(ctx, suit, 38, 52, 0.29);
    ctx.restore();
}

function drawCourt(ctx, rank, suit, alternate) {
    drawCourtHalf(ctx, rank, suit, alternate);
    ctx.save();
    ctx.translate(WIDTH, HEIGHT);
    ctx.rotate(Math.PI);
    drawCourtHalf(ctx, rank, suit, alternate);
    ctx.restore();
    ctx.strokeStyle = '#69494b';
    ctx.strokeRect(18, 19, 44, HEIGHT - 38);
}

function drawIndices(ctx, rank, suit) {
    drawIndex(ctx, rank, suit);
    ctx.save();
    ctx.translate(WIDTH, HEIGHT);
    ctx.rotate(Math.PI);
    drawIndex(ctx, rank, suit);
    ctx.restore();
}

function drawPips(ctx, rank, suit) {
    ctx.fillStyle = suit.color;
    if (rank === 'A') drawSuit(ctx, suit, ...CENTER, 1.62);
    else {
        for (const [x, y] of PIPS[rank]) drawSuit(ctx, suit, x, y, 0.67, y > 56);
    }
}

function drawFace(rank, suit, alternate) {
    const ctx = cardSurface();
    drawIndices(ctx, rank, suit);
    if (COURT_RANKS.includes(rank)) drawCourt(ctx, rank, suit, alternate);
    else drawPips(ctx, rank, suit);
    return ctx.canvas;
}

function drawBack() {
    const ctx = cardSurface();
    ctx.beginPath();
    ctx.roundRect(5, 5, WIDTH - 10, HEIGHT - 10, 4);
    ctx.fillStyle = '#862339';
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.beginPath();
    for (let x = -120; x < 200; x += 8) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x + 120, 120);
        ctx.moveTo(x, 0);
        ctx.lineTo(x - 120, 120);
    }
    ctx.strokeStyle = '#bd6474';
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = '#f1cbb0';
    ctx.strokeRect(8, 8, WIDTH - 16, HEIGHT - 16);
    ctx.translate(WIDTH / 2, HEIGHT / 2);
    ctx.fillStyle = '#862339';
    ctx.fill(new Path2D('M0 -37 L25 0 0 37 -25 0Z'));
    ctx.stroke(new Path2D('M0 -35 L23 0 0 35 -23 0Z'));
    ctx.fillStyle = '#f1cbb0';
    ctx.fill(new Path2D('M0 -23 Q2 -6 13 0 Q2 6 0 23 Q-2 6 -13 0 Q-2 -6 0 -23Z'));
    return ctx.canvas;
}

export function bakeCardFrames(id) {
    if (!FRAMES.has(id)) {
        const [rank, suit, alternate] = id.split(':');
        back ??= drawBack();
        FRAMES.set(id, [drawFace(rank, SUITS[suit], alternate === 'alternate'), back]);
    }
    return FRAMES.get(id);
}
