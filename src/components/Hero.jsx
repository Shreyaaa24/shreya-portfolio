import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { C, SHREYA_PHOTO, scrollTo } from "../utils";
import { MagneticButton } from "./SharedUI";

const Hero = () => {
  // Pure React responsive state
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile(); // Check on initial load
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const words = ["FRONTEND", "DEVELOPER", "& CREATOR"];
  const wordVariants = { hidden: { y: 120, opacity: 0, skewY: 8 }, visible: { y: 0, opacity: 1, skewY: 0, transition: { duration: 0.7 } } };

  return (
    <section id="hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: isMobile ? "120px 1.5rem 60px" : "100px 2rem 60px", position: "relative", overflow: "hidden", background: C.bg }}>
      {/* Background Ornaments */}
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        style={{ position: "absolute", top: -80, right: -80, width: 340, height: 340, border: `3px solid ${C.cyan}`, borderRadius: "50%", opacity: 0.18, pointerEvents: "none" }} />
      <motion.div animate={{ rotate: -360 }} transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        style={{ position: "absolute", bottom: -60, left: -60, width: 260, height: 260, border: `3px solid ${C.pink}`, borderRadius: "50%", opacity: 0.14, pointerEvents: "none" }} />

      {/* Responsive Flex Container */}
      <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", display: "flex", flexDirection: isMobile ? "column-reverse" : "row", gap: isMobile ? "3rem" : "4rem", alignItems: "center", justifyItems: "space-between" }}>
        
        {/* TEXT SIDE */}
        <div style={{ flex: 1 }}>
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
            style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "2rem" }}>
            <span style={{ width: 36, height: 3, background: C.pink }} />
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: isMobile ? 10 : 11, letterSpacing: 4, color: C.black, fontWeight: 700 }}>AVAILABLE FOR HIRE</span>
            <motion.span animate={{ scale: [1, 1.4, 1] }} transition={{ repeat: Infinity, duration: 1.4 }}
              style={{ width: 9, height: 9, borderRadius: "50%", background: C.lime, border: `2px solid ${C.black}`, display: "inline-block" }} />
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.14 } } }} style={{ marginBottom: "1.5rem" }}>
            {words.map((word, i) => (
              <div key={i} style={{ overflow: "hidden", lineHeight: 0.95 }}>
                <motion.h1 variants={wordVariants}
                  style={{
                    fontFamily: "'Black Han Sans', sans-serif",
                    fontSize: isMobile ? "52px" : "clamp(52px, 9vw, 110px)", 
                    fontWeight: 900,
                    color: i === 1 ? "transparent" : C.black,
                    WebkitTextStroke: i === 1 ? `3px ${C.black}` : "none",
                    letterSpacing: i === 1 ? "0.06em" : "0.02em",
                    margin: 0, display: "block",
                  }}
                >
                  {i === 0 && <span style={{ color: C.pink }}>↳ </span>}{word}
                </motion.h1>
              </div>
            ))}
          </motion.div>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.6 }}
            style={{ fontFamily: "'Space Mono', monospace", fontSize: isMobile ? 12 : 14, lineHeight: 1.8, color: "#333", maxWidth: 520, marginBottom: "2.5rem" }}>
            Frontend creator specializing in React, JavaScript, and Tailwind CSS.<br />
            Making the web a little more interactive and a lot more fun.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.5 }}
            style={{ display: "flex", gap: "1.4rem", flexWrap: "wrap", alignItems: "center" }}>
            <MagneticButton onClick={() => scrollTo("contact")} accent={C.pink}>⚡ HIRE ME</MagneticButton>
          </motion.div>
        </div>

        {/* PHOTO SIDE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: -4 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ rotate: 2, scale: 1.03 }}
          style={{
            width: isMobile ? 240 : 280, 
            height: isMobile ? 300 : 340,
            border: `4px solid ${C.black}`,
            boxShadow: `14px 14px 0 ${C.pink}`,
            position: "relative", flexShrink: 0, overflow: "hidden",
          }}
        >
          <img
            src={SHREYA_PHOTO}
            alt="Shreya Srivastava"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }}
          />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(10,10,10,0.72)", padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: 3, color: C.yellow, fontWeight: 700 }}>SHREYA.DEV</span>
            <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, color: C.lime, letterSpacing: 2 }}>● ONLINE</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
export default Hero;