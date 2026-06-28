import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import HireCook from "./pages/HireCook";
import BecomeCook from "./pages/BecomeCook";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/hire-cook" element={<HireCook />} />
      <Route path="/become-cook" element={<BecomeCook />} />
    </Routes>
  );
}

export default App;