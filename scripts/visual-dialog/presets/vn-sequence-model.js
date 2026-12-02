// Sequence data operations shared by the editor and runtime; no playback, DOM or Foundry reads.
import { STAGE_FIELDS, CAST_FIELDS } from '../scene/vn-scene-contract.js';
import { NAMEPLATE_STYLE_FIELDS } from '../overlay/vn-nameplate.js';
export { STAGE_FIELDS } from '../scene/vn-scene-contract.js';

export function hasActors(step) {
    return CAST_FIELDS.some(key => step?.[key]?.length);
}

export function sameCast(a, b) {
    return CAST_FIELDS.every(key => JSON.stringify(a?.[key] ?? []) === JSON.stringify(b?.[key] ?? []));
}

export function clearStage(step) {
    for (const key of STAGE_FIELDS) step[key] = CAST_FIELDS.includes(key) ? [] : {};
    delete step.portraitNameplates;
    return step;
}

/** Empty inheriting steps take the stage from the previous effective step.
 * An explicit empty step is a barrier. The requested step retains its own music/caption/settings.
 */
export function resolveStep(steps, index) {
    const step = steps[index];
    if (!step?.inheritActors || hasActors(step) || index <= 0) return step;
    let sourceIndex = index - 1;
    let nameplates = step.portraitNameplates;
    while (sourceIndex > 0 && steps[sourceIndex]?.inheritActors && !hasActors(steps[sourceIndex])) {
        nameplates ??= steps[sourceIndex].portraitNameplates;
        sourceIndex--;
    }
    const source = steps[sourceIndex];
    if (!hasActors(source)) return step;
    const merged = { ...step };
    for (const key of STAGE_FIELDS) merged[key] = structuredClone(source[key]);
    merged.portraitNameplates = structuredClone(nameplates ?? source.portraitNameplates);
    return merged;
}

/** Keep the cast inherited while retaining nameplates edited for this step, including an explicit reset. */
export function retainInheritedStage(steps, index, edited) {
    const original = steps[index];
    if (!original.inheritActors || hasActors(original) || !sameCast(edited, resolveStep(steps, index))) return;
    const styles = edited.portraitNameplates ?? {};
    const inherited = resolveStep(steps, index - 1)?.portraitNameplates ?? {};
    const ids = Object.keys(styles);
    const sameStyles = ids.length === Object.keys(inherited).length && ids.every(id => Object.hasOwn(inherited, id)
        && NAMEPLATE_STYLE_FIELDS.every(key => styles[id][key] === inherited[id][key]));
    clearStage(edited);
    if (!sameStyles) edited.portraitNameplates = styles;
}

/** Empty music means the latest explicit track before this step. */
export function inheritedMusic(steps, index) {
    for (let i = index - 1; i >= 0; i--) if (steps[i]?.musicUuid) return steps[i].musicUuid;
    return null;
}
