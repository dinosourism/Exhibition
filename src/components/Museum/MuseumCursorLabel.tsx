"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useMuseum } from "@/context/MuseumContext";

const BG    = "#2e2e2b";
const GOLD  = "#b8a87a";
const CREAM = "#F7F4EE";
const IT    = "var(--font-italiana)";
const KN    = "var(--font-kanit)";

type Mode = "idle" | "hover" | "hidden";

export default function MuseumCursorLabel() {
  const { phase, hoveredRoom } = useMuseum();
  const [mode,    setMode]    = useState<Mode>("hidden");
  const [pos,     setPos]     = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stayTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const modeRef   = useRef<Mode>("hidden");

  // sync ref so event handlers read current mode without stale closures
  useEffect(() => { modeRef.current = mode; }, [mode]);

  useEffect(() => { setMounted(true); }, []);

  // Cursor tracking + idle detection
  useEffect(() => {
    if (phase !== "overview") {
      setMode("hidden");
      return;
    }

    const clearAll = () => {
      if (idleTimer.current) clearTimeout(idleTimer.current);
      if (stayTimer.current) clearTimeout(stayTimer.current);
    };

    const armIdle = () => {
      clearAll();
      idleTimer.current = setTimeout(() => {
        // Only show idle hint if not already hovering a frame
        if (!hoveredRoom) {
          setMode("idle");
          stayTimer.current = setTimeout(() => setMode("hidden"), 3000);
        }
      }, 4000);
    };

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      // Dismiss idle label on movement; hover label persists via hoveredRoom effect
      if (modeRef.current === "idle") setMode("hidden");
      armIdle();
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    armIdle();

    return () => {
      window.removeEventListener("mousemove", onMove);
      clearAll();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  // Show/hide hover label when frame hover state changes
  useEffect(() => {
    if (phase !== "overview") return;
    if (hoveredRoom) {
      if (idleTimer.current) clearTimeout(idleTimer.current);
      if (stayTimer.current) clearTimeout(stayTimer.current);
      setMode("hover");
    } else {
      if (modeRef.current === "hover") setMode("hidden");
    }
  }, [hoveredRoom, phase]);

  const visible = mode === "idle" || mode === "hover";

  const label = mode === "hover"
    ? { tag: "COLLECTION", en: "OPEN ARCHIVE", th: "เปิดห้องจัดแสดง" }
    : { tag: "ARCHIVE",    en: "SELECT A FRAME", th: "เลือกกรอบรูปเพื่อเข้าชม" };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {visible && (
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: "easeIn" } }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{
            position:      "fixed",
            left:          pos.x + 28,
            top:           pos.y + 20,
            zIndex:        1020,
            pointerEvents: "none",
            userSelect:    "none",
            background:    BG,
            border:        `1px solid ${GOLD}44`,
            borderRadius:  0,
            padding:       "9px 14px",
            boxShadow:     "0 4px 16px rgba(0,0,0,0.22)",
          }}
        >
          <p style={{
            fontFamily:    KN,
            fontSize:      "9px",
            letterSpacing: "0.15em",
            color:         GOLD,
            margin:        "0 0 3px",
            textTransform: "uppercase",
            lineHeight:    1,
          }}>
            {label.tag}
          </p>
          <p style={{
            fontFamily:    IT,
            fontSize:      "15px",
            letterSpacing: "0.15em",
            color:         CREAM,
            margin:        0,
            lineHeight:    1.3,
            textTransform: "uppercase",
          }}>
            {label.en}
          </p>
          <p style={{
            fontFamily:    KN,
            fontSize:      "12px",
            letterSpacing: "0.08em",
            color:         `${CREAM}BB`,
            margin:        "4px 0 0",
            lineHeight:    1.3,
          }}>
            {label.th}
          </p>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
