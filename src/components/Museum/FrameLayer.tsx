"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useMuseum, ROOMS } from "@/context/MuseumContext";

// Hardcoded firefly positions — no Math.random at render (avoids hydration mismatch)
const FIREFLY_DEFS = [
  { ox: -42, oy: 10,  size: 3.0, del: 0.0,  dur: 3.2, warm: true },
  { ox: 26,  oy: -30, size: 2.5, del: 0.9,  dur: 2.8, warm: true },
  { ox: 48,  oy: 24,  size: 2.2, del: 1.6,  dur: 3.5, warm: true },
  { ox: -14, oy: 38,  size: 2.0, del: 0.45, dur: 3.0, warm: true },
  { ox: 18,  oy: -12, size: 2.6, del: 2.1,  dur: 3.8, warm: true },
  { ox: -54, oy: -20, size: 1.8, del: 1.2,  dur: 2.6, warm: true },
  { ox: 62,  oy: -6,  size: 1.6, del: 2.8,  dur: 4.0, warm: true },
];

function Firefly({ ox, oy, size, del, dur }: typeof FIREFLY_DEFS[0]) {
  return (
    <motion.div
      style={{
        position:      "absolute",
        left:          `calc(50% + ${ox}px)`,
        top:           `calc(50% + ${oy}px)`,
        width:         `${size}px`,
        height:        `${size}px`,
        borderRadius:  "50%",
        background:    "rgba(255,232,150,0.95)",
        boxShadow:     `0 0 ${size * 3}px ${size * 1.5}px rgba(255,210,80,0.45)`,
        filter:        "blur(0.8px)",
        mixBlendMode:  "screen",
        pointerEvents: "none",
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 0.85, 0.60, 0.90, 0],
        scale:   [0, 1, 0.85, 1.1, 0],
        y:       [0, -20, -36, -52, -68],
      }}
      transition={{
        duration:    dur,
        delay:       del,
        repeat:      Infinity,
        repeatDelay: 1.0 + del,
        ease:        "easeInOut",
      }}
    />
  );
}

function GlassReflection({ active }: { active: boolean }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="glass"
          style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            style={{
              position:   "absolute",
              top:        0,
              bottom:     0,
              width:      "35%",
              background: "linear-gradient(90deg, transparent, rgba(255,245,220,0.09), transparent)",
              skewX:      "-12deg",
            }}
            initial={{ left: "-40%" }}
            animate={{ left: "140%" }}
            transition={{ duration: 1.8, ease: [0.25, 0, 0.55, 1] as const }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function FrameLayer() {
  const { hoveredRoom, phase } = useMuseum();
  const interactive = phase === "overview";
  const [mounted, setMounted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      {/* ── FRAME IMAGES + GLASS (within z:250 stacking context set by BuildingView wrapper) ── */}
      <div className="absolute inset-0 pointer-events-none">
        {ROOMS.map((room) => {
          const hovered = hoveredRoom === room.id && interactive;
          return (
            <div key={room.id} className="absolute inset-0">
              {/* Frame PNG with hover brightness / scale */}
              <div style={{
                position:        "absolute",
                inset:           0,
                filter:          hovered
                  ? "brightness(1.10) drop-shadow(0 0 18px rgba(255,220,130,0.50)) drop-shadow(0 0 38px rgba(255,200,90,0.22))"
                  : "brightness(1.02) drop-shadow(0 0 6px rgba(255,210,110,0.14))",
                transform:       hovered ? "scale(1.01)" : "scale(1)",
                transformOrigin: `${room.xPct * 100}% ${room.yPct * 100}%`,
                transition:      "filter 600ms ease-in-out, transform 600ms ease-in-out",
                willChange:      "filter, transform",
              }}>
                <Image
                  src={room.frameSrc}
                  alt=""
                  fill
                  priority
                  quality={90}
                  className="object-cover select-none"
                  draggable={false}
                  sizes="100vw"
                />
              </div>

              {/* Glass reflection sweep — masked to the frame PNG shape */}
              <div style={{
                position:        "absolute",
                inset:           0,
                transform:       hovered ? "scale(1.01)" : "scale(1)",
                transformOrigin: `${room.xPct * 100}% ${room.yPct * 100}%`,
                transition:      "transform 600ms ease-in-out",
                overflow:        "hidden",
                maskImage:       `url(${room.frameSrc})`,
                maskSize:        "cover",
                maskPosition:    "center",
                WebkitMaskImage: `url(${room.frameSrc})`,
                WebkitMaskSize:  "cover",
                WebkitMaskPosition: "center",
              }}>
                <GlassReflection active={hovered} />
              </div>
            </div>
          );
        })}
      </div>

      {/* ── FIREFLIES PORTAL — rendered at z:470, above the foreground layer ── */}
      {mounted && createPortal(
        <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1010 }}>
          {ROOMS.map((room) => {
            const hovered = hoveredRoom === room.id && interactive;
            return (
              <AnimatePresence key={room.id}>
                {hovered && (
                  <motion.div
                    key={`flies-${room.id}`}
                    style={{
                      position:      "fixed",
                      left:          `${mousePos.x * 100}%`,
                      top:           `${mousePos.y * 100}%`,
                      width:         "1px",
                      height:        "1px",
                      pointerEvents: "none",
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {FIREFLY_DEFS.map((f, fi) => (
                      <Firefly key={fi} {...f} />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            );
          })}
        </div>,
        document.body
      )}
    </>
  );
}
