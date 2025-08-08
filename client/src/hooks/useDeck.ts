import { useAppStore, type Deck } from "../store/useAppStore.js";
import { now } from "../utils/srs.js";
export function useDeck(deckId: number | string) {
  const decks = useAppStore((s) => s.decks);
  return decks.find((d) => d.id === deckId);
}
export function deckDueCount(deck: Deck) {
  const t = now();
  return deck.cards.filter((c) => (c.dueAt ?? 0) <= t).length;
}
