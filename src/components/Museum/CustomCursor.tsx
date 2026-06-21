"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type CursorType = "default" | "explore" | "open" | "secret";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [type, setType] = useState<CursorType>("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const el = target.closest("[data-cursor]") as HTMLElement | null;
      setType((el?.dataset.cursor as CursorType) ?? "default");
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, [visible]);

  return (
    <div
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 999999, opacity: visible ? 1 : 0, transition: "opacity 0.2s" }}
    >
      <motion.div
        className="absolute"
        animate={{ x: pos.x, y: pos.y }}
        transition={{ type: "spring", stiffness: 500, damping: 42, mass: 0.25 }}
        style={{ translateX: "-50%", translateY: "-50%" }}
      >
        <AnimatePresence mode="wait">
          {type === "default" && (
            <motion.div
              key="default"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ duration: 0.18 }}
              style={{
                width: 18,
                height: 18,
                borderRadius: "50%",
                border: "1.5px solid rgba(248,245,240,0.55)",
                background: "transparent",
              }}
            />
          )}

          {type === "explore" && (
            <motion.div
              key="explore"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{
                padding: "5px 11px",
                border: "1px solid rgba(184,168,122,0.75)",
                background: "rgba(26,24,21,0.82)",
                backdropFilter: "blur(6px)",
                WebkitBackdropFilter: "blur(6px)",
                borderRadius: 2,
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-raleway)",
                  fontSize: "7px",
                  letterSpacing: "0.28em",
                  color: "rgba(184,168,122,0.9)",
                  textTransform: "uppercase",
                  display: "block",
                  lineHeight: 1,
                }}
              >
                Explore
              </span>
            </motion.div>
          )}

          {type === "open" && (
            <motion.div
              key="open"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{
                padding: "5px 11px",
                border: "1px solid rgba(248,245,240,0.35)",
                background: "rgba(26,24,21,0.82)",
                backdropFilter: "blur(6px)",
                WebkitBackdropFilter: "blur(6px)",
                borderRadius: 2,
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-raleway)",
                  fontSize: "7px",
                  letterSpacing: "0.28em",
                  color: "rgba(248,245,240,0.85)",
                  textTransform: "uppercase",
                  display: "block",
                  lineHeight: 1,
                }}
              >
                Open
              </span>
            </motion.div>
          )}

          {type === "secret" && (
            <motion.div
              key="secret"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{
                width: 26,
                height: 26,
                borderRadius: "50%",
                border: "1px solid rgba(248,245,240,0.3)",
                background: "transparent",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "13px",
                  fontStyle: "italic",
                  color: "rgba(248,245,240,0.45)",
                  lineHeight: 1,
                }}
              >
                ?
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
