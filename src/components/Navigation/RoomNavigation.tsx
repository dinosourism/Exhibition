"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Home } from "lucide-react";
import { useMuseum, ROOMS } from "@/context/MuseumContext";
import { RoomId } from "@/types";

const ROOM_ORDER: RoomId[] = ["thama", "kcera", "pdm", "curator"];

export default function RoomNavigation() {
  const { currentRoom, exitRoom, navigateRoom, phase } = useMuseum();

  const visible = phase === "in-room";
  const roomIdx = ROOM_ORDER.indexOf(currentRoom as RoomId);
  const currentConfig = ROOMS.find((r) => r.id === currentRoom);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!visible) return;
      if (e.key === "Escape" || e.key === "Home") exitRoom();
      if (e.key === "ArrowLeft") navigateRoom("prev");
      if (e.key === "ArrowRight") navigateRoom("next");
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [visible, exitRoom, navigateRoom]);

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 1033 }}
    >
      {/* Room label — top center (hidden on mobile, room name is in dialog header) */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 text-center pointer-events-none hidden md:block">
        <p className="caption text-museum-mid tracking-[0.4em] mb-1">
          {String(roomIdx + 1).padStart(2, "0")} / {ROOM_ORDER.length}
        </p>
        <p
          className="font-serif text-museum-dark/50 text-sm tracking-widest"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          {currentConfig?.label}
        </p>
      </div>

      {/* Left arrow */}
      {roomIdx > 0 && (
        <motion.button
          whileHover={{ x: -4 }}
          className="absolute left-5 top-1/2 -translate-y-1/2 pointer-events-auto w-10 h-10 flex items-center justify-center text-museum-mid hover:text-museum-dark transition-colors duration-300"
          onClick={() => navigateRoom("prev")}
          aria-label="Previous Room"
        >
          <ChevronLeft size={20} />
        </motion.button>
      )}

      {/* Right arrow */}
      {roomIdx < ROOM_ORDER.length - 1 && (
        <motion.button
          whileHover={{ x: 4 }}
          className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-auto w-10 h-10 flex items-center justify-center text-museum-mid hover:text-museum-dark transition-colors duration-300"
          onClick={() => navigateRoom("next")}
          aria-label="Next Room"
        >
          <ChevronRight size={20} />
        </motion.button>
      )}

      {/* Return to museum — bottom left */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className="absolute bottom-6 left-6 pointer-events-auto flex items-center gap-2 group"
        onClick={exitRoom}
        aria-label="Return to Museum"
      >
        <Home
          size={14}
          className="text-museum-mid group-hover:text-museum-dark transition-colors duration-300"
        />
        <span
          className="caption text-museum-mid group-hover:text-museum-dark transition-colors duration-300 tracking-[0.25em]"
        >
          Museum
        </span>
      </motion.button>

      {/* Room dots progress */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 pointer-events-none">
        {ROOM_ORDER.map((id, i) => (
          <div
            key={id}
            className={`h-px transition-all duration-500 ${
              i === roomIdx
                ? "w-8 bg-museum-gold"
                : "w-3 bg-museum-mid/40"
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
}
