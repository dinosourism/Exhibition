"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const IT = "var(--font-italiana)";
const RL = "var(--font-raleway)";
const KN = "var(--font-kanit)";
const GOLD = "rgba(184,168,122,";
const CREAM = "rgba(248,245,240,";

function PhoneRotateIcon() {
  return (
    <motion.div
      animate={{ rotate: [0, 90, 90, 0] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", times: [0, 0.4, 0.6, 1] }}
      style={{ display: "inline-block" }}
    >
      <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Phone body */}
        <rect x="15" y="7" width="22" height="38" rx="4" stroke="rgba(184,168,122,0.80)" strokeWidth="1.8" fill="none" />
        {/* Home button dot */}
        <circle cx="26" cy="40" r="2" fill="rgba(184,168,122,0.50)" />
        {/* Speaker */}
        <rect x="22" y="11" width="8" height="1.5" rx="0.75" fill="rgba(184,168,122,0.40)" />
        {/* Rotation arc arrows */}
        <path d="M8 20 A18 18 0 0 1 32 6" stroke="rgba(184,168,122,0.45)" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <polyline points="30,3 32,6 28,7" stroke="rgba(184,168,122,0.45)" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M44 32 A18 18 0 0 1 20 46" stroke="rgba(184,168,122,0.45)" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <polyline points="22,49 20,46 24,45" stroke="rgba(184,168,122,0.45)" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </motion.div>
  );
}

export default function RotatePrompt() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const check = () => {
      const isPortrait = window.innerHeight > window.innerWidth;
      const isMobileWidth = window.innerWidth < 768;
      setShow(isMobileWidth && isPortrait);
    };
    check();
    window.addEventListener("resize", check);
    window.addEventListener("orientationchange", check);
    return () => {
      window.removeEventListener("resize", check);
      window.removeEventListener("orientationchange", check);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="rotate-prompt"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            background: "#2e2e2b",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "28px",
          }}
        >
          {/* Gold rule top */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
            style={{ width: "48px", height: "1px", background: GOLD + "0.35)" }}
          />

          <PhoneRotateIcon />

          <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: "10px" }}>
            <p style={{
              fontFamily: RL,
              fontSize: "11px",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: GOLD + "0.65)",
              margin: 0,
            }}>
              ROTATE DEVICE
            </p>
            <p style={{
              fontFamily: IT,
              fontSize: "clamp(1.4rem, 6vw, 1.8rem)",
              letterSpacing: "0.08em",
              color: CREAM + "0.88)",
              margin: 0,
              lineHeight: 1.1,
            }}>
              Best viewed in landscape
            </p>
            <p style={{
              fontFamily: KN,
              fontSize: "13px",
              letterSpacing: "0.04em",
              color: CREAM + "0.45)",
              margin: 0,
            }}>
              กรุณาหมุนหน้าจอเป็นแนวนอน
            </p>
          </div>

          {/* Gold rule bottom */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
            style={{ width: "48px", height: "1px", background: GOLD + "0.35)" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
