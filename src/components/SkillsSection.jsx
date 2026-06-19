import { useRef, useState, useEffect } from "react";
import { motion, useInView, useMotionValue, animate } from "framer-motion";
import { C } from "../utils";
import { SectionLabel } from "./SharedUI";

const skillData = [
  { name: "React", level: 88, color: C.cyan },
  { name: "JavaScript", level: 85, color: C.yellow },
  { name: "Tailwind CSS", level: 90, color: C.pink },
  { name: "Next.js / TypeScript", level: 72, color: C.purple },
  { name: "HTML & CSS", level: 95, color: C.lime },
];

const SkillBar = ({ skill, delay }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, skill.level, { duration: 1.5, delay, ease: "easeOut" });
      const unsub = count.on("change", (v) => setDisplay(Math.round(v)));
      return () => { controls.stop(); unsub(); };
    }
  }, [isInView, count, delay, skill.level]);

  return (
    <motion.div ref={ref} initial={{ opacity: 0, x: -20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ delay, duration: 0.5 }} style={{ marginBottom: "1.4rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, letterSpacing: 3, color: C.white, fontWeight: 700 }}>{skill.name}</span>
        <span style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: 16, color: skill.color }}>{display}%</span>
      </div>
      <div style={{ height: 10, background: "#1a1a1a", border: `2px solid #333`, position: "relative" }}>
        <motion.div initial={{ width: 0 }} animate={isInView ? { width: `${skill.level}%` } : {}} transition={{ duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] }}
          style={{ height: "100%", background: skill.color, position: "relative" }}>
          <div style={{ position: "absolute", right: -1, top: -3, width: 3, height: 16, background: skill.color }} />
        </motion.div>
      </div>
    </motion.div>
  );
};

const SkillsSection = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section style={{ padding: isMobile ? "60px 1.5rem" : "100px 2rem", background: "#111" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(300px, 1fr))", gap: isMobile ? "3rem" : "5rem", alignItems: "center" }}>
        
        <div>
          <SectionLabel label="TECH ARSENAL" color={C.cyan} />
          <h2 style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: isMobile ? "42px" : "clamp(38px, 5vw, 64px)", color: C.white, margin: "0 0 2.5rem", lineHeight: 1.05 }}>
            SKILLS &<span style={{ color: C.pink }}><br />TOOLS</span>
          </h2>
          {skillData.map((s, i) => <SkillBar key={s.name} skill={s} delay={i * 0.12} />)}
        </div>

        {/* Stats Grid */}
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: "1.2rem" }}>
          {[
            { label: "PROJECTS BUILT", value: "3+", color: C.cyan },
            { label: "HOURS CODED", value: "500+", color: C.yellow },
            { label: "COMPETITIONS", value: "1 🏆", color: C.pink },
            { label: "CUPS OF ☕", value: "∞", color: C.lime },
          ].map((stat, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4, boxShadow: `6px 6px 0 ${stat.color}` }}
              style={{ border: `2.5px solid ${stat.color}`, padding: "1.8rem 1.5rem", background: "#111", boxShadow: `4px 4px 0 ${stat.color}`, transition: "box-shadow 0.2s, transform 0.2s" }}>
              <div style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: 38, color: stat.color, lineHeight: 1, marginBottom: 8 }}>{stat.value}</div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: 3, color: "#777" }}>{stat.label}</div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SkillsSection;