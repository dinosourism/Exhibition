"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useMuseum } from "@/context/MuseumContext";
import { useIsMobile } from "@/hooks/useIsMobile";
import BuildingView from "./BuildingView";
import FilmGrain from "./FilmGrain";
import ParticleSystem from "./ParticleSystem";
import LandingTitle from "./LandingTitle";
import RoomNavigation from "@/components/Navigation/RoomNavigation";
import LoadingScreen from "./LoadingScreen";
import WelcomeCard from "./WelcomeCard";
import DottedPath from "./DottedPath";
import RoomPickerPopup from "./RoomPickerPopup";
import RotatePrompt from "./RotatePrompt";
import ThamaBrand from "@/components/Rooms/ThamaBrand";
import PDMBrands from "@/components/Rooms/PDMBrands";
import KCERA from "@/components/Rooms/KCERA";
import CuratorsNote from "@/components/Rooms/CuratorsNote";
import SecretRoom from "@/components/Rooms/SecretRoom";
import { X } from "lucide-react";

const EASE = [0.4, 0, 0.2, 1] as const;

function RoomContent({ roomId }: { roomId: string }) {
  switch (roomId) {
    case "thama":   return <ThamaBrand />;
    case "pdm":     return <PDMBrands />;
    case "kcera":   return <KCERA />;
    case "curator": return <CuratorsNote />;
    case "secret":  return <SecretRoom />;
    default:        return null;
  }
}

const SECONDARY_IMAGES = [
  "/assets/personal/me.JPG",
  "/assets/personal/personal (1).png",
  "/assets/personal/personal (2).png",
  "/assets/personal/personal (3).png",
  "/assets/personal/personal (4).png",
  "/assets/personal/personal (5).png",
  "/assets/personal/personal (6).png",
  "/assets/personal/personal (7).png",
];

const SECONDARY_VIDEOS = [
  "/assets/kcera/CPR (1).mp4",
  "/assets/kcera/LOGO (1).mp4",
  "/assets/kcera/VDO.mp4",
];

export default function MuseumScene() {
  const { phase, currentRoom, isLanding, dismissLanding, exitRoom } = useMuseum();
  const isMobile = useIsMobile();

  // Idle preload secondary assets once building view is ready
  useEffect(() => {
    if (phase !== "overview") return;
    const preload = () => {
      SECONDARY_IMAGES.forEach(src => { new Image().src = src; });
      SECONDARY_VIDEOS.forEach(src => {
        const v = document.createElement("video");
        v.preload = "metadata";
        v.src = src;
      });
    };
    if (typeof requestIdleCallback !== "undefined") {
      requestIdleCallback(preload, { timeout: 3000 });
    } else {
      setTimeout(preload, 2000);
    }
  }, [phase]);

  // Auto-dismiss landing on first interaction after 2s
  useEffect(() => {
    if (!isLanding) return;
    const handler = () => dismissLanding();
    const t = setTimeout(() => {
      window.addEventListener("click", handler, { once: true });
    }, 2000);
    return () => {
      clearTimeout(t);
      window.removeEventListener("click", handler);
    };
  }, [isLanding, dismissLanding]);

  const showRoom = phase === "in-room" && !!currentRoom;

  return (
    <div
      className="fixed inset-0 w-screen h-screen overflow-hidden"
      style={{ background: "#2e2e2b" }}
    >
      {/* Rotate-to-landscape prompt — portrait mobile only, z:99999 */}
      <RotatePrompt />

      {/* Loading screen — z:9999, unmounts after videos preloaded */}
      <LoadingScreen />

      {/* Particle system — z:5 */}
      <ParticleSystem />

      {/* Building — always visible */}
      <BuildingView />

      {/* Editorial overlay — z:40 (Typography layer) */}
      <LandingTitle />

      {/* Film grain — topmost atmosphere layer */}
      <FilmGrain />

      {/* Curator's welcome card — first visit only, z:45 */}
      <WelcomeCard />

      {/* Dotted wayfinding path — overview phase, z:43 */}
      <DottedPath />

      {/* Cursor label (idle + hover wayfinding) rendered via portal in BuildingView at z:1020 */}

      {/* Room picker popup — appears when clicking empty space, z:1025 */}
      <RoomPickerPopup />

      {/* Modal backdrop — z:1030 */}
      <AnimatePresence>
        {showRoom && (
          <motion.div
            key="modal-backdrop"
            className="fixed inset-0"
            style={{
              zIndex: 1030,
              background: "rgba(0,0,0,0.22)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            onClick={exitRoom}
          />
        )}
      </AnimatePresence>

      {/* Modal panel — z:1031 */}
      <AnimatePresence mode="wait">
        {showRoom && currentRoom && (
          <motion.div
            key={currentRoom}
            className="fixed overflow-hidden"
            style={{
              zIndex: 1031,
              top:    isMobile ? "2vh"  : "5vh",
              bottom: isMobile ? "2vh"  : "5vh",
              left:   isMobile ? "3vw"  : "22vw",
              right:  isMobile ? "3vw"  : "22vw",
              background: "rgba(255,255,255,0.95)",
              boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
            }}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{    opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button — × only, sticky top-right */}
            <button
              className="absolute top-4 right-5 z-[50]"
              style={{ padding: "4px", background: "none", border: "none", cursor: "pointer", lineHeight: 1 }}
              onClick={exitRoom}
              aria-label="Close"
            >
              <X size={isMobile ? 32 : 44} style={{ color: "rgba(74,74,70,0.28)" }} />
            </button>

            {/* Scrollable content */}
            <div className="h-full overflow-y-auto room-scroll">
              <RoomContent roomId={currentRoom} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Room navigation — managed internally at z:1003 */}
      {showRoom && <RoomNavigation />}

      {/* Ambient landing pulse */}
      <AnimatePresence>
        {isLanding && (
          <motion.div
            className="fixed inset-0 pointer-events-none"
            style={{ zIndex: 1010 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.05, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div style={{
              width: "100%",
              height: "100%",
              background: "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(184,168,122,1) 0%, transparent 70%)",
            }} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
