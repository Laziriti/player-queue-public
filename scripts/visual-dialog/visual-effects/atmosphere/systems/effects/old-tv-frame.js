// Optional cabinet around the old_tv screen. Margins are fractions of the overlay height.
// `shape` is the exponent of the glass outline |x|^n + |y|^n = 1 (2 is an ellipse, large values a sharp rectangle);
// `ring` is the dark tube mask around the glass.
const CABINETS = {
    none: { shape: 6, ring: 0 },
    wood: { top: 0.06, bottom: 0.07, left: 0.06, right: 0.25, ring: 0.026, shape: 4.5 },
    plastic: { top: 0.05, bottom: 0.15, left: 0.06, right: 0.06, ring: 0.034, shape: 4 }
};

const round = value => Math.round(value * 10) / 10;

export function tvFrameType(settings, fallback = 'none') {
    const type = settings?.oldTvFrame;
    return type !== 'none' && Object.hasOwn(CABINETS, type) ? type : fallback;
}

// The screen rectangle in overlay pixels. The shader and the drawn cabinet both use it.
export function tvGeometry(type, width, height, aspect = width / height) {
    const cabinet = CABINETS[type] ?? CABINETS.none;
    if (!cabinet.ring) return { x: 0, y: 0, w: width, h: height, ring: 0, shape: cabinet.shape };
    const ring = cabinet.ring * height;
    const availableWidth = Math.max(1, width - (cabinet.left + cabinet.right) * height - 2 * ring);
    const availableHeight = Math.max(1, height * (1 - cabinet.top - cabinet.bottom) - 2 * ring);
    const w = Math.min(availableWidth, availableHeight * aspect);
    const h = w / aspect;
    return {
        x: cabinet.left * height + ring + (availableWidth - w) / 2,
        y: cabinet.top * height + ring + (availableHeight - h) / 2,
        w, h, ring, shape: cabinet.shape
    };
}

const inflate = ({ x, y, w, h, shape }, d) => ({ x: x - d, y: y - d, w: w + 2 * d, h: h + 2 * d, shape });

// The glass outline: a superellipse inscribed in the screen box. Its sides bow outward and its corners are round.
function glassPath({ x, y, w, h, shape }) {
    const power = 2 / shape;
    return Array.from({ length: 160 }, (_, i) => {
        const angle = i / 160 * Math.PI * 2, cos = Math.cos(angle), sin = Math.sin(angle);
        const px = x + w / 2 + Math.sign(cos) * Math.abs(cos) ** power * w / 2;
        const py = y + h / 2 + Math.sign(sin) * Math.abs(sin) ** power * h / 2;
        return `${i ? 'L' : 'M'}${round(px)} ${round(py)}`;
    }).join('') + 'Z';
}

// The dark ring that frames the glass: the outline grown by `ring` with the glass cut out.
const maskRing = screen => glassPath(inflate(screen, screen.ring)) + glassPath(screen);

const bodyClip = (width, height, screen) => `<clipPath id="vnTvBody"><path clip-rule="evenodd" d="M0 0H${width}V${height}H0Z${glassPath(inflate(screen, screen.ring))}"/></clipPath>`;

function knob(cx, cy, radius, angle) {
    const ticks = Array.from({ length: 9 }, (_, i) => {
        const a = (-135 + i * 33.75) * Math.PI / 180;
        return `<circle cx="${round(cx + Math.sin(a) * radius * 1.3)}" cy="${round(cy - Math.cos(a) * radius * 1.3)}" r="${round(radius * 0.06)}" fill="#e8d9b0" opacity=".7"/>`;
    }).join('');
    const a = angle * Math.PI / 180;
    return `${ticks}
        <circle cx="${round(cx + radius * 0.08)}" cy="${round(cy + radius * 0.14)}" r="${round(radius * 1.04)}" fill="#000" opacity=".45"/>
        <circle cx="${round(cx)}" cy="${round(cy)}" r="${round(radius)}" fill="url(#vnTvKnob)"/>
        <circle cx="${round(cx)}" cy="${round(cy)}" r="${round(radius * 0.86)}" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="${round(radius * 0.18)}" stroke-dasharray="1.6 2.2"/>
        <circle cx="${round(cx)}" cy="${round(cy)}" r="${round(radius * 0.62)}" fill="url(#vnTvKnobTop)"/>
        <line x1="${round(cx)}" y1="${round(cy)}" x2="${round(cx + Math.sin(a) * radius * 0.55)}" y2="${round(cy - Math.cos(a) * radius * 0.55)}" stroke="#1b1409" stroke-width="${round(Math.max(1.5, radius * 0.1))}" stroke-linecap="round"/>`;
}

