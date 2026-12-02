import { promptDialog } from '../../utils/dialog.js';
import { normalizeAssetPath } from '../../utils/paths.js';
import { escapeHtml as esc } from '../../utils/text.js';
import { HIDDEN_NAMEPLATE, NAMEPLATE_FONTS, applyPortraitNameplate, isNameplateStyle, loadNameplateFiles,
    nameplateGroups, nameplateLabel, resolveNameplateStyle } from '../overlay/vn-nameplate.js';

const INHERIT = '__inherit__';
const WORLD = '__world__';
const loc = key => game.i18n.localize(key);

function pickValue(value) {
    return value === null ? WORLD : value ?? INHERIT;
}

function readStyle(fields) {
    const values = { frame: fields.frame.value, font: fields.font.value,
        color: fields.colorMode.value === 'custom' ? fields.color.value : fields.colorMode.value };
    return Object.fromEntries(Object.entries(values).filter(([, value]) => value !== INHERIT)
        .map(([key, value]) => [key, value === WORLD ? null : value]));
}

export async function promptNameplate({ name, authored, personal, remembers, signal }) {
    const files = await loadNameplateFiles();
    if (signal?.aborted) return null;
    const paths = new Map(files.map(path => [normalizeAssetPath(path), path]));
    const savedPath = authored.frame;
    if (savedPath && savedPath !== HIDDEN_NAMEPLATE) paths.set(normalizeAssetPath(savedPath), savedPath);
    const options = (value, label, selected) => `<option value="${esc(value)}"${value === selected ? ' selected' : ''}>${esc(label)}</option>`;
    const field = (key, label, selected, choices, groups = '') => `<label class="vn-nameplate-field">
        <span>${esc(label)}</span><select name="${key}">
            ${options(INHERIT, loc('vn.nameplates.inherit'), selected)}
            ${options(WORLD, loc('vn.nameplates.world'), selected)}
            ${choices.map(([value, text]) => options(value, text, selected)).join('')}${groups}
        </select></label>`;
    const frameOptions = nameplateGroups([...paths.values()]).map(({ label, paths }) =>
        `<optgroup label="${esc(label)}">${paths.map(path => options(path, nameplateLabel(path), savedPath)).join('')}</optgroup>`
    ).join('');
    const selectedColor = authored.color ? 'custom' : pickValue(authored.color);
    return promptDialog({
        classes: ['vn-confirm-dialog', 'vn-nameplate-window'],
        window: { title: game.i18n.format('vn.nameplates.editTitle', { name }), icon: 'fas fa-id-badge' },
        position: { width: 460 },
        modal: true,
        content: `<div class="vn-nameplate-editor">
            <div class="vn-nameplate-preview" aria-label="${esc(loc('vn.nameplates.preview'))}">
                <div class="vn-character active">
                    <div class="vn-character-nameplate"><span class="vn-nameplate-text">${esc(name)}</span></div>
                </div>
                <span class="vn-nameplate-preview-hidden">${esc(loc('vn.nameplates.previewHidden'))}</span>
            </div>
            ${field('frame', loc('vn.nameplates.frame'), pickValue(authored.frame),
                [['', loc('settingsApp.plateDefault')], [HIDDEN_NAMEPLATE, loc('vn.nameplates.previewHidden')]], frameOptions)}
            ${field('font', loc('vn.nameplates.font'), pickValue(authored.font),
                [['', loc('settings.nameplateFont.defaultFont')], ...Object.entries(NAMEPLATE_FONTS).map(([id, font]) => [id, font.label])])}
            <div class="vn-nameplate-color-field">
                ${field('colorMode', loc('vn.nameplates.color'), selectedColor,
                    [['', loc('vn.nameplates.autoColor')], ['custom', loc('vn.nameplates.customColor')]])}
                <input name="color" type="color" aria-label="${esc(loc('vn.nameplates.color'))}" value="${esc(authored.color || personal.color || '#fff8e0')}">
            </div>
            ${remembers ? `<p class="hint">${esc(loc('vn.nameplates.rememberHint'))}</p>` : ''}
        </div>`,
        buttons: [
            { action: 'apply', label: loc('vn.nameplates.apply'), icon: 'fas fa-check', default: true,
                callback: (_, button) => readStyle(button.form.elements) },
            { action: 'cancel', label: loc('vn.dialog.btnCancel'), icon: 'fas fa-times' },
        ],
    }, {
        onSubmit: result => isNameplateStyle(result) ? result : null,
        onRender: dialog => {
            const editor = dialog.element.querySelector('.vn-nameplate-editor');
            const fields = editor.closest('form').elements;
            const preview = editor.querySelector('.vn-character');
            const update = () => {
                fields.color.disabled = fields.colorMode.value !== 'custom';
                applyPortraitNameplate(preview, resolveNameplateStyle(personal, readStyle(fields)));
            };
            editor.addEventListener('input', update);
            update();
            const close = () => dialog.close();
            if (signal?.aborted) close();
            else if (signal) {
                signal.addEventListener('abort', close, { once: true });
                dialog.addEventListener('close', () => signal.removeEventListener('abort', close), { once: true });
            }
        },
    });
}
