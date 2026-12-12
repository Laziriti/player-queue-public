const TAU = Math.PI * 2;
const DEG = Math.PI / 180;

function flutter({ distance, cycles, span, brake, tilt, edge }, u, p, view, out) {
    const rate = TAU * cycles * (0.75 + p.ph2 * 0.5);
    const start = TAU * p.ph;
    const angle = start + rate * u;
    const swing = Math.sin(angle);
    const face = Math.cos(angle);
    out.x = span * (swing - Math.sin(start));
    // Integrate the vertical speed so each turn naturally slows face-on and falls faster edge-on.
    out.y = distance * view.vh * (u - brake * (Math.sin(2 * angle) - Math.sin(2 * start)) / (2 * rate));
    out.rotation = tilt * DEG * swing;
    out.width = edge + (1 - edge) * face * face;
}

function updraft({ height, range, lift, current }, u, p, view, out) {
    const rate = 1.6;
    const now = rate * view.t + p.left * 0.12;
    const start = now - rate * u * (view.override || p.duration);
    // Nearby embers ride the same moving column of air, with displacement measured from birth.
    out.x = current * (Math.cos(start) - Math.cos(now));
    const rise = (height + range * p.ph2) * (u + lift * u * (1 - u));
    out.y = -view.vh * rise + current * 0.35 * (Math.sin(start) - Math.sin(now));
}

function firefly(_, u, p, _view, out) {
    const itinerary = u * (3 + p.ph2 * 1.5) + p.ph2;
    const leg = Math.floor(itinerary);
    const progress = itinerary - leg;
    const t = Math.min(1, progress / 0.75);
    const travel = t * t * (3 - 2 * t);
    const arch = 4 * travel * (1 - travel);
    // The next leg starts at the previous destination. Both ends ease into a hover.
    const angle = TAU * p.ph + leg * 2.4;
    const x0 = Math.cos(angle), x1 = Math.cos(angle + 2.4);
    const y0 = Math.sin(angle * 1.17), y1 = Math.sin((angle + 2.4) * 1.17);
    out.x = (38 + Math.abs(p.drift) * 0.64) * (x0 + (x1 - x0) * travel - (y1 - y0) * arch * 0.26);
    out.y = (24 + Math.abs(p.driftY) * 0.64) * (y0 + (y1 - y0) * travel + (x1 - x0) * arch * 0.26);
    const flash = Math.max(0, 1 - Math.abs(progress - 0.84) / 0.15);
    out.opacity = 0.37 + 0.63 * flash * flash;
}

// A fish follows a straight course with a sideways meander. The heading is the path tangent: the top view turns the whole fish,
// the side view only tilts it and mirrors it when it swims left. One tail beat per body length keeps the stroke matched to the speed.
function swim({ side, amp, cycles }, u, p, view, out) {
    const dx = p.drift ?? 0, dy = p.driftY ?? 0;
    const length = Math.hypot(dx, dy) || 1;
    const nx = -dy / length, ny = dx / length;
    const phase = TAU * (cycles * u + p.ph);
    const wander = amp * (0.8 + 0.4 * p.ph2);
    const offset = wander * Math.sin(phase);
    const slope = wander * TAU * cycles * Math.cos(phase);
    out.x = dx * u + nx * offset;
    out.y = dy * u + ny * offset;
    const vx = dx + nx * slope, vy = dy + ny * slope;

    // The tail beats in step with the speed
    const beat = Math.min(3, Math.max(0.7, length / (view.override || p.duration) / (p.w * 0.9)));
    const stroke = view.t * beat + p.ph;
    out.frame = stroke;
    if (side) {
        out.rotation = Math.max(-0.45, Math.min(0.45, Math.atan2(dx < 0 ? -vy : vy, Math.abs(vx)))) + 0.03 * Math.sin(TAU * stroke);
        out.width = dx < 0 ? -1 : 1;
    } else {
        out.rotation = Math.atan2(vy, vx) + 0.09 * Math.sin(TAU * stroke);
    }
}

// Insects fly in legs between points around their spawn position. A swarm (midges) never stops: it wanders on overlapping sine loops.
// Mosquitoes glide and hover; flies hover, then dash to the next point. The heading follows the leg, so a sharp turn is a new leg.
const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

function insectPoint(k, p, rx, ry) {
    const a = TAU * hash(k * 1.7 + p.ph * 91);
    const r = 0.35 + 0.65 * hash(k * 3.1 + p.ph2 * 57);
    return [rx * r * Math.cos(a), ry * r * Math.sin(a)];
}

