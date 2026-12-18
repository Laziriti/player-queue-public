import { CanvasSource as e, Container as t, Mesh as n, MeshGeometry as r, RenderTexture as i, Shader as a, Sprite as o, Texture as s, WebGLRenderer as c } from "../assets/vendor/pixi-8.23.0/pixi.min.mjs";
// scripts/visual-dialog/visual-effects/character-fx/portrait-entrance-shaders.ts
var l = "#version 300 es\n    in vec2 vPoint;\n    uniform vec2 uSize;\n    uniform vec2 uPadding;\n    uniform vec4 uImage;\n    uniform vec4 uSample;\n    uniform sampler2D uPortrait;\n    uniform float uProgress;\n    uniform vec2 uPortraitLight;\n    out vec4 color;\n\n    const float TAU = 6.2831853;\n    float hash(vec2 p) {\n        vec3 h = fract(p.xyx * .1031);\n        h += dot(h, h.yzx + 33.33);\n        return fract((h.x + h.y) * h.z);\n    }\n    float noise(vec2 p) {\n        vec2 i = floor(p);\n        vec2 f = smoothstep(0.0, 1.0, fract(p));\n        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),\n            mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y);\n    }\n    float ridge(float p, float seed) {\n        float i = floor(p);\n        return mix(hash(vec2(i, seed)), hash(vec2(i + 1.0, seed)), fract(p)) - .5;\n    }\n    vec4 over(vec4 front, vec4 back) { return front + (1.0 - front.a) * back; }\n    vec4 paint(vec3 rgb, float alpha) {\n        alpha = clamp(alpha, 0.0, 1.0);\n        return vec4(rgb * alpha, alpha);\n    }\n    float pixel;\n    float hair(float distance, float width) {\n        return 1.0 - smoothstep(width, width + pixel, abs(distance));\n    }\n    float halo(float distance, float falloff) { return exp(-abs(distance) * falloff); }\n    vec4 portrait(vec2 p) {\n        vec2 uv = p * uSample.xy + uSample.zw;\n        if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return vec4(0.0);\n        return texture(uPortrait, uv);\n    }\n    vec4 transition(vec2 p, float halfWidth, float t);\n\n    vec4 litPortrait(vec2 p) {\n        vec4 figure = portrait(p);\n        float gray = dot(figure.rgb, vec3(.213, .715, .072));\n        figure.rgb = mix(vec3(gray), figure.rgb, uPortraitLight.y) * uPortraitLight.x;\n        return figure;\n    }\n\n    void main() {\n        vec2 p = (vPoint - uPadding - uImage.xy) / uImage.w;\n        pixel = max(length(fwidth(p)) * .65, .0008);\n        color = transition(p, uImage.z * .5 / uImage.w, uProgress);\n    }\n", u = l + "\n    const vec3 blue = vec3(.12, .55, 1.0);\n    const vec3 cyan = vec3(.37, .94, 1.0);\n    const vec3 gold = vec3(1.0, .74, .39);\n\n    vec4 sigil(vec2 p, float width, float t, float power) {\n        vec2 q = vec2(p.x / width, (p.y - .944) / (width * .29));\n        float radius = length(q);\n        if (radius > 1.42) return vec4(0.0);\n        float angle = atan(q.y, q.x);\n        float opening = smoothstep(.02, .26, t);\n        float outer = radius - mix(.42, 1.0, opening);\n        float inner = radius - mix(.33, .77, opening);\n        float ticks = step(.80, cos(angle * 30.0 + t * 3.0));\n        float engraved = hair(outer, .008) + hair(inner, .007) * .77;\n        engraved += ticks * smoothstep(.80, .82, radius) * (1.0 - smoothstep(.91, .93, radius)) * opening;\n        float segments = smoothstep(.22, .45, cos(angle * 6.0 - t * 7.0));\n        engraved += hair(radius - 1.11, .009) * segments * opening;\n        float glow = halo(outer, 13.0) * .50 + halo(inner, 16.0) * .22;\n        return over(paint(mix(cyan, gold, segments * .55), engraved * power),\n            paint(blue, glow * power));\n    }\n\n    vec4 motes(vec2 p, float width, float wave, float t, float power) {\n        vec4 light = vec4(0.0);\n        const vec2 density = vec2(24.0, 16.0);\n        for (int i = 0; i < 2; i++) {\n            vec2 grid = p * density + vec2(float(i) * .324, t * (5.0 + float(i) * 6.0));\n            vec2 cell = floor(grid);\n            float seed = hash(cell + float(i) * 29.0);\n            vec2 origin = .2 + .6 * vec2(hash(cell + 7.1), hash(cell - 3.5));\n            vec2 d = (fract(grid) - origin) / density;\n            float flicker = smoothstep(.65, .97, seed) * (.65 + .35 * sin(seed * 76.0 + t * 22.0));\n            float spark = hair(length(d * vec2(1.0, .46)), .002 + seed * .0012)\n                + halo(length(d * vec2(1.0, .61)), 196.0) * .30;\n            vec3 tint = mix(cyan, gold, step(.91, hash(cell + 12.0)));\n            light = over(paint(tint, spark * flicker * power), light);\n        }\n        float envelope = (1.0 - smoothstep(width * .65, width * 1.58, abs(p.x)))\n            * smoothstep(-.21, .05, p.y) * (1.0 - smoothstep(.93, 1.13, p.y));\n        float draft = .26 + .74 * halo(p.y - wave + .075, 4.4);\n        return light * envelope * draft;\n    }\n\n    vec4 transition(vec2 p, float halfWidth, float t) {\n        float width = halfWidth * 1.16;\n        vec4 figure = portrait(p);\n        if (abs(p.x) > max(.12, width * 1.67) || p.y < -.22 || p.y > 1.16) {\n            return figure * mix(smoothstep(1.0, 1.10, p.y), 1.0, smoothstep(.76, .96, t));\n        }\n        float power = smoothstep(0.0, .11, t) * (1.0 - smoothstep(.61, .97, t));\n        float build = smoothstep(.19, .76, t);\n        float wave = mix(1.09, -.14, build);\n        float scan = p.y - wave + (noise(p * 23.0) - .5) * .13 * sin(build * 3.14159);\n        float material = mix(smoothstep(-.012, .021, scan), 1.0, smoothstep(.76, .96, t));\n        float edge = halo(scan, 43.0) * power;\n        // Color travels with the silhouette, including narrow drifting fragments at its leading edge.\n        vec2 shear = vec2((noise(vec2(floor(p.y * 90.0), t * 12.0)) - .5) * .065 * edge, .0);\n        vec4 ghost = portrait(p + shear);\n        float shards = smoothstep(.46, .88, hash(floor(p * vec2(125.0, 81.0)))) * halo(scan + .034, 35.0);\n        figure.rgb = mix(figure.rgb, mix(cyan, vec3(.91, 1.0, 1.0), hair(scan, .004)) * figure.a,\n            clamp(edge * .94, 0.0, 1.0));\n        figure *= material;\n        vec4 dispersal = paint(cyan, ghost.a * (shards * .87 + edge * .21) * power);\n\n        float columnFade = smoothstep(wave - .27, wave + .01, p.y)\n            * (1.0 - smoothstep(.92, 1.06, p.y));\n        float twist = p.y * 9.8 - t * 11.0;\n        float orbitX = width * (.84 + .12 * sin(p.y * 16.0));\n        float ribbon = p.x - sin(twist) * orbitX;\n        float echo = p.x - sin(twist + 2.4) * orbitX * .79;\n        float threads = hair(ribbon, .0018) + hair(echo, .0012) * .62;\n        float trail = halo(ribbon, 84.0) + halo(echo, 105.0) * .63;\n        float shaft = halo(p.x, 11.0 / max(width, .02)) * .38 + halo(p.x, 49.0) * .16;\n        vec4 field = paint(blue, power * columnFade * (shaft + trail * .33));\n        field = over(paint(cyan, power * columnFade * threads * .83), field);\n\n        float lens = length(vec2(p.x / max(width, .02), (p.y - .94) * 9.0));\n        float pulse = halo(t - .24, 25.0) * .73;\n        field = over(paint(vec3(.60, .91, 1.0), exp(-lens * 3.0) * pulse), field);\n        vec4 ring = sigil(p, width * 1.15, t, power);\n        field = over(ring, field);\n        field = over(dispersal, field);\n        figure = over(figure, field);\n        // The near side of the ground seal passes in front of the figure.\n        figure = over(ring * smoothstep(.94, .99, p.y) * .83, figure);\n        return over(motes(p, width, wave, t, power * .90), figure);\n    }\n", d = "\n    const vec3 violet = vec3(.60, .25, .96);\n    const vec3 cold = vec3(.69, .70, 1.0);\n\n    float segment(vec2 p, vec2 a, vec2 b) {\n        vec2 span = b - a;\n        return length(p - a - span * clamp(dot(p - a, span) / max(dot(span, span), .000001), 0.0, 1.0));\n    }\n\n    vec4 splinters(vec2 p, float width, float t, float strength) {\n        vec4 sparks = vec4(0.0);\n        float side = p.x < 0.0 ? -1.0 : 1.0;\n        for (int i = 0; i < 2; i++) {\n            vec2 grid = vec2(abs(p.x) - t * (.11 + float(i) * .18), p.y + t * .16) * vec2(22.0, 14.0);\n            vec2 cell = floor(grid) + vec2(side * 15.0, float(i) * 17.0);\n            float seed = hash(cell);\n            vec2 center = .24 + .52 * vec2(hash(cell + 5.6), hash(cell - 9.3));\n            vec2 q = (fract(grid) - center) / vec2(22.0, 14.0);\n            float distance = abs(q.x + q.y * side * .52) + abs(q.y) * .48;\n            float flame = hair(distance, .0015 + seed * .0015) + halo(distance, 174.0) * .36;\n            float falloff = smoothstep(.67, .97, seed) * (.61 + .39 * sin(t * 20.0 + seed * 90.0));\n            sparks = over(paint(mix(violet, cold, seed), flame * strength * falloff), sparks);\n        }\n        return sparks * (1.0 - smoothstep(width, width * 1.85, abs(p.x)))\n            * smoothstep(-.23, -.025, p.y) * (1.0 - smoothstep(1.0, 1.18, p.y));\n    }\n\n    vec4 rift(vec2 p, float halfWidth, float t) {\n        float travel = smoothstep(.29, .74, t);\n        float emerge = smoothstep(.45, .72, t);\n        float opening = smoothstep(.12, .42, t) * (1.0 - smoothstep(.68, .92, t));\n        float reach = smoothstep(.01, .20, t) * (1.0 - smoothstep(.84, .98, t));\n        float center = halfWidth * .19;\n        float width = clamp(halfWidth * 1.20, .17, .48);\n        vec2 q = p - vec2(center, .475);\n        float depth = mix(.56, 1.0, travel);\n        vec2 anchor = vec2(center * (1.0 - travel), mix(.83, 1.0, travel));\n        vec4 figure = litPortrait((p - anchor) / depth + vec2(0.0, 1.0));\n        if (abs(q.x) > max(.32, width * 1.86) || abs(q.y) > .72) {\n            return figure * (smoothstep(.63, .77, t) * emerge);\n        }\n        float y = q.y / .65;\n        float taper = pow(max(0.0, 1.0 - abs(y)), .61);\n        float centerline = taper * (.064 * y + .031 * ridge(y * 7.0, 2.4) + .017 * ridge(y * 19.0, 9.3));\n        float tornLeft = .95 + .27 * ridge(y * 10.0, 3.1) + .13 * ridge(y * 26.0, 2.6);\n        float tornRight = .98 + .32 * ridge(y * 8.0, 8.5) + .11 * ridge(y * 23.0, 6.3);\n        float lip = q.x - centerline;\n        float side = lip < 0.0 ? -1.0 : 1.0;\n        float aperture = (lip < 0.0 ? tornLeft : tornRight) * width * taper * opening;\n        float edge = abs(lip) - aperture;\n        float life = (1.0 - smoothstep(reach - .06, reach + .018, abs(y))) * smoothstep(.0, .042, reach);\n        float inside = (1.0 - smoothstep(-pixel, pixel, edge)) * life * smoothstep(.006, .095, opening);\n        float veins = noise(vec2(q.y * 45.0, q.x * 42.0) + t * vec2(1.0, -3.0));\n        float flow = noise(q * vec2(21.0, 9.0) + vec2(t * 4.6, t * -6.2));\n        float throat = smoothstep(.12, .88, -edge / max(aperture, .001));\n        vec3 voidColor = vec3(.010, .006, .022)\n            + violet * (pow(flow, 3.0) * .14 + halo(edge, 52.0) * .15) * (1.0 - throat * .87);\n        float striation = pow(max(0.0, sin(q.y * 48.0 + flow * 5.0 + t * 10.0)), 8.0);\n        voidColor += cold * striation * pow(veins, 3.0) * .17 * (1.0 - throat);\n        vec4 hole = paint(voidColor, inside);\n\n        float glare = halo(edge, 37.0) * (.51 + .33 * veins) + halo(edge, 13.0) * .25;\n        vec4 rim = paint(violet, life * glare);\n        float filament = hair(edge, .0017 + .0024 * veins) * (.6 + .4 * veins);\n        rim = over(paint(mix(violet, vec3(.91, .83, 1.0), smoothstep(.16, .64, veins)), filament * life), rim);\n        float fray = hair(edge - (.016 + veins * .014) * taper, .00095) *\n            smoothstep(.46, .8, sin(y * 42.0 - t * 7.0 + side * 2.1));\n        rim = over(paint(cold, fray * life * opening * .69), rim);\n\n        // Two forks grow out of each lip as the pressure opens the tear.\n        float fork = 1.0;\n        for (int i = 0; i < 2; i++) {\n            float f = float(i);\n            float rootY = mix(-.29, .25, f) + side * .075;\n            vec2 node = vec2(edge, q.y - rootY);\n            vec2 elbow = vec2(.052, mix(-.044, .075, f) + side * .018) * opening;\n            vec2 end = elbow + vec2(.101, mix(-.078, .104, f)) * opening;\n            vec2 branch = elbow + vec2(.036, mix(.054, -.047, f)) * opening;\n            fork = min(fork, min(segment(node, vec2(0.0), elbow),\n                min(segment(node, elbow, end), segment(node, elbow, branch))));\n        }\n        vec4 veinsLight = paint(violet, (halo(fork, 93.0) * .47 + hair(fork, .0011 + veins * .0016) * .70)\n            * smoothstep(0.0, .008, edge) * opening);\n        vec4 space = over(rim, over(veinsLight, hole));\n\n        float crossed = smoothstep(-.16, .06, emerge - .67 + p.x / max(width, .05) * -.21 - p.y * .23);\n        float reveal = max(inside, max(crossed, smoothstep(.63, .77, t) * emerge));\n        figure.rgb = mix(figure.rgb * vec3(.31, .28, .52), figure.rgb, emerge);\n        figure.rgb = mix(figure.rgb, figure.a * cold, halo(edge, 43.0) * life * (1.0 - emerge) * .47);\n        figure *= reveal * smoothstep(.27, .41, t);\n        // The lip occludes the figure inside, then falls behind as the figure crosses it.\n        space = over(rim * (1.0 - emerge) * .54, over(figure, space));\n        float sparks = smoothstep(.18, .32, t) * (1.0 - smoothstep(.76, .99, t));\n        return over(splinters(p - vec2(center, 0.0), width, t, sparks * .69), space);\n    }\n", f = l + d + "\n    vec4 transition(vec2 p, float halfWidth, float t) { return rift(p, halfWidth, t); }\n", p = l + d + "\n    vec4 transition(vec2 p, float halfWidth, float t) { return rift(p, halfWidth, 1.0 - t); }\n", m = {
	teleport: u,
	rift: f,
	"teleport-out": l + "\n    const vec3 ice = vec3(.64, .94, 1.0);\n    const vec3 azure = vec3(.15, .47, 1.0);\n    const vec3 violet = vec3(.56, .27, 1.0);\n\n    vec4 seal(vec2 p, float radius, float t, float power) {\n        vec2 q = (p - vec2(0.0, .937)) / vec2(radius, radius * .23);\n        float r = length(q);\n        float a = atan(q.y, q.x);\n        float arcs = smoothstep(.0, .19, cos(a * 7.0 + t * 4.0));\n        float turn = fract(a * 28.0 / TAU + .5) - .5;\n        float ticks = (1.0 - smoothstep(.045, .14, abs(turn + .80 * (r - .91))))\n            * smoothstep(.83, .87, r) * (1.0 - smoothstep(.93, .97, r));\n        float lines = hair((r - 1.0) * radius, .0018) * arcs\n            + hair((r - .77) * radius, .0010) * .67 + ticks * .52;\n        float glow = halo(r - .91, 10.0) * .26 + exp(-r * 3.7) * .29;\n        return over(paint(ice, lines * power), paint(azure, glow * power));\n    }\n\n    vec4 motes(vec2 p, float radius, float wave, float t, float power) {\n        vec4 light = vec4(0.0);\n        for (int i = 0; i < 2; i++) {\n            float layer = float(i);\n            vec2 density = vec2(31.0, 19.0 + layer * 11.0);\n            vec2 flow = vec2((layer - .45) * t * .10, t * (.68 + layer * .48));\n            vec2 id = floor((p + flow) * density);\n            float seed = hash(id + layer * 14.8);\n            vec2 center = (id + .18 + .64 * vec2(hash(id + 4.2), hash(id - 3.6))) / density - flow;\n            vec2 d = (p - center) * vec2(1.0, .52 + seed * .29);\n            float sparkle = hair(length(d), .0012 + .0016 * seed) + halo(length(d), 131.0) * .41;\n            float envelope = (1.0 - smoothstep(radius * .43, radius * 1.54, abs(center.x)))\n                * smoothstep(-.24, -.02, center.y) * (1.0 - smoothstep(.89, 1.02, center.y));\n            float glow = halo(center.y - wave + .08, 5.3) * .82 + .18;\n            float alpha = sparkle * smoothstep(.61, .95, seed) * envelope * glow * power;\n            light = over(paint(mix(ice, vec3(.96, .77, .50), step(.94, hash(id + 12.0))), alpha), light);\n        }\n        return light;\n    }\n\n    vec4 transition(vec2 p, float halfWidth, float t) {\n        vec4 figure = litPortrait(p);\n        float charge = smoothstep(.015, .21, t);\n        float sweep = smoothstep(.20, .80, t);\n        float power = charge * (1.0 - smoothstep(.76, .99, t));\n        float radius = max(.14, halfWidth * 1.16);\n        float wave = mix(1.20, -.23, sweep);\n        float warp = (noise(p * vec2(37.0, 17.0)) - .5) * .079;\n        float d = p.y - wave + warp;\n        float rim = halo(d, 54.0) * power;\n        vec2 cellSize = vec2(.018, .011);\n        vec2 dither = floor(p / cellSize);\n        float chip = hash(dither);\n        float loss = d + (chip - .5) * .062 * power;\n        float material = 1.0 - smoothstep(-pixel, .008 + pixel, loss);\n        figure.rgb = mix(figure.rgb, figure.a * ice, rim * .86);\n        figure *= material;\n\n        // Sample the portrait at the source of the fragments so the silhouette breaks apart in place.\n        vec2 drift = vec2((chip - .5) * .15, .055 + chip * .18);\n        vec4 echo = portrait(p + drift);\n        float tail = halo(d + drift.y - .04, 17.0);\n        vec2 fragmentPoint = fract(p / cellSize) - vec2(.5);\n        float shard = 1.0 - smoothstep(.16, .46, abs(fragmentPoint.x) + abs(fragmentPoint.y) * .96);\n        float fragment = smoothstep(.59, .95, chip) * shard;\n        vec4 scatter = paint(mix(violet, ice, chip), echo.a * fragment * tail * power);\n\n        float skyFade = smoothstep(-.26, -.07, p.y) * (1.0 - smoothstep(.97, 1.08, p.y));\n        float scan = halo(d, 8.5) * .88 + .12;\n        float twist = p.y * 8.6 + t * 12.0;\n        float reach = radius * mix(.58, .91, smoothstep(-.09, .38, p.y));\n        float line = p.x - sin(twist) * reach;\n        float second = p.x - sin(twist + 2.87) * reach * .80;\n        float filaments = hair(line, .0019) + hair(second, .0015) * .71;\n        float mist = (halo(line, 58.0) + halo(second, 63.0)) * .34 + halo(p.x / radius, 5.3) * .15;\n        vec4 threads = over(paint(ice, filaments * scan * power * skyFade),\n            paint(mix(violet, azure, .55 + .45 * cos(twist)), mist * scan * power * skyFade));\n        vec4 ring = seal(p, radius * mix(.65, 1.10, charge), t, power);\n        vec4 field = over(figure, over(ring, threads));\n        vec4 leadingThreads = threads * (.14 + .45 * smoothstep(-.05, .06, d));\n        vec4 glyphs = over(leadingThreads, over(ring * smoothstep(.93, .98, p.y), field));\n        return over(motes(p, radius, wave, t, power), over(scatter, glyphs));\n    }\n",
	"burn-out": l + "\n    const vec3 ember = vec3(1.0, .25, .034);\n    const vec3 flame = vec3(1.0, .57, .14);\n    const vec3 core = vec3(1.0, .9, .60);\n    const vec3 smokeGray = vec3(.255, .218, .202);\n\n    float burnEdge(vec2 p, float wave) {\n        return p.y - wave + (noise(p * vec2(10.0, 6.0)) - .5) * .29\n            + (noise(p * vec2(34.0, 14.0)) - .5) * .095\n            + (noise(p * vec2(91.0, 60.0)) - .5) * .021;\n    }\n\n    vec4 cinders(vec2 p, float wave, float t, float power) {\n        vec4 flying = vec4(0.0);\n        for (int i = 0; i < 3; i++) {\n            float band = float(i);\n            vec2 grid = vec2(25.0 + band * 9.0, 16.0 + band * 7.0);\n            vec2 flow = vec2((band - .9) * t * .13, t * (.52 + band * .39));\n            vec2 id = floor((p + flow) * grid);\n            float seed = hash(id + band * 21.7);\n            vec2 center = (id + .16 + .68 * vec2(hash(id + 9.8), hash(id - 7.1))) / grid - flow;\n            float lift = .065 + seed * (.25 + band * .05);\n            vec2 source = center + vec2((.5 - seed) * lift * .43, lift);\n            float burning = halo(burnEdge(source, wave) + .006, 12.0);\n            vec2 q = (p - center) * vec2(1.0, .39 + seed * .37);\n            float dust = hair(length(q), .0011 + seed * .0020);\n            float glow = halo(length(q), 178.0) * .39;\n            float flicker = .68 + .32 * sin(seed * 56.0 + t * (21.0 + 19.0 * band));\n            float attached = smoothstep(.02, .58, portrait(source).a);\n            float intensity = power * attached * burning * flicker * smoothstep(.49, .91, seed);\n            flying = over(paint(mix(ember, core, fract(seed * 7.1)), (dust + glow) * intensity), flying);\n        }\n        return flying;\n    }\n\n    vec4 transition(vec2 p, float halfWidth, float t) {\n        vec4 figure = litPortrait(p);\n        float sweep = smoothstep(.13, .88, t);\n        float wave = mix(1.23, -.29, sweep);\n        float power = smoothstep(.017, .16, t) * (1.0 - smoothstep(.81, .998, t));\n        float edge = burnEdge(p, wave);\n        float material = 1.0 - smoothstep(-.008 - pixel, .004 + pixel, edge);\n        float charred = smoothstep(-.155, -.013, edge) * power;\n        float grain = noise(p * 142.0);\n        float heat = halo(edge + .007, 48.0) * power;\n        figure.rgb *= mix(vec3(1.0), vec3(.18, .105, .08) * (.6 + grain * .6), charred);\n        figure.rgb = mix(figure.rgb, figure.a * mix(flame, core, hair(edge + .006, .004) * .89), heat * .97);\n        figure *= material;\n\n        // The flames rise from alpha-covered sections of the uneven rim, rather than filling the image rectangle.\n        float flow = noise(vec2(p.x * 32.0 + t * 2.8, p.y * 9.0 + t * 11.0));\n        float turbulence = noise(vec2(p.x * 77.0 - t * 5.0, p.y * 22.0 + t * 24.0));\n        float trailY = .035 + flow * .145;\n        vec2 source = p + vec2((turbulence - .5) * .046, trailY);\n        float sourceAlpha = max(portrait(source).a, portrait(source + vec2(.019, -.018)).a * .73);\n        float tongue = halo(burnEdge(source, wave) + .008, 27.0);\n        tongue *= smoothstep(.26, .78, flow * .78 + turbulence * .22) * sourceAlpha * power;\n        float glow = halo(edge, 18.0) * max(portrait(p).a, .40 * sourceAlpha) * power;\n        vec4 flames = over(paint(mix(ember, flame, turbulence), tongue * .72), paint(ember, glow * .39));\n\n        vec2 smokeOrigin = p + vec2((flow - .49) * .12, .10 + turbulence * .23);\n        float soot = halo(burnEdge(smokeOrigin, wave), 8.6) * portrait(smokeOrigin).a;\n        float wisps = smoothstep(.23, .81, noise(p * vec2(16.0, 6.0) + vec2(-t, t * 6.0)));\n        vec4 air = paint(smokeGray, soot * wisps * power * .46);\n        return over(cinders(p, wave, t, power), over(flames, over(figure, air)));\n    }\n",
	"rift-out": p,
	"ash-out": l + "\n    const vec3 bone = vec3(.82, .79, .74);\n    const vec3 soot = vec3(.20, .19, .19);\n    const vec2 gust = vec2(.90, -.44);\n\n    // The crumbling front starts at the top left and follows the gust, with noise breaking up the line.\n    float ashStart(vec2 p, float halfWidth) {\n        float across = clamp(.5 + p.x / max(halfWidth * 2.0, .24), 0.0, 1.0);\n        float order = across * .62 + clamp(p.y, 0.0, 1.0) * .26\n            + noise(p * vec2(11.0, 8.0)) * .12 + hash(floor(p / .011)) * .10;\n        return .04 + order * .50;\n    }\n\n    vec4 grains(vec2 p, float halfWidth, float t, float power) {\n        vec4 flying = vec4(0.0);\n        for (int i = 0; i < 3; i++) {\n            float band = float(i);\n            float density = 34.0 + band * 14.0;\n            vec2 flow = gust * t * (.42 + band * .30);\n            vec2 id = floor((p - flow) * density);\n            float seed = hash(id + band * 17.3);\n            vec2 center = (id + .2 + .6 * vec2(hash(id + 3.1), hash(id - 8.7))) / density + flow;\n            vec2 source = center - gust * (.04 + seed * (.20 + band * .08));\n            vec4 origin = portrait(source);\n            float since = t - ashStart(source, halfWidth);\n            float emit = smoothstep(.0, .05, since) * (1.0 - smoothstep(.18, .36, since));\n            vec2 d = p - center;\n            float r = length(vec2(dot(d, gust) * .5, dot(d, vec2(-gust.y, gust.x)) * 1.4));\n            float flake = hair(r, .0014 + seed * .0030) + halo(r, 160.0) * .26;\n            vec3 hue = origin.rgb / max(origin.a, .05);\n            vec3 tone = mix(mix(soot, bone, hash(id + 5.5)), hue * .6 + .2, .22);\n            float alpha = flake * emit * smoothstep(.05, .5, origin.a) * smoothstep(.30, .70, seed) * power;\n            flying = over(paint(tone, alpha), flying);\n        }\n        return flying;\n    }\n\n    vec4 transition(vec2 p, float halfWidth, float t) {\n        vec4 figure = litPortrait(p);\n        float power = 1.0 - smoothstep(.90, 1.0, t);\n        float k = clamp((t - ashStart(p, halfWidth)) / .22, 0.0, 1.0);\n        float grain = hash(floor(p / .0036)) * .80 + .08;\n        float material = 1.0 - smoothstep(grain - .05, grain + .05, k);\n        float luma = dot(figure.rgb, vec3(.30, .59, .11));\n        figure.rgb = mix(figure.rgb, vec3(luma) * vec3(.94, .91, .87) + figure.a * .035, smoothstep(.0, .55, k) * .9);\n        figure.rgb += bone * figure.a * smoothstep(.02, .10, k) * (1.0 - smoothstep(.10, .38, k)) * .22;\n        figure *= material;\n\n        vec2 driftOrigin = p - gust * (.07 + noise(p * vec2(8.0, 6.0) + vec2(t * 2.0, -t)) * .20);\n        float since = t - ashStart(driftOrigin, halfWidth);\n        float window = smoothstep(.0, .06, since) * (1.0 - smoothstep(.16, .34, since));\n        float wisps = smoothstep(.30, .85, noise(p * vec2(13.0, 7.0) - gust * t * 3.0));\n        vec4 veil = paint(bone * .78, portrait(driftOrigin).a * window * wisps * power * .34);\n        return over(grains(p, halfWidth, t, power), over(veil, figure));\n    }\n",
	"shadow-out": l + "\n    const vec3 ink = vec3(.012, .008, .030);\n    const vec3 gloom = vec3(.34, .22, .72);\n    const vec3 sheen = vec3(.62, .52, 1.0);\n\n    vec4 transition(vec2 p, float halfWidth, float t) {\n        float darken = smoothstep(.02, .46, t);\n        float melt = smoothstep(.24, .90, t);\n        float power = 1.0 - smoothstep(.86, 1.0, t);\n\n        // The body sags into the floor in uneven columns and spreads sideways like liquid.\n        float drip = noise(vec2(p.x * 41.0, 2.7)) * .6 + noise(vec2(p.x * 13.0, 8.1)) * .4;\n        float sink = clamp(melt * (.62 + .50 * drip), 0.0, .985);\n        float yy = 1.0 - (1.0 - p.y) / (1.0 - sink);\n        float xx = p.x / (1.0 + melt * .9) + (noise(vec2(p.y * 21.0, t * 5.0)) - .5) * .028 * melt;\n        vec2 body = vec2(xx, yy);\n        vec4 figure = litPortrait(body);\n\n        float climb = mix(1.12, -.10, darken);\n        float shade = smoothstep(-.02, .06, yy - climb + (noise(p * vec2(8.0, 5.0)) - .5) * .20);\n        shade = max(shade, smoothstep(.85, 1.0, darken));\n        float luma = dot(figure.rgb, vec3(.30, .59, .11));\n        figure.rgb = mix(figure.rgb, ink * figure.a + vec3(luma) * .10, shade);\n\n        float rimEdge = clamp(figure.a - portrait(body + vec2(.007, -.007)).a, 0.0, 1.0);\n        float around = (portrait(body + vec2(.016, .0)).a + portrait(body - vec2(.016, .0)).a\n            + portrait(body + vec2(.0, .02)).a + portrait(body - vec2(.0, .02)).a) * .25;\n        float aura = clamp(around - figure.a, 0.0, 1.0) * shade;\n        vec4 rim = paint(sheen, rimEdge * shade * (.9 - melt * .4));\n        figure *= smoothstep(.0, .12, power);\n\n        float poolPower = smoothstep(.16, .55, t) * (1.0 - smoothstep(.80, 1.0, t));\n        float radius = max(.15, halfWidth * mix(.7, 1.9, smoothstep(.2, .85, t)));\n        vec2 pq = vec2(p.x / radius + (noise(vec2(p.x * 9.0, t * 3.0)) - .5) * .18, (p.y - .975) / (.045 + .02 * melt));\n        float pr = length(pq);\n        float ripples = pow(max(0.0, sin(pr * 24.0 - t * 17.0)), 6.0) * (1.0 - smoothstep(.2, 1.0, pr));\n        vec3 poolColor = ink + gloom * (pow(noise(pq * vec2(5.0, 9.0) + t), 3.0) * .2 + ripples * .3);\n        vec4 puddle = over(paint(sheen, halo(pr - .9, 14.0) * poolPower * .45),\n            paint(poolColor, (1.0 - smoothstep(.80, 1.0, pr)) * poolPower));\n\n        float flow = noise(vec2(p.x * 17.0 + t * 1.4, p.y * 7.0 + t * 6.0));\n        vec2 smokeOrigin = body + vec2((flow - .5) * .09, .06 + flow * .20);\n        float wisps = smoothstep(.25, .8, noise(p * vec2(15.0, 6.0) + vec2(t * -1.5, t * 5.0)));\n        float smoke = portrait(smokeOrigin).a * wisps * shade * power * smoothstep(.1, .4, t) * .5;\n        vec4 fog = paint(mix(ink * 4.0, gloom * .5, flow * .5), smoke);\n\n        return over(rim * power, over(fog, over(figure, over(puddle, paint(gloom, aura * power * .55)))));\n    }\n",
	"freeze-out": l + "\n    const vec3 frost = vec3(.86, .97, 1.0);\n    const vec3 glacier = vec3(.38, .76, 1.0);\n    const vec3 deep = vec3(.10, .32, .62);\n    const float cellSize = .085;\n    const vec2 impact = vec2(0.0, .34);\n\n    vec2 vertexAt(vec2 id) {\n        return (id + vec2(hash(id + 1.7), hash(id - 4.3)) * .62 - .31) * cellSize;\n    }\n\n    // One triangle of the jittered mesh. Neighbours share vertices, so the figure is whole until it breaks.\n    vec4 shardPiece(vec2 p, vec2 id, float side, float t, float expand, float fall, float front) {\n        vec2 center = (id + .5) * cellSize;\n        vec2 toward = impact + (center - impact) * (1.0 + expand) + vec2(0.0, fall);\n        if (length(p - toward) > cellSize * 2.2) return vec4(0.0);\n\n        vec2 a = vertexAt(id);\n        vec2 b = vertexAt(id + vec2(1.0, 0.0));\n        vec2 c = vertexAt(id + vec2(1.0, 1.0));\n        vec2 d = vertexAt(id + vec2(0.0, 1.0));\n        vec2 v0, v1, v2;\n        if (hash(id + 9.1) > .5) { v0 = a; v1 = side < .5 ? b : c; v2 = side < .5 ? c : d; }\n        else { v0 = side < .5 ? a : b; v1 = side < .5 ? b : c; v2 = d; }\n        vec2 mid = (v0 + v1 + v2) / 3.0;\n        float seed = hash(id * 2.0 + side + 31.0);\n        float fly = max(0.0, t - .58);\n        float launch = smoothstep(.0, .06, fly);\n        vec2 landing = impact + (mid - impact) * (1.0 + expand) + vec2(0.0, fall)\n            + (vec2(hash(id + side + 5.0), hash(id - side - 2.0)) - .5) * .09 * launch;\n        float turn = (seed - .5) * 9.0 * fly;\n        vec2 local = p - landing;\n        float cs = cos(turn), sn = sin(turn);\n        vec2 q = mid + vec2(cs * local.x + sn * local.y, -sn * local.x + cs * local.y);\n\n        vec2 e0 = v1 - v0, e1 = v2 - v0, w = q - v0;\n        float det = e0.x * e1.y - e0.y * e1.x;\n        float u = (w.x * e1.y - w.y * e1.x) / det;\n        float v = (e0.x * w.y - e0.y * w.x) / det;\n        float edge = min(min(u, v), 1.0 - u - v) * sqrt(abs(det)) * .8;\n        float bias = .003 * (1.0 - launch);\n        float cover = smoothstep(-bias - pixel * .7, -bias + pixel * .7, edge);\n        if (cover <= 0.0) return vec4(0.0);\n\n        vec4 f = litPortrait(q);\n        float jag = (noise(q * vec2(9.0, 5.0)) - .5) * .14;\n        float frozen = smoothstep(-.02, .06, q.y - front + jag);\n        float tone = clamp(dot(f.rgb, vec3(.30, .59, .11)) * 1.2 + f.a * .12, 0.0, 1.0);\n        float facet = .74 + .56 * hash(id * 3.0 + side + 5.0);\n        f.rgb = mix(f.rgb, mix(deep, frost, tone) * facet * f.a, frozen * .88);\n        float line = 1.0 - smoothstep(.0008, .005, abs(edge));\n        float crackle = smoothstep(.36, .56, t) * (.25 + .75 * smoothstep(.50, .60, t));\n        f.rgb += frost * f.a * line * frozen * (.20 + .60 * crackle);\n        float glint = halo(q.x * .7 + q.y * .5 - mix(-.7, 1.2, smoothstep(.46, .62, t)), 22.0)\n            * smoothstep(.46, .50, t) * (1.0 - smoothstep(.62, .66, t));\n        f.rgb += frost * f.a * glint * frozen * .45;\n        f.rgb += frost * f.a * halo(q.y - front + jag, 34.0) * (1.0 - smoothstep(.50, .58, t)) * .55;\n        return f * cover * (1.0 - smoothstep(.78, .98, t));\n    }\n\n    vec4 flakes(vec2 p, float t, float expand, float fall) {\n        float fly = max(0.0, t - .58);\n        float power = smoothstep(.0, .05, fly) * (1.0 - smoothstep(.84, 1.0, t));\n        vec4 light = vec4(0.0);\n        for (int i = 0; i < 2; i++) {\n            float layer = float(i);\n            float density = 38.0 + layer * 17.0;\n            vec2 drift = vec2((layer - .5) * fly * .22, fall * (.45 + layer * .3));\n            vec2 id = floor((p - drift) * density);\n            float seed = hash(id + layer * 12.9);\n            vec2 center = (id + .2 + .6 * vec2(hash(id + 2.2), hash(id - 6.6))) / density + drift;\n            vec2 source = impact + (center - drift - impact) / (1.0 + expand);\n            float attached = smoothstep(.1, .6, portrait(source).a);\n            float twinkle = .45 + .55 * sin(seed * 70.0 + t * (18.0 + 8.0 * layer));\n            vec2 d = p - center;\n            float glint = hair(length(d * vec2(1.0, .5)), .0012 + seed * .0016) + halo(length(d), 170.0) * .3;\n            light = over(paint(mix(glacier, frost, seed), glint * attached * twinkle * smoothstep(.55, .9, seed) * power), light);\n        }\n        return light;\n    }\n\n    vec4 frostPatch(vec2 p, float halfWidth, float t) {\n        float grow = smoothstep(.0, .42, t);\n        float fade = 1.0 - smoothstep(.80, 1.0, t);\n        vec2 q = vec2(p.x / max(halfWidth * 1.3, .15), (p.y - .968) / .07);\n        float r = length(q);\n        float angle = atan(q.y, q.x);\n        float arms = pow(abs(sin(angle * 7.0 + 1.3)), 6.0) * .5 + pow(abs(sin(angle * 13.0)), 8.0) * .3;\n        float reach = grow * (.62 + arms + (noise(vec2(angle * 4.0, 1.7)) - .5) * .2);\n        float body = 1.0 - smoothstep(reach - .10, reach, r);\n        float sparkle = smoothstep(.72, .96, hash(floor(p * 190.0)));\n        vec4 ground = paint(glacier, body * .26 + halo(r - reach, 12.0) * .22 * grow);\n        ground = over(paint(frost, (hair(r - reach + .03, .012) * .5 + body * sparkle * .55) * grow), ground);\n        return ground * fade;\n    }\n\n    vec4 transition(vec2 p, float halfWidth, float t) {\n        float fly = max(0.0, t - .58);\n        float expand = fly * 1.6;\n        float fall = 2.1 * fly * fly;\n        float front = mix(1.16, -.14, smoothstep(.02, .52, t));\n        vec2 origin = impact + (p - vec2(0.0, fall) - impact) / (1.0 + expand);\n        vec2 base = floor(origin / cellSize);\n        vec4 pieces = vec4(0.0);\n        for (int j = -1; j <= 1; j++) {\n            for (int i = -1; i <= 1; i++) {\n                for (int s = 0; s < 2; s++) {\n                    pieces = over(shardPiece(p, base + vec2(float(i), float(j)), float(s), t, expand, fall, front), pieces);\n                }\n            }\n        }\n        return over(flakes(p, t, expand, fall), over(pieces, frostPatch(p, halfWidth, t)));\n    }\n"
}, h = "#version 300 es\n    in vec2 aPosition;\n    uniform vec2 uSize;\n    out vec2 vPoint;\n    void main() {\n        vPoint = aPosition * uSize;\n        gl_Position = vec4(aPosition * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);\n    }\n", g = class {
	texture;
	geometry = new r({
		positions: new Float32Array([
			0,
			0,
			1,
			0,
			1,
			1,
			0,
			1
		]),
		indices: new Uint32Array([
			0,
			1,
			2,
			0,
			2,
			3
		])
	});
	meshes = /* @__PURE__ */ new Map();
	getMesh(e) {
		if (!this.meshes.has(e)) {
			let t = (e) => ({
				value: new Float32Array(e),
				type: `vec${e}<f32>`
			}), r = a.from({
				gl: {
					vertex: h,
					fragment: m[e],
					name: `vn-portrait-transition-${e}`,
					preferredFragmentPrecision: "highp"
				},
				resources: {
					uPortrait: s.EMPTY.source,
					transition: {
						uSize: t(2),
						uPadding: t(2),
						uImage: t(4),
						uSample: t(4),
						uProgress: {
							value: 0,
							type: "f32"
						},
						uPortraitLight: t(2)
					}
				}
			});
			this.meshes.set(e, new n({
				geometry: this.geometry,
				shader: r
			}));
		}
		return this.meshes.get(e);
	}
	draw(e, t, n, r, a, o) {
		let { type: s, progress: c, image: l, light: u } = o.cinematic, { padX: d, padY: f, padBottom: p, scaleX: m } = o, h = this.getMesh(s), g = h.shader.resources, _ = g.transition.uniforms;
		_.uSize[0] = n + 2 * d, _.uSize[1] = r + f + p, _.uPadding[0] = d, _.uPadding[1] = f, _.uImage.set(l), _.uProgress = c, _.uPortraitLight.set(u);
		let [v, b, x, S] = l;
		t instanceof y ? (g.uPortrait = t.texture.source, _.uSample.set([
			Math.sign(m) * S / x,
			1,
			.5,
			0
		])) : (this.texture ??= i.create({
			width: n,
			height: r,
			resolution: a,
			dynamic: !0
		}), this.texture.resize(n, r, a), e.render({
			container: t.root,
			target: this.texture,
			clear: !0
		}), g.uPortrait = this.texture.source, _.uSample.set([
			S / n,
			-S / r,
			v / n,
			1 - b / r
		])), e.render({
			container: h,
			clear: !0
		});
	}
	destroy() {
		for (let e of this.meshes.values()) e.shader.destroy(), e.destroy();
		this.geometry.destroy(!0), this.texture?.destroy(!0);
	}
}, _ = () => ({
	uPlacement: {
		value: new Float32Array([
			1,
			1,
			0,
			0
		]),
		type: "vec4<f32>"
	},
	uOpacity: {
		value: 1,
		type: "f32"
	}
}), v = class {
	image;
	raster;
	source;
	rasterized = !1;
	constructor(t, n = !1) {
		this.image = t, this.raster = new OffscreenCanvas(1, 1), this.source = new e({
			resource: this.raster,
			autoGenerateMipmaps: n
		});
	}
	resize({ width: e, height: t, padX: n, padY: r, scaleX: i, scaleY: a }, o) {
		let { naturalWidth: s, naturalHeight: c } = this.image, l = Math.min(e / s, t / c), u = s * l, d = c * l, f = Math.round((n + (e - u) / 2) * i), p = Math.round((r + t - d) * a), m = Math.round((n + (e + u) / 2) * i), h = Math.round((r + t) * a), g = Math.max(1, m - f), _ = Math.max(1, h - p);
		if (!this.rasterized || this.raster.width !== g || this.raster.height !== _) {
			this.source.resize(g, _);
			let e = this.raster.getContext("2d");
			if (!e) throw Error("Portrait raster canvas unavailable");
			e.clearRect(0, 0, g, _), e.drawImage(this.image, 0, 0, g, _), this.source.update(), this.rasterized = !0;
		}
		o.set([
			f / i - n,
			p / a - r,
			g / i,
			_ / a
		]);
	}
	destroy() {
		this.source.destroy();
	}
}, y = class {
	raster;
	texture;
	rect;
	constructor(e) {
		this.raster = new v(e), this.texture = new s({ source: this.raster.source }), this.rect = /* @__PURE__ */ new Float32Array(4);
	}
	padding() {
		return [0, 0];
	}
	resize(e) {
		this.raster.resize(e, this.rect);
	}
	update({ dirty: e }) {
		return e;
	}
	destroy() {
		this.texture.destroy(), this.raster.destroy();
	}
}, b = class e {
	surface;
	renderer;
	maxBitmapEdge;
	abort;
	transitionPass;
	motionStage;
	motionSprite;
	size;
	static async create(t) {
		let n = new OffscreenCanvas(1, 1), r = n.getContext("webgl2", {
			alpha: !0,
			depth: !1,
			stencil: !0,
			antialias: !0
		});
		if (!r) throw Error("WebGL 2 unavailable for portrait effects");
		let i = new c();
		try {
			if (await i.init({
				canvas: n,
				context: r,
				antialias: !0,
				backgroundAlpha: 0,
				textureGCActive: !1
			}), r.isContextLost()) throw Error("Portrait effect context lost during setup");
			return new e(n, i, t);
		} catch (e) {
			throw i.gl ? i.destroy() : r.getExtension("WEBGL_lose_context")?.loseContext(), e;
		}
	}
	constructor(e, t, n) {
		this.surface = e, this.renderer = t;
		let { gl: r } = t;
		this.maxBitmapEdge = Math.min(4096, r.getParameter(r.MAX_RENDERBUFFER_SIZE), r.getParameter(r.MAX_TEXTURE_SIZE), ...r.getParameter(r.MAX_VIEWPORT_DIMS)), this.abort = new AbortController(), e.addEventListener("webglcontextlost", n, { signal: this.abort.signal });
	}
	draw(e, t, n, r, i, a, o) {
		let s = n + 2 * (o?.padX ?? 0), c = r + (o ? o.padY + o.padBottom : 0), l = `${s},${c},${i}`;
		this.size !== l && (this.renderer.resize(s, c, i), this.size = l);
		let u = o, d = o?.cinematic;
		d && o && (o = {
			...o,
			padX: 0,
			padY: 0,
			padBottom: 0
		});
		let f = e instanceof y;
		if (!f && e.uniforms) {
			let t = e.uniforms;
			if (t.uSurface.set([n, r]), o) {
				let { x: e, y: i, scaleX: a, scaleY: l, alpha: u, padX: f, padY: p, pivotX: m, pivotY: h } = o, g = f + m + e + (n / 2 - m) * a, _ = p + h + i + (r / 2 - h) * l, v = d ? n : s, y = d ? r : c;
				t.uPlacement.set([
					a * n / v,
					l * r / y,
					2 * g / v - 1,
					1 - 2 * _ / y
				]), t.uOpacity = u;
			} else t.uPlacement.set([
				1,
				1,
				0,
				0
			]), t.uOpacity = 1;
		}
		if (d) this.transitionPass ??= new g(), this.transitionPass.draw(this.renderer, e, n, r, i, u);
		else {
			let t = f ? this.plainFrame(e, o) : e.root;
			this.renderer.render({
				container: t,
				clear: !0
			});
		}
		let p = this.renderer.gl;
		if (p.isContextLost() || a && p.getError() !== p.NO_ERROR) throw Error("Pixi could not render the portrait effect");
		let m = this.surface.transferToImageBitmap();
		try {
			t.transferFromImageBitmap(m);
		} finally {
			m.close();
		}
	}
	clearTransition() {
		this.transitionPass?.destroy(), this.transitionPass = null;
	}
	plainFrame(e, n) {
		this.motionStage || (this.motionStage = new t(), this.motionSprite = new o(), this.motionStage.addChild(this.motionSprite));
		let r = this.motionSprite, [i, a, s, c] = e.rect;
		r.texture = e.texture;
		let { x: l, y: u, scaleX: d, scaleY: f, alpha: p, padX: m, padY: h, pivotX: g, pivotY: _ } = n;
		return r.position.set(m + g + l + (i - g) * d, h + _ + u + (a - _) * f), r.scale.set(d * s / r.texture.width, f * c / r.texture.height), r.alpha = p, this.motionStage;
	}
	destroy() {
		this.abort.abort(), this.clearTransition(), this.motionStage?.destroy({ children: !0 }), this.renderer.destroy();
	}
};
export { _ as i, b as n, v as r, y as t };
