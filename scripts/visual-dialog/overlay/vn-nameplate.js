// ============================================================
// vn-nameplate.js — name plates of the VN overlay: frame images (world setting nameplateImage) and fitting names into them
// ============================================================

import { cssUrl, normalizeAssetPath } from '../../utils/paths.js';
import { filePickerImplementation } from '../../utils/file-picker.js';
import { isRecord } from '../../utils/validation.js';

export const HIDDEN_NAMEPLATE = '__hidden__';
export const NAMEPLATE_STYLE_FIELDS = ['frame', 'font', 'color'];
const PLATE_FOLDER = 'modules/player-queue/assets/dialog name labels';
let plateFiles;

export async function loadNameplateFiles() {
    plateFiles ??= Promise.resolve().then(async () => {
        const { files } = await filePickerImplementation().browse('data', PLATE_FOLDER);
        const images = files.filter(path => /\.(webp|png|jpe?g|gif)$/i.test(path));
        const found = new Set(images.map(normalizeAssetPath));
        return [...images, ...Object.keys(NAMEPLATE_CONFIGS).filter(path => !found.has(path))];
    }).catch(() => Object.keys(NAMEPLATE_CONFIGS));
    return plateFiles;
}

const NAMEPLATE_THEMES = {
    fantasy: 'vn.nameplates.themes.fantasy',
    gothic: 'vn.nameplates.themes.gothic',
    retro: 'vn.nameplates.themes.retro',
    other: 'vn.nameplates.themes.other',
};

// Per-image display parameters. Add an entry for each new nameplate image; without one the defaults below apply.
// The frame's aspect ratio is read from the image itself (applyNameplateImage), never configured.
// textWidth: fixed width of the text element in px (the plate is always this wide) — ~90% of the frame's inner panel
//            (the inner panel is ~80–86% of the image width; frame width = textWidth + 2 × paddingX ≈ 380px)
// paddingX:  how far the frame extends beyond the text element on each side (px)
// offsetY:   vertical shift of the frame from the text centre in px (positive = frame shifts down); the inner panel is
//            usually a little below the image centre, so this is a small negative number
// fontSize:  text font size (any CSS value)
// lightPanel: use dark ink and darker queue colors on pale artwork
const NAMEPLATE_CONFIGS = {
    'modules/player-queue/assets/dialog name labels/name_label_drakkenheim.webp': {
        labelKey:  'vn.nameplates.labels.amethyst',
        theme:     'gothic',
        textWidth: 290,
        paddingX:  45,
        offsetY:   -2,
        fontSize:  '1.2em',
    },
    'modules/player-queue/assets/dialog name labels/name_label_dark_fantasy.webp': {
        labelKey:  'vn.nameplates.labels.thorns',
        theme:     'gothic',
        textWidth: 290,
        paddingX:  45,
        offsetY:   -2,
        fontSize:  '1.2em',
    },
    'modules/player-queue/assets/dialog name labels/name_label_knight.webp': {
        labelKey:  'vn.nameplates.labels.heraldry',
        theme:     'fantasy',
        textWidth: 270,
        paddingX:  55,
        offsetY:   -2,
        fontSize:  '1.2em',
    },
    'modules/player-queue/assets/dialog name labels/name_label_strahd.webp': {
        labelKey:  'vn.nameplates.labels.bloodRubies',
        theme:     'gothic',
        textWidth: 294,
        paddingX:  43,
        offsetY:   0,
        fontSize:  '1.2em',
    },
    'modules/player-queue/assets/dialog name labels/name_label_desert.webp': {
        labelKey:  'vn.nameplates.labels.sands',
        theme:     'fantasy',
        textWidth: 280,
        paddingX:  50,
        offsetY:   -2,
        fontSize:  '1.2em',
    },
    'modules/player-queue/assets/dialog name labels/name_label_forest.webp': {
        labelKey:  'vn.nameplates.labels.forest',
        theme:     'fantasy',
        textWidth: 290,
        paddingX:  45,
        offsetY:   -2,
        fontSize:  '1.2em',
    },
    'modules/player-queue/assets/dialog name labels/name_label_frozen.webp': {
        labelKey:  'vn.nameplates.labels.frost',
        theme:     'fantasy',
        textWidth: 280,
        paddingX:  50,
        offsetY:   -1,
        fontSize:  '1.2em',
    },
    'modules/player-queue/assets/dialog name labels/name_label_pony.webp': {
        labelKey:  'vn.nameplates.labels.rainbow',
        theme:     'fantasy',
        textWidth: 270,
        paddingX:  55,
        offsetY:   -1,
        fontSize:  '1.2em',
    },
    'modules/player-queue/assets/dialog name labels/name_label_sea.webp': {
        labelKey:  'vn.nameplates.labels.tides',
        theme:     'fantasy',
        textWidth: 294,
        paddingX:  43,
        offsetY:   -3,
        fontSize:  '1.2em',
    },
    'modules/player-queue/assets/dialog name labels/name_label_80_detective.webp': {
        labelKey:  'vn.nameplates.labels.detective',
        theme:     'retro',
        textWidth: 272,
        paddingX:  54,
        offsetY:   -2,
        fontSize:  '1.2em',
        lightPanel: true,
    },
    'modules/player-queue/assets/dialog name labels/name_label_80_fbi.webp': {
        labelKey:  'vn.nameplates.labels.fbi',
        theme:     'retro',
        textWidth: 230,
        paddingX:  75,
        offsetY:   0,
        fontSize:  '1.2em',
        lightPanel: true,
    },
    'modules/player-queue/assets/dialog name labels/name_label_80_hospital.webp': {
        labelKey:  'vn.nameplates.labels.hospital',
        theme:     'retro',
        textWidth: 272,
        paddingX:  54,
        offsetY:   -7,
        fontSize:  '1.2em',
        lightPanel: true,
    },
    'modules/player-queue/assets/dialog name labels/name_label_80_passport.webp': {
        labelKey:  'vn.nameplates.labels.passport',
        theme:     'retro',
        textWidth: 264,
        paddingX:  58,
        offsetY:   -2,
        fontSize:  '1.2em',
        lightPanel: true,
    },
    'modules/player-queue/assets/dialog name labels/name_label_neon.webp': {
        labelKey:  'vn.nameplates.labels.neon',
        theme:     'retro',
        textWidth: 276,
        paddingX:  52,
        offsetY:   -2,
        fontSize:  '1.2em',
    },
};

