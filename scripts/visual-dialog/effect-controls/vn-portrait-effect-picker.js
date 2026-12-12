import { CHAR_FX_GROUPS, CHAR_FX_ICONS, CHAR_FX_VARIANTS, charFxBase, charFxLabelKey } from '../visual-effects/character-fx/config.js';
import { escapeHtml } from '../../utils/text.js';
import { VNCharFx } from '../visual-effects/character-fx/vn-character-fx.js';
import { normalizePortraitSettings, portraitControls } from '../visual-effects/character-fx/portrait-effect-settings.js';

const groupIcons = { stylization: 'fa-palette', signal: 'fa-wave-square' };
const localize = key => game.i18n.localize(key);
const title = fx => game.i18n.format('vn.dialog.charFxTitle', { name: localize(charFxLabelKey(fx)) });
const icon = fx => CHAR_FX_ICONS[fx] ?? CHAR_FX_ICONS[charFxBase(fx)];

export function portraitEffectButton(className, fx = 'none') {
    return `<button type="button" class="${className}" aria-expanded="false" title="${escapeHtml(title(fx))}" draggable="false"><i class="fas ${icon(fx)}" aria-hidden="true"></i></button>`;
}

export function updatePortraitEffectButton(button, fx = 'none') {
    if (!button) return;
    button.title = title(fx);
    button.querySelector('i').className = `fas ${icon(fx)}`;
}

function effectItem(id) {
    const variants = CHAR_FX_VARIANTS[id];
    const options = variants ? `<div class="vn-variant-list vn-fx-menu-variants" hidden>${variants.map(v =>
        `<button type="button" class="vn-variant-option" data-fx="${v.id}"><i class="fas fa-check"></i><span>${escapeHtml(localize(v.label))}</span></button>`
    ).join('')}</div>` : '';
    return `<button type="button" class="vn-fx-menu-item${variants ? ' vn-fx-menu-expandable' : ''}" data-fx="${id}"${variants ? ' aria-expanded="false"' : ''}>
        <i class="fas ${icon(id)}"></i><span>${escapeHtml(localize(`vn.charFx.${id}`))}</span>
        ${variants ? '<small class="vn-atmo-item-variant-tag"></small><i class="fas fa-chevron-down vn-atmo-item-caret"></i>' : ''}
    </button>${options}`;
}

function updateSelection(menu, fx) {
    const base = charFxBase(fx);
    for (const item of menu.querySelectorAll('.vn-fx-menu-item')) {
        const id = item.dataset.fx;
        item.classList.toggle('current', id === base);
        const tag = item.querySelector('.vn-atmo-item-variant-tag');
        if (tag) {
            const variant = id === base && id !== fx && CHAR_FX_VARIANTS[id].find(v => v.id === fx);
            tag.textContent = variant ? localize(variant.label) : '';
        }
    }
    for (const option of menu.querySelectorAll('.vn-variant-option')) {
        option.classList.toggle('active', option.dataset.fx === fx);
    }
}

const label = key => escapeHtml(localize(`vn.portraitSettings.${key}`));

function slider(key, min, max, value) {
    return `<label class="vn-portrait-slider"><span>${label(key)}</span>
        <input type="range" min="${min}" max="${max}" value="${value}" data-adjust="${key}">
        <output>${value}%</output></label>`;
}

function bindSettings(menu, fx, { image, settings, onChange }) {
    let base = charFxBase(fx);
    let values = normalizePortraitSettings(settings);
    const list = menu.querySelector('.vn-fx-choices');
    const panel = menu.querySelector('.vn-portrait-settings');
    const heading = panel.querySelector('strong');
    const settingsTabs = menu.querySelectorAll('[data-scope]:not([data-scope="effects"])');
    const fields = panel.querySelector('.vn-portrait-fields');
    const preview = panel.querySelector('.vn-portrait-preview');
    const swatch = '#63caff';
    let scope = 'effects';
    if (image) {
        const img = new Image();
        img.className = 'vn-character-img';
        img.onload = () => preview.style.setProperty('--image-ratio', img.naturalWidth / img.naturalHeight);
        img.src = image.src;
        preview.append(img);
    }
    const render = () => {
        list.hidden = scope !== 'effects';
        panel.hidden = !list.hidden;
        for (const tab of menu.querySelectorAll('[data-scope]')) {
            tab.setAttribute('aria-pressed', String(tab.dataset.scope === scope));
        }
        menu.scrollTop = 0;
        menu.style.setProperty('--preview-space', `${parseFloat(menu.style.maxHeight) - 234}px`);
        if (panel.hidden) {
            VNCharFx.apply(preview, 'none');
            return;
        }
        fields.innerHTML = scope === 'general'
            ? `<label class="vn-portrait-swatch">${label('color')}
                <input type="color" data-adjust="color" value="${values.color ?? swatch}"></label>
                ${slider('strength', 0, 100, values.color ? values.strength ?? 100 : 0)}
                <small>${label('hint')}</small>`
            : Object.entries(portraitControls(fx)).map(([key, [min, max, initial]]) =>
                slider(key, min, max, values[base]?.[key] ?? initial)).join('');
        VNCharFx.apply(preview, fx, values);
    };
    menu.addEventListener('click', event => {
        const tab = event.target.closest('[data-scope]');
        if (tab) {
            scope = tab.dataset.scope;
            render();
        } else if (event.target.closest('[data-reset-portrait]')) {
            if (scope === 'general') {
                delete values.color;
                delete values.strength;
            } else delete values[base];
            render();
            onChange(values);
        }
    });
    fields.addEventListener('input', ({ target }) => {
        const key = target.dataset.adjust;
        if (key === 'color') {
            values.color = target.value;
            if (!values.strength) {
                delete values.strength;
                const strength = fields.querySelector('[data-adjust="strength"]');
                strength.value = 100;
                strength.nextElementSibling.value = '100%';
            }
        } else {
            const n = target.valueAsNumber;
            target.nextElementSibling.value = n + '%';
            if (key === 'strength') {
                values.color ??= swatch;
                values.strength = n;
            } else (values[base] ??= {})[key] = n;
        }
        values = normalizePortraitSettings(values);
        VNCharFx.apply(preview, fx, values);
    });
    // Keep dragging local. Commit one change to the scene when the control settles.
    fields.addEventListener('change', () => onChange(values));

    return nextFx => {
        fx = nextFx;
        base = charFxBase(fx);
        heading.textContent = localize(`vn.charFx.${base}`);
        for (const tab of settingsTabs) tab.disabled = base === 'none';
    };
}

