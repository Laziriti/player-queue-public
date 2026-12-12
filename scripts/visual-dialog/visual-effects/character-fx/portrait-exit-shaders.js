import { portraitTransitionSource, riftTearSource } from './portrait-entrance-shaders.js';

// The tear of the rift entrance played backwards: the figure walks into it and the lips close.
export const riftExitFragment = portraitTransitionSource + riftTearSource + `
    vec4 transition(vec2 p, float halfWidth, float t) { return rift(p, halfWidth, 1.0 - t); }
`;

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

export const ashExitFragment = portraitTransitionSource + `
    const vec3 bone = vec3(.82, .79, .74);
    const vec3 soot = vec3(.20, .19, .19);
    const vec2 gust = vec2(.90, -.44);

    // The crumbling front starts at the top left and follows the gust, with noise breaking up the line.
    float ashStart(vec2 p, float halfWidth) {
        float across = clamp(.5 + p.x / max(halfWidth * 2.0, .24), 0.0, 1.0);
        float order = across * .62 + clamp(p.y, 0.0, 1.0) * .26
            + noise(p * vec2(11.0, 8.0)) * .12 + hash(floor(p / .011)) * .10;
        return .04 + order * .50;
    }

    vec4 grains(vec2 p, float halfWidth, float t, float power) {
        vec4 flying = vec4(0.0);
        for (int i = 0; i < 3; i++) {
            float band = float(i);
            float density = 34.0 + band * 14.0;
            vec2 flow = gust * t * (.42 + band * .30);
            vec2 id = floor((p - flow) * density);
            float seed = hash(id + band * 17.3);
            vec2 center = (id + .2 + .6 * vec2(hash(id + 3.1), hash(id - 8.7))) / density + flow;
            vec2 source = center - gust * (.04 + seed * (.20 + band * .08));
            vec4 origin = portrait(source);
            float since = t - ashStart(source, halfWidth);
            float emit = smoothstep(.0, .05, since) * (1.0 - smoothstep(.18, .36, since));
            vec2 d = p - center;
            float r = length(vec2(dot(d, gust) * .5, dot(d, vec2(-gust.y, gust.x)) * 1.4));
            float flake = hair(r, .0014 + seed * .0030) + halo(r, 160.0) * .26;
            vec3 hue = origin.rgb / max(origin.a, .05);
            vec3 tone = mix(mix(soot, bone, hash(id + 5.5)), hue * .6 + .2, .22);
            float alpha = flake * emit * smoothstep(.05, .5, origin.a) * smoothstep(.30, .70, seed) * power;
            flying = over(paint(tone, alpha), flying);
        }
        return flying;
    }

    vec4 transition(vec2 p, float halfWidth, float t) {
        vec4 figure = litPortrait(p);
        float power = 1.0 - smoothstep(.90, 1.0, t);
        float k = clamp((t - ashStart(p, halfWidth)) / .22, 0.0, 1.0);
        float grain = hash(floor(p / .0036)) * .80 + .08;
        float material = 1.0 - smoothstep(grain - .05, grain + .05, k);
        float luma = dot(figure.rgb, vec3(.30, .59, .11));
        figure.rgb = mix(figure.rgb, vec3(luma) * vec3(.94, .91, .87) + figure.a * .035, smoothstep(.0, .55, k) * .9);
        figure.rgb += bone * figure.a * smoothstep(.02, .10, k) * (1.0 - smoothstep(.10, .38, k)) * .22;
        figure *= material;

        vec2 driftOrigin = p - gust * (.07 + noise(p * vec2(8.0, 6.0) + vec2(t * 2.0, -t)) * .20);
        float since = t - ashStart(driftOrigin, halfWidth);
        float window = smoothstep(.0, .06, since) * (1.0 - smoothstep(.16, .34, since));
        float wisps = smoothstep(.30, .85, noise(p * vec2(13.0, 7.0) - gust * t * 3.0));
        vec4 veil = paint(bone * .78, portrait(driftOrigin).a * window * wisps * power * .34);
        return over(grains(p, halfWidth, t, power), over(veil, figure));
    }
`;

