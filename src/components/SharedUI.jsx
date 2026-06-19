// src/components/SharedUI.jsx
import { useRef, useEffect } from "react";
import { motion, useMotionValue } from "framer-motion";
import { C } from "../utils";

export const GrainOverlay = () => (
  <svg style={{ position: "fixed", inset: 0, width: "100vw", height: "100vh", pointerEvents: "none", zIndex: 9999, opacity: 0.06 }} xmlns="http://www.w3.org/2000/svg">
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#grain)" />
  </svg>
);

export const CustomCursor = () => {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (cursorRef.current) cursorRef.current.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
      if (dotRef.current) dotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return (
    <>
      <div ref={cursorRef} style={{ position: "fixed", width: 40, height: 40, border: `2.5px solid ${C.pink}`, borderRadius: "50%", pointerEvents: "none", zIndex: 99999, transition: "transform 0.12s ease", mixBlendMode: "difference" }} />
      <div ref={dotRef} style={{ position: "fixed", width: 8, height: 8, background: C.yellow, borderRadius: "50%", pointerEvents: "none", zIndex: 99999, transition: "transform 0.04s ease" }} />
    </>
  );
};

export const MagneticButton = ({ children, onClick, href, accent = C.pink }) => {
  const btnRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const handleMouseMove = (e) => {
    const rect = btnRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.35);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.35);
  };
  const handleMouseLeave = () => { x.set(0); y.set(0); };

  const Tag = href ? "a" : "button";
  return (
    <motion.div ref={btnRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} style={{ x, y, display: "inline-block" }} whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}>
      <Tag href={href} onClick={onClick} style={{ textDecoration: "none", background: "none", border: "none", cursor: "none", display: "inline-block" }}>
        <motion.span
          animate={{ y: [0, -5, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          style={{
            display: "inline-flex", alignItems: "center", gap: 10,
            background: accent, color: C.black,
            fontFamily: "'Black Han Sans', sans-serif", fontSize: 18, letterSpacing: 3,
            border: `3px solid ${C.black}`, padding: "16px 40px",
            boxShadow: `6px 6px 0 ${C.black}`,
          }}
        >
          {children}
        </motion.span>
      </Tag>
    </motion.div>
  );
};

export const SectionLabel = ({ label, color = C.pink }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: "1.2rem" }}>
    <span style={{ width: 28, height: 3, background: color }} />
    <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 4, color: C.black, fontWeight: 700 }}>{label}</span>
  </div>
);