export function openPortraitEffectPicker(host, button, current = 'none', onSelect, options) {
    if (button.getAttribute('aria-expanded') === 'true') {
        host.querySelector(':scope > .vn-fx-menu:popover-open')?.hidePopover();
        return;
    }
    const menu = document.createElement('div');
    menu.className = 'vn-fx-menu';
    menu.popover = 'auto';
    const tabs = options ? `<div class="vn-portrait-tabs">
        <button type="button" data-scope="effects" aria-pressed="true">${label('effects')}</button>
        <button type="button" data-scope="general" aria-pressed="false">${localize('vn.atmosphere.visualSettingsScope.general')}</button>
        <button type="button" data-scope="effect" aria-pressed="false">${localize('vn.atmosphere.visualSettingsScope.effect')}</button>
    </div>` : '';
    const choices = CHAR_FX_GROUPS.map(group => `<div class="vn-fx-menu-group" data-group="${group.id}">
        <i class="fas ${groupIcons[group.id]}"></i><span>${escapeHtml(localize(`vn.charFx.groups.${group.id}`))}</span></div>`
        + group.fx.map(effectItem).join('')).join('');
    menu.innerHTML = `${tabs}<div class="vn-fx-choices">${choices}</div>
        <div class="vn-portrait-settings" hidden>
            <strong></strong>
            <div class="vn-portrait-preview active"></div>
            <div class="vn-portrait-fields"></div>
            <button type="button" data-reset-portrait><i class="fas fa-rotate-left"></i> ${label('reset')}</button>
        </div>`;
    if (options?.actions) {
        const bar = document.createElement('div');
        bar.className = 'vn-portrait-actions';
        for (const [icon, key, run] of options.actions) {
            const action = document.createElement('button');
            action.type = 'button';
            action.title = localize(key);
            action.innerHTML = `<i class="fas ${icon}"></i>`;
            action.addEventListener('click', run);
            bar.append(action);
        }
        menu.prepend(bar);
    }
    const updateSettings = options && bindSettings(menu, current, options);
    updateSettings?.(current);
    updateSelection(menu, current);
    host.append(menu);
    button.popoverTargetElement = menu;
    menu.addEventListener('beforetoggle', event => {
        button.setAttribute('aria-expanded', String(event.newState === 'open'));
        if (event.newState === 'closed') button.popoverTargetElement = null;
    });
    menu.addEventListener('toggle', event => {
        if (event.newState === 'closed') {
            VNCharFx.apply(menu.querySelector('.vn-portrait-preview'), 'none');
            menu.remove();
        }
    });
    const rect = button.getBoundingClientRect();
    const above = rect.top - 12;
    const below = window.innerHeight - rect.bottom - 12;
    menu.style.maxHeight = `${Math.max(above, below)}px`;
    menu.showPopover({ source: button });
    menu.style.width = `${menu.offsetWidth}px`;
    const fitsLeft = rect.left >= menu.offsetWidth + 12;
    const fitsRight = window.innerWidth - rect.right >= menu.offsetWidth + 12;
    if (Math.max(above, below) < 420 && (fitsLeft || fitsRight)) {
        menu.style.maxHeight = `${window.innerHeight - 16}px`;
        menu.style.left = `${fitsLeft ? rect.left - menu.offsetWidth - 4 : rect.right + 4}px`;
        menu.style.top = `${Math.max(8, Math.min(rect.top, window.innerHeight - menu.offsetHeight - 8))}px`;
    } else {
        menu.style.left = `${Math.max(8, Math.min(rect.left, window.innerWidth - menu.offsetWidth - 8))}px`;
        if (below >= menu.offsetHeight || below >= above) menu.style.top = `${rect.bottom + 4}px`;
        else menu.style.bottom = `${window.innerHeight - rect.top + 4}px`;
    }
    menu.querySelector('.current')?.focus({ preventScroll: true });
    menu.querySelector('.current')?.scrollIntoView({ block: 'nearest' });

    menu.addEventListener('click', event => {
        const item = event.target.closest('button[data-fx]');
        if (!item) return;
        if (item.classList.contains('vn-fx-menu-expandable')) {
            const open = item.nextElementSibling.hidden;
            for (const toggle of menu.querySelectorAll('.vn-fx-menu-expandable')) {
                const expanded = toggle === item && open;
                toggle.setAttribute('aria-expanded', String(expanded));
                toggle.classList.toggle('vn-variant-open', expanded);
                toggle.nextElementSibling.hidden = !expanded;
            }
            return;
        }
        if (!button.isConnected) return;
        const fx = item.dataset.fx;
        onSelect(fx);
        updateSelection(menu, fx);
        updateSettings?.(fx);
    });
}
