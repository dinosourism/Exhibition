"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMuseum } from "@/context/MuseumContext";

const IT = "var(--font-italiana)";

// Animated museum wayfinding element.
// A gentle flowing dotted line positioned to the right of the welcome card,
// pointing toward the frame area. Opacity 10–15% — never dominant.
export default function DottedPath() {
  const { phase } = useMuseum();
  const show = phase === "overview";

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          style={{
            position:      "fixed",
            top:           "47%",
            left:          "59%",
            zIndex:        43,
            pointerEvents: "none",
            userSelect:    "none",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, delay: 1.6 }}
        >
          {/* Flowing cobalt dotted line — museum wayfinding marker */}
          <div style={{ width: "13vw", marginBottom: "10px" }}>
            <svg
              width="100%"
              height="2"
              aria-hidden="true"
              style={{ overflow: "visible", display: "block" }}
            >
              <motion.line
                x1="0"
                y1="1"
                x2="100%"
                y2="1"
                stroke="rgba(35,68,217,0.24)"
                strokeWidth="1"
                strokeDasharray="2 11"
                strokeLinecap="round"
                animate={{ strokeDashoffset: [0, -13] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
              />
            </svg>
          </div>

          {/* Wayfinding label */}
          <p
            style={{
              fontFamily:    IT,
              fontSize:      "0.42rem",
              letterSpacing: "0.26em",
              textTransform: "uppercase",
              color:         "rgba(35,68,217,0.20)",
              margin:        0,
              whiteSpace:    "nowrap",
            }}
            aria-hidden="true"
          >
            Select a frame &middot; to open the archive
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
