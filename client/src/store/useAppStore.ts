// FILE: src/store/useAppStore.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { uuid, now, schedule } from "../utils/srs";

export interface Card {
  id: string;
  front: string;
  back: string;
  ease: number;
  repetitions: number;
  interval: number;
  dueAt: number;
  lapses: number;
}

export interface Deck {
  id: string;
  name: string;
  createdAt: number;
  cards: Card[];
}

export interface Session {
  id: string;
  deckId: string;
  deckName: string;
  at: number;
  total: number;
  correct: number;
  wrong: number;
}

export interface ImportPayload {
  version: number;
  exportedAt: string;
  data: {
    decks: Deck[];
    sessions: Session[];
  };
}

interface AppState {
  decks: Deck[];
  sessions: Session[];
  addDeck: (name: string) => void;
  updateDeck: (deckId: string, patch: Partial<Deck>) => void;
  deleteDeck: (deckId: string) => void;
  addCard: (deckId: string, front: string, back: string) => void;
  updateCard: (deckId: string, cardId: string, patch: Partial<Card>) => void;
  deleteCard: (deckId: string, cardId: string) => void;
  recordAnswer: (deckId: string, cardId: string, correct: boolean) => void;
  addSession: (session: Session) => void;
  clearAll: () => void;
  importData: (payload: ImportPayload) => void;
  exportData: () => void;
}

function defaultDeck(): Deck {
  const id = uuid();
  const cards: Card[] = [
    {
      id: uuid(),
      front: "What is Amazon S3?",
      back: "Object storage service for storing and retrieving any amount of data.",
      ease: 2.5,
      repetitions: 0,
      interval: 0,
      dueAt: now(),
      lapses: 0,
    },
    {
      id: uuid(),
      front: "VPC stands for?",
      back: "Virtual Private Cloud.",
      ease: 2.5,
      repetitions: 0,
      interval: 0,
      dueAt: now(),
      lapses: 0,
    },
    {
      id: uuid(),
      front: "RDS is for?",
      back: "Managed relational databases.",
      ease: 2.5,
      repetitions: 0,
      interval: 0,
      dueAt: now(),
      lapses: 0,
    },
  ];
  return { id, name: "Sample Deck", createdAt: now(), cards };
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      decks: [defaultDeck()],
      sessions: [],
      addDeck: (name) =>
        set((s) => ({
          decks: [
            ...s.decks,
            { id: uuid(), name, createdAt: now(), cards: [] },
          ],
        })),
      updateDeck: (deckId, patch) =>
        set((s) => ({
          decks: s.decks.map((d) => (d.id === deckId ? { ...d, ...patch } : d)),
        })),
      deleteDeck: (deckId) =>
        set((s) => ({ decks: s.decks.filter((d) => d.id !== deckId) })),
      addCard: (deckId, front, back) =>
        set((s) => ({
          decks: s.decks.map((d) =>
            d.id === deckId
              ? {
                  ...d,
                  cards: [
                    ...d.cards,
                    {
                      id: uuid(),
                      front,
                      back,
                      ease: 2.5,
                      repetitions: 0,
                      interval: 0,
                      dueAt: now(),
                      lapses: 0,
                    },
                  ],
                }
              : d
          ),
        })),
      updateCard: (deckId, cardId, patch) =>
        set((s) => ({
          decks: s.decks.map((d) =>
            d.id === deckId
              ? {
                  ...d,
                  cards: d.cards.map((c) =>
                    c.id === cardId ? { ...c, ...patch } : c
                  ),
                }
              : d
          ),
        })),
      deleteCard: (deckId, cardId) =>
        set((s) => ({
          decks: s.decks.map((d) =>
            d.id === deckId
              ? { ...d, cards: d.cards.filter((c) => c.id !== cardId) }
              : d
          ),
        })),
      recordAnswer: (deckId, cardId, correct) => {
        const deck = get().decks.find((d) => d.id === deckId);
        if (!deck) return;
        const card = deck.cards.find((c) => c.id === cardId);
        if (!card) return;
        const updated = schedule(card as any, correct);
        get().updateCard(deckId, cardId, updated);
      },
      addSession: (session) =>
        set((s) => ({ sessions: [session, ...s.sessions] })),
      clearAll: () => set({ decks: [], sessions: [] }),
      importData: (payload) => {
        if (!payload || !payload.data) return;
        const { decks, sessions } = payload.data;
        set({ decks: decks ?? [], sessions: sessions ?? [] });
      },
      exportData: () => {
        const { decks, sessions } = get();
        const blob = new Blob(
          [
            JSON.stringify(
              {
                version: 1,
                exportedAt: new Date().toISOString(),
                data: { decks, sessions },
              },
              null,
              2
            ),
          ],
          { type: "application/json" }
        );
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `flashcards_export_${new Date()
          .toISOString()
          .slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      },
    }),
    {
      name: "flashcards-srs-store",
      storage: createJSONStorage(() => localStorage),
      version: 1,
    }
  )
);
