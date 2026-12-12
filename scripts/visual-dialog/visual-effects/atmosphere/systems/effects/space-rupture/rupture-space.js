// Shared "far world" shading for the rupture interiors. Needs hash, noise, fbm, turn, pixelSize and uTime in scope.
export const ruptureSpace = `
vec3 starLayer(vec2 p, float cellPx, float threshold, float seedOffset, float spikes) {
    vec2 grid = p / (cellPx * pixelSize * 1.18);
    vec2 base = floor(grid);
    vec3 sum = vec3(0.0);
    // Neighbouring cells contribute too, so a halo can cross a cell border without being clipped to a square.
    for (int j = -1; j <= 1; j++) {
        for (int i = -1; i <= 1; i++) {
            vec2 cell = base + vec2(float(i), float(j));
            float s = hash(cell + seedOffset);
            if (s < threshold) continue;
            vec2 position = vec2(hash(cell + 3.1 + seedOffset), hash(cell + 16.2 + seedOffset)) * 0.7 + 0.15;
            vec2 d = (cell + position - grid) * cellPx;
            float magnitude = pow((s - threshold) / (1.0 - threshold), 3.2);
            float r = length(d);
            float sigma = min(0.45 + magnitude * 2.4, cellPx * 0.22);
            float core = exp(-r * r / (0.28 + magnitude * 1.5));
            float halo = exp(-r * r / (2.0 * sigma * sigma)) * magnitude * 0.55;
            float reach = cellPx * 0.30;
            float cross = spikes * smoothstep(0.35, 0.9, magnitude)
                * (exp(-abs(d.y) * 2.4 - abs(d.x) / reach) + exp(-abs(d.x) * 2.4 - abs(d.y) / reach)) * 0.55
                * (1.0 - smoothstep(0.55, 0.95, r / cellPx));
            float twinkle = 0.84 + 0.16 * sin(uTime * (0.6 + hash(cell + 9.0) * 1.6) + s * 60.0);
            vec3 tint = mix(vec3(0.62, 0.76, 1.0), vec3(1.0, 0.82, 0.66), hash(cell + 7.7 + seedOffset));
            sum += tint * (core * (0.35 + magnitude * 1.8) + halo + cross) * twinkle;
        }
    }
    return sum;
}

vec3 spaceStars(vec2 p) {
    vec3 sum = starLayer(p * 1.0 + vec2(uTime * 0.0016, 0.0), 9.0, 0.80, 0.0, 0.0) * 0.55;
    sum += starLayer(p * 0.86 + vec2(uTime * 0.0042, 0.0) + 5.3, 17.0, 0.86, 31.0, 0.0) * 0.9;
    sum += starLayer(p * 0.72 + vec2(uTime * 0.0090, 0.0) + 2.7, 31.0, 0.93, 57.0, 1.0) * 1.4;
    return sum;
}

// shade: empty-space colour, body: nebula mass, hot: lit cores and filaments.
vec3 deepSpace(vec2 p, vec3 shade, vec3 body, vec3 hot, float seed) {
    vec2 a = p * vec2(4.6, 6.2) + vec2(uTime * 0.0045, uTime * 0.0018) + seed;
    vec2 w = a + vec2(fbm(a * 0.9), fbm(a * 0.9 + 4.2)) * 1.9;
    float cloud = fbm(w);
    float mass = smoothstep(0.28, 0.58, cloud);
    float core = pow(smoothstep(0.44, 0.78, fbm(w * 1.7 + 9.0)), 2.0) * mass;
    float lane = smoothstep(0.50, 0.72, fbm(w * 2.3 - 3.0));
    float filament = pow(1.0 - abs(2.0 * fbm(w * 4.6 + 1.7) - 1.0), 7.0);
    float grain = fbm(p * 38.0 + seed) - 0.5;
    vec3 color = shade * (0.8 + 0.4 * cloud);
    color += body * pow(mass, 1.1) * (1.55 + grain * 1.1);
    color += hot * core * 2.3;
    color += hot * filament * mass * 0.9;
    color *= 1.0 - lane * 0.50 * mass;
    return color;
}

vec3 riftTone(vec3 color, vec2 pixel) {
    color = 1.0 - exp(-color * 1.9);
    return color + (hash(pixel) - 0.5) / 120.0;
}
`;
