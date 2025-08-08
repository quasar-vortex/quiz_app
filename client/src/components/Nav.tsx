import { Link } from "react-router-dom";
export default function Nav() {
  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-gray-200">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold tracking-tight text-xl">
          Flashcards SRS
        </Link>
        <nav className="flex items-center gap-3 text-sm">
          <Link className="px-3 py-1.5 rounded hover:bg-gray-100" to="/">
            Dashboard
          </Link>
          <Link className="px-3 py-1.5 rounded hover:bg-gray-100" to="/history">
            History
          </Link>
          <Link
            className="px-3 py-1.5 rounded hover:bg-gray-100"
            to="/import-export"
          >
            Import Export
          </Link>
        </nav>
      </div>
    </header>
  );
}
