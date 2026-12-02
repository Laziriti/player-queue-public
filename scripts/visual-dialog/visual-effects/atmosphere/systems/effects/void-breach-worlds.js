import { voidBreachVistas } from './void-breach-vistas.js';

export const voidWorlds = `
float horizonSun(vec2 p, vec2 origin, float radius) {
    float d = length((p - origin) * vec2(1.0, 0.54));
    return (1.0 - smoothstep(radius * 0.96, radius * 1.06, d)) * 0.72 + exp(-d * 12.0) * 0.49;
}

vec3 nebulaWorld(vec2 p, float time) {
    vec2 flow = turn(-0.26) * p;
    float veil = cloud(flow * vec2(4.2, 11.4) + vec2(time * 0.055, uSeed * 0.18));
    float dust = cloud(flow * vec2(12.0, 28.0) - vec2(time * 0.073, 2.1));
    float arc = flow.y + 0.108 * sin(flow.x * 3.2 + veil * 1.7);
    float lane = exp(-abs(arc) * 6.1) * pow(veil, 1.55);
    float thread = exp(-abs(arc + (dust - 0.4) * 0.15) * 13.0) * pow(dust, 3.5);
    vec3 sky = vec3(0.034, 0.021, 0.094) + vec3(0.55, 0.19, 0.69) * lane * 1.85;
    sky += vec3(0.36, 0.60, 1.0) * thread * 1.46;
    sky = mix(sky, sky * 0.42, exp(-abs(arc + 0.063) * 14.0) * pow(1.0 - dust, 2.1));
    float stars = motes(p + vec2(time * 0.008, 0.0), 46.0, time, 0.60);
    sky += vec3(0.75, 0.81, 1.0) * stars * 0.52;
    sky += vec3(1.0, 0.56, 0.45) * motes(p * 0.69 + vec2(8.5, 1.3), 54.0, time, 0.84) * 0.65;

    // The far ring sits behind the planet. The closer arc cuts across its shadow.
    float longitude = hash(vec2(uSeed, 9.7));
    float radius = mix(0.125, 0.167, hash(vec2(uSeed, 16.2)));
    vec2 moon = p - vec2(mix(-0.25, 0.22, longitude), -0.011);
    float r = length(moon);
    float disc = 1.0 - smoothstep(radius - pixel, radius + pixel, r);
    vec2 orbit = turn(mix(-0.22, 0.33, longitude)) * moon;
    float ra = length(orbit * vec2(1.0, 4.05)) / radius;
    float lacing = 0.57 + 0.43 * sin(ra * 41.0 + dust * 5.0);
    float rings = smoothstep(1.16, 1.27, ra) * (1.0 - smoothstep(1.74, 1.87, ra)) * lacing;
    vec3 silver = mix(vec3(0.55, 0.39, 0.95), vec3(1.0, 0.75, 0.63), smoothstep(-0.19, 0.18, moon.x));
    sky += rings * silver * 0.67;
    sky += vec3(0.43, 0.31, 0.91) * exp(-abs(r - radius) * 31.0) * 0.49;
    float limb = smoothstep(-0.018, 0.13, dot(moon, normalize(vec2(0.53, -0.84))));
    float rim = exp(-abs(r - radius + 0.003) * 173.0) * (0.10 + 0.90 * limb);
    vec3 surface = vec3(0.022, 0.014, 0.054) + vec3(0.31, 0.23, 0.59) * pow(limb, 4.0) * (0.37 + veil * 0.75);
    sky = mix(sky, surface + silver * rim * 0.66, disc);
    sky += silver * rings * smoothstep(-0.012, 0.021, orbit.y) * disc * 0.78;
    return sky;
}

vec3 darkWorld(vec2 p, float time) {
    vec2 fold = turn(-0.21) * p;
    float flow = cloud(fold * vec2(5.8, 14.3) + vec2(-0.027 * time, 0.067 * time + uSeed));
    float distance = length(vec2(p.x * 0.74, p.y * 1.79));
    float echoes = pow(max(0.0, sin(distance * 31.0 - time * 0.80 + flow * 3.5)), 6.0);
    float breath = exp(-abs(fold.y + (flow - 0.5) * 0.19) * 13.0) * pow(flow, 2.5);
    vec3 sky = vec3(0.008, 0.010, 0.023) + vec3(0.14, 0.15, 0.26) * breath * 0.79;
    sky += vec3(0.14, 0.14, 0.25) * echoes * smoothstep(0.12, 0.51, distance) * 0.25;
    sky += vec3(0.62, 0.71, 0.89) * motes(p * 0.90 - vec2(time * 0.005), 57.0, time, 0.80) * 0.58;
    return sky;
}

vec3 fissureWorld(vec2 p, float time) {
    float planes = ridges(p.x * 8.5 + 4.0, uSeed + 15.0);
    float d = p.y + planes * 0.092;
    float light = exp(-abs(d) * 41.0);
    float folds = pow(0.5 + 0.5 * sin(p.x * 27.0 + p.y * 115.0 + time * 1.2 + planes * 6.0), 6.0);
    vec3 color = mix(vec3(0.013, 0.023, 0.060), vec3(0.13, 0.22, 0.35), light * 0.79);
    color += mix(vec3(0.24, 0.48, 0.66), vec3(0.66, 0.48, 0.70), smoothstep(-0.3, 0.35, planes)) * folds * light * 0.60;
    return color;
}

vec3 fireWorld(vec2 p, float time) {
    vec2 view = vec2(p.x, p.y * 2.65);
    float smoke = cloud(view * vec2(2.9, 2.2) + vec2(0.13 * time, 9.8));
    float horizon = exp(-abs(view.y - 0.03) * 3.1);
    vec3 sky = mix(vec3(0.18, 0.046, 0.09), vec3(0.99, 0.35, 0.12), clamp(horizon * (0.61 + smoke * 0.39), 0.0, 1.0));
    sky = mix(sky, vec3(1.0, 0.83, 0.42), horizonSun(view, vec2(0.22, -0.28), 0.068));
    float caldera = abs(view.x + 0.13) * 0.65;
    float nearPeak = 0.13 - caldera - ridges(view.x * 11.0, uSeed + 2.6) * 0.18;
    float farPeak = 0.31 - abs(view.x - 0.37) * 0.60 + ridges(view.x * 9.0, 14.2) * 0.19;
    float ash = cloud(view * vec2(7.6, 9.4) + vec2(1.7, -time * 0.19));
    vec3 rock = mix(vec3(0.13, 0.057, 0.10), vec3(0.47, 0.17, 0.12), ash * 0.58);
    sky = mix(sky, vec3(0.46, 0.14, 0.13), smoothstep(farPeak, farPeak + 0.024, view.y));
    sky = mix(sky, rock, smoothstep(nearPeak, nearPeak + 0.020, view.y));
    float walk = max(view.y - 0.13, 0.0);
    float river = view.x + 0.10 - sin(walk * 5.7) * walk * 0.46 + walk * 0.21;
    float width = 0.024 + 0.16 * walk;
    float molten = (1.0 - smoothstep(width * 0.58, width, abs(river))) * smoothstep(0.13, 0.22, view.y);
    float heat = cloud(vec2(river * 19.0, walk * 14.0 - time * 0.59));
    sky += vec3(0.65, 0.17, 0.027) * exp(-abs(river) * 9.4) * walk;
    sky = mix(sky, mix(vec3(1.0, 0.28, 0.035), vec3(1.0, 0.89, 0.37), heat), molten);
    sky += vec3(1.0, 0.62, 0.22) * motes(p + vec2(-time * 0.024, time * 0.061), 39.0, time, 0.70) * 0.68;
    return sky;
}

float fish(vec2 p, vec2 origin, float direction, float phase) {
    p -= origin;
    p.x *= direction;
    float body = length(p / vec2(0.028, 0.008));
    float tail = max(abs(p.y + sin(phase) * 0.004) + (p.x + 0.032) * 0.42 - 0.008,
        max(p.x + 0.024, -p.x - 0.050));
    return max(1.0 - smoothstep(0.85, 1.06, body), coverage(tail));
}

vec3 waterWorld(vec2 p, float time) {
    float depth = p.y * 2.6 + 0.57;
    float surface = cloud(vec2(p.x * 8.1, p.y * 23.0 + time * 0.31));
    float angle = p.x * 3.1 - p.y * 4.0 + 0.09 * sin(time * 0.43);
    float shafts = pow(0.5 + 0.5 * cos(angle * 13.0 + sin(angle * 5.2) * 2.0), 8.0);
    float ripples = pow(0.5 + 0.5 * sin(p.y * 51.0 + 4.3 * surface + time * 1.5), 8.0);
    vec3 sky = mix(vec3(0.18, 0.78, 0.78), vec3(0.014, 0.07, 0.20), smoothstep(-0.26, 1.4, depth));
    sky += vec3(0.48, 0.86, 0.84) * shafts * exp(-max(0.0, depth) * 2.6) * 0.48;
    sky += vec3(0.42, 0.74, 0.81) * ripples * exp(-abs(depth + 0.06) * 8.8) * 0.57;
    float bed = 0.91 + ridges(p.x * 5.5, uSeed) * 0.39 + ridges(p.x * 13.1, 4.8) * 0.16;
    vec3 reef = mix(vec3(0.018, 0.105, 0.18), vec3(0.13, 0.39, 0.39), surface * 0.82);
    sky = mix(sky, reef, smoothstep(bed - 0.035, bed + 0.037, depth));
    float swim = fract(time * 0.058 + 0.51) * 1.46 - 0.73;
    float school = fish(p, vec2(swim, -0.012 + 0.011 * sin(time)), 1.0, time * 6.7);
    school = max(school, fish(p, vec2(swim - 0.112, 0.019), 1.0, time * 7.2));
    school = max(school, fish(p, vec2(swim - 0.203, -0.023), 1.0, time * 6.2));
    sky = mix(sky, vec3(0.043, 0.17, 0.24), school * 0.78);
    sky += vec3(0.55, 0.92, 1.0) * motes(p + vec2(0.0, time * 0.031), 39.0, time, 0.65) * 0.45;
    return sky;
}

vec3 crystal(vec3 background, vec2 p, vec2 base, vec2 dimensions, float tilt, float phase) {
    vec2 q = turn(tilt) * (p - base);
    q /= dimensions;
    float body = max(abs(q.x) - 1.0, max(q.y - 0.50, -q.y - 0.72 + abs(q.x) * 0.29));
    float facet = smoothstep(-0.03, 0.05, q.x + q.y * 0.21);
    float veins = exp(-abs(q.x - sin(q.y * 8.0 + phase) * 0.13) * 10.0);
    float top = exp(-abs(q.y + 0.50) * 3.1);
    vec3 stone = mix(vec3(0.07, 0.16, 0.15), vec3(0.17, 0.46, 0.37), facet);
    stone += vec3(0.51, 0.76, 0.46) * (0.21 * top + 0.22 * veins);
    stone += vec3(0.68, 0.74, 0.43) * exp(-abs(body) * 43.0) * (0.46 + top * 0.31);
    return mix(background, stone, 1.0 - smoothstep(-0.021, 0.023, body));
}

vec3 earthWorld(vec2 p, float time) {
    vec2 view = vec2(p.x, p.y * 2.6);
    float strata = cloud(view * vec2(7.6, 4.0) + vec2(uSeed * 0.12, 8.0));
    float light = exp(-length((view - vec2(0.28, -0.18)) * vec2(1.7, 1.2)) * 2.0);
    vec3 sky = mix(vec3(0.076, 0.12, 0.12), vec3(0.88, 0.53, 0.22), light * 0.95);
    float roof = -0.44 + ridges(view.x * 6.8, uSeed + 3.3) * 0.36 + ridges(view.x * 12.1, 5.4) * 0.24;
    float floorHeight = 0.46 + ridges(view.x * 7.2, 15.2) * 0.24;
    vec3 wall = mix(vec3(0.062, 0.074, 0.082), vec3(0.34, 0.22, 0.16), strata);
    float ceiling = 1.0 - smoothstep(roof - 0.015, roof + 0.027, view.y);
    float ground = smoothstep(floorHeight - 0.021, floorHeight + 0.020, view.y);
    sky = mix(sky, wall, max(ceiling, ground));
    sky += vec3(0.40, 0.76, 0.35) * exp(-length((view - vec2(-0.29, 0.39)) * vec2(2.1, 1.1)) * 2.7) * 0.49;
    sky = crystal(sky, view, vec2(-0.43, 0.42), vec2(0.064, 0.28), -0.61, 1.1);
    sky = crystal(sky, view, vec2(-0.26, 0.32), vec2(0.075, 0.41), 0.25, 2.4);
    sky = crystal(sky, view, vec2(-0.12, 0.51), vec2(0.048, 0.22), 0.57, 0.5);
    sky = crystal(sky, view, vec2(0.37, 0.53), vec2(0.067, 0.32), -0.42, 4.8);
    sky += vec3(0.88, 0.69, 0.30) * motes(p - vec2(time * 0.013, -time * 0.018), 45.0, time, 0.76) * 0.49;
    return sky;
}

vec3 airWorld(vec2 p, float time) {
    vec2 view = vec2(p.x, p.y * 2.51);
    vec3 sky = mix(vec3(0.28, 0.53, 0.79), vec3(0.95, 0.69, 0.48), smoothstep(-0.77, 0.25, view.y));
    sky = mix(sky, vec3(1.0, 0.94, 0.67), horizonSun(view, vec2(0.19, -0.29), 0.071));
    for (int i = 0; i < 3; i++) {
        float index = float(i);
        vec2 point = view * vec2(3.7 + 0.8 * index, 2.4 + index) + vec2(-time * (0.12 + index * 0.041), index * 4.2);
        float mass = cloud(point + vec2(uSeed * 0.12, 7.2));
        float shelf = view.y + (mass - 0.51) * 0.61 - 0.03 - index * 0.26;
        float lit = exp(-abs(shelf - 0.036) * 6.6);
        vec3 cloudColor = mix(vec3(0.35, 0.46, 0.66), vec3(1.0, 0.87, 0.72), lit * 0.88 + (1.0 - mass) * 0.12);
        sky = mix(sky, cloudColor, smoothstep(-0.051, 0.14, shelf) * (0.53 + index * 0.15));
    }
    float stream = exp(-abs(view.y + 0.36 + 0.18 * sin(view.x * 1.8 + time * 0.10)) * 29.0);
    return mix(sky, vec3(0.97, 0.93, 0.88), stream * (0.21 + 0.29 * noise(view * 7.6)));
}

${voidBreachVistas}

vec3 worldAt(vec2 p, float time) {
    if (uKind == 0) {
        if (uVista == 1) return stellarNursery(p, time);
        if (uVista == 2) return spiralGalaxy(p, time);
        if (uVista == 3) return accretionDisc(p, time);
        return nebulaWorld(p, time);
    }
    if (uKind == 1) return darkWorld(p, time);
    if (uKind == 2) return fissureWorld(p, time);
    if (uKind == 3) {
        if (uVista == 1) return lavaLake(p, time);
        if (uVista == 2) return firestorm(p, time);
        return fireWorld(p, time);
    }
    if (uKind == 4) {
        if (uVista == 1) return drownedTemple(p, time);
        if (uVista == 2) return abyssalBloom(p, time);
        return waterWorld(p, time);
    }
    if (uKind == 5) {
        if (uVista == 1) return sandstoneArches(p, time);
        if (uVista == 2) return basaltGorge(p, time);
        return earthWorld(p, time);
    }
    if (uVista == 1) return floatingIsles(p, time);
    if (uVista == 2) return thunderhead(p, time);
    return airWorld(p, time);
}
`;