function insect({ side, swarm, legs, move, rx, ry, rate }, u, p, view, out) {
    let dx, dy, heading;
    if (swarm) {
        const t = view.t * (0.8 + 0.4 * p.ph2) + p.ph * 40;
        out.x = rx * (Math.sin(t * 1.3) + 0.55 * Math.sin(t * 2.9 + 1.7));
        out.y = ry * (Math.sin(t * 1.9 + 0.6) + 0.55 * Math.sin(t * 3.7));
        dx = rx * (1.3 * Math.cos(t * 1.3) + 1.6 * Math.cos(t * 2.9 + 1.7));
        dy = ry * (1.9 * Math.cos(t * 1.9 + 0.6) + 2 * Math.cos(t * 3.7));
        heading = Math.atan2(dy, dx);
    } else {
        const itinerary = u * legs + p.ph2 * 3;
        const leg = Math.floor(itinerary);
        const progress = itinerary - leg;
        const f = Math.min(1, progress / move);
        const travel = f * f * (3 - 2 * f);
        const [x0, y0] = insectPoint(leg, p, rx, ry);
        const [x1, y1] = insectPoint(leg + 1, p, rx, ry);
        out.x = x0 + (x1 - x0) * travel;
        out.y = y0 + (y1 - y0) * travel;
        // Turn toward the new leg in the first part of the move; hover facing the destination
        const next = Math.atan2(y1 - y0, x1 - x0);
        const [px, py] = insectPoint(leg - 1, p, rx, ry);
        const before = Math.atan2(y0 - py, x0 - px);
        const turn = Math.min(1, progress / Math.max(0.05, move * 0.35));
        const delta = Math.atan2(Math.sin(next - before), Math.cos(next - before));
        heading = before + delta * turn;
        dx = Math.cos(heading);
        dy = Math.sin(heading);
    }
    out.frame = view.t * rate + p.ph;
    if (side) {
        out.rotation = Math.max(-0.5, Math.min(0.5, Math.atan2(dx < 0 ? -dy : dy, Math.abs(dx)))) * 0.6;
        out.width = Math.cos(heading) < 0 ? -1 : 1;
    } else {
        out.rotation = heading;
    }
}

// Weapons point their tip along the heading and may turn about their long axis (out.frame picks the roll frame of weapon-sprites.js).
// `angle` (degrees, clockwise on the screen) turns the mode's own heading: fall points down, volley right, hover up.
// fall and volley are streams: the path is centred on the spawn point and `reach` times the scene diagonal long, so every angle crosses the scene.
// fall wobbles like a pendulum; volley arches by `arc` vh. hover floats on slow sine loops around the spawn point with the tips fanned about the heading.
// With `tumble` (turns per second) the weapon instead turns end over end in the screen plane about its centre, in a direction and at a pace of its own.
function weapon({ mode, spin, tumble, angle, reach, arc }, u, p, view, out) {
    out.frame = spin ? view.t * spin * (0.7 + 0.6 * p.ph2) + p.ph : 0;
    const turn = angle * DEG;
    const tumbling = tumble ? TAU * (view.t * tumble * (0.75 + 0.5 * hash(p.ph * 91)) * (hash(p.ph2 * 57) < 0.5 ? -1 : 1) + p.ph2) : 0;
    if (mode === 'hover') {
        const t = view.t * 0.55 + p.ph * 40;
        out.x = 30 * Math.sin(t * 0.37) + 12 * Math.sin(t * 0.91 + 1.3);
        out.y = 22 * Math.sin(t * 0.29 + 0.8) + 9 * Math.sin(t * 1.13);
        out.rotation = tumble ? tumbling : turn - Math.PI / 2 + (p.ph2 - 0.5) * 1.5 + 0.1 * Math.sin(t * 0.6);
        return;
    }
    const heading = turn + (mode === 'fall' ? Math.PI / 2 : 0) + (p.ph2 - 0.5) * (mode === 'fall' ? 0.3 : 0.12);
    const length = reach * Math.hypot(view.W, view.H);
    const dx = Math.cos(heading), dy = Math.sin(heading);
    const lift = arc * view.vh * 4 * u * (1 - u);
    out.x = length * (u - 0.5) * dx + lift * dy;
    out.y = length * (u - 0.5) * dy - lift * dx;
    if (tumble) {
        out.rotation = tumbling;
        return;
    }
    const slope = arc * view.vh * 4 * (1 - 2 * u);
    out.rotation = Math.atan2(length * dy - slope * dx, length * dx + slope * dy)
        + (mode === 'fall' ? 0.14 * Math.sin(TAU * (u * 2.3 + p.ph)) : 0);
}

function bubble({ wobble }, u, p, _view, out) {
    const size = Math.min(1, p.w / 14);
    const angle = TAU * ((3 + 2 * p.ph2) * u + p.ph);
    out.x = wobble * size * size * Math.min(1, u * 5) * Math.sin(angle);
}

