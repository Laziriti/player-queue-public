export const voidBreachVistas = `
vec3 stellarNursery(vec2 p, float time) {
    vec2 q = turn(0.19) * p;
    float gas = cloud(q * vec2(5.3, 14.0) + vec2(uSeed * 0.11, -time * 0.035));
    float dust = cloud(q * vec2(16.0, 28.0) + vec2(5.1, uSeed * 0.08));
    float light = exp(-length((q - vec2(0.26, -0.056)) * vec2(1.5, 4.1)) * 2.6);
    vec3 sky = vec3(0.018, 0.039, 0.102) + vec3(0.18, 0.71, 0.78) * gas * gas * (0.64 + light);
    sky += vec3(0.49, 0.31, 0.82) * pow(dust, 3.0) * (1.0 - light) * 1.55;
    float pillar = (q.x + 0.24) * 5.1;
    float column = q.y + 0.10 + 0.23 * exp(-pillar * pillar);
    column -= 0.074 * sin(q.x * 14.0) + (dust - 0.5) * 0.24;
    float shadow = smoothstep(-0.015, 0.07, column);
    sky = mix(sky, vec3(0.018, 0.031, 0.074) + gas * vec3(0.13, 0.09, 0.19), shadow * 0.94);
    sky += exp(-abs(column) * 22.0) * vec3(0.20, 0.83, 0.68) * (0.30 + gas * light);
    vec2 star = abs(q - vec2(0.27, -0.044));
    float core = exp(-length(star) * 52.0);
    float rays = exp(-star.x * 142.0 - star.y * 16.0) + exp(-star.y * 161.0 - star.x * 10.0);
    sky += vec3(0.57, 0.92, 1.0) * (core * 1.35 + rays * 0.53);
    return sky + vec3(0.72, 0.94, 1.0) * motes(p, 56.0, time, 0.70) * (0.54 - shadow * 0.32);
}

vec3 spiralGalaxy(vec2 p, float time) {
    vec2 q = turn(-0.18) * (p + vec2(0.065, -0.015));
    q.y *= 2.45;
    float radius = length(q);
    float dust = cloud(q * 15.0 + uSeed * 0.09);
    float azimuth = atan(q.y, q.x + 0.00001);
    float arms = sin(azimuth * 2.0 + log(radius + 0.035) * 4.55 - time * 0.16 + (dust - 0.5) * 1.20);
    float disc = exp(-radius * 3.2);
    vec3 sky = vec3(0.047, 0.019, 0.093);
    sky += vec3(0.85, 0.21, 0.44) * disc * (0.14 + pow(max(0.0, arms), 2.5) * (0.92 + dust));
    sky += vec3(1.0, 0.64, 0.30) * exp(-radius * 12.8) * 1.20;
    sky += vec3(0.42, 0.42, 1.0) * pow(max(0.0, -arms), 3.0) * disc * dust * 0.65;
    return sky + vec3(1.0, 0.79, 0.80) * motes(p, 65.0, time, 0.52) * (0.21 + 0.55 * disc);
}

vec3 accretionDisc(vec2 p, float time) {
    vec2 q = turn(0.11) * (p - vec2(0.10, -0.016));
    float radius = length(q);
    float corona = length(q * vec2(1.0, 3.25));
    float dust = cloud(vec2(corona * 24.0, q.x * 9.0 - time * 0.31) + uSeed * 0.18);
    float band = smoothstep(0.13, 0.19, corona) * exp(-max(0.0, corona - 0.17) * 6.1);
    float filaments = 0.56 + sin(corona * 122.0 + dust * 6.0) * 0.44;
    vec3 heat = mix(vec3(0.92, 0.13, 0.065), vec3(1.0, 0.77, 0.29), dust);
    vec3 sky = vec3(0.039, 0.014, 0.074) + heat * band * (0.52 + filaments * 0.86);
    sky += vec3(0.70, 0.53, 0.75) * motes(p, 45.0, time, 0.71) * 0.58;
    float horizon = coverage(radius - 0.147);
    float photonRing = exp(-abs(radius - 0.153) * 151.0);
    sky = mix(sky, vec3(0.007, 0.004, 0.018), horizon);
    sky += vec3(1.0, 0.59, 0.22) * (photonRing * 0.90 + horizon * band * smoothstep(-0.017, 0.02, q.y) * filaments * 1.35);
    return sky;
}

vec3 lavaLake(vec2 p, float time) {
    vec2 q = vec2(p.x, p.y * 2.55);
    float haze = cloud(q * vec2(3.0, 5.0) + vec2(-0.10 * time, uSeed * 0.2));
    float back = -0.18 + ridges(q.x * 5.4, uSeed) * 0.18 + ridges(q.x * 12.6, 7.1) * 0.13;
    vec3 sky = vec3(0.22, 0.042, 0.075) + vec3(0.61, 0.17, 0.08) * haze;
    sky = mix(sky, vec3(0.13, 0.05, 0.09), smoothstep(back, back + 0.022, q.y));
    float horizon = -0.04 + 0.045 * sin(q.x * 4.0);
    float depth = max(0.0, q.y - horizon);
    vec2 flow = vec2(q.x / (0.43 + depth), 2.6 * log(0.30 + depth));
    float crust = cloud(flow * vec2(7.5, 4.8) + vec2(uSeed * 0.25 - time * 0.17, time * 0.12));
    float edge = exp(-abs(crust - 0.53) * 36.0);
    vec3 lake = mix(vec3(0.29, 0.055, 0.055), vec3(0.95, 0.21, 0.026), 1.0 - smoothstep(0.33, 0.55, crust));
    lake += vec3(1.0, 0.64, 0.17) * edge * 0.89;
    sky = mix(sky, lake, smoothstep(horizon - 0.03, horizon + 0.022, q.y));
    return sky + vec3(1.0, 0.69, 0.26) * motes(p + vec2(time * 0.028, time * 0.13), 35.0, time, 0.63) * 0.71;
}

vec3 firestorm(vec2 p, float time) {
    vec2 q = vec2(p.x, p.y * 2.55);
    float haze = cloud(q * vec2(4.3, 5.9) + vec2(uSeed * 0.17, time * 0.34));
    vec3 sky = mix(vec3(0.12, 0.043, 0.13), vec3(0.72, 0.12, 0.09), haze * haze);
    for (int i = 0; i < 3; i++) {
        float layer = float(i);
        float center = -0.44 + layer * 0.43 + 0.11 * sin(q.y * (3.7 + layer) - layer * 2.2);
        float rise = clamp(0.65 - q.y, 0.0, 1.0);
        float flame = cloud(vec2((q.x - center) * 10.5, q.y * 6.5 + time * (0.63 + layer * 0.07)) + layer * 3.3);
        float plume = exp(-abs(q.x - center) * (9.0 + rise * 9.7)) * flame * (1.35 - rise * 0.53);
        sky += vec3(0.94, 0.19, 0.07) * plume * 0.78;
        sky += vec3(1.0, 0.72, 0.19) * smoothstep(0.20, 0.71, plume) * 1.18;
    }
    float ground = 0.36 + ridges(q.x * 7.0, uSeed + 2.0) * 0.34;
    sky = mix(sky, vec3(0.10, 0.042, 0.079), smoothstep(ground, ground + 0.023, q.y));
    return sky + vec3(1.0, 0.58, 0.25) * motes(p + vec2(-time * 0.063, time * 0.18), 40.0, time, 0.58) * 0.75;
}

vec3 drownedTemple(vec2 p, float time) {
    vec2 q = vec2(p.x, p.y * 2.46);
    float current = cloud(q * vec2(4.6, 6.0) + vec2(time * 0.13, uSeed * 0.15));
    float shafts = pow(0.5 + 0.5 * sin((q.x - q.y * 0.33 + current * 0.04) * 18.0 + time * 0.41), 5.0);
    vec3 sky = mix(vec3(0.047, 0.12, 0.20), vec3(0.21, 0.77, 0.63), clamp(0.48 - q.y * 0.54 + shafts * 0.20, 0.0, 1.0));
    vec2 hall = q - vec2(-0.08, 0.22);
    float arcade = abs(fract((hall.x + 0.19) / 0.38) - 0.5) * 0.38;
    float arch = length(vec2(arcade, min(hall.y, 0.0) * 0.73));
    float masonry = max(max(abs(hall.x) - 0.60, -hall.y - 0.48), 0.126 - arch);
    float block = cloud(hall * vec2(16.0, 11.0) + uSeed * 0.25);
    vec3 stone = mix(vec3(0.05, 0.15, 0.18), vec3(0.20, 0.43, 0.34), block);
    stone += vec3(0.38, 0.65, 0.48) * (exp(-abs(arch - 0.134) * 62.0) * 0.43 + shafts * 0.16);
    sky = mix(sky, stone, coverage(masonry));
    float silt = 0.42 + ridges(q.x * 8.1, uSeed + 14.0) * 0.24;
    sky = mix(sky, vec3(0.11, 0.25, 0.25) + current * 0.12, smoothstep(silt - 0.035, silt + 0.042, q.y));
    float swim = fract(time * 0.063 + 0.49) * 1.4 - 0.70;
    sky = mix(sky, vec3(0.046, 0.16, 0.19), fish(p, vec2(swim, -0.043), 1.0, time * 6.2) * 0.85);
    return sky + vec3(0.58, 0.90, 0.70) * motes(p - vec2(time * 0.017, 0.0), 45.0, time, 0.70) * 0.43;
}

vec3 abyssalBloom(vec2 p, float time) {
    float haze = cloud(p * vec2(6.4, 18.0) + vec2(uSeed * 0.10, -time * 0.027));
    vec3 sky = vec3(0.025, 0.038, 0.103) + vec3(0.08, 0.29, 0.42) * haze * haze * 0.71;
    for (int i = 0; i < 3; i++) {
        float layer = float(i);
        float beat = time * (0.73 + layer * 0.19) + layer * 1.75;
        vec2 center = vec2(-0.39 + layer * 0.35 + sin(beat * 0.37) * 0.052, -0.056 + 0.061 * sin(beat));
        vec2 q = (p - center) * (1.0 + abs(layer - 1.0) * 0.47);
        float bell = length(q / vec2(0.10 + sin(beat) * 0.012, 0.059));
        float dome = (1.0 - smoothstep(0.88, 1.03, bell)) * (1.0 - smoothstep(0.004, 0.026, q.y));
        vec3 glow = mix(vec3(0.39, 0.39, 1.0), vec3(0.18, 1.0, 0.91), layer * 0.5);
        sky += glow * (dome * (0.23 + exp(-abs(bell - 0.92) * 9.0) * 0.62) + exp(-length(q) * 16.0) * 0.28);
        float trailing = q.x - sin(q.y * 37.0 - beat) * q.y * 0.25;
        float threads = exp(-abs(sin((trailing + q.y * 0.07) * 132.0)) * 5.2);
        float spread = trailing * 22.0;
        float tail = smoothstep(0.005, 0.023, q.y) * exp(-max(q.y, 0.0) * 9.1 - spread * spread);
        sky += glow * threads * tail * 0.68;
    }
    return sky + vec3(0.34, 0.67, 1.0) * motes(p + vec2(time * 0.014, time * 0.023), 51.0, time, 0.61) * 0.57;
}

vec3 sandstoneArches(vec2 p, float time) {
    vec2 q = vec2(p.x, p.y * 2.49);
    vec3 sky = mix(vec3(0.20, 0.36, 0.57), vec3(1.0, 0.64, 0.32), clamp(q.y * 0.54 + 0.62, 0.0, 1.0));
    float dust = cloud(q * vec2(5.4, 8.6) + vec2(time * 0.14, uSeed));
    float farMesa = 0.16 + 0.17 * sin(q.x * 5.4) + ridges(q.x * 11.0, uSeed) * 0.12;
    sky = mix(sky, vec3(0.58, 0.26, 0.23), smoothstep(farMesa, farMesa + 0.025, q.y) * 0.80);
    vec2 stone = q - vec2(-0.19, 0.28);
    float arch = length(vec2(stone.x, min(stone.y, 0.0) * 0.92));
    float shape = max(arch - 0.41, 0.258 - arch);
    shape += ridges(stone.y * 13.0 + stone.x * 7.0, uSeed + 3.6) * 0.055;
    float strata = 0.5 + 0.5 * sin((q.y + q.x * 0.16 + dust * 0.063) * 75.0);
    vec3 wall = mix(vec3(0.37, 0.14, 0.14), vec3(0.87, 0.43, 0.22), strata * 0.63 + dust * 0.25);
    wall += vec3(0.41, 0.28, 0.13) * exp(-abs(arch - 0.267) * 36.0) * 0.76;
    sky = mix(sky, wall, coverage(shape));
    return mix(sky, vec3(0.96, 0.64, 0.38), smoothstep(0.21, 0.80, q.y + dust * 0.29) * 0.48);
}

vec3 basaltGorge(vec2 p, float time) {
    vec2 q = vec2(p.x, p.y * 2.42);
    float mist = cloud(q * vec2(5.1, 7.3) + vec2(uSeed * 0.11 - time * 0.091, time * 0.039));
    float opening = exp(-length((q - vec2(0.08, -0.21)) * vec2(2.6, 1.3)) * 1.7);
    vec3 view = mix(vec3(0.19, 0.27, 0.31), vec3(0.85, 0.79, 0.61), opening * (0.74 + mist * 0.26));
    for (int i = 0; i < 3; i++) {
        float layer = float(i);
        float width = 0.060 + layer * 0.033;
        float grid = (q.x + layer * 0.144 + 0.069 * noise(vec2(q.x * 4.6, layer))) / width;
        float face = fract(grid);
        float column = floor(grid);
        float height = hash(vec2(column + layer * 24.3, uSeed * 0.17));
        float bank = smoothstep(0.09, 0.60, abs(q.x - 0.08 + layer * 0.066));
        float top = 0.18 + layer * 0.115 - bank * (0.40 + layer * 0.23) - height * (0.13 + layer * 0.069);
        float cap = top + abs(face - 0.44) * width * 0.8;
        float wear = noise(vec2(column * 3.9 + face * 2.6, q.y * 18.3 - layer * 8.1));
        float wall = coverage(max((cap - q.y) * 0.41, (abs(face - 0.5) - 0.49) * width));
        float lit = 1.0 - smoothstep(0.49, 0.59, face);
        float joint = exp(-abs(fract((q.y - height * 0.38 + face * 0.012) * 8.7) - 0.5) * 28.0);
        vec3 stone = mix(vec3(0.064, 0.090, 0.11), vec3(0.30, 0.34, 0.33), lit * 0.73 + wear * 0.23);
        stone *= 1.0 - joint * (0.29 + wear * 0.39);
        stone += vec3(0.32, 0.25, 0.14) * exp(-abs(q.y - cap) * (24.0 - layer * 4.0)) * (0.63 + wear * 0.37);
        stone = mix(stone, vec3(0.49, 0.55, 0.53), (0.47 - layer * 0.15) * (0.65 + opening * 0.35));
        view = mix(view, stone, wall);
    }
    float drift = smoothstep(0.03, 0.55, q.y + (mist - 0.35) * 0.31);
    return mix(view, vec3(0.51, 0.57, 0.53), drift * (0.38 + mist * 0.29));
}

vec3 floatingIsles(vec2 p, float time) {
    vec2 q = vec2(p.x, p.y * 2.35);
    float mist = cloud(q * vec2(5.6, 7.1) - vec2(time * 0.10, 0.0));
    vec3 sky = mix(vec3(0.22, 0.48, 0.78), vec3(0.81, 0.88, 0.91), smoothstep(-0.48, 0.58, q.y));
    sky = mix(sky, vec3(0.96, 0.95, 0.80), smoothstep(0.31, 0.59, mist + q.y * 0.26) * 0.49);
    for (int i = 0; i < 3; i++) {
        float index = float(i);
        vec2 island = q - vec2(0.53 - index * 0.41, 0.14 - index * 0.095 + sin(time * 0.32 + index) * 0.028);
        island /= 0.56 + index * 0.20;
        float height = -0.048 + ridges(island.x * 14.0, uSeed + index * 7.1) * 0.098;
        float taper = abs(island.x + island.y * 0.23) + island.y * 0.87 - 0.25;
        float rock = coverage(max(height - island.y, taper));
        vec3 stone = mix(vec3(0.23, 0.25, 0.39), vec3(0.36, 0.56, 0.43), 1.0 - smoothstep(0.0, 0.12, island.y - height));
        sky = mix(sky, stone + mist * (0.25 - index * 0.063), rock);
        float spill = exp(-abs(island.x - 0.026 - island.y * 0.05) * 87.0) * smoothstep(-0.04, 0.015, island.y);
        sky = mix(sky, vec3(0.83, 0.94, 0.98), spill * (1.0 - smoothstep(0.39, 0.61, island.y)) * 0.78);
    }
    return sky;
}

vec3 thunderhead(vec2 p, float time) {
    vec2 q = turn(0.16) * p;
    float cloudMass = cloud(q * vec2(4.8, 12.0) - vec2(time * 0.18, uSeed * 0.13));
    float wisps = cloud(q * vec2(10.4, 22.0) - vec2(time * 0.38, 3.3));
    float pulse = pow(max(0.0, sin(time * 1.37 + uSeed * 0.43)), 25.0);
    float stormLight = exp(-length((q - vec2(-0.14, 0.02)) * vec2(1.6, 3.1)) * 2.1);
    vec3 sky = mix(vec3(0.05, 0.071, 0.17), vec3(0.33, 0.46, 0.65), cloudMass);
    sky += vec3(0.40, 0.60, 0.99) * stormLight * (0.31 + pulse * 0.47);
    sky *= 0.62 + 0.59 * wisps;
    float bolt = q.y - 0.045 - q.x * 0.31 - ridges(q.x * 27.0, uSeed + 4.2) * 0.10;
    float strand = exp(-abs(bolt) * 151.0) * exp(-abs(q.x + 0.11) * 3.9);
    float branch = q.y + 0.026 + (q.x + 0.22) * 0.39 - ridges(q.x * 34.0, uSeed + 2.7) * 0.046;
    strand += exp(-abs(branch) * 159.0) * smoothstep(-0.42, -0.29, q.x) * (1.0 - smoothstep(-0.11, 0.015, q.x)) * 0.55;
    return sky + vec3(0.67, 0.81, 1.0) * strand * (0.36 + pulse * 1.12);
}
`;
