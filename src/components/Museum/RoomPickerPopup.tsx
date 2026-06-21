"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useMuseum } from "@/context/MuseumContext";
import { useIsMobile } from "@/hooks/useIsMobile";
import { RoomId } from "@/types";

const BG    = "#2e2e2b";
const CREAM = "#f8f5f0";
const GOLD  = "#b8a87a";
const MID   = "#8d8677";
const IT    = "var(--font-italiana)";
const KN    = "var(--font-kanit)";

const POPUP_W = 248;
const POPUP_H = 236;

const PICKER_ROOMS = [
  { id: "thama",   label: "THAMA BRAND",    subtitle: "Material Experiment · Brand Strategy" },
  { id: "pdm",     label: "PDM BRANDS",     subtitle: "Commercial Design · Photography" },
  { id: "kcera",   label: "KCERA",          subtitle: "Corporate Communication · Motion" },
  { id: "curator", label: "CURATOR'S NOTE", subtitle: "About · Profile" },
] as const;

export default function RoomPickerPopup() {
  const { roomPickerPos, hideRoomPicker, enterRoom } = useMuseum();
  const isMobile = useIsMobile(1024);
  const [mounted,  setMounted]  = useState(false);
  const [hovered,  setHovered]  = useState<string | null>(null);
  const [stablePos, setStablePos] = useState<{ x: number; y: number } | null>(null);
  const popupRef  = useRef<HTMLDivElement>(null);
  const timerRef  = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => { setMounted(true); }, []);

  // Freeze position when picker opens; keep it stable during exit animation
  useEffect(() => {
    if (roomPickerPos) setStablePos(roomPickerPos);
  }, [roomPickerPos]);

  // Timer helpers — cancel while hovering, restart when leaving
  const cancelTimer = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const startTimer = useCallback(() => {
    cancelTimer();
    timerRef.current = setTimeout(hideRoomPicker, 1300);
  }, [cancelTimer, hideRoomPicker]);

  // Start dismiss timer when popup opens; cancel on unmount
  useEffect(() => {
    if (!roomPickerPos) return;
    startTimer();
    return cancelTimer;
  }, [roomPickerPos, startTimer, cancelTimer]);

  // Click outside → close
  useEffect(() => {
    if (!roomPickerPos) return;
    const handle = (e: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(e.target as Node)) {
        hideRoomPicker();
      }
    };
    const t = setTimeout(() => window.addEventListener("click", handle), 60);
    return () => { clearTimeout(t); window.removeEventListener("click", handle); };
  }, [roomPickerPos, hideRoomPicker]);

  // Esc → close
  useEffect(() => {
    if (!roomPickerPos) return;
    const handle = (e: KeyboardEvent) => { if (e.key === "Escape") hideRoomPicker(); };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, [roomPickerPos, hideRoomPicker]);

  if (!mounted || !stablePos || isMobile) return null;

  // Clamp position so popup stays within viewport
  const MARGIN = 10;
  let left = stablePos.x + 18;
  let top  = stablePos.y + 18;
  if (left + POPUP_W > window.innerWidth  - MARGIN) left = stablePos.x - POPUP_W - 10;
  if (top  + POPUP_H > window.innerHeight - MARGIN) top  = stablePos.y - POPUP_H - 10;
  left = Math.max(MARGIN, left);
  top  = Math.max(MARGIN, top);

  return createPortal(
    <AnimatePresence>
      {roomPickerPos && (
        <motion.div
          ref={popupRef}
          key="room-picker"
          initial={{ opacity: 0, scale: 0.96, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, y: 10, scale: 0.97, transition: { duration: 0.38, ease: [0.4, 0, 1, 1] } }}
          transition={{ duration: 0.24, ease: [0.0, 0, 0.2, 1] }}
          onMouseEnter={cancelTimer}
          onMouseLeave={startTimer}
          style={{
            position:      "fixed",
            left,
            top,
            zIndex:        1025,
            pointerEvents: "auto",
            userSelect:    "none",
            background:    BG,
            borderRadius:  0,
            width:         `${POPUP_W}px`,
            boxShadow:     "0 8px 28px rgba(0,0,0,0.50)",
            border:        `1px solid rgba(184,168,122,0.22)`,
          }}
        >
          {/* Header */}
          <div style={{
            padding:      "10px 14px 9px",
            borderBottom: `1px solid rgba(184,168,122,0.18)`,
          }}>
            <p style={{
              fontFamily:    KN,
              fontSize:      "9px",
              letterSpacing: "0.18em",
              color:         GOLD,
              margin:        0,
              textTransform: "uppercase",
              lineHeight:    1,
            }}>
              GALLERY INDEX
            </p>
            <p style={{
              fontFamily:    IT,
              fontSize:      "15px",
              letterSpacing: "0.14em",
              color:         CREAM,
              margin:        "4px 0 2px",
              textTransform: "uppercase",
              lineHeight:    1.2,
            }}>
              SELECT A FRAME
            </p>
            <p style={{
              fontFamily:    KN,
              fontSize:      "11px",
              letterSpacing: "0.05em",
              color:         MID,
              margin:        0,
              lineHeight:    1.3,
            }}>
              เลือกกรอบรูปเพื่อเข้าชม
            </p>
          </div>

          {/* Room list */}
          {PICKER_ROOMS.map((room) => (
            <div
              key={room.id}
              onClick={() => {
                enterRoom(room.id as RoomId);
                hideRoomPicker();
              }}
              onMouseEnter={() => setHovered(room.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                padding:      "8px 14px",
                cursor:       "pointer",
                background:   hovered === room.id ? "rgba(184,168,122,0.10)" : "transparent",
                transition:   "background 130ms ease",
                borderBottom: `1px solid rgba(184,168,122,0.10)`,
              }}
            >
              <p style={{
                fontFamily:    IT,
                fontSize:      "13.5px",
                letterSpacing: "0.12em",
                color:         hovered === room.id ? GOLD : CREAM,
                margin:        0,
                textTransform: "uppercase",
                lineHeight:    1.25,
                transition:    "color 130ms ease",
              }}>
                {room.label}
              </p>
              <p style={{
                fontFamily:    KN,
                fontSize:      "10px",
                color:         MID,
                margin:        "2px 0 0",
                letterSpacing: "0.03em",
                lineHeight:    1.3,
              }}>
                {room.subtitle}
              </p>
            </div>
          ))}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
