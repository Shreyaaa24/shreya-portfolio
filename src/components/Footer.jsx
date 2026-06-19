import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { C } from "../utils";
import { SectionLabel, MagneticButton } from "./SharedUI";

const Footer = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const contacts = [
    { label: "EMAIL", value: "shreyaaa2464@gmail.com", href: "mailto:shreyaaa2464@gmail.com", color: C.pink },
    { label: "PHONE", value: "+91 6392230186", href: "tel:+916392230186", color: C.cyan },
    { label: "LINKEDIN", value: "shreya-srivastava", href: "https://linkedin.com/in/shreya-srivastava-068b50315", color: C.yellow },
    { label: "GITHUB", value: "@Shreyaaa24", href: "https://github.com/Shreyaaa24", color: C.lime },
  ];
  
  return (
    <footer id="contact" style={{ background: C.bg, borderTop: `4px solid ${C.black}`, padding: isMobile ? "60px 1.5rem 30px" : "80px 2rem 40px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", bottom: 0, right: isMobile ? -5 : -10, fontFamily: "'Black Han Sans', sans-serif", fontSize: isMobile ? 80 : 160, color: "transparent", WebkitTextStroke: `1.5px rgba(0,0,0,0.06)`, lineHeight: 0.85, pointerEvents: "none", userSelect: "none" }}>CONTACT</div>
      
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <SectionLabel label="LET'S WORK TOGETHER" color={C.pink} />
        <h2 style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: isMobile ? "48px" : "clamp(48px, 8vw, 100px)", color: C.black, margin: "0 0 0.5rem", lineHeight: 0.95 }}>
          SAY<br /><span style={{ color: C.pink }}>HELLO</span><span style={{ color: C.black }}>.</span>
        </h2>
        <p style={{ fontFamily: "'Space Mono', monospace", fontSize: isMobile ? 10 : 12, color: "#666", letterSpacing: 3, marginBottom: "4rem", lineHeight: 1.6 }}>— OPEN TO FRONTEND INTERNSHIP & FULL-TIME ROLES</p>
        
        {/* Contact Cards Grid */}
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.2rem", marginBottom: "4rem" }}>
          {contacts.map((c, i) => (
            <motion.a key={i} href={c.href} target="_blank" rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4, boxShadow: `6px 6px 0 ${c.color}` }}
              style={{ border: `2.5px solid ${C.black}`, padding: "1.4rem", display: "block", textDecoration: "none", boxShadow: `4px 4px 0 ${c.color}`, background: C.bg, transition: "box-shadow 0.2s, transform 0.2s" }}>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 9, letterSpacing: 4, color: c.color, marginBottom: 6, fontWeight: 700 }}>{c.label}</div>
              <div style={{ fontFamily: "'Space Mono', monospace", fontSize: isMobile ? 11 : 12, color: C.black, fontWeight: 700, wordBreak: "break-all" }}>{c.value}</div>
            </motion.a>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: isMobile ? "flex-start" : "center", marginBottom: "4rem" }}>
          <MagneticButton href="mailto:shreyaaa2464@gmail.com" accent={C.yellow}>✉ SEND A MESSAGE</MagneticButton>
        </div>

        {/* Bottom Bar */}
        <div style={{ borderTop: `2px solid ${C.black}`, paddingTop: "1.5rem", display: "flex", flexDirection: isMobile ? "column" : "row", justifyContent: "space-between", alignItems: isMobile ? "flex-start" : "center", gap: isMobile ? "1rem" : 12 }}>
          <span style={{ fontFamily: "'Black Han Sans', sans-serif", fontSize: 20, color: C.black, letterSpacing: 2 }}>SHREYA SRIVASTAVA</span>
          <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 3, color: "#888" }}>© 2026 · BUILT WITH REACT & ♥</span>
          
          <div style={{ display: "flex", gap: 12, marginTop: isMobile ? "0.5rem" : 0 }}>
            {[{ label: "GITHUB", href: "https://github.com/Shreyaaa24" }, { label: "LINKEDIN", href: "https://linkedin.com/in/shreya-srivastava-068b50315" }].map((s) => (
              <motion.a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                whileHover={{ background: C.black, color: C.yellow }}
                style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: 3, border: `2px solid ${C.black}`, padding: "6px 14px", textDecoration: "none", color: C.black, display: "inline-block", transition: "background 0.2s, color 0.2s" }}>
                {s.label}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;