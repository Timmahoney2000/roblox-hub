import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PlayerSearch from "./pages/PlayerSearch";
import About from "./pages/About";

export default function App() {
  return (
    <Router>
      {/* Full-screen background using public folder */}
      <div
        className="min-h-screen bg-cover bg-center relative"
        style={{ backgroundImage: "url('/background.jpg')" }}
      >
        {/* Optional overlay for readability */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Content above overlay */}
        <div className="relative z-10">
          <Navbar />
          <div className="p-6">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/players" element={<PlayerSearch />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}


