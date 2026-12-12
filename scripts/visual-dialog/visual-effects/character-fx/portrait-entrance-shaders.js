export const portraitTransitionSource = `#version 300 es
    in vec2 vPoint;
    uniform vec2 uSize;
    uniform vec2 uPadding;
    uniform vec4 uImage;
    uniform vec4 uSample;
    uniform sampler2D uPortrait;
    uniform float uProgress;
    uniform vec2 uPortraitLight;
    out vec4 color;

    const float TAU = 6.2831853;
    float hash(vec2 p) {
        vec3 h = fract(p.xyx * .1031);
        h += dot(h, h.yzx + 33.33);
        return fract((h.x + h.y) * h.z);
    }
    float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = smoothstep(0.0, 1.0, fract(p));
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
            mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y);
    }
    float ridge(float p, float seed) {
        float i = floor(p);
        return mix(hash(vec2(i, seed)), hash(vec2(i + 1.0, seed)), fract(p)) - .5;
    }
    vec4 over(vec4 front, vec4 back) { return front + (1.0 - front.a) * back; }
    vec4 paint(vec3 rgb, float alpha) {
        alpha = clamp(alpha, 0.0, 1.0);
        return vec4(rgb * alpha, alpha);
    }
    float pixel;
    float hair(float distance, float width) {
        return 1.0 - smoothstep(width, width + pixel, abs(distance));
    }
    float halo(float distance, float falloff) { return exp(-abs(distance) * falloff); }
    vec4 portrait(vec2 p) {
        vec2 uv = p * uSample.xy + uSample.zw;
        if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return vec4(0.0);
        return texture(uPortrait, uv);
    }
    vec4 transition(vec2 p, float halfWidth, float t);

    vec4 litPortrait(vec2 p) {
        vec4 figure = portrait(p);
        float gray = dot(figure.rgb, vec3(.213, .715, .072));
        figure.rgb = mix(vec3(gray), figure.rgb, uPortraitLight.y) * uPortraitLight.x;
        return figure;
    }

    void main() {
        vec2 p = (vPoint - uPadding - uImage.xy) / uImage.w;
        pixel = max(length(fwidth(p)) * .65, .0008);
        color = transition(p, uImage.z * .5 / uImage.w, uProgress);
    }
`;

