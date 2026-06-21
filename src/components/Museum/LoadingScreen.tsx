"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const IT = "var(--font-italiana)";
const TOTAL = 10;

const IMAGES = [
  "/assets/Layer3_Background.png",
  "/assets/Layer2_Building.png",
  "/assets/Layer1_Foreground.png",
  "/assets/Layer0_frames/FRAME 1.png",
  "/assets/Layer0_frames/FRAME 2.png",
  "/assets/Layer0_frames/FRAME 3.png",
  "/assets/Layer0_frames/FRAME 4.png",
  "/assets/Layer0_frames/FRAME 5.png",
];

const VIDEOS = [
  "/assets/thama/THAMA VIDEO (1).mp4",
  "/assets/thama/THAMA VIDEO (2).mp4",
];

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const ready = progress >= TOTAL;

  useEffect(() => {
    const done = () => setProgress(p => Math.min(p + 1, TOTAL));
    const timeout = setTimeout(() => setProgress(TOTAL), 8000);

    IMAGES.forEach(src => {
      const img = new Image();
      img.onload = done;
      img.onerror = done;
      img.src = src;
    });

    VIDEOS.forEach(src => {
      const v = document.createElement("video");
      v.preload = "auto";
      v.muted = true;
      v.src = src;
      v.addEventListener("canplaythrough", done, { once: true });
      v.addEventListener("error", done, { once: true });
      v.load();
    });

    return () => clearTimeout(timeout);
  }, []);

  return (
    <AnimatePresence>
      {!ready && (
        <motion.div
          key="loading-screen"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "#2e2e2b",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "28px",
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
        >
          <p style={{
            fontFamily: IT,
            fontSize: "32px",
            color: "#b8a87a",
            fontWeight: 400,
            letterSpacing: "0.22em",
          }}>
            SIRIWAN MUSEUM
          </p>

          <div style={{
            width: "200px",
            height: "1.5px",
            background: "rgba(184,168,122,0.12)",
            borderRadius: "1px",
            overflow: "hidden",
          }}>
            <motion.div
              style={{ height: "100%", background: "#b8a87a", borderRadius: "1px" }}
              animate={{ width: `${Math.round((progress / TOTAL) * 100)}%` }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </div>

          <p style={{
            fontFamily: "var(--font-raleway)",
            fontSize: "12px",
            color: "rgba(184,168,122,0.9)",
            letterSpacing: "0.28em",
            textTransform: "uppercase",
          }}>
            Loading...
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
