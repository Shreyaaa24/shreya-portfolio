// src/App.jsx
import { useEffect } from "react";
import { C } from "./utils";
import { GrainOverlay, CustomCursor } from "./components/SharedUI";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import SkillsSection from "./components/SkillsSection";
import About from "./components/About";
import Footer from "./components/Footer";

const FontLoader = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Space+Mono:wght@400;700&display=swap";
    document.head.appendChild(link);
    document.body.style.cursor = "none";
    return () => { document.body.style.cursor = "auto"; };
  }, []);
  return null;
};

// If you want the Marquee from the original file, you can either put it in SharedUI.jsx or leave it out if you prefer the cleaner look!

export default function App() {
  return (
    <div style={{ background: C.bg, minHeight: "100vh", overflowX: "hidden" }}>
      <FontLoader />
      <GrainOverlay />
      <CustomCursor />
      <Navbar />
      <Hero />
      <Projects />
      <SkillsSection />
      <About />
      <Footer />
    </div>
  );
}