export const teleportEntranceFragment = portraitTransitionSource + `
    const vec3 blue = vec3(.12, .55, 1.0);
    const vec3 cyan = vec3(.37, .94, 1.0);
    const vec3 gold = vec3(1.0, .74, .39);

    vec4 sigil(vec2 p, float width, float t, float power) {
        vec2 q = vec2(p.x / width, (p.y - .944) / (width * .29));
        float radius = length(q);
        if (radius > 1.42) return vec4(0.0);
        float angle = atan(q.y, q.x);
        float opening = smoothstep(.02, .26, t);
        float outer = radius - mix(.42, 1.0, opening);
        float inner = radius - mix(.33, .77, opening);
        float ticks = step(.80, cos(angle * 30.0 + t * 3.0));
        float engraved = hair(outer, .008) + hair(inner, .007) * .77;
        engraved += ticks * smoothstep(.80, .82, radius) * (1.0 - smoothstep(.91, .93, radius)) * opening;
        float segments = smoothstep(.22, .45, cos(angle * 6.0 - t * 7.0));
        engraved += hair(radius - 1.11, .009) * segments * opening;
        float glow = halo(outer, 13.0) * .50 + halo(inner, 16.0) * .22;
        return over(paint(mix(cyan, gold, segments * .55), engraved * power),
            paint(blue, glow * power));
    }

    vec4 motes(vec2 p, float width, float wave, float t, float power) {
        vec4 light = vec4(0.0);
        const vec2 density = vec2(24.0, 16.0);
        for (int i = 0; i < 2; i++) {
            vec2 grid = p * density + vec2(float(i) * .324, t * (5.0 + float(i) * 6.0));
            vec2 cell = floor(grid);
            float seed = hash(cell + float(i) * 29.0);
            vec2 origin = .2 + .6 * vec2(hash(cell + 7.1), hash(cell - 3.5));
            vec2 d = (fract(grid) - origin) / density;
            float flicker = smoothstep(.65, .97, seed) * (.65 + .35 * sin(seed * 76.0 + t * 22.0));
            float spark = hair(length(d * vec2(1.0, .46)), .002 + seed * .0012)
                + halo(length(d * vec2(1.0, .61)), 196.0) * .30;
            vec3 tint = mix(cyan, gold, step(.91, hash(cell + 12.0)));
            light = over(paint(tint, spark * flicker * power), light);
        }
        float envelope = (1.0 - smoothstep(width * .65, width * 1.58, abs(p.x)))
            * smoothstep(-.21, .05, p.y) * (1.0 - smoothstep(.93, 1.13, p.y));
        float draft = .26 + .74 * halo(p.y - wave + .075, 4.4);
        return light * envelope * draft;
    }

    vec4 transition(vec2 p, float halfWidth, float t) {
        float width = halfWidth * 1.16;
        vec4 figure = portrait(p);
        if (abs(p.x) > max(.12, width * 1.67) || p.y < -.22 || p.y > 1.16) {
            return figure * mix(smoothstep(1.0, 1.10, p.y), 1.0, smoothstep(.76, .96, t));
        }
        float power = smoothstep(0.0, .11, t) * (1.0 - smoothstep(.61, .97, t));
        float build = smoothstep(.19, .76, t);
        float wave = mix(1.09, -.14, build);
        float scan = p.y - wave + (noise(p * 23.0) - .5) * .13 * sin(build * 3.14159);
        float material = mix(smoothstep(-.012, .021, scan), 1.0, smoothstep(.76, .96, t));
        float edge = halo(scan, 43.0) * power;
        // Color travels with the silhouette, including narrow drifting fragments at its leading edge.
        vec2 shear = vec2((noise(vec2(floor(p.y * 90.0), t * 12.0)) - .5) * .065 * edge, .0);
        vec4 ghost = portrait(p + shear);
        float shards = smoothstep(.46, .88, hash(floor(p * vec2(125.0, 81.0)))) * halo(scan + .034, 35.0);
        figure.rgb = mix(figure.rgb, mix(cyan, vec3(.91, 1.0, 1.0), hair(scan, .004)) * figure.a,
            clamp(edge * .94, 0.0, 1.0));
        figure *= material;
        vec4 dispersal = paint(cyan, ghost.a * (shards * .87 + edge * .21) * power);

        float columnFade = smoothstep(wave - .27, wave + .01, p.y)
            * (1.0 - smoothstep(.92, 1.06, p.y));
        float twist = p.y * 9.8 - t * 11.0;
        float orbitX = width * (.84 + .12 * sin(p.y * 16.0));
        float ribbon = p.x - sin(twist) * orbitX;
        float echo = p.x - sin(twist + 2.4) * orbitX * .79;
        float threads = hair(ribbon, .0018) + hair(echo, .0012) * .62;
        float trail = halo(ribbon, 84.0) + halo(echo, 105.0) * .63;
        float shaft = halo(p.x, 11.0 / max(width, .02)) * .38 + halo(p.x, 49.0) * .16;
        vec4 field = paint(blue, power * columnFade * (shaft + trail * .33));
        field = over(paint(cyan, power * columnFade * threads * .83), field);

        float lens = length(vec2(p.x / max(width, .02), (p.y - .94) * 9.0));
        float pulse = halo(t - .24, 25.0) * .73;
        field = over(paint(vec3(.60, .91, 1.0), exp(-lens * 3.0) * pulse), field);
        vec4 ring = sigil(p, width * 1.15, t, power);
        field = over(ring, field);
        field = over(dispersal, field);
        figure = over(figure, field);
        // The near side of the ground seal passes in front of the figure.
        figure = over(ring * smoothstep(.94, .99, p.y) * .83, figure);
        return over(motes(p, width, wave, t, power * .90), figure);
    }
`;

