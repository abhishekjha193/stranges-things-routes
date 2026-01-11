import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Episodes from "./pages/Episodes";
import About from "./pages/About";
import Characters from "./pages/Characters";
import Will from "./pages/Will";
import Eleven from "./pages/Eleven";
import Vecna from "./pages/Vecna";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/episodes" element={<Episodes />} />
        <Route path="/about" element={<About />} />
        <Route path="/characters" element={<Characters />} />
        <Route path="/will" element={<Will />} />
        <Route path="/eleven" element={<Eleven />} />
        <Route path="/vecna" element={<Vecna />} />
      </Routes>
    </>
  );
};

export default App;