function nameplateConfig(path) {
    return NAMEPLATE_CONFIGS[path] ?? NAMEPLATE_CONFIGS[normalizeAssetPath(path)];
}

function nameplateLabel(path) {
    const key = nameplateConfig(path)?.labelKey;
    return key ? game.i18n.localize(key) : normalizeAssetPath(path).split('/').pop().replace(/\.[^.]+$/, '').replace(/_/g, ' ');
}

function nameplateGroups(paths = Object.keys(NAMEPLATE_CONFIGS)) {
    const groups = Object.entries(NAMEPLATE_THEMES).map(([theme, key]) => ({ theme, label: game.i18n.localize(key), paths: [] }));
    const byTheme = new Map(groups.map(group => [group.theme, group]));
    for (const path of paths) byTheme.get(nameplateConfig(path)?.theme ?? 'other').paths.push(path);
    return groups.filter(group => group.paths.length);
}

// Fonts of the name on the plate (world setting nameplateFont). Files and @font-face: assets/fonts/, styles/visual-dialog/vn-nameplate-fonts.css
// (every font is SIL OFL, has Cyrillic + Latin; the CSS family is "PQ <label>"). Add a font: files + @font-face + an entry here.
// weight: the one weight that is shipped (the plate uses it for both active and inactive names, no synthetic bold)
// scale:  font-size multiplier — typefaces differ in x-height, so the same 1.2em looks tiny in one and huge in another
// spacing: letter-spacing
const NAMEPLATE_FONTS = {
    cormorant:        { label: 'Cormorant',        generic: 'serif',      weight: 700, scale: 1.25, spacing: '0.8px' },
    forum:            { label: 'Forum',            generic: 'serif',      weight: 400, scale: 1.1,  spacing: '1px' },
    philosopher:      { label: 'Philosopher',      generic: 'sans-serif', weight: 700, scale: 1.05, spacing: '0.6px' },
    alice:            { label: 'Alice',            generic: 'serif',      weight: 400, scale: 1.1,  spacing: '0.6px' },
    kurale:           { label: 'Kurale',           generic: 'serif',      weight: 400, scale: 1.05, spacing: '0.6px' },
    ruslan_display:   { label: 'Ruslan Display',   generic: 'serif',      weight: 400, scale: 1.1,  spacing: '0.8px' },
    yeseva_one:       { label: 'Yeseva One',       generic: 'serif',      weight: 400, scale: 1,    spacing: '0.6px' },
    playfair_display: { label: 'Playfair Display', generic: 'serif',      weight: 700, scale: 1,    spacing: '0.4px' },
    marck_script:     { label: 'Marck Script',     generic: 'cursive',    weight: 400, scale: 1.15, spacing: '0.5px' },
    lobster:          { label: 'Lobster',          generic: 'cursive',    weight: 400, scale: 1.05, spacing: '0.5px' },
    caveat:           { label: 'Caveat',           generic: 'cursive',    weight: 700, scale: 1.35, spacing: '0.5px' },
    amatic_sc:        { label: 'Amatic SC',        generic: 'cursive',    weight: 700, scale: 1.5,  spacing: '1px' },
    oswald:           { label: 'Oswald',           generic: 'sans-serif', weight: 600, scale: 1,    spacing: '1px' },
    exo_2:            { label: 'Exo 2',            generic: 'sans-serif', weight: 600, scale: 1,    spacing: '0.8px' },
    jura:             { label: 'Jura',             generic: 'sans-serif', weight: 700, scale: 1.05, spacing: '0.8px' },
    russo_one:        { label: 'Russo One',        generic: 'sans-serif', weight: 400, scale: 0.95, spacing: '0.6px' },
    press_start_2p:   { label: 'Press Start 2P',   generic: 'monospace',  weight: 400, scale: 0.6,  spacing: '0' },
};

