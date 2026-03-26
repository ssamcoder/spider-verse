import { BrowserRouter, Routes, Route } from "react-router-dom";
import Intro from "./pages/Intro";
import Portal from "./pages/Portal";
import Origin from "./pages/Origin";   
import GrowingHero from "./pages/GrowingHero";
import PowerReveal from "./pages/PowerReveal";
import Birthday from "./pages/Birthday";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Intro />} />
        <Route path="/portal" element={<Portal />} />
        <Route path="/origin" element={<Origin />} />
        <Route path="/growing-hero" element={<GrowingHero />} />
        <Route path="/power-reveal" element={<PowerReveal />} />
        <Route path="/birthday" element={<Birthday />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
