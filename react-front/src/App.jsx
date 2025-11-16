import HomePage from "./pages/HomePage";
import SimilarityPage from "./pages/SimilarityPage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { SimilarityProvider } from "@/contexts/SimilarityContext";

function App() {
  return (
    <Router>
      <SimilarityProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/similarity" element={<SimilarityPage />} />
        </Routes>
      </SimilarityProvider>
    </Router>
  );
}

export default App
