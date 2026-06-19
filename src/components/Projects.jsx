import { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useInView } from "framer-motion";
import { C } from "../utils";
import { SectionLabel } from "./SharedUI";

const TiltCard = ({ project, index }) => {
  const cardRef = useRef(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 22);
    rotateX.set((0.5 - py) * 22);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };
  const handleMouseLeave = () => { rotateX.set(0); rotateY.set(0); };

  const accents = [C.cyan, C.pink, C.yellow];
  const accent = accents[index % 3];
  const inViewRef = useRef(null);
  const isInView = useInView(inViewRef, { once: true, amount: 0.3 });

  return (
    <motion.div ref={inViewRef}
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}>
      <motion.div ref={cardRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
        whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300, damping: 30 }}>
        <div style={{ background: C.bg, border: `3px solid ${C.black}`, boxShadow: `8px 8px 0 ${accent}`, position: "relative", overflow: "hidden" }}>
          <div style={{ height: 8, background: accent, borderBottom: `3px solid ${C.black}` }} />
          <div style={{ padding: "1.5rem 1.5rem 1rem", borderBottom: `2px solid ${C.black}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 4, background: C.black, color: accent, padding: "4px 10px" }}>
                  PROJECT_{String(index + 1).padStart(2, "0")}
                </span>
                {project.wip && (
                  <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: 2, background: C.yellow, color: C.black, border: `2px solid ${C.black}`, padding: "3px 8px", fontWeight: 700 }}>
                    🚧 WIP
                  </span>
                )}
              </div>
              <motion.a href={project.link} target="_blank" rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: 10 }}
                style={{ width: 36, height: 36, border: `2.5px solid ${C.black}`, display: "flex", alignItems: "center", justifyContent: "center", background: accent, color: C.black, textDecoration: "none", fontSize: 16, fontWeight: 900 }}>
                ↗
              </motion.a>
            </div>
            <h3 style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: 24, color: C.black, margin: "0 0 8px", letterSpacing: 1, lineHeight: 1.1 }}>{project.title}</h3>
          </div>
          <div style={{ padding: "1rem 1.5rem 1.5rem" }}>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, lineHeight: 1.8, color: "#444", margin: "0 0 1.2rem" }}>{project.desc}</p>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {project.tech.map((t) => (
                <span key={t} style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 2, border: `2px solid ${C.black}`, padding: "3px 10px", color: C.black, fontWeight: 700 }}>{t}</span>
              ))}
            </div>
          </div>
          <motion.div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0, background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.18), transparent 60%)` }} whileHover={{ opacity: 1 }} />
        </div>
      </motion.div>
    </motion.div>
  );
};

const projects = [
  {
    title: "AI Trip Planner",
    desc: "Full-stack AI-powered travel planning app. Enter your destination and get a personalised itinerary with map-based route visualisation, auth, and real-time data.",
    tech: ["Next.js", "TypeScript", "Clerk", "Mapbox", "AI/LLM"],
    link: "https://github.com/Shreyaaa24",
    wip: true,
  },
  {
    title: "E-Commerce Website",
    desc: "Modern e-commerce storefront with product listings, cart management, filtering, and a clean responsive UI built for performance and usability.",
    tech: ["React", "JavaScript", "CSS"],
    link: "https://github.com/Shreyaaa24",
    wip: false,
  },
  {
    title: "Smart Harvest",
    desc: "Semi-finalist project at Anveshna26 — an automated smart rainwater harvesting system tackling water scarcity with IoT-powered environmental engineering.",
    tech: ["IoT", "Embedded C", "Sensors"],
    link: "https://github.com/Shreyaaa24",
    wip: false,
  },
];

const Projects = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section id="projects" style={{ padding: isMobile ? "60px 1.5rem" : "100px 2rem", background: C.bg, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", right: isMobile ? -20 : 20, top: 40, fontFamily: "'Black Han Sans', sans-serif", fontSize: isMobile ? 60 : 120, color: "transparent", WebkitTextStroke: `1px rgba(0,0,0,0.05)`, pointerEvents: "none", userSelect: "none", lineHeight: 1 }}>WORK</div>
      
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionLabel label="SELECTED WORK" color={C.cyan} />
        <h2 style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: isMobile ? "42px" : "clamp(42px, 7vw, 80px)", color: C.black, margin: "0 0 3rem", lineHeight: 1 }}>
          PROJECTS<span style={{ color: C.pink }}>.</span>
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: isMobile ? "2rem" : "2.5rem" }}>
          {projects.map((p, i) => <TiltCard key={i} project={p} index={i} />)}
        </div>
      </div>
    </section>
  );
};

export default Projects;