const sharedDefs = `
    <filter id="vnTvBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
    <filter id="vnTvGlow" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="3"/></filter>
    <radialGradient id="vnTvKnob" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f0e8d6"/><stop offset=".6" stop-color="#8c8470"/><stop offset="1" stop-color="#4b4637"/></radialGradient>
    <radialGradient id="vnTvKnobTop" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#d7cfbb"/><stop offset="1" stop-color="#6d6652"/></radialGradient>`;

function woodSvg(width, height, screen) {
    const unit = height;
    const panelX = screen.x + screen.w + screen.ring + 0.04 * unit;
    const panelWidth = width - panelX - 0.04 * unit;
    let panel = '';
    if (panelWidth > 0.12 * unit) {
        const grille = { x: panelX, y: screen.y, w: panelWidth, h: screen.h * 0.5 };
        const radius = Math.min(0.05 * unit, panelWidth * 0.22);
        const cx = panelX + panelWidth / 2;
        panel = `
            <rect x="${round(grille.x)}" y="${round(grille.y)}" width="${round(grille.w)}" height="${round(grille.h)}" rx="${round(0.015 * unit)}" fill="url(#vnTvCloth)" stroke="#2a190b" stroke-width="${round(0.008 * unit)}"/>
            <rect x="${round(grille.x)}" y="${round(grille.y)}" width="${round(grille.w)}" height="${round(grille.h)}" rx="${round(0.015 * unit)}" fill="url(#vnTvGrilleShade)"/>
            ${knob(cx, screen.y + screen.h * 0.7, radius, -40)}
            ${knob(cx, screen.y + screen.h * 0.7 + radius * 2.9, radius, 55)}`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
        <defs>
            ${bodyClip(width, height, screen)}${sharedDefs}
            <linearGradient id="vnTvWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#94603a"/><stop offset=".5" stop-color="#744626"/><stop offset="1" stop-color="#52311a"/></linearGradient>
            <linearGradient id="vnTvSheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
            <linearGradient id="vnTvMask" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050505"/><stop offset="1" stop-color="#1c1a18"/></linearGradient>
            <linearGradient id="vnTvGrilleShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset=".25" stop-color="#000" stop-opacity="0"/></linearGradient>
            <filter id="vnTvGrain" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency="0.004 0.18" numOctaves="3" seed="7"/>
                <feColorMatrix values="0 0 0 0 0.15  0 0 0 0 0.07  0 0 0 0 0.02  1.8 0 0 0 -0.6"/>
            </filter>
            <pattern id="vnTvCloth" width="5" height="5" patternUnits="userSpaceOnUse">
                <rect width="5" height="5" fill="#b89a5c"/><rect width="5" height="1.5" fill="#6d5430"/><rect width="1.5" height="5" fill="#000" opacity=".25"/>
            </pattern>
        </defs>
        <g clip-path="url(#vnTvBody)">
            <rect width="${width}" height="${height}" fill="url(#vnTvWood)"/>
            <rect width="${width}" height="${height}" filter="url(#vnTvGrain)" opacity=".55"/>
            <rect width="${width}" height="${height}" fill="url(#vnTvSheen)"/>
            <path d="${glassPath(inflate(screen, screen.ring))}" fill="none" stroke="#000" stroke-opacity=".75" stroke-width="${round(0.05 * unit)}" filter="url(#vnTvBlur)"/>
        </g>
        <path d="${glassPath(inflate(screen, screen.ring + 0.006 * unit))}" fill="none" stroke="#d2a859" stroke-width="${round(0.006 * unit)}"/>
        <path d="${maskRing(screen)}" fill-rule="evenodd" fill="url(#vnTvMask)"/>
        <path d="${glassPath(screen)}" fill="none" stroke="#000" stroke-opacity=".6" stroke-width="${round(0.006 * unit)}"/>
        <rect x="1" y="1" width="${width - 2}" height="${height - 2}" fill="none" stroke="rgba(255,230,190,.18)" stroke-width="2"/>
        ${panel}
    </svg>`;
}

function plasticSvg(width, height, screen) {
    const unit = height;
    const stripTop = screen.y + screen.h + screen.ring + 0.022 * unit;
    const stripHeight = height - stripTop - 0.03 * unit;
    let strip = '';
    if (stripHeight > 0.05 * unit) {
        const cy = stripTop + stripHeight / 2;
        const buttonHeight = stripHeight * 0.42;
        const buttonWidth = Math.min(0.05 * unit, screen.w * 0.035);
        const buttons = Array.from({ length: 6 }, (_, i) => {
            const x = screen.x + screen.w * 0.12 + i * buttonWidth * 1.3;
            return `<rect x="${round(x)}" y="${round(cy - buttonHeight / 2)}" width="${round(buttonWidth)}" height="${round(buttonHeight)}" rx="2" fill="#e6e0cf" stroke="rgba(0,0,0,.4)"/>
                <rect x="${round(x)}" y="${round(cy + buttonHeight / 2 - buttonHeight * 0.18)}" width="${round(buttonWidth)}" height="${round(buttonHeight * 0.18)}" rx="2" fill="#000" opacity=".22"/>`;
        }).join('');
        const slotsLeft = screen.x + screen.w * 0.56;
        const slots = Array.from({ length: Math.floor(screen.w * 0.2 / (0.02 * unit)) }, (_, i) =>
            `<rect x="${round(slotsLeft + i * 0.02 * unit)}" y="${round(cy - stripHeight * 0.3)}" width="${round(0.006 * unit)}" height="${round(stripHeight * 0.6)}" rx="1" fill="#2c2a25" opacity=".8"/>`).join('');
        const radius = stripHeight * 0.34;
        strip = `
            <rect x="${round(screen.x)}" y="${round(stripTop)}" width="${round(screen.w)}" height="${round(stripHeight)}" rx="${round(0.012 * unit)}" fill="rgba(0,0,0,.12)" stroke="rgba(255,255,255,.35)" stroke-width="${round(0.003 * unit)}"/>
            <circle cx="${round(screen.x + screen.w * 0.05)}" cy="${round(cy)}" r="${round(stripHeight * 0.28)}" fill="#3c3a36" stroke="rgba(255,255,255,.3)"/>
            <circle cx="${round(screen.x + screen.w * 0.05)}" cy="${round(cy - stripHeight * 0.4)}" r="${round(stripHeight * 0.1)}" fill="#ff5a44" filter="url(#vnTvGlow)"/>
            <circle cx="${round(screen.x + screen.w * 0.05)}" cy="${round(cy - stripHeight * 0.4)}" r="${round(stripHeight * 0.07)}" fill="#ff8c78"/>
            ${buttons}${slots}
            ${knob(screen.x + screen.w - 0.05 * unit, cy, radius, 35)}
            ${knob(screen.x + screen.w - 0.15 * unit, cy, radius, -50)}`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
        <defs>
            ${bodyClip(width, height, screen)}${sharedDefs}
            <linearGradient id="vnTvMask" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0a0a"/><stop offset="1" stop-color="#242321"/></linearGradient>
            <linearGradient id="vnTvPlastic" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfc8b4"/><stop offset="1" stop-color="#a8a08b"/></linearGradient>
            <linearGradient id="vnTvSheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
            <filter id="vnTvSpeckle" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4"/>
                <feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.18  0 0 0 0 0.12  1.4 0 0 0 -0.5"/>
            </filter>
        </defs>
        <g clip-path="url(#vnTvBody)">
            <rect width="${width}" height="${height}" fill="url(#vnTvPlastic)"/>
            <rect width="${width}" height="${height}" filter="url(#vnTvSpeckle)" opacity=".5"/>
            <rect width="${width}" height="${height}" fill="url(#vnTvSheen)"/>
            <path d="${glassPath(inflate(screen, screen.ring))}" fill="none" stroke="#000" stroke-opacity=".6" stroke-width="${round(0.05 * unit)}" filter="url(#vnTvBlur)"/>
        </g>
        <path d="${glassPath(inflate(screen, screen.ring + 0.016 * unit))}" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="${round(0.003 * unit)}"/>
        <path d="${glassPath(inflate(screen, screen.ring + 0.006 * unit))}" fill="none" stroke="#ece6d6" stroke-opacity=".6" stroke-width="${round(0.004 * unit)}"/>
        <path d="${maskRing(screen)}" fill-rule="evenodd" fill="url(#vnTvMask)"/>
        <path d="${glassPath(screen)}" fill="none" stroke="#000" stroke-opacity=".6" stroke-width="${round(0.006 * unit)}"/>
        ${strip}
    </svg>`;
}

const DRAWINGS = { wood: woodSvg, plastic: plasticSvg };

export class OldTvFrame {
    #element = document.createElement('div');
    #observer = new ResizeObserver(() => this.#draw());
    #type = 'none';

    constructor(overlay) {
        this.overlay = overlay;
        this.#element.className = 'vn-tv-frame';
        this.#element.setAttribute('aria-hidden', 'true');
    }

    setType(type) {
        if (type === this.#type) return;
        this.#type = type;
        this.overlay.classList.remove('vn-tv-wood', 'vn-tv-plastic');
        this.#observer.disconnect();
        if (!DRAWINGS[type]) {
            this.#element.remove();
            return;
        }
        this.overlay.classList.add(`vn-tv-${type}`);
        this.overlay.append(this.#element);
        this.#observer.observe(this.overlay);
        this.#draw();
    }

    #draw() {
        const width = this.overlay.clientWidth, height = this.overlay.clientHeight;
        if (!width || !height || !DRAWINGS[this.#type]) return;
        this.#element.innerHTML = DRAWINGS[this.#type](width, height, tvGeometry(this.#type, width, height));
    }

    destroy() {
        this.setType('none');
    }
}
