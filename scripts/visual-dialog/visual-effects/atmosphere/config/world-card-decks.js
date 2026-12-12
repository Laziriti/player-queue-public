/** World decks offered by the effect settings. Hands and piles are separate Cards types. */
export function worldCardDecks() {
    return (globalThis.game?.cards?.contents ?? [])
        .filter(deck => deck.type === 'deck' && deck.visible !== false)
        .sort((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
}

/** The worker receives asset paths and paired indices, never Foundry documents. */
export function worldCardSprites(deckId) {
    const deck = deckId && globalThis.game?.cards?.get(deckId);
    if (deck?.type !== 'deck') return null;
    const images = [], indices = new Map(), palettes = [];
    const imageIndex = path => {
        if (!path) return -1;
        if (!indices.has(path)) {
            indices.set(path, images.length);
            images.push(path);
        }
        return indices.get(path);
    };
    for (const card of deck.cards?.contents ?? []) {
        const face = card.faces?.[card.face]?.img || card.faces?.find(side => side.img)?.img;
        const back = card.back?.img;
        if (face || back) palettes.push({ face: imageIndex(face), back: imageIndex(back) });
    }
    return palettes.length ? { images, creature: { kind: 'worldCard', palettes } } : null;
}
