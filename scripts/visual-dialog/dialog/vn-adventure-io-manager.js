// ============================================================
// vn-adventure-io-manager.js — вкладка "Adventure IO": экспорт/импорт пресетов в модули
// ============================================================

import { promptDialog } from '../../utils/dialog.js';
import { VNPresets } from '../presets/vn-presets.js';
import { MODULE_ID } from '../vn-constants.js';
import { VNAdventureIO, selectedFolders, inspectImportResources } from '../presets/vn-adventure-io.js';
import { applyNameplateImage } from '../overlay/vn-nameplate.js';
import { decodePath } from '../../utils/paths.js';
import { buildIOPresetGroups, buildIOTab, buildModulesList, buildSetHint, buildImportSets, buildLibraryList,
    buildExportInstructions, buildEmptyHint, buildImportWarning, buildImportMessage,
    buildFolderImportMessage, IO_SPINNER, buildCopyButton } from './vn-adventure-io-view.js';
import { VNBackgroundManager } from './vn-background-manager.js';

export class VNAdventureIOManager {
    constructor() {
        this.viewMode = 'detailed';
        this.groupMode = 'scenes';
        this.foundModules = [];
        this.selectedModuleId = null;
        this.moduleSets = [];        // sets of the module being imported from: [{ name, presets, folders }]
        this.selectedSetIndex = 0;
        this.modulePresets = [];     // presets / folders of the selected set
        this.moduleFolders = [];
        this.existingSets = [];      // sets already stored in the export target module (for the name hint)
        this.importSource = null;    // what the loaded sets came from: { kind: 'module' | 'library' | 'file', id, title }
        this.loadVersion = 0;
        this.importing = false;
        this.library = null;         // adventures of the built-in library (null = not opened yet)
        this.libraryQuery = '';
        this.libraryActiveOnly = false;
        this._hooks = null;
    }

    /** Last chosen mode of the tab (export / import); a failing storage just means "export" */
    static MODE_KEY = 'player-queue.vn-io-mode';

    _loadMode() {
        try { return localStorage.getItem(VNAdventureIOManager.MODE_KEY) === 'import' ? 'import' : 'export'; } catch { return 'export'; }
    }

    _saveMode(mode) {
        try { localStorage.setItem(VNAdventureIOManager.MODE_KEY, mode); } catch { /* storage unavailable */ }
    }

    _setMode(root, mode) {
        const tab = root.querySelector('.vn-io-tab');
        if (!tab) return;
        tab.dataset.mode = mode;
        root.querySelectorAll('.vn-io-mode-btn').forEach(b => {
            const on = b.dataset.mode === mode;
            b.classList.toggle('active', on);
            b.setAttribute('aria-selected', on ? 'true' : 'false');
            b.tabIndex = on ? 0 : -1;
        });
        this._saveMode(mode);
    }

    generateTab(sorted) {
        let nameplate = '';
        try { nameplate = game.settings.get(MODULE_ID, 'nameplateImage') || ''; } catch { /* unavailable */ }
        return buildIOTab({
            exportList: this._buildIOPresetGroups(sorted, 'exp', true, this.groupMode),
            empty: sorted.length === 0, mode: this._loadMode(), groupMode: this.groupMode,
            viewMode: this.viewMode, modules: [...game.modules.values()], nameplate,
            backgroundFolder: VNBackgroundManager.getCustomFolder() || '',
        });
    }

    _buildIOPresetGroups(presets, idPrefix, allChecked = false, groupBy = 'scenes') {
        return buildIOPresetGroups(VNAdventureIO.selectionGroups(presets, groupBy), idPrefix, allChecked, this.viewMode);
    }

    _updateIOExportCounter(root) {
        const checked = root.querySelectorAll('#vn-io-export-list .vn-io-preset-cb:checked').length;
        const total = root.querySelectorAll('#vn-io-export-list .vn-io-preset-cb').length;
        const count = root.querySelector('#vn-io-export-count');
        if (count) {
            count.textContent = total ? game.i18n.format('vn.dialog.ioSelectedOf', { count: checked, total }) : '';
            count.classList.toggle('is-none', checked === 0);
        }
        const label = root.querySelector('#vn-io-export-label');
        if (label) label.textContent = checked > 0 ? game.i18n.format('vn.dialog.exportSelectedCount', {count: checked}) : game.i18n.localize('vn.dialog.exportSelected');
        const fileLabel = root.querySelector('#vn-io-file-label');
        if (fileLabel) fileLabel.textContent = game.i18n.format('vn.dialog.ioDownloadCount', { count: checked });
        root.querySelectorAll('#vn-io-export-btn, #vn-io-export-file-btn').forEach(button => { button.disabled = !checked; });
    }

