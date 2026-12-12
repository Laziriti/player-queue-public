// ============================================================
// vn-adventure-io.js — Export/Import presets to/from adventure modules
// ============================================================

import { MODULE_ID } from '../vn-constants.js';
import { VNFolders } from './vn-folders.js';
import { VNPresets } from './vn-presets.js';
import { groupPresetsByScene } from './vn-preset-utils.js';
import { parsePlaylistUuid, sceneMusicTracks } from '../media/vn-audio-utils.js';
import { parseActorId, stripDupSuffix } from '../scene/vn-id-utils.js';
const PRESETS_FILE = 'vn-presets.json';
const INTEGRATION_SUBPATH = 'integrations/player-queue';

export function selectedFolders(presets, folders) {
    const byId = new Map(folders.filter(f => f?.id).map(f => [f.id, f]));
    const needed = new Set();
    for (const preset of presets) {
        let id = preset.folderId;
        while (id && byId.has(id) && !needed.has(id)) {
            needed.add(id);
            id = byId.get(id).parentId;
        }
    }
    return [...byId.values()].filter(f => needed.has(f.id));
}

// Check linked documents and local files without downloading audio or contacting third-party hosts.
export async function inspectImportResources(presets) {
    const paths = new Set(), missing = new Set(), unknown = new Set();
    const addPath = path => {
        if (path && path !== 'none' && !path.startsWith('data:')) paths.add(path);
    };
    for (const preset of presets) {
        for (const scene of [preset, ...(preset.steps ?? [])]) {
            addPath(scene.background);
            for (const path of Object.values(scene.portraitImages ?? {})) addPath(path);
            for (const overlay of scene.overlays ?? []) if (overlay.type !== 'text') addPath(overlay.src);
            for (const id of [...(scene.leftIds ?? []), ...(scene.centerIds ?? []), ...(scene.rightIds ?? []), ...(scene.presetActors ?? [])]) {
                const base = stripDupSuffix(id);
                const actorId = parseActorId(base);
                const actor = actorId ? game.actors.get(actorId) : globalThis.canvas?.tokens?.get(base)?.actor;
                if (!actor) missing.add(actorId ? `Actor.${actorId}` : `Token.${base}`);
                else addPath(actor.img || actor.prototypeToken?.texture?.src);
            }
            for (const { uuid } of [...sceneMusicTracks(scene), ...(scene.soundCues ?? [])]) {
                const entry = parsePlaylistUuid(uuid);
                if (!entry) missing.add(uuid);
                else addPath(entry.sound.path);
            }
        }
    }
    const queue = paths.values();
    const signal = AbortSignal.timeout(5000);
    async function checkFiles() {
        for (const path of queue) {
            try {
                const url = new URL(path, document.baseURI);
                if (url.origin !== location.origin || signal.aborted) {
                    unknown.add(path);
                    continue;
                }
                const response = await fetch(url, { method: 'HEAD', mode: 'same-origin', signal, redirect: 'error' });
                if ([403, 404, 410].includes(response.status)) missing.add(path);
                else if (!response.ok || response.headers.get('Content-Type')?.startsWith('text/html')) unknown.add(path);
            } catch { unknown.add(path); }
        }
    }
    await Promise.all(Array.from({ length: Math.min(6, paths.size) }, checkFiles));
    return { missing: [...missing], unknown: [...unknown] };
}

export function groupIOPresets(presets, groupBy, folderPaths) {
    if (groupBy !== 'folders') {
        // unique: one checkbox per preset even when it is linked to several scenes
        return groupPresetsByScene(presets, { unique: true }).map(({ key, presets: group }) => ({
            label: key || game.i18n.localize('vn.dialog.noScene'), icon: 'fa-map-pin', presets: group,
        }));
    }
    const groups = new Map();
    for (const p of presets) {
        const key = p.folderId && folderPaths.has(p.folderId) ? p.folderId : '';
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(p);
    }
    return [...groups.entries()]
        .map(([id, group]) => ({
            label: id ? folderPaths.get(id) : game.i18n.localize('vn.dialog.ioNoFolder'),
            icon: id ? 'fa-folder' : 'fa-folder-open',
            presets: group,
            root: !id,
        }))
        .sort((a, b) => (a.root - b.root) || a.label.localeCompare(b.label));
}

export class VNAdventureIO {
    static MAX_IMPORT_BYTES = 30 * 1048576;

