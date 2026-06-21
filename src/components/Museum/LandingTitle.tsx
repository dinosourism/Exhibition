"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMuseum } from "@/context/MuseumContext";
import { useIsMobile } from "@/hooks/useIsMobile";

const BLUE       = "#305C8C";
const LABEL_TEXT = "#F7F4EE";
const CREAM      = "rgba(248,245,240,";
const GOLD       = "rgba(184,168,122,";
const IT         = "var(--font-italiana)";
const RL         = "var(--font-raleway)";
const KN         = "var(--font-kanit)";

// Museum signage pill — cream text on Museum Blue background
function MuseumLabel({
  children,
  size = "md",
  style: extraStyle,
}: {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  style?: React.CSSProperties;
}) {
  const sz =
    size === "sm" ? { fontSize: "18px", padding: "7px 16px" } :
    size === "lg" ? { fontSize: "22px", padding: "10px 22px" } :
    { fontSize: "20px", padding: "8px 18px" };

  return (
    <span
      style={{
        display:       "inline-block",
        background:    BLUE,
        color:         LABEL_TEXT,
        borderRadius:  "0px",
        fontFamily:    RL,
        letterSpacing: "0.18em",
        textTransform: "uppercase" as const,
        lineHeight:    1,
        userSelect:    "none" as const,
        ...sz,
        ...extraStyle,
      }}
    >
      {children}
    </span>
  );
}

const fadeUp = (delay: number) => ({
  initial:    { opacity: 0, y: 14 },
  animate:    { opacity: 1, y: 0 },
  transition: { delay, duration: 0.9, ease: [0.25, 0, 0.25, 1] as const },
});

const fadeIn = (delay: number) => ({
  initial:    { opacity: 0 },
  animate:    { opacity: 1 },
  transition: { delay, duration: 0.9 },
});