    async _updateIOImportCounter(root) {
        const ids = [...root.querySelectorAll('#vn-io-import-presets .vn-io-preset-cb:checked')].map(cb => cb.value);
        const checked = ids.length;
        const label = root.querySelector('#vn-io-import-label');
        if (label) label.textContent = this.importing ? game.i18n.localize('vn.dialog.ioChecking')
            : checked > 0 ? game.i18n.format('vn.dialog.importSelectedCount', {count: checked}) : game.i18n.localize('vn.dialog.importSelected');
        root.querySelectorAll('#vn-io-import-btn, #vn-io-replace-btn').forEach(button => { button.disabled = this.importing || !checked; });
        const summary = root.querySelector('#vn-io-import-summary');
        if (summary && this.importSource) {
            const existing = await VNPresets.getAll();
            if (!this.importSource) return;
            const dupes = ids.filter(id => Object.hasOwn(existing, id)).length;
            summary.textContent = game.i18n.format('vn.dialog.ioSummary', {
                name: this.importSource.title, total: this.modulePresets.length, fresh: checked - dupes, dupes,
            });
        }
    }

    _renderModulesList(root) {
        const listEl = root.querySelector('#vn-io-modules-list');
        if (!listEl) return;
        if (!this.foundModules.length) {
            listEl.innerHTML = buildEmptyHint('vn.dialog.noModulesFound');
            return;
        }
        listEl.innerHTML = buildModulesList(this.foundModules, this.selectedModuleId);
        this._attachModuleLoadListeners(root);
    }

    /** Export: tells whether the typed name creates a set or updates one already stored in the target module, and lists the existing sets */
    _renderSetHint(root) {
        const hint = root.querySelector('#vn-io-set-hint');
        if (!hint) return;
        const moduleId = root.querySelector('#vn-io-module-id')?.value?.trim();
        if (!moduleId) { hint.innerHTML = ''; return; }
        const name = root.querySelector('#vn-io-set-name')?.value?.trim() || game.i18n.localize('vn.io.defaultSetName');
        const existing = this.existingSets.find(set => VNAdventureIO.sameSetName(set.name, name));
        hint.innerHTML = buildSetHint(this.existingSets, name, existing);
    }

    /** Import: when the module offers several sets the GM picks one here; the preset list below shows only that set */
    _renderImportSets(root) {
        const el = root.querySelector('#vn-io-import-sets');
        if (!el) return;
        if (this.moduleSets.length < 2) { el.hidden = true; el.innerHTML = ''; return; }
        el.hidden = false;
        el.innerHTML = buildImportSets(this.moduleSets, this.selectedSetIndex);
    }

    /** Tags the import can add to every preset: the module title and the set name (omitted when the file never named its set) */
    _importTags() {
        const set = this.moduleSets[this.selectedSetIndex];
        return [this.importSource?.title || this.importSource?.id, set && !set.implicit ? set.name : null]
            .map(t => String(t ?? '').trim()).filter(Boolean);
    }

    _renderImportTagsLabel(root) {
        const label = root.querySelector('#vn-io-import-tags-label');
        if (!label) return;
        label.textContent = game.i18n.format('vn.dialog.importTagsLabel', { tags: this._importTags().map(t => `«${t}»`).join(', ') });
    }

    _selectImportSet(index) {
        this.selectedSetIndex = index;
        const set = this.moduleSets[index];
        // The last occurrence of an ID wins, matching overwrite semantics in the store.
        const valid = VNPresets.sanitizeImport(set?.presets ?? []);
        this.modulePresets = [...new Map(valid.map(p => [p.id, p])).values()];
        this.moduleFolders = set?.folders ?? [];
    }