    static async readImportFile(file) {
        if (file.size > this.MAX_IMPORT_BYTES) {
            throw new Error(game.i18n.format('vn.dialog.fileTooLarge', { mb: this.MAX_IMPORT_BYTES / 1048576 }));
        }
        const sets = this.normalizeSets(JSON.parse(await file.text()));
        return {
            presets: VNPresets.sanitizeImport(sets.flatMap(set => set.presets)),
            folders: [...new Map(sets.flatMap(set => set.folders).filter(f => f?.id).map(f => [f.id, f])).values()],
        };
    }

    static selectionGroups(presets, groupBy) {
        const folderPaths = new Map();
        if (groupBy === 'folders') {
            for (const id of new Set(presets.map(p => p.folderId).filter(Boolean))) {
                if (VNFolders.get(id)) folderPaths.set(id, VNFolders.getPath(id).map(f => f.name).join(' / '));
            }
        }
        return groupIOPresets(presets, groupBy, folderPaths);
    }


    static sameSetName(a, b) {
        return String(a ?? '').trim().toLowerCase() === String(b ?? '').trim().toLowerCase();
    }

    // Any supported file shape -> [{ name, implicit, presets, folders }].
    // v3 { sets: [...] } is the native shape; v1/v2 { presets, folders } (and a bare array) is one set called `fallbackName`.
    // implicit = the name was not written in the file (it is `fallbackName` or derived from it), so it says nothing about the content.
    static normalizeSets(data, fallbackName = '') {
        const asList = v => Array.isArray(v) ? v : (v && typeof v === 'object' ? Object.values(v) : []);
        if (Array.isArray(data?.sets)) {
            return data.sets
                .filter(set => set && typeof set === 'object')
                .map((set, i) => {
                    const written = String(set.name ?? '').trim();
                    return {
                        name: written || (i === 0 ? fallbackName : `${fallbackName} ${i + 1}`),
                        implicit: !written,
                        presets: asList(set.presets),
                        folders: Array.isArray(set.folders) ? set.folders : [],
                    };
                });
        }
        return [{
            name: fallbackName,
            implicit: true,
            presets: Array.isArray(data) ? data : asList(data?.presets),
            folders: Array.isArray(data?.folders) ? data.folders : [],
        }];
    }

    // Adds `tags` to a preset (existing tags stay, comparison is case-insensitive)
    static withTags(preset, tags) {
        const have = Array.isArray(preset.tags) ? preset.tags : [];
        const seen = new Set(have.map(t => String(t).trim().toLowerCase()));
        // A comma would split the tag in the list (data-tags is comma-joined); the length matches what a person can type by hand
        const added = tags.map(t => String(t).replace(/[,\s]+/g, ' ').trim().slice(0, 48)).filter(t => t && !seen.has(t.toLowerCase()) && seen.add(t.toLowerCase()));
        return added.length ? { ...preset, tags: [...have, ...added] } : preset;
    }

    // Sets stored in modules/<moduleId>/<file>. A missing file is an empty list; with strict=true any other failure throws
    // (an export must never overwrite a file it could not read), otherwise it is swallowed (used only to show hints).
    static async readSets(moduleId, file = `${INTEGRATION_SUBPATH}/${PRESETS_FILE}`, { strict = false } = {}) {
        try {
            const resp = await fetch(`modules/${moduleId}/${file}`, { cache: 'no-cache' });
            if (resp.status === 404) return [];
            if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
            return VNAdventureIO.normalizeSets(await resp.json(), game.i18n.localize('vn.io.defaultSetName'));
        } catch (err) {
            if (strict) throw err;
            return [];
        }
    }

    // Write the presets as the set `setName` of modules/<moduleId>/integrations/player-queue/vn-presets.json.
    // The other sets in the file are kept; a set with the same name (case-insensitive) is replaced in place.
    // Returns { created, sets } — created=false means an existing set was updated.
    static async exportToModule(presets, moduleId, setName, { full = false } = {}) {
        if (!presets.length) throw new Error(game.i18n.localize('vn.dialog.selectAtLeastOnePreset'));
        const name = String(setName ?? '').trim().slice(0, 80) || game.i18n.localize('vn.io.defaultSetName');
        const base = `modules/${moduleId}`;
        const sets = await VNAdventureIO.readSets(moduleId, `${INTEGRATION_SUBPATH}/${PRESETS_FILE}`, { strict: true });

        const folders = this.exportFolders(presets, full);
        const at = sets.findIndex(s => VNAdventureIO.sameSetName(s.name, name));
        // An update keeps the stored spelling of the name
        const set = { name: at >= 0 ? sets[at].name : name, presets, folders };
        if (at >= 0) sets[at] = set; else sets.push(set);

        // Ensure nested dirs exist (createDirectory is idempotent — throws if already exists, that's fine)
        try { await FilePicker.createDirectory('data', `${base}/integrations`); } catch {}
        try { await FilePicker.createDirectory('data', `${base}/${INTEGRATION_SUBPATH}`); } catch {}

        const payload = JSON.stringify({ version: 3, sets }, null, 2);
        const blob = new Blob([payload], { type: 'application/json' });
        const file = new File([blob], PRESETS_FILE, { type: 'application/json' });
        await FilePicker.upload('data', `${base}/${INTEGRATION_SUBPATH}`, file, {});
        return { created: at < 0, sets };
    }

