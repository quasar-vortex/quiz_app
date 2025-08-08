import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppStore } from "../store/useAppStore";
import { deckDueCount } from "../hooks/useDeck";
import PageShell from "../components/PageShell";
import StatCard from "../components/StatCard";

export default function DashboardPage() {
  const decks = useAppStore((s) => s.decks);
  const addDeck = useAppStore((s) => s.addDeck);
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const totalCards = decks.reduce((a, d) => a + d.cards.length, 0);
  const totalDue = decks.reduce((a, d) => a + deckDueCount(d), 0);
  return (
    <PageShell
      title="Dashboard"
      actions={
        <button
          onClick={() => navigate("/import-export")}
          className="px-3 py-1.5 rounded bg-gray-900 text-white"
        >
          Import Export
        </button>
      }
    >
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <StatCard label="Decks" value={decks.length} />
        <StatCard label="Cards" value={totalCards} />
        <StatCard label="Due Now" value={totalDue} />
      </div>
      <div className="flex gap-2 mb-6">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New deck name"
          className="w-full max-w-sm px-3 py-2 border rounded"
        />
        <button
          className="px-3 py-2 rounded bg-blue-600 text-white disabled:opacity-50"
          disabled={!name.trim()}
          onClick={() => {
            addDeck(name.trim());
            setName("");
          }}
        >
          Add Deck
        </button>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {decks.map((d) => (
          <div key={d.id} className="rounded-xl border bg-white p-4">
            <div className="flex items-center justify-between">
              <Link
                to={`/deck/${d.id}`}
                className="text-lg font-medium hover:underline"
              >
                {d.name}
              </Link>
              <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded">
                {deckDueCount(d)} due
              </span>
            </div>
            <div className="mt-2 text-sm text-gray-600">
              {d.cards.length} cards
            </div>
            <div className="mt-4 flex items-center gap-2">
              <Link
                to={`/quiz/${d.id}`}
                className="px-3 py-1.5 rounded bg-green-600 text-white"
              >
                Study
              </Link>
              <Link to={`/deck/${d.id}`} className="px-3 py-1.5 rounded border">
                Manage
              </Link>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