export default function LandingTitle() {
  const { isLanding, dismissLanding, phase, enterRoom } = useMuseum();
  const [hoverTitle, setHoverTitle] = useState(false);
  const [mounted, setMounted] = useState(false);
  const isMobile = useIsMobile(1024);

  useEffect(() => { setMounted(true); }, []);

  const show = isLanding || phase === "overview";

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="absolute inset-0 pointer-events-none select-none"
          style={{ zIndex: 1000 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
        >

          {/* ── TOP LEFT: Identity + Archive label ── */}
          <motion.div
            className="absolute pointer-events-auto"
            style={{ top: "clamp(12px, 3.5vh, 32px)", left: "clamp(12px, 2.8vw, 40px)" }}
            {...fadeUp(0.3)}
          >
            {/* Eyebrow */}
            <p style={{
              fontFamily:    RL,
              fontSize:      "clamp(9px, 1.25vw, 18px)",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color:         GOLD + "0.60)",
              marginBottom:  "clamp(6px, 1.5vh, 12px)",
            }}>
              PRIVATE COLLECTION
            </p>

            {/* Clickable SIRIWAN title block */}
            <button
              data-cursor="open"
              onClick={() => { dismissLanding(); enterRoom("curator"); }}
              onMouseEnter={() => setHoverTitle(true)}
              onMouseLeave={() => setHoverTitle(false)}
              style={{ background: "none", border: "none", padding: 0, cursor: "pointer", textAlign: "left" }}
            >
              <h1 style={{
                fontFamily:    IT,
                fontSize:      "clamp(1.5rem, 3.6vw, 4.4rem)",
                fontWeight:    400,
                letterSpacing: "0.12em",
                color:         hoverTitle ? CREAM + "1.0)" : CREAM + "0.92)",
                lineHeight:    0.95,
                textShadow:    hoverTitle
                  ? `0 2px 40px ${GOLD}0.45)`
                  : `0 2px 30px ${GOLD}0.18)`,
                transition:    "color 350ms ease, text-shadow 350ms ease",
              }}>
                SIRIWAN
              </h1>

              <p style={{
                fontFamily:    RL,
                fontSize:      "clamp(9px, 1.4vw, 20px)",
                letterSpacing: "0.36em",
                textTransform: "uppercase",
                color:         hoverTitle ? CREAM + "0.80)" : CREAM + "0.58)",
                marginTop:     "8px",
                transition:    "color 350ms ease",
              }}>
                WORK EXHIBITION
              </p>

              {/* Underline — gold → blue on hover */}
              <motion.div
                style={{ height: "1px", transformOrigin: "left", marginTop: "10px" }}
                animate={{
                  background: hoverTitle ? `rgba(48,92,140,0.60)` : GOLD + "0.32)",
                  width:      hoverTitle ? "100%" : "60%",
                }}
                initial={false}
                transition={{ duration: 0.35, ease: "easeOut" }}
              />

              {/* Hover: VIEW CURATOR'S NOTE label */}
              <AnimatePresence>
                {hoverTitle && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 3 }}
                    transition={{ duration: 0.22 }}
                    style={{ marginTop: "12px" }}
                  >
                    <MuseumLabel size="sm">VIEW CURATOR&rsquo;S NOTE</MuseumLabel>
                    <span style={{
                      display:       "block",
                      fontFamily:    KN,
                      fontSize:      "16px",
                      letterSpacing: "0.06em",
                      color:         `rgba(48,92,140,0.55)`,
                      marginTop:     "6px",
                    }}>
                      ดูประวัติผู้จัดแสดง
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

          </motion.div>

          {/* ── CENTER LEFT: Instruction — desktop only ── */}
          {mounted && !isMobile && (
            <motion.div
              className="absolute pointer-events-none hidden lg:block"
              style={{ top: "42%", transform: "translateY(-50%)", left: "clamp(12px, 2.8vw, 40px)" }}
              {...fadeIn(0.85)}
            >
              {/* Thin blue rule */}
              <div style={{ width: "24px", height: "1px", background: `rgba(48,92,140,0.45)`, marginBottom: "14px" }} />

              <MuseumLabel size="lg" style={{ marginBottom: "10px" }}>
                SELECT A FRAME
              </MuseumLabel>

              <p style={{
                fontFamily:    IT,
                fontSize:      "clamp(0.95rem, 1.5vw, 1.2rem)",
                fontWeight:    400,
                fontStyle:     "italic",
                color:         CREAM + "0.58)",
                lineHeight:    1.3,
                letterSpacing: "0.04em",
                margin:        "0 0 8px",
              }}>
                to open the archive
              </p>

              <p style={{
                fontFamily:    KN,
                fontSize:      "clamp(13px, 3.5vw, 18px)",
                letterSpacing: "0.04em",
                color:         `rgba(48,92,140,0.70)`,
                lineHeight:    1.4,
                margin:        0,
              }}>
                เลือกกรอบรูปเพื่อเข้าชมห้องจัดแสดง
              </p>
            </motion.div>
          )}

          {/* ── BOTTOM LEFT: CURATED WORKS ── */}
          <motion.div
            className="absolute"
            style={{ bottom: "5.5%", left: "clamp(12px, 2.8vw, 40px)" }}
            {...fadeIn(1.3)}
          >
            <p style={{
              fontFamily:    RL,
              fontSize:      "clamp(8px, 1.25vw, 18px)",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color:         CREAM + "0.45)",
              whiteSpace:    "nowrap",
            }}>
              CURATED WORKS&nbsp;&nbsp;2019–2026
            </p>
          </motion.div>

          {/* ── BOTTOM RIGHT: Navigation links ── */}
          <motion.div
            className="absolute text-right pointer-events-auto"
            style={{ bottom: "clamp(12px, 3.5vh, 32px)", right: "clamp(14px, 2.8vw, 40px)", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "14px" }}
            {...fadeIn(1.4)}
          >
            {/* ABOUT ME — large hero text */}
            <button
              data-cursor="open"
              onClick={() => { dismissLanding(); enterRoom("curator"); }}
              style={{ background: "none", border: "none", padding: 0, cursor: "pointer", textAlign: "right" }}
              onMouseEnter={(e) => {
                const el = e.currentTarget.querySelector(".about-label") as HTMLElement | null;
                if (el) el.style.color = CREAM + "1.0)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget.querySelector(".about-label") as HTMLElement | null;
                if (el) el.style.color = CREAM + "0.82)";
              }}
            >
              <span
                className="about-label"
                style={{
                  display:       "block",
                  fontFamily:    IT,
                  fontSize:      "clamp(1.2rem, 3.2vw, 2.6rem)",
                  letterSpacing: "0.12em",
                  color:         CREAM + "0.82)",
                  transition:    "color 350ms ease",
                }}
              >
                ABOUT ME
              </span>
            </button>

            {/* Gold rule */}
            <motion.div
              style={{ height: "1px", background: GOLD + "0.30)", alignSelf: "stretch" }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.9, duration: 0.6, ease: "easeOut" }}
            />
          </motion.div>

          {/* ── RIGHT EDGE: vertical instruction — hidden on mobile ── */}
          {mounted && !isMobile && (
            <motion.div
              className="absolute"
              style={{ right: "clamp(12px, 2.8vw, 40px)", top: "50%", transform: "translateY(-50%)" }}
              {...fadeIn(1.4)}
            >
              <span
                style={{
                  writingMode:   "vertical-lr",
                  display:       "block",
                  transform:     "rotate(180deg)",
                  fontFamily:    RL,
                  fontSize:      "10px",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color:         CREAM + "0.28)",
                }}
              >
                Click on photo frame to explore
              </span>
            </motion.div>
          )}

        </motion.div>
      )}
    </AnimatePresence>
  );
}
