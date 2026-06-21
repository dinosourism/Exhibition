"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Eye, Heart, Download, Mail, FileText, Building2 } from "lucide-react";

// ── Palette ──────────────────────────────────────────────────────────
const BG    = "#F7F4EF";
const PAPER = "#FAF8F4";
const DARK  = "#1A1A18";
const STEEL = "#4E5867";   // replaces pale blue — dark, legible
const GOLD  = "#B8A87A";
const ROSE  = "#C4637A";
const IT    = "var(--font-italiana)";
const RL    = "var(--font-raleway)";
const EASE  = [0.25, 0, 0.25, 1] as const;

const fu = (delay = 0) => ({
  initial:    { opacity: 0, y: 16 },
  animate:    { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: EASE },
});

// ── Tiny utility ──────────────────────────────────────────────────────
function Divider() {
  return <div style={{ height: "1px", background: `${GOLD}22`, margin: "36px 0" }} />;
}

// ── Data ─────────────────────────────────────────────────────────────
const TIMELINE = [
  {
    year: "2016", yearEnd: "2020" as string | null,
    logo: "/assets/thama/ARCH_KKU_Logo.svg.png", logoBg: "transparent",
    title: "Bachelor of Architecture", org: "Khon Kaen University",
    sub: "2016 – 2019 · Industrial Design · First-Class Honors · Cert. 2020" as string | null,
    role: null,
    details: {
      label: "Education",
      items: [
        "Year 1–2: Ceramics · Graphics · Fashion · Product · Interior",
        "Year 3–4: Interior Design Specialization",
        "Graduation Project: THAMA",
        "Additional: Marketing · Product Design · Coding",
      ],
    },
  },
  {
    year: "2020", yearEnd: "2021" as string | null,
    logo: "/assets/pdm/PDM logo.png", logoBg: "#000",
    title: "PDM BRAND", org: "PDM Brand Co., Ltd.",
    sub: "2020 – Dec 2021" as string | null,
    role: "Communication Designer" as string | null,
    details: {
      label: "Responsibilities",
      items: [
        "Photography & Styling: Shot and edited product photography for pre-orders and digital marketing",
        "Marketing Assets: Designed online/offline sales materials, booth displays, LINE and Meta artwork",
        "Web Design: Created optimized landing pages for the company website to increase sales",
        "Product Ideation: Contributed to product concepts and oversaw production for home décor",
      ],
    },
  },
  {
    year: "2022", yearEnd: "2025" as string | null,
    logo: "/assets/kcera/icon (kcera).png", logoBg: "transparent",
    title: "K CERA CO., LTD.", org: "Bangkok, Thailand",
    sub: "Jul 2022 – Apr 2025",
    role: "Digital Multimedia and Graphic Designer",
    details: {
      label: "Responsibilities",
      items: [
        "CI & Packaging: Designed product packaging and print collateral while managing Corporate Identity",
        "Video Production: Produced and edited short-form video content — Reels, TikTok, YouTube",
        "Campaign Design: Created digital advertising graphics that increased brand visibility",
        "Workflow Optimization: Streamlined content creation process, reducing project turnaround times",
      ],
    },
  },
];

const PHILOSOPHY = [
  {
    num: "01", headline: "Learn Fast.",
    body: "I enjoy learning unfamiliar tools if they help create better solutions.",
  },
  {
    num: "02", headline: "Think Beyond Software.",
    body: "The result matters more than the software used to create it.",
  },
  {
    num: "03", headline: "Design With Intention.",
    body: "Every visual decision should communicate something meaningful.",
  },
  {
    num: "04", headline: "Build For People.",
    body: "Design should be beautiful, functional and emotionally engaging.",
  },
];

const SOFTWARE = [
  "Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign",
  "Adobe Premiere Pro", "Adobe After Effects", "Blender",
  "Figma", "Visual Studio Code",
];