    _renderImportPresets(root, preserve = false) {
        const listEl = root.querySelector('#vn-io-import-presets');
        const footer = root.querySelector('#vn-io-import-footer');
        if (!listEl) return;
        const file = this.importSource?.kind === 'file';
        const replacement = root.querySelector('#vn-io-replace');
        replacement.hidden = !file || !this.modulePresets.length;
        replacement.open = false;
        root.querySelector('#vn-io-import-summary').textContent = '';
        if (!this.modulePresets.length) {
            listEl.innerHTML = this.importSource ? buildEmptyHint('vn.dialog.noPresetsInModule') : '';
            if (footer) footer.hidden = true;
            return;
        }
        const selected = preserve ? new Set([...listEl.querySelectorAll('.vn-io-preset-cb:checked')].map(cb => cb.value)) : null;
        listEl.innerHTML = this._buildIOPresetGroups(this.modulePresets, 'imp', file);
        if (selected) {
            listEl.querySelectorAll('.vn-io-preset-cb').forEach(cb => { cb.checked = selected.has(cb.value); });
            this._syncAllGroupCbs(listEl);
        }
        if (footer) footer.hidden = false;
        this._renderImportTagsLabel(root);
        this._updateIOImportCounter(root);
        listEl.closest('.vn-io-step')?.scrollIntoView?.({ block: 'nearest' });
    }

    // ── Built-in library ──

    _libraryAdventures() {
        const query = this.libraryQuery.trim().toLowerCase();
        const rank = { active: 0, inactive: 1, missing: 2 };
        return (this.library ?? [])
            .map(adv => ({ adv, status: VNAdventureIO.moduleStatus(adv.id) }))
            .filter(({ adv, status }) => (!this.libraryActiveOnly || status === 'active')
                && (!query || [adv.title, adv.id, adv.author].some(v => v.toLowerCase().includes(query))))
            .sort((a, b) => (rank[a.status] - rank[b.status]) || a.adv.title.localeCompare(b.adv.title));
    }

    _renderLibrary(root) {
        const listEl = root.querySelector('#vn-io-lib-list');
        const summaryEl = root.querySelector('#vn-io-lib-summary');
        if (!listEl || !summaryEl) return;
        const all = this.library ?? [];
        const count = status => all.filter(adv => VNAdventureIO.moduleStatus(adv.id) === status).length;
        summaryEl.textContent = all.length
            ? game.i18n.format('vn.dialog.librarySummary', { total: all.length, active: count('active'), inactive: count('inactive'), missing: count('missing') })
            : '';

        const items = this._libraryAdventures();
        if (!items.length) {
            listEl.innerHTML = buildEmptyHint(all.length ? 'vn.dialog.libraryNothing' : 'vn.dialog.libraryEmpty');
            return;
        }
        listEl.innerHTML = buildLibraryList(items, this.importSource);
    }

    /** Warns when the presets being imported use files of an adventure module that is not running */
    _renderImportWarn(root) {
        const el = root.querySelector('#vn-io-import-warn');
        if (!el) return;
        const status = this.importSource?.kind === 'library' ? VNAdventureIO.moduleStatus(this.importSource.id) : 'active';
        el.hidden = status === 'active';
        el.innerHTML = el.hidden ? '' : buildImportWarning(status, this.importSource.title);
    }

    async _toggleLibrary(root) {
        const panel = root.querySelector('#vn-io-library');
        if (!panel) return;
        if (!panel.hidden) { panel.hidden = true; return; }
        panel.hidden = false;
        try {
            this.library = await VNAdventureIO.readLibrary();
        } catch (err) {
            this.library = [];
            ui.notifications.error(game.i18n.format('vn.dialog.libraryError', { msg: err.message }));
        }
        this._renderLibrary(root);
    }

    async _loadLibraryAdventure(root, id, btn) {
        const adv = this.library?.find(a => a.id === id);
        if (!adv) return;
        btn.disabled = true;
        btn.innerHTML = IO_SPINNER;
        const version = ++this.loadVersion;
        const sets = await VNAdventureIO.fetchLibrarySets(adv);
        if (version !== this.loadVersion) return;
        this.importSource = { kind: 'library', id: adv.id, title: adv.title };
        this.selectedModuleId = null;
        this.moduleSets = sets;
        this._selectImportSet(0);
        if (this.foundModules.length) this._renderModulesList(root);
        this._renderLibrary(root);
        this._renderImportSets(root);
        this._renderImportWarn(root);
        this._renderImportPresets(root);
    }

    async _applyNameplate(path) {
        if (!path) return;
        await game.settings.set(MODULE_ID, 'nameplateImage', path);
        applyNameplateImage(path);
        ui.notifications.info(game.i18n.localize('vn.dialog.nameplateInstalled'));
    }

    async _applyBackgroundFolder(path) {
        if (!path) return;
        await game.settings.set(MODULE_ID, 'backgroundFolder', path);
        ui.notifications.info(game.i18n.format('vn.dialog.folderInstalled', { folder: path }));
    }

