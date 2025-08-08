import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppStore } from "../store/useAppStore";
import { useDeck } from "../hooks/useDeck";
import { now } from "../utils/srs";
import PageShell from "../components/PageShell";

export default function DeckPage() {
  const { deckId } = useParams();
  const deck = useDeck(deckId as string);
  const updateDeck = useAppStore((s) => s.updateDeck);
  const deleteDeck = useAppStore((s) => s.deleteDeck);
  const addCard = useAppStore((s) => s.addCard);
  const deleteCard = useAppStore((s) => s.deleteCard);
  const updateCard = useAppStore((s) => s.updateCard);
  const navigate = useNavigate();
  const [title, setTitle] = useState(deck?.name ?? "");
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");
  useEffect(() => setTitle(deck?.name ?? ""), [deck?.name]);
  if (!deck) return <PageShell title="Deck not found" />;
  return (
    <PageShell
      title={`Deck • ${deck.name}`}
      actions={
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(`/quiz/${deck.id}`)}
            className="px-3 py-1.5 rounded bg-green-600 text-white"
          >
            Study
          </button>
          <button
            onClick={() => {
              deleteDeck(deck.id);
              navigate("/");
            }}
            className="px-3 py-1.5 rounded bg-red-600 text-white"
          >
            Delete
          </button>
        </div>
      }
    >
      <div className="flex items-center gap-2 mb-4">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="px-3 py-2 border rounded w-full max-w-md"
        />
        <button
          className="px-3 py-2 rounded bg-gray-900 text-white"
          onClick={() =>
            updateDeck(deck.id, { name: title.trim() || deck.name })
          }
        >
          Save
        </button>
      </div>
      <div className="rounded-xl border bg-white p-4 mb-4">
        <div className="font-medium mb-3">Add Card</div>
        <div className="grid sm:grid-cols-2 gap-2">
          <input
            value={front}
            onChange={(e) => setFront(e.target.value)}
            placeholder="Front"
            className="px-3 py-2 border rounded"
          />
          <input
            value={back}
            onChange={(e) => setBack(e.target.value)}
            placeholder="Back"
            className="px-3 py-2 border rounded"
          />
        </div>
        <div className="mt-3">
          <button
            className="px-3 py-2 rounded bg-blue-600 text-white disabled:opacity-50"
            disabled={!front.trim() || !back.trim()}
            onClick={() => {
              addCard(deck.id, front.trim(), back.trim());
              setFront("");
              setBack("");
            }}
          >
            Add
          </button>
        </div>
      </div>
      <div className="rounded-xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-3">Front</th>
              <th className="p-3">Back</th>
              <th className="p-3">Due</th>
              <th className="p-3">Ease</th>
              <th className="p-3">Int</th>
              <th className="p-3">Reps</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {deck.cards.map((c) => (
              <tr key={c.id} className="border-b last:border-0">
                <td className="p-3 align-top max-w-xs truncate" title={c.front}>
                  {c.front}
                </td>
                <td className="p-3 align-top max-w-xs truncate" title={c.back}>
                  {c.back}
                </td>
                <td className="p-3 align-top">
                  {new Date(c.dueAt ?? now()).toLocaleString()}
                </td>
                <td className="p-3 align-top">{(c.ease ?? 2.5).toFixed(2)}</td>
                <td className="p-3 align-top">{c.interval ?? 0} d</td>
                <td className="p-3 align-top">{c.repetitions ?? 0}</td>
                <td className="p-3 align-top">
                  <div className="flex gap-2">
                    <button
                      className="px-2 py-1 border rounded"
                      onClick={() =>
                        updateCard(deck.id, c.id, { dueAt: now() })
                      }
                    >
                      Reset Due
                    </button>
                    <button
                      className="px-2 py-1 border rounded"
                      onClick={() => deleteCard(deck.id, c.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
}
