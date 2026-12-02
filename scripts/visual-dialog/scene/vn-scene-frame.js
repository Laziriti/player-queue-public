import { FRAME_DEFAULTS } from './vn-frame-settings.js';
import { sceneTintFilter } from '../visual-effects/vn-tint-filter.js';
import { colorCorrectionFilters, temperatureSlopes } from '../visual-effects/vn-color-correction.js';

const currentFrames = new WeakMap();

export function currentSceneFrame(overlay) { return currentFrames.get(overlay) ?? FRAME_DEFAULTS; }

export function frameGrade(frame, temperatureFilter = '') {
    const { tintColor, tintStrength, blur } = frame;
    const filters = colorCorrectionFilters(frame, temperatureFilter);
    if (tintStrength) filters.push(sceneTintFilter(tintColor, tintStrength));
    if (blur) filters.push(`blur(${blur}px)`);
    return filters.join(' ') || 'none';
}

export function renderFrameLayers() {
    return `<div class="vn-frame-media" aria-hidden="true"><div class="vn-bg-layer"></div></div>
        <div class="vn-frame-bars" aria-hidden="true"></div>
        <svg class="vn-frame-filters" width="0" height="0" aria-hidden="true">
            <filter id="vn-frame-temperature" color-interpolation-filters="sRGB">
                <feComponentTransfer><feFuncR type="linear"/><feFuncB type="linear"/></feComponentTransfer>
            </filter>
        </svg>`;
}

export function applySceneFrame(overlay, frame = FRAME_DEFAULTS) {
    if (!overlay) return;
    currentFrames.set(overlay, frame);
    const { temperature, fit, scale, x, y, matte, bars, shake } = frame;
    const style = overlay.style;
    if (temperature) {
        const [red, blue] = temperatureSlopes(temperature);
        overlay.querySelector('feFuncR')?.setAttribute('slope', red);
        overlay.querySelector('feFuncB')?.setAttribute('slope', blue);
    }
    const grade = frameGrade(frame, temperature ? 'url(#vn-frame-temperature)' : '');
    style.setProperty('--vn-frame-grade', grade);
    style.setProperty('--vn-frame-scale', scale === 100 ? 'none' : scale / 100);
    style.setProperty('--vn-frame-x', `${x}%`);
    style.setProperty('--vn-frame-y', `${y}%`);
    style.setProperty('--vn-frame-matte', matte);
    style.setProperty('--vn-frame-bars', `${bars}vh`);
    const shakeDistance = shake * 0.065 + 47.5 * (shake / 100) ** 2.5;
    style.setProperty('--vn-frame-shake', `${shakeDistance}px`);
    style.setProperty('--vn-frame-overscan', `${Math.max(15, Math.ceil(shakeDistance) + 3)}px`);
    overlay.classList.toggle('vn-frame-rumble', shake > 0);
    overlay.classList.toggle('vn-frame-offset', x !== 0 || y !== 0);
    overlay.toggleAttribute('data-frame-contain', fit === 'contain');
}

export function shakeSceneFrame(overlay) {
    if (!overlay || matchMedia('(prefers-reduced-motion: reduce)').matches
        || overlay.matches('.vn-lite, .minimized, .vn-closing')) return;
    const previous = overlay.getAnimations().find(animation => animation.id === 'vn-frame-impact');
    previous?.cancel();
    overlay.classList.add('vn-frame-impact');
    const impact = overlay.animate([
        { '--vn-impact-x': '0px', '--vn-impact-y': '0px' },
        { '--vn-impact-x': '-10px', '--vn-impact-y': '6px', offset: 0.12 },
        { '--vn-impact-x': '8px', '--vn-impact-y': '-4px', offset: 0.26 },
        { '--vn-impact-x': '-5px', '--vn-impact-y': '-2px', offset: 0.43 },
        { '--vn-impact-x': '4px', '--vn-impact-y': '2px', offset: 0.6 },
        { '--vn-impact-x': '0px', '--vn-impact-y': '0px' },
    ], 450);
    impact.id = 'vn-frame-impact';
    impact.onfinish = () => overlay.classList.remove('vn-frame-impact');
}