    // Find all active modules that declared a vn-presets file in their flags
    static scanModules() {
        const found = [];
        const activeModules = [...game.modules.values()].filter(m => m.active);
        for (const m of activeModules) {
            const pqFlags = m.flags?.['player-queue'];
            if (pqFlags?.vnPresetsFile) {
                found.push({
                    id: m.id,
                    title: m.title,
                    presetsFile: pqFlags.vnPresetsFile,
                    nameplate: pqFlags.nameplateImage ?? null,
                    backgroundFolder: pqFlags.backgroundFolder ?? null,
                });
            }
        }
        if (!found.length) {
            // Debug: print first few active modules so GM can verify flag path in browser console
            const sample = activeModules.slice(0, 5)
                .map(m => ({ id: m.id, flags: m.flags }));
            console.log('[player-queue] scanModules: no adventure modules found. ' +
                'Check that module.json is saved and Foundry server restarted. ' +
                'Active module flags sample:', sample);
        }
        return found;
    }

    // Fetch the sets of an adventure module; shows an error notification when the file cannot be read
    static async fetchSets(moduleId, presetsFile = `${INTEGRATION_SUBPATH}/${PRESETS_FILE}`) {
        try {
            const sets = await VNAdventureIO.readSets(moduleId, presetsFile, { strict: true });
            if (!sets.length) throw new Error('HTTP 404');
            return sets;
        } catch (err) {
            ui.notifications.error(game.i18n.format('vn.io.loadError', { moduleId, msg: err.message }));
            return [];
        }
    }

    // ── Built-in library ──────────────────────────────────────
    // modules/player-queue/library/index.json lists adventures kept inside this module: { "adventures": [ { id, title, author,
    // description, file, setName, nameplateImage, backgroundFolder } ] } (the last two are optional, as in a module's flags). Entries sharing one `id` (the adventure module id) are one adventure with several
    // collections; each `file` is an export file in the same sets format as an adventure module's vn-presets.json.

    static LIBRARY_PATH = `modules/${MODULE_ID}/library`;

    /** 'active' | 'inactive' (installed, switched off) | 'missing' */
    static moduleStatus(id) {
        const mod = game.modules.get(id);
        return !mod ? 'missing' : mod.active ? 'active' : 'inactive';
    }

    // Reads the index and groups it by module id (case-insensitive). A missing index is an empty library.
    static async readLibrary() {
        const resp = await fetch(`${VNAdventureIO.LIBRARY_PATH}/index.json`, { cache: 'no-cache' });
        if (resp.status === 404) return [];
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        const list = Array.isArray(data) ? data : data?.adventures;
        const text = v => String(v ?? '').trim();
        // `file` stays inside library/: no absolute paths, no "..", no schemes
        const safeFile = f => f && !/^([a-z][a-z0-9+.-]*:|[\\/])/i.test(f) && !f.split(/[\\/]/).includes('..');

        const groups = new Map();
        for (const raw of Array.isArray(list) ? list : []) {
            const entry = { id: text(raw?.id), title: text(raw?.title), author: text(raw?.author), description: text(raw?.description), file: text(raw?.file), setName: text(raw?.setName), nameplate: text(raw?.nameplateImage), backgroundFolder: text(raw?.backgroundFolder) };
            if (!entry.id || !safeFile(entry.file)) continue;
            const key = entry.id.toLowerCase();
            const group = groups.get(key) ?? { id: entry.id, title: '', author: '', description: '', nameplate: '', backgroundFolder: '', entries: [] };
            group.title ||= entry.title;
            group.author ||= entry.author;
            group.description ||= entry.description;
            group.nameplate ||= entry.nameplate;
            group.backgroundFolder ||= entry.backgroundFolder;
            group.entries.push(entry);
            groups.set(key, group);
        }
        return [...groups.values()].map(group => ({ ...group, title: group.title || game.modules.get(group.id)?.title || group.id }));
    }

