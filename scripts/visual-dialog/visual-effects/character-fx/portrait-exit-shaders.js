import { portraitTransitionSource } from './portrait-entrance-shaders.js';

export const teleportExitFragment = portraitTransitionSource + `
    const vec3 ice = vec3(.64, .94, 1.0);
    const vec3 azure = vec3(.15, .47, 1.0);
    const vec3 violet = vec3(.56, .27, 1.0);

    vec4 seal(vec2 p, float radius, float t, float power) {
        vec2 q = (p - vec2(0.0, .937)) / vec2(radius, radius * .23);
        float r = length(q);
        float a = atan(q.y, q.x);
        float arcs = smoothstep(.0, .19, cos(a * 7.0 + t * 4.0));
        float turn = fract(a * 28.0 / TAU + .5) - .5;
        float ticks = (1.0 - smoothstep(.045, .14, abs(turn + .80 * (r - .91))))
            * smoothstep(.83, .87, r) * (1.0 - smoothstep(.93, .97, r));
        float lines = hair((r - 1.0) * radius, .0018) * arcs
            + hair((r - .77) * radius, .0010) * .67 + ticks * .52;
        float glow = halo(r - .91, 10.0) * .26 + exp(-r * 3.7) * .29;
        return over(paint(ice, lines * power), paint(azure, glow * power));
    }

    vec4 motes(vec2 p, float radius, float wave, float t, float power) {
        vec4 light = vec4(0.0);
        for (int i = 0; i < 2; i++) {
            float layer = float(i);
            vec2 density = vec2(31.0, 19.0 + layer * 11.0);
            vec2 flow = vec2((layer - .45) * t * .10, t * (.68 + layer * .48));
            vec2 id = floor((p + flow) * density);
            float seed = hash(id + layer * 14.8);
            vec2 center = (id + .18 + .64 * vec2(hash(id + 4.2), hash(id - 3.6))) / density - flow;
            vec2 d = (p - center) * vec2(1.0, .52 + seed * .29);
            float sparkle = hair(length(d), .0012 + .0016 * seed) + halo(length(d), 131.0) * .41;
            float envelope = (1.0 - smoothstep(radius * .43, radius * 1.54, abs(center.x)))
                * smoothstep(-.24, -.02, center.y) * (1.0 - smoothstep(.89, 1.02, center.y));
            float glow = halo(center.y - wave + .08, 5.3) * .82 + .18;
            float alpha = sparkle * smoothstep(.61, .95, seed) * envelope * glow * power;
            light = over(paint(mix(ice, vec3(.96, .77, .50), step(.94, hash(id + 12.0))), alpha), light);
        }
        return light;
    }

    vec4 transition(vec2 p, float halfWidth, float t) {
        vec4 figure = litPortrait(p);
        float charge = smoothstep(.015, .21, t);
        float sweep = smoothstep(.20, .80, t);
        float power = charge * (1.0 - smoothstep(.76, .99, t));
        float radius = max(.14, halfWidth * 1.16);
        float wave = mix(1.20, -.23, sweep);
        float warp = (noise(p * vec2(37.0, 17.0)) - .5) * .079;
        float d = p.y - wave + warp;
        float rim = halo(d, 54.0) * power;
        vec2 cellSize = vec2(.018, .011);
        vec2 dither = floor(p / cellSize);
        float chip = hash(dither);
        float loss = d + (chip - .5) * .062 * power;
        float material = 1.0 - smoothstep(-pixel, .008 + pixel, loss);
        figure.rgb = mix(figure.rgb, figure.a * ice, rim * .86);
        figure *= material;

        // Sample the portrait at the source of the fragments so the silhouette breaks apart in place.
        vec2 drift = vec2((chip - .5) * .15, .055 + chip * .18);
        vec4 echo = portrait(p + drift);
        float tail = halo(d + drift.y - .04, 17.0);
        vec2 fragmentPoint = fract(p / cellSize) - vec2(.5);
        float shard = 1.0 - smoothstep(.16, .46, abs(fragmentPoint.x) + abs(fragmentPoint.y) * .96);
        float fragment = smoothstep(.59, .95, chip) * shard;
        vec4 scatter = paint(mix(violet, ice, chip), echo.a * fragment * tail * power);

        float skyFade = smoothstep(-.26, -.07, p.y) * (1.0 - smoothstep(.97, 1.08, p.y));
        float scan = halo(d, 8.5) * .88 + .12;
        float twist = p.y * 8.6 + t * 12.0;
        float reach = radius * mix(.58, .91, smoothstep(-.09, .38, p.y));
        float line = p.x - sin(twist) * reach;
        float second = p.x - sin(twist + 2.87) * reach * .80;
        float filaments = hair(line, .0019) + hair(second, .0015) * .71;
        float mist = (halo(line, 58.0) + halo(second, 63.0)) * .34 + halo(p.x / radius, 5.3) * .15;
        vec4 threads = over(paint(ice, filaments * scan * power * skyFade),
            paint(mix(violet, azure, .55 + .45 * cos(twist)), mist * scan * power * skyFade));
        vec4 ring = seal(p, radius * mix(.65, 1.10, charge), t, power);
        vec4 field = over(figure, over(ring, threads));
        vec4 leadingThreads = threads * (.14 + .45 * smoothstep(-.05, .06, d));
        vec4 glyphs = over(leadingThreads, over(ring * smoothstep(.93, .98, p.y), field));
        return over(motes(p, radius, wave, t, power), over(scatter, glyphs));
    }
`;