export const shadowExitFragment = portraitTransitionSource + `
    const vec3 ink = vec3(.012, .008, .030);
    const vec3 gloom = vec3(.34, .22, .72);
    const vec3 sheen = vec3(.62, .52, 1.0);

    vec4 transition(vec2 p, float halfWidth, float t) {
        float darken = smoothstep(.02, .46, t);
        float melt = smoothstep(.24, .90, t);
        float power = 1.0 - smoothstep(.86, 1.0, t);

        // The body sags into the floor in uneven columns and spreads sideways like liquid.
        float drip = noise(vec2(p.x * 41.0, 2.7)) * .6 + noise(vec2(p.x * 13.0, 8.1)) * .4;
        float sink = clamp(melt * (.62 + .50 * drip), 0.0, .985);
        float yy = 1.0 - (1.0 - p.y) / (1.0 - sink);
        float xx = p.x / (1.0 + melt * .9) + (noise(vec2(p.y * 21.0, t * 5.0)) - .5) * .028 * melt;
        vec2 body = vec2(xx, yy);
        vec4 figure = litPortrait(body);

        float climb = mix(1.12, -.10, darken);
        float shade = smoothstep(-.02, .06, yy - climb + (noise(p * vec2(8.0, 5.0)) - .5) * .20);
        shade = max(shade, smoothstep(.85, 1.0, darken));
        float luma = dot(figure.rgb, vec3(.30, .59, .11));
        figure.rgb = mix(figure.rgb, ink * figure.a + vec3(luma) * .10, shade);

        float rimEdge = clamp(figure.a - portrait(body + vec2(.007, -.007)).a, 0.0, 1.0);
        float around = (portrait(body + vec2(.016, .0)).a + portrait(body - vec2(.016, .0)).a
            + portrait(body + vec2(.0, .02)).a + portrait(body - vec2(.0, .02)).a) * .25;
        float aura = clamp(around - figure.a, 0.0, 1.0) * shade;
        vec4 rim = paint(sheen, rimEdge * shade * (.9 - melt * .4));
        figure *= smoothstep(.0, .12, power);

        float poolPower = smoothstep(.16, .55, t) * (1.0 - smoothstep(.80, 1.0, t));
        float radius = max(.15, halfWidth * mix(.7, 1.9, smoothstep(.2, .85, t)));
        vec2 pq = vec2(p.x / radius + (noise(vec2(p.x * 9.0, t * 3.0)) - .5) * .18, (p.y - .975) / (.045 + .02 * melt));
        float pr = length(pq);
        float ripples = pow(max(0.0, sin(pr * 24.0 - t * 17.0)), 6.0) * (1.0 - smoothstep(.2, 1.0, pr));
        vec3 poolColor = ink + gloom * (pow(noise(pq * vec2(5.0, 9.0) + t), 3.0) * .2 + ripples * .3);
        vec4 puddle = over(paint(sheen, halo(pr - .9, 14.0) * poolPower * .45),
            paint(poolColor, (1.0 - smoothstep(.80, 1.0, pr)) * poolPower));

        float flow = noise(vec2(p.x * 17.0 + t * 1.4, p.y * 7.0 + t * 6.0));
        vec2 smokeOrigin = body + vec2((flow - .5) * .09, .06 + flow * .20);
        float wisps = smoothstep(.25, .8, noise(p * vec2(15.0, 6.0) + vec2(t * -1.5, t * 5.0)));
        float smoke = portrait(smokeOrigin).a * wisps * shade * power * smoothstep(.1, .4, t) * .5;
        vec4 fog = paint(mix(ink * 4.0, gloom * .5, flow * .5), smoke);

        return over(rim * power, over(fog, over(figure, over(puddle, paint(gloom, aura * power * .55)))));
    }
`;

