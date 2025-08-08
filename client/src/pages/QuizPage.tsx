import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDeck } from "../hooks/useDeck.js";
import { useAppStore, type Card, type Deck } from "../store/useAppStore.js";
import { now } from "../utils/srs.js";
import { shuffle } from "../utils/shuffle.js";
import PageShell from "../components/PageShell.jsx";

function pickDueCards(deck: Deck) {
  const t = now();
  const due = deck.cards.filter((c) => (c.dueAt ?? 0) <= t);
  if (due.length > 0) return shuffle(due);
  return shuffle(deck.cards);
}

export default function QuizPage() {
  const { deckId } = useParams();
  const deck = useDeck(deckId as string);
  const recordAnswer = useAppStore((s) => s.recordAnswer);
  const addSession = useAppStore((s) => s.addSession);
  const navigate = useNavigate();
  const [cards, setCards] = useState<Card[]>([]);
  const [idx, setIdx] = useState(0);
  const [showBack, setShowBack] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  useEffect(() => {
    if (deck) setCards(pickDueCards(deck));
  }, [deckId, deck?.cards.length]);
  useEffect(() => {
    setIdx(0);
    setShowBack(false);
    setCorrectCount(0);
    setWrongCount(0);
  }, [cards.length]);
  if (!deck) return <PageShell title="Deck not found" />;
  const done = idx >= cards.length || cards.length === 0;
  function handleAnswer(isCorrect: boolean) {
    const card = cards[idx];
    recordAnswer(deck!.id, card.id, isCorrect);
    setIdx((v) => v + 1);
    setShowBack(false);
    if (isCorrect) setCorrectCount((v) => v + 1);
    else setWrongCount((v) => v + 1);
  }
  function finishSession() {
    addSession({
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      deckId: deck!.id,
      deckName: deck!.name,
      at: now(),
      total: cards.length,
      correct: correctCount,
      wrong: wrongCount,
    });
    navigate(`/deck/${deck!.id}`);
  }
  return (
    <PageShell
      title={`Study • ${deck.name}`}
      actions={
        <button onClick={finishSession} className="px-3 py-1.5 rounded border">
          Finish
        </button>
      }
    >
      {done ? (
        <div className="rounded-xl border bg-white p-6 text-center">
          <div className="text-3xl font-semibold mb-2">Session complete</div>
          <div className="text-gray-600 mb-4">
            {correctCount} correct, {wrongCount} incorrect
          </div>
          <div className="flex items-center justify-center gap-2">
            <button
              className="px-3 py-2 rounded bg-gray-900 text-white"
              onClick={() => navigate(`/deck/${deck.id}`)}
            >
              Back to deck
            </button>
            <button
              className="px-3 py-2 rounded border"
              onClick={() => navigate(`/quiz/${deck.id}`)}
            >
              Study again
            </button>
          </div>
        </div>
      ) : (
        <div className="max-w-xl mx-auto">
          <div className="rounded-xl border bg-white p-6">
            <div className="text-sm text-gray-600 mb-2">
              Card {idx + 1} of {cards.length}
            </div>
            <div className="text-2xl font-semibold mb-4">
              {showBack ? cards[idx].back : cards[idx].front}
            </div>
            <div className="flex items-center gap-2">
              {!showBack ? (
                <button
                  className="px-3 py-2 rounded bg-blue-600 text-white"
                  onClick={() => setShowBack(true)}
                >
                  Show Answer
                </button>
              ) : (
                <>
                  <button
                    className="px-3 py-2 rounded bg-green-600 text-white"
                    onClick={() => handleAnswer(true)}
                  >
                    Correct
                  </button>
                  <button
                    className="px-3 py-2 rounded bg-red-600 text-white"
                    onClick={() => handleAnswer(false)}
                  >
                    Incorrect
                  </button>
                </>
              )}
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-700">
            Correct {correctCount} • Incorrect {wrongCount}
          </div>
        </div>
      )}
    </PageShell>
  );
}
