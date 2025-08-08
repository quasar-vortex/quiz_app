import { useRef } from "react";
import { useAppStore } from "../store/useAppStore";
import PageShell from "../components/PageShell";

export default function ImportExportPage() {
  const exportData = useAppStore((s) => s.exportData);
  const importData = useAppStore((s) => s.importData);
  const clearAll = useAppStore((s) => s.clearAll);
  const inputRef = useRef(null);
  function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const payload = JSON.parse(reader.result as string);
        importData(payload);
        alert("Import complete");
      } catch (err) {
        alert("Invalid JSON");
      }
    };
    reader.readAsText(file);
  }
  return (
    <PageShell
      title="Import Export"
      actions={
        <button
          className="px-3 py-1.5 rounded bg-red-600 text-white"
          onClick={() => {
            if (confirm("Clear all data?")) clearAll();
          }}
        >
          Clear All
        </button>
      }
    >
      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border bg-white p-4">
          <div className="font-medium mb-2">Export</div>
          <div className="text-sm text-gray-600 mb-3">
            Exports decks and history as JSON
          </div>
          <button
            className="px-3 py-2 rounded bg-gray-900 text-white"
            onClick={exportData}
          >
            Download JSON
          </button>
        </div>
        <div className="rounded-xl border bg-white p-4">
          <div className="font-medium mb-2">Import</div>
          <div className="text-sm text-gray-600 mb-3">
            Import from a JSON file
          </div>
          <input
            ref={inputRef}
            type="file"
            accept="application/json"
            onChange={onFile}
            className="block w-full"
          />
        </div>
      </div>
      <div className="mt-6 rounded-xl border bg-white p-4 text-sm text-gray-700">
        <div className="font-medium mb-2">JSON schema</div>
        <pre className="bg-gray-50 p-3 rounded overflow-x-auto text-xs">
          {JSON.stringify(
            {
              version: 1,
              exportedAt: "ISO string",
              data: {
                decks: [
                  {
                    id: "uuid",
                    name: "Deck",
                    createdAt: 0,
                    cards: [
                      {
                        id: "uuid",
                        front: "Q",
                        back: "A",
                        ease: 2.5,
                        repetitions: 0,
                        interval: 0,
                        dueAt: 0,
                        lapses: 0,
                      },
                    ],
                  },
                ],
                sessions: [
                  {
                    id: "uuid",
                    deckId: "uuid",
                    deckName: "Deck",
                    at: 0,
                    total: 0,
                    correct: 0,
                    wrong: 0,
                  },
                ],
              },
            },
            null,
            2
          )}
        </pre>
      </div>
    </PageShell>
  );
}
