export function paintTexture(width, height, draw, resolution = 2) {
    const canvas = document.createElement('canvas');
    canvas.width = width * resolution;
    canvas.height = height * resolution;
    const ctx = canvas.getContext('2d');
    ctx.scale(resolution, resolution);
    draw(ctx);
    return canvas;
}

export function fill(ctx, path, color) {
    ctx.fillStyle = color;
    ctx.fill(typeof path === 'string' ? new Path2D(path) : path);
}

export function stroke(ctx, path, color, width = 1) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke(typeof path === 'string' ? new Path2D(path) : path);
}

export function gradient(ctx, x, y, endX, endY, stops) {
    const color = ctx.createLinearGradient(x, y, endX, endY);
    for (const [position, value] of stops) color.addColorStop(position, value);
    return color;
}

export function disc(ctx, x, y, radius, color) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
}
