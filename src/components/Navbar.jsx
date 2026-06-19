import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { C, scrollTo } from "../utils";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    const onResize = () => setIsMobile(window.innerWidth < 768);
    
    onResize(); // Check immediately on load
    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onResize);
    
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    }
  }, []);

  const navLinks = [
    { label: "PROJECTS", id: "projects" },
    { label: "ABOUT", id: "about" },
    { label: "CONTACT", id: "contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? C.black : "transparent",
        borderBottom: scrolled ? `3px solid ${C.yellow}` : "none",
        transition: "background 0.3s, border 0.3s",
        padding: isMobile ? "0 1rem" : "0 2rem",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 64,
      }}
    >
      <motion.button onClick={() => scrollTo("hero")} whileHover={{ scale: 1.06 }} 
        style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: isMobile ? 18 : 22, color: scrolled ? C.yellow : C.black, letterSpacing: 2, background: "none", border: "none", cursor: "none", fontWeight: 900 }}>
        SS://
      </motion.button>

      <div style={{ display: "flex", alignItems: "center", gap: isMobile ? "1rem" : "2rem" }}>
        
        {/* Only show these links if we are NOT on a mobile screen */}
        {!isMobile && (
          <div style={{ display: "flex", gap: "2rem" }}>
            {navLinks.map(({ label, id }) => (
              <motion.button key={id} onClick={() => scrollTo(id)} whileHover={{ color: C.cyan, y: -2 }} 
                style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, color: scrolled ? C.white : C.black, background: "none", border: "none", cursor: "none", letterSpacing: 3, fontWeight: 700, transition: "color 0.2s" }}>
                {label}
              </motion.button>
            ))}
          </div>
        )}

        <motion.a href="/resume.pdf" download="Shreya_Srivastava_CV.pdf" whileHover={{ scale: 1.05, rotate: -1, boxShadow: `6px 6px 0 ${C.pink}` }} whileTap={{ scale: 0.97 }}
          style={{
            fontFamily: "'Space Mono', monospace", fontSize: isMobile ? 10 : 11, fontWeight: 700, letterSpacing: 2,
            background: C.yellow, color: C.black, border: `2.5px solid ${C.black}`,
            padding: isMobile ? "6px 12px" : "8px 18px", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6,
            boxShadow: `4px 4px 0 ${C.black}`,
          }}
        >
          ↓ CV
        </motion.a>
      </div>
    </motion.nav>
  );
};

export default Navbar;