export const riftTearSource = `
    const vec3 violet = vec3(.60, .25, .96);
    const vec3 cold = vec3(.69, .70, 1.0);

    float segment(vec2 p, vec2 a, vec2 b) {
        vec2 span = b - a;
        return length(p - a - span * clamp(dot(p - a, span) / max(dot(span, span), .000001), 0.0, 1.0));
    }

    vec4 splinters(vec2 p, float width, float t, float strength) {
        vec4 sparks = vec4(0.0);
        float side = p.x < 0.0 ? -1.0 : 1.0;
        for (int i = 0; i < 2; i++) {
            vec2 grid = vec2(abs(p.x) - t * (.11 + float(i) * .18), p.y + t * .16) * vec2(22.0, 14.0);
            vec2 cell = floor(grid) + vec2(side * 15.0, float(i) * 17.0);
            float seed = hash(cell);
            vec2 center = .24 + .52 * vec2(hash(cell + 5.6), hash(cell - 9.3));
            vec2 q = (fract(grid) - center) / vec2(22.0, 14.0);
            float distance = abs(q.x + q.y * side * .52) + abs(q.y) * .48;
            float flame = hair(distance, .0015 + seed * .0015) + halo(distance, 174.0) * .36;
            float falloff = smoothstep(.67, .97, seed) * (.61 + .39 * sin(t * 20.0 + seed * 90.0));
            sparks = over(paint(mix(violet, cold, seed), flame * strength * falloff), sparks);
        }
        return sparks * (1.0 - smoothstep(width, width * 1.85, abs(p.x)))
            * smoothstep(-.23, -.025, p.y) * (1.0 - smoothstep(1.0, 1.18, p.y));
    }

    vec4 rift(vec2 p, float halfWidth, float t) {
        float travel = smoothstep(.29, .74, t);
        float emerge = smoothstep(.45, .72, t);
        float opening = smoothstep(.12, .42, t) * (1.0 - smoothstep(.68, .92, t));
        float reach = smoothstep(.01, .20, t) * (1.0 - smoothstep(.84, .98, t));
        float center = halfWidth * .19;
        float width = clamp(halfWidth * 1.20, .17, .48);
        vec2 q = p - vec2(center, .475);
        float depth = mix(.56, 1.0, travel);
        vec2 anchor = vec2(center * (1.0 - travel), mix(.83, 1.0, travel));
        vec4 figure = litPortrait((p - anchor) / depth + vec2(0.0, 1.0));
        if (abs(q.x) > max(.32, width * 1.86) || abs(q.y) > .72) {
            return figure * (smoothstep(.63, .77, t) * emerge);
        }
        float y = q.y / .65;
        float taper = pow(max(0.0, 1.0 - abs(y)), .61);
        float centerline = taper * (.064 * y + .031 * ridge(y * 7.0, 2.4) + .017 * ridge(y * 19.0, 9.3));
        float tornLeft = .95 + .27 * ridge(y * 10.0, 3.1) + .13 * ridge(y * 26.0, 2.6);
        float tornRight = .98 + .32 * ridge(y * 8.0, 8.5) + .11 * ridge(y * 23.0, 6.3);
        float lip = q.x - centerline;
        float side = lip < 0.0 ? -1.0 : 1.0;
        float aperture = (lip < 0.0 ? tornLeft : tornRight) * width * taper * opening;
        float edge = abs(lip) - aperture;
        float life = (1.0 - smoothstep(reach - .06, reach + .018, abs(y))) * smoothstep(.0, .042, reach);
        float inside = (1.0 - smoothstep(-pixel, pixel, edge)) * life * smoothstep(.006, .095, opening);
        float veins = noise(vec2(q.y * 45.0, q.x * 42.0) + t * vec2(1.0, -3.0));
        float flow = noise(q * vec2(21.0, 9.0) + vec2(t * 4.6, t * -6.2));
        float throat = smoothstep(.12, .88, -edge / max(aperture, .001));
        vec3 voidColor = vec3(.010, .006, .022)
            + violet * (pow(flow, 3.0) * .14 + halo(edge, 52.0) * .15) * (1.0 - throat * .87);
        float striation = pow(max(0.0, sin(q.y * 48.0 + flow * 5.0 + t * 10.0)), 8.0);
        voidColor += cold * striation * pow(veins, 3.0) * .17 * (1.0 - throat);
        vec4 hole = paint(voidColor, inside);

        float glare = halo(edge, 37.0) * (.51 + .33 * veins) + halo(edge, 13.0) * .25;
        vec4 rim = paint(violet, life * glare);
        float filament = hair(edge, .0017 + .0024 * veins) * (.6 + .4 * veins);
        rim = over(paint(mix(violet, vec3(.91, .83, 1.0), smoothstep(.16, .64, veins)), filament * life), rim);
        float fray = hair(edge - (.016 + veins * .014) * taper, .00095) *
            smoothstep(.46, .8, sin(y * 42.0 - t * 7.0 + side * 2.1));
        rim = over(paint(cold, fray * life * opening * .69), rim);

        // Two forks grow out of each lip as the pressure opens the tear.
        float fork = 1.0;
        for (int i = 0; i < 2; i++) {
            float f = float(i);
            float rootY = mix(-.29, .25, f) + side * .075;
            vec2 node = vec2(edge, q.y - rootY);
            vec2 elbow = vec2(.052, mix(-.044, .075, f) + side * .018) * opening;
            vec2 end = elbow + vec2(.101, mix(-.078, .104, f)) * opening;
            vec2 branch = elbow + vec2(.036, mix(.054, -.047, f)) * opening;
            fork = min(fork, min(segment(node, vec2(0.0), elbow),
                min(segment(node, elbow, end), segment(node, elbow, branch))));
        }
        vec4 veinsLight = paint(violet, (halo(fork, 93.0) * .47 + hair(fork, .0011 + veins * .0016) * .70)
            * smoothstep(0.0, .008, edge) * opening);
        vec4 space = over(rim, over(veinsLight, hole));

        float crossed = smoothstep(-.16, .06, emerge - .67 + p.x / max(width, .05) * -.21 - p.y * .23);
        float reveal = max(inside, max(crossed, smoothstep(.63, .77, t) * emerge));
        figure.rgb = mix(figure.rgb * vec3(.31, .28, .52), figure.rgb, emerge);
        figure.rgb = mix(figure.rgb, figure.a * cold, halo(edge, 43.0) * life * (1.0 - emerge) * .47);
        figure *= reveal * smoothstep(.27, .41, t);
        // The lip occludes the figure inside, then falls behind as the figure crosses it.
        space = over(rim * (1.0 - emerge) * .54, over(figure, space));
        float sparks = smoothstep(.18, .32, t) * (1.0 - smoothstep(.76, .99, t));
        return over(splinters(p - vec2(center, 0.0), width, t, sparks * .69), space);
    }
`;

export const riftEntranceFragment = portraitTransitionSource + riftTearSource + `
    vec4 transition(vec2 p, float halfWidth, float t) { return rift(p, halfWidth, t); }
`;
