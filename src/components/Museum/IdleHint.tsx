"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMuseum } from "@/context/MuseumContext";

const IT = "var(--font-italiana)";
const IDLE_MS  = 4000;
const SHOW_MS  = 3400;

const HINTS = [
  { en: "Select a Frame",  th: "เลือกกรอบรูปเพื่อเข้าชม" },
  { en: "Open Archive",    th: "เปิดห้องจัดแสดง" },
];

export default function IdleHint() {
  const { phase } = useMuseum();
  const [show, setShow]     = useState(false);
  const [hintIdx, setHintIdx] = useState(0);
  const [pos, setPos]       = useState({ x: 0, y: 0 });

  const mouseRef  = useRef({ x: 200, y: 300 });
  const idleRef   = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideRef   = useRef<ReturnType<typeof setTimeout> | null>(null);
  const countRef  = useRef(0);

  const clearAll = () => {
    if (idleRef.current) clearTimeout(idleRef.current);
    if (hideRef.current) clearTimeout(hideRef.current);
  };

  const startCycle = useCallback(() => {
    clearAll();
    idleRef.current = setTimeout(() => {
      setPos({ ...mouseRef.current });
      setHintIdx(countRef.current % HINTS.length);
      countRef.current++;
      setShow(true);

      hideRef.current = setTimeout(() => {
        setShow(false);
        startCycle();
      }, SHOW_MS);
    }, IDLE_MS);
  }, []); // stable — all dependencies are refs or constants

  useEffect(() => {
    if (phase !== "overview") {
      clearAll();
      setShow(false);
      return;
    }

    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      setShow(false);
      startCycle();
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    startCycle();

    return () => {
      window.removeEventListener("mousemove", onMove);
      clearAll();
    };
  }, [phase, startCycle]);

  const hint = HINTS[hintIdx];
  const vw   = typeof window !== "undefined" ? window.innerWidth  : 1440;
  const vh   = typeof window !== "undefined" ? window.innerHeight : 900;
  const safeX = Math.min(pos.x + 28, vw - 220);
  const safeY = Math.max(Math.min(pos.y - 60, vh - 80), 16);

  return (
    <AnimatePresence>
      {show && phase === "overview" && (
        <motion.div
          style={{
            position:      "fixed",
            left:          safeX,
            top:           safeY,
            zIndex:        60,
            pointerEvents: "none",
            userSelect:    "none",
          }}
          initial={{ opacity: 0, y: 8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.97 }}
          transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
        >
          <div style={{
            background:        "rgba(252,249,244,0.90)",
            backdropFilter:    "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            border:            "1px solid rgba(35,68,217,0.18)",
            borderRadius:      "8px",
            padding:           "11px 20px 12px",
          }}>
            <p style={{
              fontFamily:    IT,
              fontSize:      "0.78rem",
              letterSpacing: "0.16em",
              color:         "rgba(35,68,217,0.82)",
              margin:        "0 0 2px",
              whiteSpace:    "nowrap",
            }}>
              {hint.en}
            </p>
            <p style={{
              fontFamily:    IT,
              fontSize:      "0.66rem",
              letterSpacing: "0.08em",
              color:         "rgba(35,68,217,0.50)",
              margin:        0,
              whiteSpace:    "nowrap",
            }}>
              {hint.th}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
