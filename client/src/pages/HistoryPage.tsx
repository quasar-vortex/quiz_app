import { useAppStore } from "../store/useAppStore";
import PageShell from "../components/PageShell";

export default function HistoryPage() {
  const sessions = useAppStore((s) => s.sessions);
  return (
    <PageShell title="History">
      <div className="rounded-xl border bg-white overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-3">When</th>
              <th className="p-3">Deck</th>
              <th className="p-3">Total</th>
              <th className="p-3">Correct</th>
              <th className="p-3">Incorrect</th>
            </tr>
          </thead>
          <tbody>
            {sessions.length === 0 ? (
              <tr>
                <td className="p-3" colSpan={5}>
                  No sessions yet
                </td>
              </tr>
            ) : (
              sessions.map((s) => (
                <tr key={s.id} className="border-b last:border-0">
                  <td className="p-3">{new Date(s.at).toLocaleString()}</td>
                  <td className="p-3">{s.deckName}</td>
                  <td className="p-3">{s.total}</td>
                  <td className="p-3">{s.correct}</td>
                  <td className="p-3">{s.wrong}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
}