// ── Types ─────────────────────────────────────────────────────────────
interface HeartP { id: number; x: number; y: number; dx: number; dy: number; sc: number; dl: number; }

// ═════════════════════════════════════════════════════════════════════
export default function CuratorsNote() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [stats,    setStats]    = useState({ visitors: 0, likes: 0 });
  const [liked,    setLiked]    = useState(false);
  const [hearts,   setHearts]   = useState<HeartP[]>([]);
  const [feedName, setFeedName] = useState("");
  const [feedMsg,  setFeedMsg]  = useState("");
  const [philoIdx, setPhiloIdx] = useState(0);
  const hRef = useRef(0);

  useEffect(() => {
    if (localStorage.getItem("siriwan_liked") === "1") setLiked(true);
    fetch("/api/stats").then(r => r.json()).then(setStats).catch(() => {});
    if (!sessionStorage.getItem("sw_sess")) {
      sessionStorage.setItem("sw_sess", "1");
      fetch("/api/stats", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "visit" }) })
        .then(r => r.json()).then(setStats).catch(() => {});
    }
  }, []);

  useEffect(() => {
    const t = setInterval(() => setPhiloIdx(i => (i + 1) % PHILOSOPHY.length), 4500);
    return () => clearInterval(t);
  }, []);

  function spawnHearts(e: React.MouseEvent<HTMLButtonElement>) {
    if (liked) return;
    const { clientX: cx, clientY: cy } = e;
    setHearts(h => [...h, ...Array.from({ length: 8 }, (_, i) => ({
      id: hRef.current++ * 10 + i,
      x: cx + (Math.random() - 0.5) * 36, y: cy,
      dx: (Math.random() - 0.5) * 100, dy: -(55 + Math.random() * 80),
      sc: 0.4 + Math.random() * 0.65, dl: Math.random() * 0.25,
    }))]);
    setLiked(true);
    setStats(s => ({ ...s, likes: s.likes + 1 }));
    localStorage.setItem("siriwan_liked", "1");
    fetch("/api/stats", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "like" }) })
      .then(r => r.json()).then(setStats).catch(() => {});
  }

  function sendFeedback() {
    if (!feedMsg.trim()) return;
    const sub  = encodeURIComponent(feedName ? `Portfolio Feedback from ${feedName}` : "Portfolio Feedback");
    const body = encodeURIComponent(`${feedName ? `From: ${feedName}\n\n` : ""}${feedMsg}`);
    window.location.href = `mailto:siriwansareerat.com?subject=${sub}&body=${body}`;
  }

  return (
    <>
      {/* ── Floating hearts ── */}
      {hearts.map(h => (
        <motion.div key={h.id}
          initial={{ x: h.x, y: h.y, opacity: 1, scale: 1 }}
          animate={{ x: h.x + h.dx, y: h.y + h.dy, opacity: 0, scale: h.sc }}
          transition={{ duration: 0.85, delay: h.dl, ease: "easeOut" }}
          onAnimationComplete={() => setHearts(p => p.filter(p2 => p2.id !== h.id))}
          style={{ position: "fixed", left: 0, top: 0, fontSize: "20px", color: ROSE, pointerEvents: "none", zIndex: 9999 }}
        >♥</motion.div>
      ))}

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }} onClick={() => setLightbox(null)}
            style={{ position: "fixed", inset: 0, zIndex: 5000, background: "rgba(0,0,0,0.90)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "zoom-out" }}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              transition={{ duration: 0.25 }} onClick={e => e.stopPropagation()}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={lightbox} alt="" style={{ maxWidth: "82vw", maxHeight: "82vh", objectFit: "contain" }} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── PAGE ── */}
      <div style={{ background: BG, minHeight: "100%" }}>

        {/* ══════════════════════════════════════
            §1  STICKY PROFILE NAV
            ══════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          style={{
            position: "sticky", top: 0, zIndex: 100,
            background: BG,
            borderBottom: `1px solid ${GOLD}28`,
            padding: "13px 56px",
            display: "flex", alignItems: "center", gap: "18px",
          }}
        >
          {/* Photo thumbnail — click to lightbox */}
          <div
            onClick={() => setLightbox("/assets/personal/me.JPG")}
            style={{ width: "52px", height: "52px", overflow: "hidden", flexShrink: 0, background: "#E8E4DD", cursor: "zoom-in" }}
          >
            <Image src="/assets/personal/me.JPG" alt="Siriwan Sareerat" width={52} height={52}
              style={{ objectFit: "cover", objectPosition: "top center", width: "52px", height: "52px" }} priority />
          </div>

          {/* Name + subtitle */}
          <div style={{ display: "flex", flexDirection: "column", gap: "3px", flexShrink: 0 }}>
            <span style={{ fontFamily: IT, fontSize: "1.35rem", fontWeight: 400, color: DARK, lineHeight: 1 }}>
              SIRIWAN SAREERAT
            </span>
            <span style={{ fontFamily: RL, fontSize: "0.56rem", letterSpacing: "0.16em", color: STEEL, textTransform: "uppercase" }}>
              Multimedia &amp; Graphic Designer
            </span>
          </div>

          {/* Divider */}
          <div style={{ width: "1px", height: "26px", background: `${GOLD}33`, flexShrink: 0 }} />

          {/* Role tags */}
          <div style={{ display: "flex", gap: "5px", flex: 1, flexWrap: "wrap" }}>
            {["Multimedia Designer", "Graphic Designer", "Creative Problem Solver"].map(r => (
              <span key={r} style={{ fontFamily: RL, fontSize: "0.55rem", letterSpacing: "0.10em", textTransform: "uppercase", color: STEEL, background: `${STEEL}0E`, padding: "3px 9px", border: `1px solid ${STEEL}28` }}>
                {r}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
            <motion.a
              href="/assets/DOCS/Siriwan-Sareerat_Multimedia%20Graphic%20Designer_Resume.pdf.pdf"
              download="Siriwan_Resume.pdf"
              whileHover={{ y: -2, backgroundColor: `${STEEL}12` }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              style={{ display: "flex", alignItems: "center", gap: "7px", padding: "7px 14px", border: `1px solid ${STEEL}44`, textDecoration: "none" }}>
              <Download size={11} color={STEEL} strokeWidth={1.5} />
              <span style={{ fontFamily: RL, fontSize: "0.58rem", letterSpacing: "0.18em", textTransform: "uppercase", color: STEEL }}>RESUME</span>
            </motion.a>
            <motion.a
              href="mailto:siriwansareerat@gmail.com"
              whileHover={{ y: -2, backgroundColor: `${GOLD}10` }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              style={{ display: "flex", alignItems: "center", gap: "7px", padding: "7px 14px", border: `1px solid ${GOLD}44`, textDecoration: "none" }}>
              <Mail size={11} color={GOLD} strokeWidth={1.5} />
              <span style={{ fontFamily: RL, fontSize: "0.58rem", letterSpacing: "0.18em", textTransform: "uppercase", color: DARK }}>CONTACT</span>
            </motion.a>
          </div>
        </motion.div>

        {/* ── Scrollable content ── */}
        <div style={{ padding: "28px 56px 56px" }}>

        {/* Archive band */}
        <motion.div {...fu(0)} style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "30px" }}>
          <span style={{ background: STEEL, color: PAPER, fontFamily: RL, fontSize: "0.62rem", letterSpacing: "0.22em", textTransform: "uppercase", padding: "5px 13px", lineHeight: 1 }}>
            ARCHIVE NO.002
          </span>
          <div style={{ flex: 1, height: "1px", background: `${STEEL}22` }} />
          <span style={{ fontFamily: RL, fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: `${STEEL}66` }}>
            PERSONAL DOSSIER
          </span>
        </motion.div>

        {/* ══════════════════════════════════════
            §2  CAREER ARCHIVE
            ══════════════════════════════════════ */}
        <motion.p {...fu(0.0)} style={{ fontFamily: RL, fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: STEEL, marginBottom: "26px" }}>
          Career Archive
        </motion.p>

        {TIMELINE.map((entry, idx) => (
          <motion.div key={idx}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 + idx * 0.14, ease: EASE }}
            style={{
              position: "relative",
              paddingBottom: idx < TIMELINE.length - 1 ? "28px" : 0,
              marginBottom:  idx < TIMELINE.length - 1 ? "28px" : 0,
              borderBottom:  idx < TIMELINE.length - 1 ? `1px solid ${GOLD}1E` : "none",
            }}
          >
            {/* Content — left-aligned block */}
            <div style={{ position: "relative", zIndex: 1 }}>

              {/* Year block — top right corner, decorative */}
              <div style={{
                position: "absolute", right: 0, top: -8,
                display: "flex", flexDirection: "column", alignItems: "flex-end",
                pointerEvents: "none", userSelect: "none", zIndex: 0,
              }}>
                <span style={{
                  fontFamily: IT, fontSize: "88px", fontWeight: 200,
                  color: DARK, opacity: 0.07, lineHeight: 1,
                  letterSpacing: "0.02em",
                }}>
                  {entry.year}
                </span>
                {entry.yearEnd && (
                  <>
                    <div style={{ width: "1px", height: "16px", background: `${GOLD}35`, marginRight: "7px" }} />
                    <span style={{
                      fontFamily: IT, fontSize: "38px", fontWeight: 200,
                      color: DARK, opacity: 0.11, lineHeight: 1,
                      letterSpacing: "0.02em",
                    }}>
                      {entry.yearEnd}
                    </span>
                  </>
                )}
              </div>

              {/* Identity row: logo + title/sub/org/role */}
              <div style={{ display: "flex", gap: "14px", alignItems: "flex-start", marginBottom: "12px" }}>
                {entry.logo && (
                  <div style={{ width: "38px", height: "38px", background: entry.logoBg, position: "relative", overflow: "hidden", flexShrink: 0, marginTop: "4px" }}>
                    <Image src={entry.logo} alt={entry.title} fill
                      style={{ objectFit: "contain", padding: entry.logoBg !== "transparent" ? "4px" : "0" }} />
                  </div>
                )}
                <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                  <h3 style={{ fontFamily: IT, fontSize: "clamp(1.05rem, 1.7vw, 1.60rem)", fontWeight: 400, color: DARK, margin: 0, lineHeight: 1.1 }}>
                    {entry.title}
                  </h3>
                  {entry.sub && (
                    <p style={{ fontFamily: RL, fontSize: "0.64rem", color: STEEL, margin: 0, letterSpacing: "0.04em" }}>{entry.sub}</p>
                  )}
                  <p style={{ fontFamily: RL, fontSize: "0.62rem", color: `${DARK}77`, margin: 0 }}>{entry.org}</p>
                  {entry.role && (
                    <p style={{ fontFamily: IT, fontSize: "0.98rem", fontStyle: "italic", color: `${GOLD}CC`, margin: 0 }}>{entry.role}</p>
                  )}
                </div>
              </div>

              {/* Details — directly below identity */}
              <div style={{ borderTop: `1px solid ${GOLD}1A`, paddingTop: "10px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <p style={{ fontFamily: RL, fontSize: "0.58rem", letterSpacing: "0.26em", textTransform: "uppercase", color: STEEL, margin: "0 0 4px" }}>
                  {entry.details.label}
                </p>
                <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "5px" }}>
                  {entry.details.items.map((item, i) => (
                    <li key={i} style={{ display: "flex", gap: "8px", alignItems: "baseline" }}>
                      <span style={{ color: `${GOLD}88`, fontSize: "0.62rem", flexShrink: 0 }}>—</span>
                      <span style={{ fontFamily: RL, fontSize: "0.65rem", color: DARK, lineHeight: 1.7 }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}

        <Divider />

        {/* ══════════════════════════════════════
            §3  SOFTWARE + CERTS + PHILOSOPHY
            ══════════════════════════════════════ */}

        {/* Software + Credentials — side by side */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", marginBottom: "32px" }}>

          {/* Software */}
          <motion.div {...fu(0.1)}>
            <p style={{ fontFamily: RL, fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: STEEL, marginBottom: "14px" }}>
              Software &amp; Tools
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
              {SOFTWARE.map(s => (
                <motion.span key={s}
                  whileHover={{ y: -2, boxShadow: `0 4px 12px rgba(0,0,0,0.08)` }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  style={{ fontFamily: RL, fontSize: "0.62rem", letterSpacing: "0.10em", textTransform: "uppercase", color: DARK, border: `1px solid ${GOLD}40`, padding: "6px 13px", background: PAPER, display: "inline-block", cursor: "default" }}>
                  {s}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Credentials */}
          <motion.div {...fu(0.15)}>
            <p style={{ fontFamily: RL, fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: STEEL, marginBottom: "14px" }}>
              Credentials
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>

              {/* Academic certificate */}
              <motion.div onClick={() => setLightbox("/assets/DOCS/Cer.jpg")}
                whileHover={{ y: -3, boxShadow: `0 8px 24px rgba(0,0,0,0.11)` }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                style={{ display: "grid", gridTemplateColumns: "58px 1fr", gap: "12px", padding: "11px 14px", border: `1px solid ${GOLD}28`, background: PAPER, cursor: "zoom-in", alignItems: "center" }}>
                <div style={{ position: "relative", width: "58px", height: "42px", overflow: "hidden" }}>
                  <Image src="/assets/DOCS/Cer.jpg" alt="Certificate" fill style={{ objectFit: "cover" }} />
                </div>
                <div>
                  <p style={{ fontFamily: RL, fontSize: "0.62rem", letterSpacing: "0.12em", textTransform: "uppercase", color: DARK, margin: 0, fontWeight: 600 }}>Academic Certificate</p>
                  <p style={{ fontFamily: RL, fontSize: "0.58rem", color: STEEL, margin: "3px 0 0" }}>Click to view full document</p>
                </div>
              </motion.div>

              {/* Employment certificate */}
              <motion.a href="/assets/DOCS/Siriwan_Sareerat_Certificate_of_Multimedia%20Designer_Employment_KCERA.pdf"
                download="Siriwan_Employment_Certificate.pdf"
                whileHover={{ y: -3, boxShadow: `0 8px 24px rgba(0,0,0,0.11)` }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                style={{ display: "flex", alignItems: "center", gap: "12px", padding: "11px 14px", border: `1px solid ${GOLD}28`, background: PAPER, textDecoration: "none" }}>
                <Building2 size={16} color={GOLD} strokeWidth={1.5} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontFamily: RL, fontSize: "0.62rem", letterSpacing: "0.12em", textTransform: "uppercase", color: DARK, margin: 0, fontWeight: 600 }}>Employment Certificate</p>
                  <p style={{ fontFamily: RL, fontSize: "0.58rem", color: STEEL, margin: "3px 0 0" }}>K Cera Co., Ltd.</p>
                </div>
                <Download size={11} color={STEEL} strokeWidth={1.5} />
              </motion.a>

              {/* Resume */}
              <motion.a href="/assets/DOCS/Siriwan-Sareerat_Multimedia%20Graphic%20Designer_Resume.pdf.pdf"
                download="Siriwan_Resume.pdf"
                whileHover={{ y: -3, boxShadow: `0 8px 24px rgba(0,0,0,0.11)` }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                style={{ display: "flex", alignItems: "center", gap: "12px", padding: "11px 14px", border: `1px solid ${GOLD}28`, background: PAPER, textDecoration: "none" }}>
                <FileText size={16} color={GOLD} strokeWidth={1.5} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontFamily: RL, fontSize: "0.62rem", letterSpacing: "0.12em", textTransform: "uppercase", color: DARK, margin: 0, fontWeight: 600 }}>Resume / CV</p>
                  <p style={{ fontFamily: RL, fontSize: "0.58rem", color: STEEL, margin: "3px 0 0" }}>Multimedia Graphic Designer</p>
                </div>
                <Download size={11} color={STEEL} strokeWidth={1.5} />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Working Philosophy — rotating quote */}
        <div style={{ padding: "28px 36px 24px", border: `1px solid ${GOLD}22`, background: PAPER, position: "relative", overflow: "hidden" }}>

          {/* Faint large quote mark */}
          <span style={{ position: "absolute", right: "24px", top: "-10px", fontFamily: IT, fontSize: "8rem", color: `${GOLD}18`, lineHeight: 1, pointerEvents: "none", userSelect: "none" }}>&rdquo;</span>

          <p style={{ fontFamily: RL, fontSize: "0.58rem", letterSpacing: "0.32em", textTransform: "uppercase", color: STEEL, margin: "0 0 20px" }}>
            Working Philosophy
          </p>

          <AnimatePresence mode="wait">
            <motion.div key={philoIdx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <p style={{ fontFamily: IT, fontSize: "clamp(1.3rem, 2.2vw, 1.75rem)", fontStyle: "italic", color: DARK, margin: "0 0 10px", lineHeight: 1.25 }}>
                &ldquo;{PHILOSOPHY[philoIdx].headline}&rdquo;
              </p>
              <p style={{ fontFamily: RL, fontSize: "0.64rem", color: `${DARK}88`, lineHeight: 1.8, margin: 0 }}>
                {PHILOSOPHY[philoIdx].body}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Dot indicators */}
          <div style={{ display: "flex", gap: "6px", marginTop: "20px", alignItems: "center" }}>
            {PHILOSOPHY.map((_, i) => (
              <button key={i} onClick={() => setPhiloIdx(i)}
                style={{
                  width: i === philoIdx ? "18px" : "5px", height: "5px",
                  background: i === philoIdx ? GOLD : `${GOLD}44`,
                  border: "none", padding: 0, cursor: "pointer",
                  borderRadius: "3px",
                  transition: "all 0.4s ease",
                }}
              />
            ))}
          </div>
        </div>

        <Divider />

        {/* ══════════════════════════════════════
            §4  VISITOR BOOK
            ══════════════════════════════════════ */}
        <motion.div {...fu(0.0)}>
          <p style={{ fontFamily: RL, fontSize: "0.62rem", letterSpacing: "0.32em", textTransform: "uppercase", color: STEEL, marginBottom: "6px" }}>
            Visitor Book
          </p>

          {/* Underline draws itself */}
          <motion.div
            initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
            transition={{ delay: 0.35, duration: 0.75, ease: "easeOut" }}
            style={{ height: "1px", background: `${GOLD}33`, transformOrigin: "left", marginBottom: "14px" }}
          />

          <p style={{ fontFamily: IT, fontSize: "1.0rem", fontStyle: "italic", color: `${DARK}88`, lineHeight: 1.65, margin: "0 0 18px" }}>
            Leave a message for the curator, share your thoughts on the exhibition, or simply say hello.
          </p>

          {/* Stats row */}
          <div style={{ display: "flex", alignItems: "center", gap: "18px", marginBottom: "16px", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Eye size={12} color={STEEL} strokeWidth={1.5} />
              <span style={{ fontFamily: IT, fontSize: "1.2rem", color: DARK, lineHeight: 1 }}>{stats.visitors}</span>
              <span style={{ fontFamily: RL, fontSize: "0.58rem", letterSpacing: "0.18em", textTransform: "uppercase", color: STEEL }}>visitors</span>
            </div>
            <div style={{ width: "1px", height: "16px", background: `${GOLD}33` }} />
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Heart size={12} color={liked ? ROSE : STEEL} strokeWidth={1.5} fill={liked ? ROSE : "none"} />
              <span style={{ fontFamily: IT, fontSize: "1.2rem", color: liked ? ROSE : DARK, lineHeight: 1, transition: "color 0.3s" }}>{stats.likes}</span>
              <span style={{ fontFamily: RL, fontSize: "0.58rem", letterSpacing: "0.18em", textTransform: "uppercase", color: STEEL }}>likes</span>
            </div>
            <div style={{ width: "1px", height: "16px", background: `${GOLD}33` }} />
            <motion.button onClick={spawnHearts} disabled={liked}
              whileHover={!liked ? { y: -2 } : {}}
              transition={{ duration: 0.35, ease: "easeOut" }}
              style={{ background: liked ? `${ROSE}0E` : "transparent", border: `1px solid ${liked ? `${ROSE}44` : `${GOLD}44`}`, padding: "6px 14px", cursor: liked ? "default" : "pointer", display: "flex", alignItems: "center", gap: "6px", transition: "all 0.35s ease" }}>
              <Heart size={11} color={liked ? ROSE : GOLD} strokeWidth={1.5} fill={liked ? ROSE : "none"} />
              <span style={{ fontFamily: RL, fontSize: "0.60rem", letterSpacing: "0.18em", textTransform: "uppercase", color: liked ? ROSE : STEEL }}>
                {liked ? "LIKED" : "LEAVE A LIKE"}
              </span>
            </motion.button>
          </div>

          {/* Form */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "14px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
              <label style={{ fontFamily: RL, fontSize: "0.58rem", letterSpacing: "0.22em", textTransform: "uppercase", color: STEEL }}>
                Your Name
              </label>
              <input type="text" value={feedName} onChange={e => setFeedName(e.target.value)} placeholder="Optional"
                style={{ padding: "9px 11px", background: "rgba(255,255,255,0.55)", border: `1px solid ${GOLD}2E`, fontFamily: RL, fontSize: "0.68rem", color: DARK, outline: "none", width: "100%", boxSizing: "border-box" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
              <label style={{ fontFamily: RL, fontSize: "0.58rem", letterSpacing: "0.22em", textTransform: "uppercase", color: STEEL }}>
                Message
              </label>
              <div style={{ display: "flex", gap: "10px" }}>
                <textarea value={feedMsg} onChange={e => setFeedMsg(e.target.value)} placeholder="Your message…" rows={3}
                  style={{ flex: 1, padding: "9px 11px", background: "rgba(255,255,255,0.55)", border: `1px solid ${GOLD}2E`, fontFamily: RL, fontSize: "0.68rem", color: DARK, outline: "none", resize: "none", lineHeight: 1.7, boxSizing: "border-box" }} />
                <motion.button onClick={sendFeedback} disabled={!feedMsg.trim()}
                  whileHover={feedMsg.trim() ? { backgroundColor: `${STEEL}0E`, y: -1 } : {}}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  style={{ alignSelf: "flex-end", background: "transparent", border: `1px solid ${feedMsg.trim() ? `${STEEL}55` : `${STEEL}22`}`, padding: "10px 18px", cursor: feedMsg.trim() ? "pointer" : "default", display: "flex", alignItems: "center", gap: "8px", opacity: feedMsg.trim() ? 1 : 0.38, transition: "opacity 0.35s ease, border-color 0.35s ease", whiteSpace: "nowrap" }}>
                  <span style={{ fontFamily: RL, fontSize: "0.62rem", letterSpacing: "0.22em", textTransform: "uppercase", color: STEEL }}>SEND TO CURATOR</span>
                  <span style={{ fontFamily: RL, fontSize: "0.72rem", color: STEEL }}>→</span>
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        </div>{/* end scrollable content */}
      </div>
    </>
  );
}