const DEFAULT_RATIO = 3;
const FIT_MIN = 0.75;
const FRAME_PROPS = ['--vn-nameplate-image', '--vn-nameplate-ratio', '--np-text-width', '--np-padding-x', '--np-offset-y', '--np-font-size'];
const FONT_PROPS = ['--np-font-family', '--np-font-weight', '--np-font-scale', '--np-letter-spacing'];
const portraitStyles = new WeakMap();
const frameLoads = new Map();
let applyToken = 0;

function isNameplateStyle(value) {
    return isRecord(value) && Object.entries(value).every(([key, v]) => {
        if (!NAMEPLATE_STYLE_FIELDS.includes(key)) return false;
        if (v === null) return true;
        if (typeof v !== 'string') return false;
        if (key === 'frame') return true;
        if (key === 'font') return v === '' || Object.hasOwn(NAMEPLATE_FONTS, v);
        return v === '' || /^#[0-9a-f]{6}$/i.test(v);
    });
}

/** Undefined follows the actor; null bypasses it and follows the world. */
function resolveNameplateStyle(personal, authored) {
    const style = { ...personal, ...authored };
    return Object.fromEntries(Object.entries(style).filter(([, value]) => value != null));
}

function frameLoad(path) {
    // CSS URLs resolve relative to the stylesheet; both the probe and the frame use an absolute URL.
    const url = (/^https?:\/\/|^\//.test(path) ? path : '/' + path).replace(/[\n\r]/g, '');
    if (frameLoads.has(url)) return frameLoads.get(url);
    const frame = { url, cfg: nameplateConfig(path) ?? {}, ratio: 0 };
    frame.ready = new Promise(resolve => {
        const probe = new Image();
        probe.onload = () => {
            frame.ratio = probe.naturalWidth && probe.naturalHeight ? probe.naturalWidth / probe.naturalHeight : DEFAULT_RATIO;
            resolve(true);
        };
        probe.onerror = () => {
            frameLoads.delete(url);
            resolve(false);
        };
        probe.src = url;
    });
    frameLoads.set(url, frame);
    return frame;
}

function setFrameProperties(element, { url, cfg, ratio }) {
    element.style.setProperty('--vn-nameplate-image', cssUrl(url));
    element.style.setProperty('--vn-nameplate-ratio', ratio);
    element.style.setProperty('--np-text-width', `${cfg.textWidth ?? 290}px`);
    element.style.setProperty('--np-padding-x', `${cfg.paddingX ?? 0}px`);
    element.style.setProperty('--np-offset-y', `${cfg.offsetY ?? 0}px`);
    element.style.setProperty('--np-font-size', cfg.fontSize ?? '0.9em');
}

/** Shrinks the font of one plate (--np-fit, down to FIT_MIN) until the name fits its width; what still does not fit gets an ellipsis. */
function fitNameplate(el) {
    // Without this the font-size would transition and scrollWidth would be measured at the start value
    el.style.transition = 'none';
    el.style.removeProperty('--np-fit');
    let fit = 1;
    for (let i = 0; i < 4 && el.scrollWidth > el.clientWidth && fit > FIT_MIN; i++) {
        fit = Math.max(FIT_MIN, fit * (el.clientWidth / el.scrollWidth) * 0.98);
        el.style.setProperty('--np-fit', fit.toFixed(3));
    }
    el.style.removeProperty('transition');
}

function fitNameplates(root = document) {
    root.querySelectorAll('.vn-nameplate-text').forEach(fitNameplate);
}

function applyNameplateImage(path) {
    const token = ++applyToken;
    const root = document.documentElement;
    const apply = frame => {
        if (token !== applyToken) return;
        if (frame) setFrameProperties(root, frame);
        else FRAME_PROPS.forEach(prop => root.style.removeProperty(prop));
        document.body.classList.toggle('vn-nameplate-has-image', !!frame);
        document.body.classList.toggle('vn-nameplate-light-panel', frame?.cfg.lightPanel === true);
        document.body.classList.toggle('vn-nameplate-hidden', path === HIDDEN_NAMEPLATE);
        fitNameplates();
    };
    if (!path || path === HIDDEN_NAMEPLATE) return apply(null);
    document.body.classList.remove('vn-nameplate-hidden');
    const frame = frameLoad(path);
    if (frame.ratio) apply(frame);
    else frame.ready.then(ok => apply(ok ? frame : null));
}

/** Empty or invalid color restores the existing active/inactive and queue priority colors. */
function applyNameplateColor(color) {
    const style = document.documentElement.style;
    if (/^#[0-9a-f]{6}$/i.test(color)) style.setProperty('--np-text-color', color);
    else style.removeProperty('--np-text-color');
}

/** CSS font-family value of a registry font (for the plate itself and for previews in the settings). */
function nameplateFontFamily(key) {
    const cfg = Object.hasOwn(NAMEPLATE_FONTS, key) ? NAMEPLATE_FONTS[key] : null;
    return cfg ? `"PQ ${cfg.label}", ${cfg.generic}` : '';
}

function setFontProperties(element, key) {
    FONT_PROPS.forEach(prop => element.style.removeProperty(prop));
    const family = nameplateFontFamily(key);
    if (!family) return null;
    const cfg = NAMEPLATE_FONTS[key];
    element.style.setProperty('--np-font-family', family);
    element.style.setProperty('--np-font-weight', cfg.weight);
    element.style.setProperty('--np-font-scale', cfg.scale);
    element.style.setProperty('--np-letter-spacing', cfg.spacing);
    return document.fonts?.load(`${cfg.weight} 1em ${family}`, 'AaЯя').catch(() => {});
}

/** Sets the font of every name plate. Unknown key / empty = the theme's own font. */
function applyNameplateFont(key) {
    const ready = setFontProperties(document.documentElement, key);
    document.body.classList.toggle('vn-nameplate-font', !!nameplateFontFamily(key));
    fitNameplates();
    // Name widths are measured again after the Latin and Cyrillic font files arrive.
    ready?.then(() => fitNameplates());
}

function applyPortraitFrame(portrait, path) {
    const apply = frame => {
        if (portraitStyles.get(portrait)?.frame !== path) return;
        if (frame) setFrameProperties(portrait, frame);
        else FRAME_PROPS.forEach(prop => portrait.style.removeProperty(prop));
        if (path === undefined) delete portrait.dataset.npFrame;
        else portrait.dataset.npFrame = frame ? 'image' : path === HIDDEN_NAMEPLATE ? 'hidden' : 'plain';
        portrait.classList.toggle('vn-nameplate-light-panel', frame?.cfg.lightPanel === true);
        fitNameplates(portrait);
    };
    if (!path || path === HIDDEN_NAMEPLATE) return apply(null);
    const frame = frameLoad(path);
    if (frame.ratio) apply(frame);
    else frame.ready.then(ok => apply(ok ? frame : null));
}

function applyPortraitNameplate(portrait, style) {
    const previous = portraitStyles.get(portrait) ?? {};
    portraitStyles.set(portrait, style);
    if (previous.frame !== style.frame) applyPortraitFrame(portrait, style.frame);
    if (previous.font !== style.font) {
        const ready = setFontProperties(portrait, style.font);
        if (style.font === undefined) delete portrait.dataset.npFont;
        else portrait.dataset.npFont = style.font ? 'custom' : 'theme';
        if (style.font === '') portrait.style.setProperty('--np-font-scale', '1');
        fitNameplates(portrait);
        ready?.then(() => { if (portrait.isConnected) fitNameplates(portrait); });
    }
    if (previous.color !== style.color) {
        if (style.color === undefined) portrait.style.removeProperty('--np-text-color');
        else portrait.style.setProperty('--np-text-color', style.color || 'initial');
    }
}

export { NAMEPLATE_CONFIGS, NAMEPLATE_FONTS, applyNameplateImage, applyNameplateFont, applyNameplateColor,
    applyPortraitNameplate, isNameplateStyle, resolveNameplateStyle, nameplateGroups, nameplateLabel, nameplateFontFamily,
    fitNameplate, fitNameplates };
