"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  ReactNode,
} from "react";
import { RoomId, MuseumPhase, RoomConfig } from "@/types";

// Frame → Modal mapping
// Frame 1 → THAMA
// Frame 2 → KCERA
// Frame 3 → KCERA  (alias — same modal, different frame position)
// Frame 4 → PDM
// Frame 5 → PDM    (alias — same modal, different frame position)
export const ROOMS: RoomConfig[] = [
  {
    id: "thama",
    label: "THAMA BRAND",
    subtitle: "Material Experiment · Brand Strategy",
    xPct: 0.21,
    yPct: 0.38,
    frameSrc: "/assets/Layer0_frames/FRAME 1.png",
    visible: true,
  },
  {
    id: "pdm",
    label: "PDM BRANDS",
    subtitle: "Commercial Design · Photography",
    xPct: 0.72,
    yPct: 0.36,
    frameSrc: "/assets/Layer0_frames/FRAME 2.png",
    visible: true,
  },
  {
    id: "pdm-b",
    openRoom: "pdm",
    label: "PDM BRANDS",
    subtitle: "Commercial Design · Photography",
    xPct: 0.84,
    yPct: 0.36,
    frameSrc: "/assets/Layer0_frames/FRAME 3.png",
    visible: true,
  },
  {
    id: "kcera",
    label: "KCERA",
    subtitle: "Corporate Communication · Motion",
    xPct: 0.73,
    yPct: 0.65,
    frameSrc: "/assets/Layer0_frames/FRAME 4.png",
    visible: true,
  },
  {
    id: "kcera-b",
    openRoom: "kcera",
    label: "KCERA",
    subtitle: "Corporate Communication · Motion",
    xPct: 0.86,
    yPct: 0.65,
    frameSrc: "/assets/Layer0_frames/FRAME 5.png",
    visible: true,
  },
];

const ROOM_ORDER: RoomId[] = ["thama", "kcera", "pdm", "curator"];

interface MuseumContextValue {
  phase: MuseumPhase;
  currentRoom: RoomId | null;
  hoveredRoom: string | null;
  enterRoom: (id: RoomId) => void;
  exitRoom: () => void;
  navigateRoom: (dir: "prev" | "next") => void;
  setHoveredRoom: (id: string | null) => void;
  dismissLanding: () => void;
  isLanding: boolean;
  roomPickerPos: { x: number; y: number } | null;
  showRoomPicker: (x: number, y: number) => void;
  hideRoomPicker: () => void;
}

const MuseumContext = createContext<MuseumContextValue | null>(null);

export function MuseumProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<MuseumPhase>("landing");
  const [isLanding, setIsLanding] = useState(true);
  const [currentRoom, setCurrentRoom] = useState<RoomId | null>(null);
  const [hoveredRoom, setHoveredRoom] = useState<string | null>(null);
  const [roomPickerPos, setRoomPickerPos] = useState<{ x: number; y: number } | null>(null);
  const transitionLock = useRef(false);

  const showRoomPicker = useCallback((x: number, y: number) => setRoomPickerPos({ x, y }), []);
  const hideRoomPicker = useCallback(() => setRoomPickerPos(null), []);

  const dismissLanding = useCallback(() => {
    setIsLanding(false);
    setPhase("overview");
  }, []);

  const enterRoom = useCallback((id: RoomId) => {
    if (transitionLock.current) return;
    transitionLock.current = true;

    setRoomPickerPos(null);
    setIsLanding(false);
    setPhase("in-room");
    setCurrentRoom(id);

    setTimeout(() => {
      transitionLock.current = false;
    }, 600);
  }, []);

  const exitRoom = useCallback(() => {
    if (transitionLock.current) return;
    transitionLock.current = true;

    setPhase("overview");

    setTimeout(() => {
      setCurrentRoom(null);
      transitionLock.current = false;
    }, 500);
  }, []);

  const navigateRoom = useCallback(
    (dir: "prev" | "next") => {
      if (!currentRoom || transitionLock.current) return;
      transitionLock.current = true;

      const idx = ROOM_ORDER.indexOf(currentRoom as RoomId);
      if (idx === -1) { transitionLock.current = false; return; }

      const nextIdx =
        dir === "next"
          ? (idx + 1) % ROOM_ORDER.length
          : (idx - 1 + ROOM_ORDER.length) % ROOM_ORDER.length;

      setCurrentRoom(ROOM_ORDER[nextIdx]);

      setTimeout(() => { transitionLock.current = false; }, 600);
    },
    [currentRoom]
  );

  return (
    <MuseumContext.Provider
      value={{
        phase,
        currentRoom,
        hoveredRoom,
        enterRoom,
        exitRoom,
        navigateRoom,
        setHoveredRoom,
        dismissLanding,
        isLanding,
        roomPickerPos,
        showRoomPicker,
        hideRoomPicker,
      }}
    >
      {children}
    </MuseumContext.Provider>
  );
}

export function useMuseum() {
  const ctx = useContext(MuseumContext);
  if (!ctx) throw new Error("useMuseum must be inside MuseumProvider");
  return ctx;
}