export const burnExitFragment = portraitTransitionSource + `
    const vec3 ember = vec3(1.0, .25, .034);
    const vec3 flame = vec3(1.0, .57, .14);
    const vec3 core = vec3(1.0, .9, .60);
    const vec3 smokeGray = vec3(.255, .218, .202);

    float burnEdge(vec2 p, float wave) {
        return p.y - wave + (noise(p * vec2(10.0, 6.0)) - .5) * .29
            + (noise(p * vec2(34.0, 14.0)) - .5) * .095
            + (noise(p * vec2(91.0, 60.0)) - .5) * .021;
    }

    vec4 cinders(vec2 p, float wave, float t, float power) {
        vec4 flying = vec4(0.0);
        for (int i = 0; i < 3; i++) {
            float band = float(i);
            vec2 grid = vec2(25.0 + band * 9.0, 16.0 + band * 7.0);
            vec2 flow = vec2((band - .9) * t * .13, t * (.52 + band * .39));
            vec2 id = floor((p + flow) * grid);
            float seed = hash(id + band * 21.7);
            vec2 center = (id + .16 + .68 * vec2(hash(id + 9.8), hash(id - 7.1))) / grid - flow;
            float lift = .065 + seed * (.25 + band * .05);
            vec2 source = center + vec2((.5 - seed) * lift * .43, lift);
            float burning = halo(burnEdge(source, wave) + .006, 12.0);
            vec2 q = (p - center) * vec2(1.0, .39 + seed * .37);
            float dust = hair(length(q), .0011 + seed * .0020);
            float glow = halo(length(q), 178.0) * .39;
            float flicker = .68 + .32 * sin(seed * 56.0 + t * (21.0 + 19.0 * band));
            float attached = smoothstep(.02, .58, portrait(source).a);
            float intensity = power * attached * burning * flicker * smoothstep(.49, .91, seed);
            flying = over(paint(mix(ember, core, fract(seed * 7.1)), (dust + glow) * intensity), flying);
        }
        return flying;
    }

    vec4 transition(vec2 p, float halfWidth, float t) {
        vec4 figure = litPortrait(p);
        float sweep = smoothstep(.13, .88, t);
        float wave = mix(1.23, -.29, sweep);
        float power = smoothstep(.017, .16, t) * (1.0 - smoothstep(.81, .998, t));
        float edge = burnEdge(p, wave);
        float material = 1.0 - smoothstep(-.008 - pixel, .004 + pixel, edge);
        float charred = smoothstep(-.155, -.013, edge) * power;
        float grain = noise(p * 142.0);
        float heat = halo(edge + .007, 48.0) * power;
        figure.rgb *= mix(vec3(1.0), vec3(.18, .105, .08) * (.6 + grain * .6), charred);
        figure.rgb = mix(figure.rgb, figure.a * mix(flame, core, hair(edge + .006, .004) * .89), heat * .97);
        figure *= material;

        // The flames rise from alpha-covered sections of the uneven rim, rather than filling the image rectangle.
        float flow = noise(vec2(p.x * 32.0 + t * 2.8, p.y * 9.0 + t * 11.0));
        float turbulence = noise(vec2(p.x * 77.0 - t * 5.0, p.y * 22.0 + t * 24.0));
        float trailY = .035 + flow * .145;
        vec2 source = p + vec2((turbulence - .5) * .046, trailY);
        float sourceAlpha = max(portrait(source).a, portrait(source + vec2(.019, -.018)).a * .73);
        float tongue = halo(burnEdge(source, wave) + .008, 27.0);
        tongue *= smoothstep(.26, .78, flow * .78 + turbulence * .22) * sourceAlpha * power;
        float glow = halo(edge, 18.0) * max(portrait(p).a, .40 * sourceAlpha) * power;
        vec4 flames = over(paint(mix(ember, flame, turbulence), tongue * .72), paint(ember, glow * .39));

        vec2 smokeOrigin = p + vec2((flow - .49) * .12, .10 + turbulence * .23);
        float soot = halo(burnEdge(smokeOrigin, wave), 8.6) * portrait(smokeOrigin).a;
        float wisps = smoothstep(.23, .81, noise(p * vec2(16.0, 6.0) + vec2(-t, t * 6.0)));
        vec4 air = paint(smokeGray, soot * wisps * power * .46);
        return over(cinders(p, wave, t, power), over(flames, over(figure, air)));
    }
`;
