import { lerp } from '../../../../../utils/math.js';
import { seededRandom } from '../../../../../utils/seeded-random.js';

// Midpoint displacement makes sharp bends at several scales along the channel.
function channel(start, end, spread, depth, random) {
    if (depth === 0) return [end];
    const middle = {
        x: (start.x + end.x) / 2 + (random() - 0.5) * spread,
        y: (start.y + end.y) / 2,
    };
    return [
        ...channel(start, middle, spread * 0.55, depth - 1, random),
        ...channel(middle, end, spread * 0.55, depth - 1, random),
    ];
}

function stroke(ctx, points, width, main) {
    const start = points[0];
    const tip = points.at(-1);
    const path = new Path2D();
    path.moveTo(start.x, start.y);
    for (const point of points.slice(1)) path.lineTo(point.x, point.y);

    ctx.strokeStyle = main ? 'rgba(126, 158, 255, 0.8)' : 'rgba(135, 178, 255, 0.45)';
    ctx.lineWidth = width * 2.4;
    ctx.shadowColor = '#668fff';
    ctx.shadowBlur = main ? 14 : 6;
    ctx.stroke(path);
    ctx.shadowBlur = 0;

    const core = ctx.createLinearGradient(start.x, start.y, tip.x, tip.y);
    core.addColorStop(0, '#ffffff');
    core.addColorStop(main ? 0.6 : 0.25, '#ecf6ff');
    core.addColorStop(1, 'rgba(199, 222, 255, 0.18)');
    ctx.strokeStyle = core;
    ctx.lineWidth = width;
    ctx.stroke(path);
}

export function drawStormBolt(flash, seed, size) {
    const { clientWidth: sceneWidth, clientHeight: sceneHeight } = flash;
    if (!sceneWidth || !sceneHeight) return null;

    const random = seededRandom(String(seed));
    const width = Math.min(sceneWidth * 0.5, sceneHeight * 0.52) * size;
    const height = sceneHeight * lerp(0.47, 0.68, random()) * size;
    const x = sceneWidth * lerp(0.16, 0.84, random());
    const canvas = document.createElement('canvas');
    canvas.className = 'vn-storm-bolt';
    canvas.setAttribute('aria-hidden', 'true');
    Object.assign(canvas.style, {
        left: `${x - width / 2}px`, top: '0', width: `${width}px`, height: `${height}px`,
    });
    const resolution = Math.min(devicePixelRatio, 2);
    canvas.width = Math.ceil(width * resolution);
    canvas.height = Math.ceil(height * resolution);
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.scale(resolution, resolution);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const start = { x: width / 2, y: 0 };
    const end = { x: width * lerp(0.28, 0.72, random()), y: height * 0.89 };
    const main = [start, ...channel(start, end, width * 0.38, 4, random)];
    const branchStart = 2 + Math.floor(random() * 3);
    const direction = random() < 0.5 ? -1 : 1;
    for (let i = 0; i < 3; i++) {
        const fork = main[branchStart + i * 3];
        const side = i === 1 ? -direction : direction;
        const tip = {
            x: width * (side < 0 ? lerp(0.09, 0.2, random()) : lerp(0.8, 0.91, random())),
            y: fork.y + height * lerp(0.14, 0.32, random()),
        };
        const points = [fork, ...channel(fork, tip, width * 0.2, 3, random)];
        stroke(ctx, points, 1.15 * size, false);
    }
    stroke(ctx, main, 2.7 * size, true);
    return canvas;
}