function balloon({ span, cycles, tilt }, u, p, _view, out) {
    const start = TAU * p.ph;
    const angle = start + TAU * cycles * (0.85 + 0.3 * p.ph2) * u;
    out.x = span * (Math.sin(angle) - Math.sin(start));
    out.rotation = tilt * DEG * Math.cos(angle);
}

function sandGust({ shift, lift }, u, p, view, out) {
    // Two fronts accelerate and cross at different heights. Their crests drift in and out of alignment.
    const t = view.t;
    const phase = TAU * (t / 3.71 - u * 0.62 + p.top * 0.013) + 1.25 * Math.sin(t * 0.51 + p.top * 0.019);
    const crossing = TAU * (t / 5.89 - u * 0.73 - p.top * 0.011) + 0.9 * Math.sin(t * 0.67 - p.top * 0.024);
    const wave = 0.68 * Math.cos(phase) + 0.32 * Math.cos(crossing);
    const crest = (0.5 + 0.5 * wave) ** 4;
    const envelope = Math.sin(Math.PI * u);
    out.x = shift * view.vw * envelope * (0.68 * Math.sin(phase) + 0.32 * Math.sin(crossing));

    // Grains near the top and bottom stay visible even as the wave lifts or drops them.
    const liftPx = lift * view.vh;
    const margin = Math.min(p.top, 100 - p.top) * view.H / 100;
    const edge = Math.min(1, margin / (Math.abs(p.driftY) + liftPx));
    out.y = edge * (u * p.driftY + liftPx * envelope * wave);
    out.width = 1 + 0.8 * crest;
    out.opacity = 0.73 + 0.65 * crest;
}

function ash(_, u, p, view, out) {
    const turn = TAU * (p.ph + u * (0.8 + p.ph2 * 2.2));
    const swing = Math.sin(turn);
    const direction = p.ph < 0.5 ? -1 : 1;
    out.x = (13 + 20 * p.ph2) * (swing - Math.sin(TAU * p.ph));
    out.y = view.vh * (110 * u + 2.1 * Math.sin(Math.PI * u) * Math.cos(turn));
    out.rotation = TAU * p.ph + DEG * (direction * (80 + 440 * p.ph2) * u + (27 + 45 * p.ph2) * swing);
    out.width = 0.62 + 0.38 * Math.cos(turn + p.ph2) ** 2;
}

function spore(_, u, p, _view, out) {
    const turn = TAU * (p.ph + u * (1.2 + p.ph2));
    out.frame = p.ph2 + u * (4 + p.ph * 2);
    // The capsule contracts at half a beat and surges upward, then coasts.
    const beat = TAU * out.frame;
    out.x = (u - 0.5) * p.drift + 32 * Math.sin(turn) - p.w / 2;
    out.y = (0.5 - u) * p.driftY + 5 * Math.sin(beat) + 10 * Math.cos(turn) - p.h / 2;
    out.rotation = 0.55 * Math.cos(turn) + 0.13 * Math.sin(beat) + p.drift / 240;
}

function card({ turns, sway }, u, p, _view, out) {
    const roll = TAU * (p.ph2 + u * turns * (0.75 + 0.5 * p.ph));
    const face = Math.cos(roll);
    out.width = Math.max(0.035, Math.abs(face));
    out.frame = face < 0 ? 0.5 : 0;
    out.rotation = sway * Math.sin(roll);
    out.opacity = 0.8 + 0.2 * out.width;
}

function meteor({ angle, reach, sweep }, u, p, view, out) {
    const age = Math.min(1, u / (0.32 + 0.13 * p.ph));
    const middleHeading = angle + (p.ph2 - 0.5) * 0.43;
    const distance = reach * Math.hypot(view.W, view.H) * (0.84 + 0.32 * p.ph);
    const lengths = distance / (p.w * view.scale);
    const direction = p.ph2 < 0.5 ? -1 : 1;
    const turn = direction * Math.min(sweep * (0.66 + 0.68 * p.ph), 0.72 * lengths);
    const radius = distance / turn;
    // The head accelerates along the arc. The shader traces the same arc back to earlier emission times.
    const travelled = age * (0.78 + 0.22 * age);
    const heading = middleHeading + turn * (travelled - 0.5);
    out.x = radius * (Math.sin(heading) - Math.sin(middleHeading)) - p.w / 2;
    out.y = radius * (Math.cos(middleHeading) - Math.cos(heading)) - p.h / 2;
    out.rotation = heading;
    out.frame = age;
    out.curvature = turn / lengths;
    out.pathLength = lengths;
    const fade = Math.min(1, age / 0.07, (1 - age) / 0.16);
    out.opacity = fade * fade * (3 - 2 * fade);
}

export const PARTICLE_MOTIONS = { flutter, updraft, firefly, swim, insect, weapon, bubble, balloon, sandGust, ash, spore, card, meteor };
