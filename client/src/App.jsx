import { Navigate, Route, Routes } from "react-router-dom";
import BlockchainInfo from "./components/BlockchainInfo";
import Home from "./pages/Home";
import Exercise1Page from "./pages/Exercise1Page";
import Exercise2Page from "./pages/Exercise2Page";
import Exercise3Page from "./pages/Exercise3Page";
import Exercise4Page from "./pages/Exercise4Page";
import Exercise5Page from "./pages/Exercise5Page";
import Exercise6Page from "./pages/Exercise6Page";
import Exercise7Page from "./pages/Exercise7Page";
import Exercise8Page from "./pages/Exercise8Page";
import { useBlockchain } from "./hooks/useBlockchain";

function App() {
  const blockchain = useBlockchain();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <p className="eyebrow">Solidity dApp</p>
          <h1>Learning Platform</h1>
        </div>
        <BlockchainInfo {...blockchain} />
      </aside>

      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/exercise-1" element={<Exercise1Page blockchain={blockchain} />} />
          <Route path="/exercise-2" element={<Exercise2Page blockchain={blockchain} />} />
          <Route path="/exercise-3" element={<Exercise3Page blockchain={blockchain} />} />
          <Route path="/exercise-4" element={<Exercise4Page blockchain={blockchain} />} />
          <Route path="/exercise-5" element={<Exercise5Page blockchain={blockchain} />} />
          <Route path="/exercise-6" element={<Exercise6Page blockchain={blockchain} />} />
          <Route path="/exercise-7" element={<Exercise7Page blockchain={blockchain} />} />
          <Route path="/exercise-8" element={<Exercise8Page blockchain={blockchain} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