    // Reads every collection file of a library adventure into one list of sets (same shape as fetchSets).
    // `setName` of an entry names the file's set when the file holds exactly one. Equal set names get " (2)", " (3)"…
    static async fetchLibrarySets(adventure) {
        try {
            const fallback = game.i18n.localize('vn.io.defaultSetName');
            const sets = [];
            for (const entry of adventure.entries) {
                const resp = await fetch(`${VNAdventureIO.LIBRARY_PATH}/${entry.file}`, { cache: 'no-cache' });
                if (!resp.ok) throw new Error(`${entry.file}: HTTP ${resp.status}`);
                const part = VNAdventureIO.normalizeSets(await resp.json(), entry.setName || fallback);
                if (entry.setName && part.length === 1) { part[0].name = entry.setName; part[0].implicit = false; }
                for (const set of part) {
                    const base = set.name;
                    for (let n = 2; sets.some(s => VNAdventureIO.sameSetName(s.name, set.name)); n++) set.name = `${base} (${n})`;
                    sets.push(set);
                }
            }
            if (!sets.length) throw new Error('empty');
            return sets;
        } catch (err) {
            ui.notifications.error(game.i18n.format('vn.io.loadError', { moduleId: adventure.id, msg: err.message }));
            return [];
        }
    }

    // Merge imported presets into game.settings
    // overwrite=false: skip duplicates; overwrite=true: replace existing by id
    // overwriteIds: replace only these existing IDs when overwrite=false
    // folderOpts: null = keep folderIds as-is; { importFolders: true, folders: [] } = recreate structure;
    //             { importFolders: false } = set all folderIds to null
    // tags: strings added to every imported preset (e.g. module and set names)
    static async mergeImport(presets, overwrite = false, folderOpts = null,
        { overwriteIds = [], replace = false, tags = [], expectedCollection } = {}) {
        if (!presets.length && !replace) return 0;
        const folderIdMap = folderOpts?.importFolders && folderOpts.folders?.length
            ? await VNFolders.importTree(folderOpts.folders)
            : new Map();

        // folderOpts === null: keep folderIds as they are
        const moveToFolder = folderOpts === null ? null : (p) => {
            if (!folderOpts.importFolders) return { ...p, folderId: null };
            if (p.folderId) return { ...p, folderId: folderIdMap.get(p.folderId) ?? null };
            return p;
        };
        const transform = (moveToFolder || tags.length)
            ? (p) => VNAdventureIO.withTags(moveToFolder ? moveToFolder(p) : p, tags)
            : null;
        return VNPresets.importMany(presets, { overwrite, overwriteIds, replace, transform, expectedCollection });
    }

    // Split presets into fresh (new) and dupes (id already in world)
    static async classifyImport(presets) {
        const existing = await VNPresets.getAll();
        const fresh = presets.filter(p => !Object.hasOwn(existing, p.id));
        const dupes = presets.filter(p => Object.hasOwn(existing, p.id));
        return { fresh, dupes };
    }

    static exportFolders(presets, full) {
        const folders = Object.values(VNFolders.getAll());
        return full ? folders : selectedFolders(presets, folders);
    }

    // Download presets as a JSON file to the user's downloads folder
    static exportToFile(presets, { full = false } = {}) {
        if (!presets.length) return;
        const filename = `vn-presets-${new Date().toISOString().slice(0, 10)}.json`;
        const folders = this.exportFolders(presets, full);
        const payload = JSON.stringify({ version: 2, presets, folders }, null, 2);
        const blob = new Blob([payload], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.style.display = 'none';
        document.body.appendChild(a);
        // bubbles:false prevents Foundry's global click handlers from intercepting
        a.dispatchEvent(new MouseEvent('click', { bubbles: false, cancelable: true }));
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    // JSON snippet to paste into the adventure module's module.json
    // opts: { nameplate?: string, backgroundFolder?: string }
    static moduleJsonSnippet(opts = {}) {
        const lines = [`    "vnPresetsFile": "${INTEGRATION_SUBPATH}/${PRESETS_FILE}"`];
        if (opts.nameplate) lines.push(`    "nameplateImage": "${opts.nameplate}"`);
        if (opts.backgroundFolder) lines.push(`    "backgroundFolder": "${opts.backgroundFolder}"`);
        return `"flags": {\n  "player-queue": {\n${lines.join(',\n')}\n  }\n}`;
    }
}
