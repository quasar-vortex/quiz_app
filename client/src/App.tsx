import { Routes, Route } from "react-router-dom";
import Container from "./components/Container";
import Nav from "./components/Nav";
import DashboardPage from "./pages/DashBoard";
import DeckPage from "./pages/DeckPage";
import QuizPage from "./pages/QuizPage";
import HistoryPage from "./pages/HistoryPage";
import ImportExportPage from "./pages/ImportExportPage";

export default function App() {
  return (
    <Container>
      <Nav />
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/deck/:deckId" element={<DeckPage />} />
        <Route path="/quiz/:deckId" element={<QuizPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="/import-export" element={<ImportExportPage />} />
      </Routes>
    </Container>
  );
}