export const freezeExitFragment = portraitTransitionSource + `
    const vec3 frost = vec3(.86, .97, 1.0);
    const vec3 glacier = vec3(.38, .76, 1.0);
    const vec3 deep = vec3(.10, .32, .62);
    const float cellSize = .085;
    const vec2 impact = vec2(0.0, .34);

    vec2 vertexAt(vec2 id) {
        return (id + vec2(hash(id + 1.7), hash(id - 4.3)) * .62 - .31) * cellSize;
    }

    // One triangle of the jittered mesh. Neighbours share vertices, so the figure is whole until it breaks.
    vec4 shardPiece(vec2 p, vec2 id, float side, float t, float expand, float fall, float front) {
        vec2 center = (id + .5) * cellSize;
        vec2 toward = impact + (center - impact) * (1.0 + expand) + vec2(0.0, fall);
        if (length(p - toward) > cellSize * 2.2) return vec4(0.0);

        vec2 a = vertexAt(id);
        vec2 b = vertexAt(id + vec2(1.0, 0.0));
        vec2 c = vertexAt(id + vec2(1.0, 1.0));
        vec2 d = vertexAt(id + vec2(0.0, 1.0));
        vec2 v0, v1, v2;
        if (hash(id + 9.1) > .5) { v0 = a; v1 = side < .5 ? b : c; v2 = side < .5 ? c : d; }
        else { v0 = side < .5 ? a : b; v1 = side < .5 ? b : c; v2 = d; }
        vec2 mid = (v0 + v1 + v2) / 3.0;
        float seed = hash(id * 2.0 + side + 31.0);
        float fly = max(0.0, t - .58);
        float launch = smoothstep(.0, .06, fly);
        vec2 landing = impact + (mid - impact) * (1.0 + expand) + vec2(0.0, fall)
            + (vec2(hash(id + side + 5.0), hash(id - side - 2.0)) - .5) * .09 * launch;
        float turn = (seed - .5) * 9.0 * fly;
        vec2 local = p - landing;
        float cs = cos(turn), sn = sin(turn);
        vec2 q = mid + vec2(cs * local.x + sn * local.y, -sn * local.x + cs * local.y);

        vec2 e0 = v1 - v0, e1 = v2 - v0, w = q - v0;
        float det = e0.x * e1.y - e0.y * e1.x;
        float u = (w.x * e1.y - w.y * e1.x) / det;
        float v = (e0.x * w.y - e0.y * w.x) / det;
        float edge = min(min(u, v), 1.0 - u - v) * sqrt(abs(det)) * .8;
        float bias = .003 * (1.0 - launch);
        float cover = smoothstep(-bias - pixel * .7, -bias + pixel * .7, edge);
        if (cover <= 0.0) return vec4(0.0);

        vec4 f = litPortrait(q);
        float jag = (noise(q * vec2(9.0, 5.0)) - .5) * .14;
        float frozen = smoothstep(-.02, .06, q.y - front + jag);
        float tone = clamp(dot(f.rgb, vec3(.30, .59, .11)) * 1.2 + f.a * .12, 0.0, 1.0);
        float facet = .74 + .56 * hash(id * 3.0 + side + 5.0);
        f.rgb = mix(f.rgb, mix(deep, frost, tone) * facet * f.a, frozen * .88);
        float line = 1.0 - smoothstep(.0008, .005, abs(edge));
        float crackle = smoothstep(.36, .56, t) * (.25 + .75 * smoothstep(.50, .60, t));
        f.rgb += frost * f.a * line * frozen * (.20 + .60 * crackle);
        float glint = halo(q.x * .7 + q.y * .5 - mix(-.7, 1.2, smoothstep(.46, .62, t)), 22.0)
            * smoothstep(.46, .50, t) * (1.0 - smoothstep(.62, .66, t));
        f.rgb += frost * f.a * glint * frozen * .45;
        f.rgb += frost * f.a * halo(q.y - front + jag, 34.0) * (1.0 - smoothstep(.50, .58, t)) * .55;
        return f * cover * (1.0 - smoothstep(.78, .98, t));
    }

    vec4 flakes(vec2 p, float t, float expand, float fall) {
        float fly = max(0.0, t - .58);
        float power = smoothstep(.0, .05, fly) * (1.0 - smoothstep(.84, 1.0, t));
        vec4 light = vec4(0.0);
        for (int i = 0; i < 2; i++) {
            float layer = float(i);
            float density = 38.0 + layer * 17.0;
            vec2 drift = vec2((layer - .5) * fly * .22, fall * (.45 + layer * .3));
            vec2 id = floor((p - drift) * density);
            float seed = hash(id + layer * 12.9);
            vec2 center = (id + .2 + .6 * vec2(hash(id + 2.2), hash(id - 6.6))) / density + drift;
            vec2 source = impact + (center - drift - impact) / (1.0 + expand);
            float attached = smoothstep(.1, .6, portrait(source).a);
            float twinkle = .45 + .55 * sin(seed * 70.0 + t * (18.0 + 8.0 * layer));
            vec2 d = p - center;
            float glint = hair(length(d * vec2(1.0, .5)), .0012 + seed * .0016) + halo(length(d), 170.0) * .3;
            light = over(paint(mix(glacier, frost, seed), glint * attached * twinkle * smoothstep(.55, .9, seed) * power), light);
        }
        return light;
    }

    vec4 frostPatch(vec2 p, float halfWidth, float t) {
        float grow = smoothstep(.0, .42, t);
        float fade = 1.0 - smoothstep(.80, 1.0, t);
        vec2 q = vec2(p.x / max(halfWidth * 1.3, .15), (p.y - .968) / .07);
        float r = length(q);
        float angle = atan(q.y, q.x);
        float arms = pow(abs(sin(angle * 7.0 + 1.3)), 6.0) * .5 + pow(abs(sin(angle * 13.0)), 8.0) * .3;
        float reach = grow * (.62 + arms + (noise(vec2(angle * 4.0, 1.7)) - .5) * .2);
        float body = 1.0 - smoothstep(reach - .10, reach, r);
        float sparkle = smoothstep(.72, .96, hash(floor(p * 190.0)));
        vec4 ground = paint(glacier, body * .26 + halo(r - reach, 12.0) * .22 * grow);
        ground = over(paint(frost, (hair(r - reach + .03, .012) * .5 + body * sparkle * .55) * grow), ground);
        return ground * fade;
    }

    vec4 transition(vec2 p, float halfWidth, float t) {
        float fly = max(0.0, t - .58);
        float expand = fly * 1.6;
        float fall = 2.1 * fly * fly;
        float front = mix(1.16, -.14, smoothstep(.02, .52, t));
        vec2 origin = impact + (p - vec2(0.0, fall) - impact) / (1.0 + expand);
        vec2 base = floor(origin / cellSize);
        vec4 pieces = vec4(0.0);
        for (int j = -1; j <= 1; j++) {
            for (int i = -1; i <= 1; i++) {
                for (int s = 0; s < 2; s++) {
                    pieces = over(shardPiece(p, base + vec2(float(i), float(j)), float(s), t, expand, fall, front), pieces);
                }
            }
        }
        return over(flakes(p, t, expand, fall), over(pieces, frostPatch(p, halfWidth, t)));
    }
`;
