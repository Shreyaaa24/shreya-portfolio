import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { C } from "../utils";
import { SectionLabel } from "./SharedUI";

const TimelineItem = ({ item, index, isMobile }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const accents = [C.cyan, C.pink, C.yellow, C.lime];
  
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, x: isMobile ? -30 : (index % 2 === 0 ? -60 : 60) }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{ display: "flex", gap: isMobile ? "1rem" : "2rem", alignItems: "flex-start", marginBottom: isMobile ? "2rem" : "3rem" }}>
      <div style={{ flexShrink: 0 }}>
        <motion.div whileHover={{ scale: 1.3, rotate: 45 }}
          style={{ width: isMobile ? 36 : 44, height: isMobile ? 36 : 44, border: `3px solid ${C.black}`, background: accents[index % 4], display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Black Han Sans', sans-serif", fontSize: isMobile ? 14 : 16, color: C.black, boxShadow: `3px 3px 0 ${C.black}` }}>
          {item.icon}
        </motion.div>
      </div>
      <motion.div whileHover={{ x: 4 }}
        style={{ background: C.bg, border: `2.5px solid ${C.black}`, padding: isMobile ? "1rem" : "1.2rem 1.5rem", flex: 1, boxShadow: `5px 5px 0 ${accents[index % 4]}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>
          <h4 style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: isMobile ? 16 : 18, color: C.black, margin: 0, letterSpacing: 1 }}>{item.title}</h4>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 3, background: C.black, color: accents[index % 4], padding: "3px 10px" }}>{item.year}</span>
        </div>
        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 12, lineHeight: 1.8, color: "#555", margin: 0 }}>{item.desc}</p>
      </motion.div>
    </motion.div>
  );
};

const timelineItems = [
  { icon: "🎓", title: "B.Tech @ AKGEC", year: "2023–2027", desc: "Pursuing B.Tech in Information Technology. Expected graduation: 2027. Building real-world projects while mastering CS fundamentals." },
  { icon: "⚡", title: "Head of Technical Club", year: "2024", desc: "Leading the technical wing of CSI-AKGEC. Organising workshops, hackathons, and mentoring junior developers." },
  { icon: "🏆", title: "Anveshna26 Semi-Finalist", year: "2024", desc: "Semi-Finalist for Smart Rainwater Harvesting — an automated IoT-based solution addressing water scarcity at scale." },
  { icon: "💃", title: "Team TAAL — Dance Society", year: "2023", desc: "Active member of the college dance society. Performing at cultural events, because creativity doesn't stop at the keyboard." },
];

const About = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section id="about" style={{ padding: isMobile ? "60px 1.5rem" : "100px 2rem", background: C.black, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: `repeating-linear-gradient(90deg, ${C.pink} 0px, ${C.pink} 40px, ${C.yellow} 40px, ${C.yellow} 80px, ${C.cyan} 80px, ${C.cyan} 120px)` }} />
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <SectionLabel label="THE HUMAN BEHIND THE CODE" color={C.yellow} />
        <h2 style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: isMobile ? "42px" : "clamp(42px, 7vw, 80px)", color: C.white, margin: "0 0 1rem", lineHeight: 1 }}>
          PLAYER<span style={{ color: C.yellow }}> STATS</span>
        </h2>
        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: isMobile ? 10 : 12, color: "#888", letterSpacing: 3, marginBottom: "3.5rem" }}>— A SCROLL-TRIGGERED TIMELINE</p>
        <div style={{ position: "relative" }}>
          {/* Timeline Connector Line */}
          <div style={{ position: "absolute", left: isMobile ? 17 : 21, top: 0, bottom: 0, width: 2, background: `repeating-linear-gradient(to bottom, ${C.yellow} 0px, ${C.yellow} 12px, transparent 12px, transparent 20px)` }} />
          {timelineItems.map((item, i) => <TimelineItem key={i} item={item} index={i} isMobile={isMobile} />)}
        </div>
      </div>
    </section>
  );
};

export default About;