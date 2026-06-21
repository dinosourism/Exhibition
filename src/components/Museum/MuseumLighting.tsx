"use client";

import { motion } from "framer-motion";
import { useMuseum, ROOMS } from "@/context/MuseumContext";

function SpotCone({
  xPct,
  yPct,
  active,
}: {
  xPct: number;
  yPct: number;
  active: boolean;
}) {
  const srcTopPct = Math.max(1, yPct * 100 - 26);

  return (
    <>
      {/* Recessed ceiling fixture dot */}
      <motion.div
        style={{
          position: "absolute",
          left: `${xPct * 100}%`,
          top: `${srcTopPct}%`,
          transform: "translate(-50%, -50%)",
          width: "5px",
          height: "5px",
          borderRadius: "50%",
          background: "rgba(255,248,215,1)",
          boxShadow:
            "0 0 8px 4px rgba(255,232,160,0.75), 0 0 22px 10px rgba(255,215,110,0.35)",
          pointerEvents: "none",
          zIndex: 1,
        }}
        animate={{ opacity: active ? 1 : 0.5, scale: active ? 1.2 : 1 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      />

      {/* Cone beam — narrow top, wider bottom */}
      <motion.div
        style={{
          position: "absolute",
          left: `${xPct * 100}%`,
          top: `${srcTopPct}%`,
          transform: "translateX(-50%)",
          width: "14vw",
          height: "30vh",
          clipPath: "polygon(45% 0%, 55% 0%, 80% 100%, 20% 100%)",
          background:
            "linear-gradient(180deg, rgba(255,232,155,0.22) 0%, rgba(255,220,130,0.09) 50%, transparent 100%)",
          pointerEvents: "none",
        }}
        animate={{ opacity: active ? 1 : 0.48 }}
        transition={{ duration: 0.55, ease: "easeInOut" }}
      />

      {/* Impact ellipse — warm wash on wall around frame */}
      <motion.div
        style={{
          position: "absolute",
          left: `${xPct * 100}%`,
          top: `${yPct * 100}%`,
          transform: "translate(-50%, -50%)",
          width: "20vw",
          height: "15vh",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(255,238,190,0.16) 0%, rgba(255,222,145,0.06) 50%, transparent 72%)",
          pointerEvents: "none",
        }}
        animate={{ opacity: active ? 1 : 0.45 }}
        transition={{ duration: 0.55, ease: "easeInOut" }}
      />
    </>
  );
}

export default function MuseumLighting() {
  const { hoveredRoom, phase } = useMuseum();
  const interactive = phase === "overview";

  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 25, mixBlendMode: "screen" }}
    >
      {ROOMS.map((room) => (
        <SpotCone
          key={room.id}
          xPct={room.xPct}
          yPct={room.yPct}
          active={hoveredRoom === room.id && interactive}
        />
      ))}
    </div>
  );
}