    /** "Set nameplate" / "set background folder" buttons of a module or library item */

    _attachModuleLoadListeners(root) {
        root.querySelectorAll('.vn-io-load-module').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                e.preventDefault();
                const moduleId = btn.dataset.moduleId;
                const mod = this.foundModules.find(m => m.id === moduleId);
                if (!mod) return;
                btn.disabled = true;
                btn.innerHTML = IO_SPINNER;
                const version = ++this.loadVersion;
                const sets = await VNAdventureIO.fetchSets(moduleId, mod.presetsFile);
                if (version !== this.loadVersion) return;
                this.selectedModuleId = moduleId;
                this.importSource = { kind: 'module', id: moduleId, title: mod.title };
                this.moduleSets = sets;
                this._selectImportSet(0);
                this._renderModulesList(root);
                this._renderLibrary(root);
                this._renderImportSets(root);
                this._renderImportWarn(root);
                this._renderImportPresets(root);
            });
        });

        root.querySelectorAll('#vn-io-modules-list .vn-io-apply-nameplate').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this._applyNameplate(this.foundModules.find(m => m.id === btn.dataset.moduleId)?.nameplate);
            });
        });

        root.querySelectorAll('#vn-io-modules-list .vn-io-apply-folder').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this._applyBackgroundFolder(this.foundModules.find(m => m.id === btn.dataset.moduleId)?.backgroundFolder);
            });
        });
    }

    /** The field shows a readable path, but the stored (possibly percent-encoded) one is exported while the text is untouched. */
    _folderValue(input) {
        const shown = input?.value?.trim() || '';
        const raw = input?.dataset.raw || '';
        return raw && decodePath(raw) === shown ? raw : shown;
    }

    _syncGroupCb(groupEl) {
        if (!groupEl) return;
        const cbs = [...groupEl.querySelectorAll('.vn-io-preset-cb')];
        const groupCb = groupEl.querySelector('.vn-io-group-cb');
        if (!groupCb || !cbs.length) return;
        const n = cbs.filter(cb => cb.checked).length;
        groupCb.checked = n === cbs.length;
        groupCb.indeterminate = n > 0 && n < cbs.length;
    }

    _syncAllGroupCbs(listEl) {
        listEl?.querySelectorAll('.vn-io-scene-group').forEach(g => this._syncGroupCb(g));
    }

    refreshExportList(root) {
        const listEl = root.querySelector('#vn-io-export-list');
        if (!listEl) return;
        VNPresets.getSorted().then(sorted => {
            if (!listEl.isConnected) return;
            const previous = [...listEl.querySelectorAll('.vn-io-preset-cb')];
            const selected = new Set(previous.filter(cb => cb.checked).map(cb => cb.value));
            listEl.innerHTML = sorted.length
                ? this._buildIOPresetGroups(sorted, 'exp', true, this.groupMode)
                : buildEmptyHint('vn.dialog.noPresetsToExport');
            if (selected.size !== previous.length) {
                listEl.querySelectorAll('.vn-io-preset-cb').forEach(cb => { cb.checked = selected.has(cb.value); });
                this._syncAllGroupCbs(listEl);
            }
            this._updateIOExportCounter(root);
        });
    }

    async _promptFolderImportChoice(importedFolders) {
        if (!importedFolders.length) return { importFolders: false };
        const choice = await promptDialog({
            window: { title: game.i18n.localize('vn.folders.importChoiceTitle') },
            classes: ['vn-confirm-dialog'],
            content: buildFolderImportMessage(importedFolders.length),
            buttons: [
                { action: 'recreate', label: game.i18n.localize('vn.folders.btnImportRecreateFolders'), icon: 'fas fa-folder-tree', default: true },
                { action: 'drop', label: game.i18n.localize('vn.folders.btnImportDropToRoot'), icon: 'fas fa-list' },
                { action: 'cancel', label: game.i18n.localize('vn.dialog.btnCancel') },
            ],
        }, { cancelValue: 'cancel' });
        if (!choice || choice === 'cancel') return null;
        return choice === 'recreate'
            ? { importFolders: true, folders: importedFolders }
            : { importFolders: false };
    }

    attachListeners(root, hooks = {}) {
        this._hooks = hooks;
        if (root._vnIODelegated) return;
        root._vnIODelegated = true;

        this._attachSelectionListeners(root);
        this._attachTargetListeners(root);
        this._attachLibraryListeners(root);

        // Export button
        root.querySelector('#vn-io-export-btn')?.addEventListener('click', async (e) => {
            e.preventDefault();
            return this._exportModule(root);
        });

        // Scan modules
        root.querySelector('#vn-io-scan-btn')?.addEventListener('click', (e) => {
            e.preventDefault();
            return this._scanModules(root);
        });

        // Export to file (browser download)
        root.querySelector('#vn-io-export-file-btn')?.addEventListener('click', async (e) => {
            e.preventDefault();
            return this._exportFile(root);
        });

        // Import from JSON file
        root.querySelector('#vn-io-import-file-btn')?.addEventListener('click', (e) => {
            e.preventDefault();
            root.querySelector('#vn-io-file-input')?.click();
        });

        root.querySelector('#vn-io-file-input')?.addEventListener('change', async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            e.target.value = '';
            return this._importFile(root, file);
        });

        // Import button
        root.querySelector('#vn-io-import-btn')?.addEventListener('click', async (e) => {
            e.preventDefault();
            return this._importSelected(root);
        });
        root.querySelector('#vn-io-replace-btn')?.addEventListener('click', () => this._importSelected(root, true));
    }

    _attachSelectionListeners(root) {
        // Export / import switch (the last choice is remembered)
        const modeBtns = [...root.querySelectorAll('.vn-io-mode-btn')];
        modeBtns.forEach(btn => {
            btn.addEventListener('click', (e) => { e.preventDefault(); this._setMode(root, btn.dataset.mode); });
            btn.addEventListener('keydown', (e) => {
                if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
                e.preventDefault();
                const next = modeBtns[(modeBtns.indexOf(btn) + (e.key === 'ArrowRight' ? 1 : modeBtns.length - 1)) % modeBtns.length];
                this._setMode(root, next.dataset.mode);
                next.focus();
            });
        });

        // View mode toggle
        root.querySelectorAll('.vn-io-view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.viewMode = btn.dataset.view;
                root.querySelectorAll('.vn-io-view-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.refreshExportList(root);
                if (this.modulePresets.length) this._renderImportPresets(root, true);
            });
        });

        // Export list grouping: by scene / by preset folder
        root.querySelectorAll('.vn-io-group-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.groupMode = btn.dataset.group;
                root.querySelectorAll('.vn-io-group-btn').forEach(b => b.classList.toggle('active', b === btn));
                this.refreshExportList(root);
            });
        });

        // Select/deselect all
        root.querySelectorAll('.vn-io-check-all').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const section = btn.dataset.section;
                const listId = section === 'export' ? '#vn-io-export-list' : '#vn-io-import-presets';
                const listEl = root.querySelector(listId);
                listEl?.querySelectorAll('.vn-io-preset-cb').forEach(cb => { cb.checked = true; });
                this._syncAllGroupCbs(listEl);
                section === 'export' ? this._updateIOExportCounter(root) : this._updateIOImportCounter(root);
            });
        });
        root.querySelectorAll('.vn-io-uncheck-all').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const section = btn.dataset.section;
                const listId = section === 'export' ? '#vn-io-export-list' : '#vn-io-import-presets';
                const listEl = root.querySelector(listId);
                listEl?.querySelectorAll('.vn-io-preset-cb').forEach(cb => { cb.checked = false; });
                this._syncAllGroupCbs(listEl);
                section === 'export' ? this._updateIOExportCounter(root) : this._updateIOImportCounter(root);
            });
        });

        // Delegated change listener — export list (survives innerHTML rebuilds)
        const exportListEl = root.querySelector('#vn-io-export-list');
        if (exportListEl && !exportListEl._ioListenerSet) {
            exportListEl._ioListenerSet = true;
            exportListEl.addEventListener('change', e => {
                if (e.target.classList.contains('vn-io-group-cb')) {
                    e.target.closest('.vn-io-scene-group')
                        ?.querySelectorAll('.vn-io-preset-cb')
                        .forEach(cb => { cb.checked = e.target.checked; });
                } else if (e.target.classList.contains('vn-io-preset-cb')) {
                    this._syncGroupCb(e.target.closest('.vn-io-scene-group'));
                }
                this._updateIOExportCounter(root);
            });
        }

        // Delegated change listener — import list
        const importListEl = root.querySelector('#vn-io-import-presets');
        if (importListEl && !importListEl._ioListenerSet) {
            importListEl._ioListenerSet = true;
            importListEl.addEventListener('change', e => {
                if (e.target.classList.contains('vn-io-group-cb')) {
                    e.target.closest('.vn-io-scene-group')
                        ?.querySelectorAll('.vn-io-preset-cb')
                        .forEach(cb => { cb.checked = e.target.checked; });
                } else if (e.target.classList.contains('vn-io-preset-cb')) {
                    this._syncGroupCb(e.target.closest('.vn-io-scene-group'));
                }
                this._updateIOImportCounter(root);
            });
        }

        this._updateIOExportCounter(root);

    }

    _attachTargetListeners(root) {
        root.querySelector('#vn-io-target')?.addEventListener('change', e => {
            e.target.closest('.vn-io-export-footer').dataset.target = e.target.value;
        });
        // Folder picker for export section
        root.querySelector('#vn-io-pick-folder-btn')?.addEventListener('click', (e) => {
            e.preventDefault();
            const input = root.querySelector('#vn-io-export-folder');
            const startPath = this._folderValue(input) || 'modules/player-queue/assets/scenes';
            const fp = new FilePicker({
                type: 'folder',
                current: startPath,
                callback: (folderPath) => {
                    if (!input) return;
                    input.dataset.raw = folderPath;
                    input.value = decodePath(folderPath);
                }
            });
            fp.browse(startPath);
        });

        // Set name: the hint shows whether the name creates a new set or updates one that the target module already has
        const moduleSelect = root.querySelector('#vn-io-module-id');
        moduleSelect?.addEventListener('change', async () => {
            const moduleId = moduleSelect.value.trim();
            this.existingSets = [];
            this._renderSetHint(root);
            if (!moduleId) return;
            const sets = await VNAdventureIO.readSets(moduleId);
            if (moduleSelect.value.trim() !== moduleId) return; // another module was picked meanwhile
            this.existingSets = sets;
            this._renderSetHint(root);
        });
        root.querySelector('#vn-io-set-name')?.addEventListener('input', () => this._renderSetHint(root));
        root.querySelector('#vn-io-set-hint')?.addEventListener('click', (e) => {
            const chip = e.target.closest('.vn-io-set-chip');
            if (!chip) return;
            e.preventDefault();
            root.querySelector('#vn-io-set-name').value = chip.dataset.name;
            this._renderSetHint(root);
        });
        root.querySelector('#vn-io-import-sets')?.addEventListener('click', (e) => {
            const chip = e.target.closest('.vn-io-set-chip');
            if (!chip) return;
            e.preventDefault();
            this._selectImportSet(Number(chip.dataset.index));
            this._renderImportSets(root);
            this._renderImportPresets(root);
        });

    }

    _attachLibraryListeners(root) {
        // Library: open / search / "only running modules" / load
        root.querySelector('#vn-io-library-btn')?.addEventListener('click', (e) => { e.preventDefault(); this._toggleLibrary(root); });
        root.querySelector('#vn-io-lib-search')?.addEventListener('input', (e) => { this.libraryQuery = e.target.value; this._renderLibrary(root); });
        root.querySelector('#vn-io-lib-active-only')?.addEventListener('change', (e) => { this.libraryActiveOnly = e.target.checked; this._renderLibrary(root); });
        root.querySelector('#vn-io-lib-list')?.addEventListener('click', (e) => {
            const adv = id => this.library?.find(a => a.id === id);
            const load = e.target.closest('.vn-io-lib-load');
            const plate = e.target.closest('.vn-io-apply-nameplate');
            const folder = e.target.closest('.vn-io-apply-folder');
            if (!load && !plate && !folder) return;
            e.preventDefault();
            if (load) this._loadLibraryAdventure(root, load.dataset.id, load);
            else if (plate) this._applyNameplate(adv(plate.dataset.id)?.nameplate);
            else this._applyBackgroundFolder(adv(folder.dataset.id)?.backgroundFolder);
        });

    }

    async _exportSelection(root) {
        const ids = [...root.querySelectorAll('#vn-io-export-list .vn-io-preset-cb:checked')].map(cb => cb.value);
        if (!ids.length) {
            ui.notifications.warn(game.i18n.localize('vn.dialog.selectAtLeastOnePreset'));
            return null;
        }
        const all = await VNPresets.getAll();
        if (ids.some(id => !Object.hasOwn(all, id))) {
            ui.notifications.warn(game.i18n.localize('vn.dialog.ioCollectionChanged'));
            this.refreshExportList(root);
            return null;
        }
        return { presets: ids.map(id => all[id]), full: ids.length === Object.keys(all).length };
    }

    async _exportModule(root) {
        const moduleId = root.querySelector('#vn-io-module-id')?.value?.trim();
        if (!moduleId) { ui.notifications.warn(game.i18n.localize('vn.dialog.specifyModuleId')); return; }
        const selection = await this._exportSelection(root);
        if (!selection) return;
        const nameplate = root.querySelector('#vn-io-nameplate')?.value || '';
        const backgroundFolder = this._folderValue(root.querySelector('#vn-io-export-folder'));
        const setName = root.querySelector('#vn-io-set-name')?.value?.trim() || game.i18n.localize('vn.io.defaultSetName');
        try {
            const { created, sets } = await VNAdventureIO.exportToModule(selection.presets, moduleId, setName, { full: selection.full });
            this.existingSets = sets;
            this._renderSetHint(root);
            ui.notifications.info(game.i18n.format(created ? 'vn.dialog.exportSetCreated' : 'vn.dialog.exportSetUpdated', {count: selection.presets.length, moduleId, set: setName}));
            this._showExportInstructions(moduleId, { nameplate, backgroundFolder, setName, created, setsTotal: sets.length });
        } catch (err) {
            ui.notifications.error(game.i18n.format('vn.dialog.exportError', {msg: err.message}));
        }
    }

    async _exportFile(root) {
        const selection = await this._exportSelection(root);
        if (!selection) return;
        VNAdventureIO.exportToFile(selection.presets, { full: selection.full });
        ui.notifications.info(game.i18n.format('vn.dialog.downloadingPresets', {count: selection.presets.length}));
    }

    async _importFile(root, file) {
        const version = ++this.loadVersion;
        this._clearImport(root);
        try {
            const { presets, folders } = await VNAdventureIO.readImportFile(file);
            if (version !== this.loadVersion) return;
            if (!presets.length) { ui.notifications.warn(game.i18n.localize('vn.dialog.noPresetsInFile')); return; }
            this.importSource = { kind: 'file', title: file.name };
            this.selectedModuleId = null;
            this.moduleSets = [{ presets, folders, implicit: true }];
            this._selectImportSet(0);
            if (this.foundModules.length) this._renderModulesList(root);
            this._renderLibrary(root);
            this._renderImportSets(root);
            this._renderImportWarn(root);
            this._renderImportPresets(root);
        } catch (err) {
            ui.notifications.error(game.i18n.format('vn.dialog.fileReadError', {msg: err.message}));
        }
    }

    async _confirmReplacement(presets, resources) {
        const all = await VNPresets.getAll();
        const current = Object.values(all);
        const expectedCollection = JSON.stringify(all);
        const retained = presets.filter(p => Object.hasOwn(all, p.id)).length;
        const summary = game.i18n.format('vn.dialog.ioReplaceSummary', {
            total: current.length, retained, removed: current.length - retained, final: presets.length,
        });
        const choice = await promptDialog({
            window: { title: game.i18n.localize('vn.dialog.ioReplaceCollection') },
            classes: ['vn-confirm-dialog', 'vn-io-confirm'],
            content: buildImportMessage([summary, game.i18n.localize('vn.dialog.ioFileLinks')], resources),
            buttons: [
                { action: 'cancel', label: game.i18n.localize('vn.dialog.btnCancel'), default: true },
                ...(current.length ? [{ action: 'backup', label: game.i18n.localize('vn.dialog.ioBackup'), icon: 'fas fa-download' }] : []),
                { action: 'replace', label: game.i18n.localize('vn.dialog.btnReplaceAll'), icon: 'fas fa-trash' },
            ],
        });
        if (choice === 'backup') VNAdventureIO.exportToFile(current, { full: true });
        return choice === 'replace' ? expectedCollection : null;
    }

    async _importSelected(root, replace = false) {
        if (this.importing || (replace && this.importSource?.kind !== 'file')) return;
        const ids = new Set([...root.querySelectorAll('#vn-io-import-presets .vn-io-preset-cb:checked')].map(cb => cb.value));
        const presets = this.modulePresets.filter(p => ids.has(p.id));
        if (!presets.length) { ui.notifications.warn(game.i18n.localize('vn.dialog.selectAtLeastOnePreset')); return; }
        const folders = this.moduleFolders;
        const tags = root.querySelector('#vn-io-import-tags')?.checked ? this._importTags() : [];
        const source = this.importSource;
        const set = this.modulePresets;
        const pane = root.querySelector('.vn-io-pane-import');
        this.importing = true;
        pane.inert = true;
        this._updateIOImportCounter(root);
        try {
            const resources = await inspectImportResources(presets);
            if (!root.isConnected || source !== this.importSource || set !== this.modulePresets) return;
            if (replace) {
                const expectedCollection = await this._confirmReplacement(presets, resources);
                if (expectedCollection === null) return;
                await this._commitImport(root, presets, folders, { replace: true, expectedCollection, tags });
                return;
            }
            const { fresh, dupes } = await VNAdventureIO.classifyImport(presets);
            let choice = 'new-only';
            if (dupes.length || resources.missing.length || resources.unknown.length) {
                const summary = game.i18n.format('vn.dialog.ioImportSummary', { fresh: fresh.length, dupes: dupes.length });
                choice = await promptDialog({
                    window: { title: game.i18n.localize('vn.dialog.importPresetsDialogTitle') },
                    classes: ['vn-confirm-dialog', 'vn-io-confirm'],
                    content: buildImportMessage([summary], resources),
                    buttons: [
                        ...(fresh.length ? [{ action: 'new-only', label: game.i18n.format('vn.dialog.btnImportFreshCount', { count: fresh.length }), icon: 'fas fa-plus', default: true }] : []),
                        ...(dupes.length ? [{ action: 'overwrite', label: game.i18n.format('vn.dialog.ioWithOverwrite', { count: dupes.length }), icon: 'fas fa-sync' }] : []),
                        { action: 'cancel', label: game.i18n.localize('vn.dialog.btnCancel'), default: !fresh.length },
                    ],
                });
                if (!choice || choice === 'cancel') return;
            }
            const overwriteIds = choice === 'overwrite' ? dupes.map(p => p.id) : [];
            await this._commitImport(root, choice === 'new-only' ? fresh : presets, folders, { overwriteIds, tags });
        } catch (err) {
            ui.notifications.error(game.i18n.format('vn.dialog.ioImportError', { msg: err.message }));
        } finally {
            pane.inert = false;
            this.importing = false;
            this._updateIOImportCounter(root);
        }
    }

    async _commitImport(root, presets, folders, options) {
        const full = presets.length === this.modulePresets.length;
        const folderOpts = await this._promptFolderImportChoice(full ? folders : selectedFolders(presets, folders));
        if (folderOpts === null) return;
        const added = await VNAdventureIO.mergeImport(presets, false, folderOpts, options);
        ui.notifications.info(game.i18n.format('vn.dialog.importedPresets', {count: added}));
        this._hooks.onImported?.(root);
        this.refreshExportList(root);
    }

    _scanModules(root) {
        this.loadVersion++;
        this.foundModules = VNAdventureIO.scanModules();
        this._clearImport(root);
    }

    _clearImport(root) {
        this.selectedModuleId = null;
        this.importSource = null;
        this.moduleSets = [];
        this._selectImportSet(0);
        this._renderModulesList(root);
        this._renderLibrary(root);
        this._renderImportSets(root);
        this._renderImportWarn(root);
        this._renderImportPresets(root);
    }

    _showExportInstructions(moduleId, opts = {}) {
        const snippet = VNAdventureIO.moduleJsonSnippet(opts);

        const dialog = new foundry.applications.api.DialogV2({
            window: { title: game.i18n.localize('vn.dialog.exportDoneTitle'), icon: 'fas fa-check-circle' },
            classes: ['vn-instructions-dialog'],
            position: { width: 520 },
            content: buildExportInstructions(moduleId, opts, snippet),
            buttons: [{ action: 'ok', label: game.i18n.localize('vn.dialog.btnOk'), icon: 'fas fa-check', default: true }],
        });
        dialog.addEventListener('render', () => {
            dialog.element.querySelector('#vn-io-copy-snippet')?.addEventListener('click', async (e) => {
                e.preventDefault();
                await navigator.clipboard.writeText(snippet);
                const btn = dialog.element.querySelector('#vn-io-copy-snippet');
                if (!btn) return;
                btn.innerHTML = buildCopyButton(true);
                setTimeout(() => { btn.innerHTML = buildCopyButton(); }, 2000);
            });
        });
        dialog.render({ force: true });
    }
}
