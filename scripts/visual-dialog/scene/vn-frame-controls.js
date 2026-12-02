import { FRAME_GROUPS, FRAME_TOGGLES, normalizeFrameSettings } from './vn-frame-settings.js';

const loc = key => game.i18n.localize(key);
const label = key => loc(`vn.frame.${key}`);

export function renderFrameControls(state) {
    const frame = normalizeFrameSettings(state?.frame);
    const group = (name, controls) => `<fieldset class="vn-frame-group" data-frame-group="${name}"><legend>${label(name)}</legend>${controls}</fieldset>`;
    const toggle = (key, text) => `<label class="vn-frame-toggle">
        <input type="checkbox" data-frame-toggle="${key}"${state?.[key] === false ? '' : ' checked'}>
        <span>${loc(text)}</span></label>`;
    const renderGroup = name => {
        const inputs = Object.entries(FRAME_GROUPS[name]).map(([key, { min, max, choices, color, unit = '' }]) => {
            const value = frame[key];
            const attrs = `data-frame-control="${key}"`;
            const input = choices ? `<select ${attrs}>${choices.map(choice =>
                `<option value="${choice}"${choice === value ? ' selected' : ''}>${label(choice)}</option>`).join('')}</select>`
                : color ? `<input ${attrs} type="color" value="${value}">`
                : `<span class="vn-frame-range"><input ${attrs} type="range" min="${min}" max="${max}" value="${value}">
                    <output data-unit="${unit}">${value}${unit}</output></span>`;
            return `<label class="vn-frame-control"><span>${label(key)}</span>${input}</label>`;
        }).join('');
        const toggles = name === 'focus' ? Object.entries(FRAME_TOGGLES).map(([key, text]) => toggle(key, text)).join('') : '';
        const reset = name === 'framing' ? `<div class="vn-frame-actions"><button type="button" class="vn-framing-reset">${label('resetFraming')}</button></div>` : '';
        return group(name, inputs + toggles + reset);
    };
    const controls = [['color', 'focus'], ['framing', 'camera']].map(column =>
        `<div class="vn-frame-column">${column.map(renderGroup).join('')}</div>`).join('');
    return `<div class="vn-frame-form">${controls}<div class="vn-frame-actions">
        <button type="button" class="vn-frame-reset">${label('reset')}</button>
        </div></div>`;
}

export function updateFrameRange(input) {
    const output = input.nextElementSibling;
    if (output?.tagName === 'OUTPUT') output.value = input.value + output.dataset.unit;
}

function frameControlValue(input) {
    return input.type === 'range' ? input.valueAsNumber : input.value;
}

export function frameControlPatch(input) {
    const { frameControl: key } = input.dataset;
    const patch = { [key]: frameControlValue(input) };
    if (key === 'tintColor') {
        const strength = input.closest('[data-frame-group="color"]').querySelector('[data-frame-control="tintStrength"]');
        if (strength.valueAsNumber === 0) strength.value = 50;
        updateFrameRange(strength);
        patch.tintStrength = strength.valueAsNumber;
    }
    return patch;
}

export function applyFrameControls(root, state) {
    if (!root) return;
    const frame = normalizeFrameSettings(state.frame);
    for (const input of root.querySelectorAll('[data-frame-control]')) {
        input.value = frame[input.dataset.frameControl];
        updateFrameRange(input);
    }
    for (const input of root.querySelectorAll('[data-frame-toggle]')) input.checked = state[input.dataset.frameToggle] !== false;
}

export function readFrameControls(root) {
    return {
        frame: normalizeFrameSettings(Object.fromEntries(Array.from(root.querySelectorAll('[data-frame-control]'),
            input => [input.dataset.frameControl, frameControlValue(input)]))),
        ...Object.fromEntries(Array.from(root.querySelectorAll('[data-frame-toggle]'), input => [input.dataset.frameToggle, input.checked])),
    };
}
