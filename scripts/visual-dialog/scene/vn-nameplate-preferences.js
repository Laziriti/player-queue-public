import { isNameplateStyle, NAMEPLATE_STYLE_FIELDS } from '../overlay/vn-nameplate.js';
import { VNStore } from '../presets/vn-store.js';
import { MODULE_ID, ACTOR_NAMEPLATES_SETTING_KEY } from '../vn-constants.js';

export const NAMEPLATE_PREFERENCES_CHANGED = 'pqNameplatePreferencesChanged';
export const NAMEPLATE_MEMORY_SETTINGS = {
    all: 'rememberNameplatesAll',
    linked: 'rememberNameplatesLinked',
    players: 'rememberNameplatesPlayers',
};

export function registerNameplatePreferences() {
    const onChange = () => Hooks.callAll(NAMEPLATE_PREFERENCES_CHANGED);
    for (const key of Object.values(NAMEPLATE_MEMORY_SETTINGS)) {
        game.settings.register(MODULE_ID, key, {
            name: `settings.${key}.name`, hint: `settings.${key}.hint`,
            scope: 'world', config: false, type: Boolean, default: false, onChange,
        });
    }
    game.settings.register(MODULE_ID, ACTOR_NAMEPLATES_SETTING_KEY, {
        name: 'Actor nameplate preferences', scope: 'world', config: false, type: Object, default: {}, onChange,
    });
}

function setting(key) {
    return game.settings.settings?.has(`${MODULE_ID}.${key}`) ? game.settings.get(MODULE_ID, key) : undefined;
}

export function nameplatePreferences() {
    const all = !!setting(NAMEPLATE_MEMORY_SETTINGS.all);
    const linked = !!setting(NAMEPLATE_MEMORY_SETTINGS.linked);
    const players = !!setting(NAMEPLATE_MEMORY_SETTINGS.players);
    const playerActors = new Set(players ? game.users.contents.filter(user => !user.isGM)
        .map(user => user._source?.character ?? user.character?.id).filter(Boolean) : []);
    const entries = all || linked || players ? setting(ACTOR_NAMEPLATES_SETTING_KEY) ?? {} : {};
    return { all, linked, playerActors, entries };
}

export function remembersNameplate(preferences, actorId, linked) {
    return !!actorId && (preferences.all || (preferences.linked && linked) || preferences.playerActors.has(actorId));
}

export function rememberedNameplate(preferences, actorId) {
    const entry = preferences.entries[actorId];
    return entry && remembersNameplate(preferences, actorId, entry.linked === true) && isNameplateStyle(entry.style)
        ? entry.style : {};
}

/** Save only fields edited in this dialog. Choosing the world style clears that actor's saved value. */
export async function rememberNameplate(actorId, linked, before, after) {
    if (!game.user.isGM || !remembersNameplate(nameplatePreferences(), actorId, linked)) return;
    const changes = NAMEPLATE_STYLE_FIELDS.filter(key => after[key] !== undefined && after[key] !== before[key]);
    if (!changes.length) return;
    await VNStore.mutate(ACTOR_NAMEPLATES_SETTING_KEY, draft => {
        const saved = Object.hasOwn(draft, actorId) ? draft[actorId]?.style : null;
        const style = isNameplateStyle(saved) ? { ...saved } : {};
        for (const key of changes) {
            if (after[key] === null) delete style[key];
            else style[key] = after[key];
        }
        if (Object.keys(style).length) Object.defineProperty(draft, actorId, {
            value: { style, linked }, enumerable: true, configurable: true, writable: true,
        });
        else delete draft[actorId];
    });
}
