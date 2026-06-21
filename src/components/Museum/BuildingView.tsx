"use client";

import { useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { useMuseum, ROOMS } from "@/context/MuseumContext";
import { RoomId } from "@/types";
import FrameLayer from "./FrameLayer";
import MuseumLighting from "./MuseumLighting";
import MuseumCursorLabel from "./MuseumCursorLabel";

// Parallax multipliers
const BG_STRENGTH  = { x: 6,  y: 4  };  // Layer3 background — barely moves
const MID_STRENGTH = { x: 18, y: 11 };  // Layer2 building
const FG_STRENGTH  = { x: 34, y: 18 };  // Layer1 foreground — most movement

interface CanvasEntry {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
}

export default function BuildingView() {
  const { phase, enterRoom, setHoveredRoom, showRoomPicker, hideRoomPicker } = useMuseum();

  const bgRef  = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const fgRef  = useRef<HTMLDivElement>(null);

  const mouseRef    = useRef({ targetX: 0, targetY: 0, currentX: 0, currentY: 0 });
  const rafRef      = useRef<number>(0);
  const activeRef   = useRef(false);
  const rafRunning  = useRef(false);

  // Offscreen canvas map for alpha-channel hit detection
  const canvasMapRef  = useRef<Record<string, CanvasEntry | null>>({});
  const hoveredIdRef  = useRef<string | null>(null);

  useEffect(() => {
    activeRef.current = phase === "overview" || phase === "landing";
    if (phase !== "overview") {
      document.body.style.cursor = "";
    }
    // Cancel RAF when dialog opens — no need to calculate while room is open
    if (phase === "in-room") {
      cancelAnimationFrame(rafRef.current);
      rafRunning.current = false;
    }
  }, [phase]);

  // Pre-load each frame PNG onto an offscreen canvas for pixel sampling
  useEffect(() => {
    ROOMS.forEach((room) => {
      const src = room.frameSrc;
      if (src in canvasMapRef.current) return; // already loading / loaded
      canvasMapRef.current[src] = null; // mark as loading

      const img = new window.Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width  = img.naturalWidth;
        canvas.height = img.naturalHeight;
        // willReadFrequently avoids repeated GPU→CPU readback warnings
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;
        ctx.drawImage(img, 0, 0);
        canvasMapRef.current[src] = { ctx, width: img.naturalWidth, height: img.naturalHeight };
      };
      img.onerror = () => { canvasMapRef.current[src] = null; };
      img.src = src;
    });
  }, []);

  // Alpha hit-test: returns true if the pixel at screen (clientX, clientY) is opaque
  // in the frame image (accounting for object-cover scaling)
  const hitTest = useCallback((frameSrc: string, clientX: number, clientY: number): boolean => {
    const entry = canvasMapRef.current[frameSrc];
    if (!entry) return false;

    const { ctx, width, height } = entry;
    const w = window.innerWidth;
    const h = window.innerHeight;

    // object-cover: scale image up to fill the viewport, centered
    const scale   = Math.max(w / width, h / height);
    const offsetX = (w - width  * scale) / 2;
    const offsetY = (h - height * scale) / 2;

    const imgX = Math.round((clientX - offsetX) / scale);
    const imgY = Math.round((clientY - offsetY) / scale);

    if (imgX < 0 || imgX >= width || imgY < 0 || imgY >= height) return false;

    try {
      const pixel = ctx.getImageData(imgX, imgY, 1, 1).data;
      return pixel[3] > 20; // alpha threshold — ignores near-transparent anti-alias edges
    } catch {
      return false;
    }
  }, []);

  // Determine which frame (if any) is under the cursor; update hover state + cursor
  const updateHover = useCallback((clientX: number, clientY: number) => {
    if (!activeRef.current) return;

    let hitId: string | null = null;
    for (const room of ROOMS) {
      if (hitTest(room.frameSrc, clientX, clientY)) {
        hitId = room.id;
        break;
      }
    }

    if (hitId !== hoveredIdRef.current) {
      hoveredIdRef.current = hitId;
      setHoveredRoom(hitId);
      document.body.style.cursor = hitId ? "pointer" : "auto";
    }
  }, [hitTest, setHoveredRoom]);

  useEffect(() => {
    const mouse = mouseRef.current;

    const startRaf = () => {
      if (rafRunning.current || !activeRef.current) return;
      rafRunning.current = true;
      rafRef.current = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX / window.innerWidth  - 0.5;
      mouse.targetY = e.clientY / window.innerHeight - 0.5;
      updateHover(e.clientX, e.clientY);
      startRaf();
    };

    const onLeave = () => {
      mouse.targetX = 0;
      mouse.targetY = 0;
      hoveredIdRef.current = null;
      setHoveredRoom(null);
      document.body.style.cursor = "auto";
      startRaf(); // let animation ease back to center then stop
    };

    const onClick = (e: MouseEvent) => {
      if (!activeRef.current) return;
      for (const room of ROOMS) {
        if (hitTest(room.frameSrc, e.clientX, e.clientY)) {
          const targetId = (room.openRoom ?? room.id) as RoomId;
          enterRoom(targetId);
          document.body.style.cursor = "auto";
          return;
        }
      }
      // Clicked empty space — show room picker near cursor
      showRoomPicker(e.clientX, e.clientY);
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!activeRef.current) return;
      const touch = e.changedTouches[0];
      for (const room of ROOMS) {
        if (hitTest(room.frameSrc, touch.clientX, touch.clientY)) {
          const targetId = (room.openRoom ?? room.id) as RoomId;
          enterRoom(targetId);
          document.body.style.cursor = "auto";
          return;
        }
      }
      // No frame hit on mobile — do nothing
    };

    // Smooth parallax — only runs while mouse is moving or animation is settling
    const tick = () => {
      const LERP = 0.05;
      mouse.currentX += (mouse.targetX - mouse.currentX) * LERP;
      mouse.currentY += (mouse.targetY - mouse.currentY) * LERP;

      const cx = mouse.currentX;
      const cy = mouse.currentY;

      if (bgRef.current)
        bgRef.current.style.transform = `translate3d(${cx * BG_STRENGTH.x}px, ${cy * BG_STRENGTH.y}px, 0)`;
      if (midRef.current)
        midRef.current.style.transform = `translate3d(${cx * MID_STRENGTH.x}px, ${cy * MID_STRENGTH.y}px, 0)`;
      if (fgRef.current)
        fgRef.current.style.transform = `translate3d(${cx * FG_STRENGTH.x}px, ${cy * FG_STRENGTH.y}px, 0)`;

      const settled =
        Math.abs(mouse.targetX - mouse.currentX) < 0.0002 &&
        Math.abs(mouse.targetY - mouse.currentY) < 0.0002;

      if (settled) {
        mouse.currentX = mouse.targetX;
        mouse.currentY = mouse.targetY;
        rafRunning.current = false;
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("click", onClick);
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    // RAF starts on first mousemove — not immediately at mount

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
      window.removeEventListener("touchend", onTouchEnd);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafRef.current);
    };
  }, [updateHover, hitTest, enterRoom, setHoveredRoom, showRoomPicker, hideRoomPicker]);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden">
      <div className="relative w-full h-full">

        {/* Layer3 — Background sky (z:10) */}
        <div
          ref={bgRef}
          className="absolute inset-0"
          style={{ zIndex: 10, willChange: "transform" }}
        >
          <Image
            src="/assets/Layer3_Background.png"
            alt=""
            fill
            priority
            quality={85}
            className="object-cover select-none"
            draggable={false}
            sizes="100vw"
          />
        </div>

        {/* Layer2 — Building structure (z:20) */}
        <div
          ref={midRef}
          className="absolute inset-0"
          style={{ zIndex: 20, willChange: "transform" }}
        >
          <Image
            src="/assets/Layer2_Building.png"
            alt=""
            fill
            priority
            quality={90}
            className="object-cover select-none"
            draggable={false}
            sizes="100vw"
          />
        </div>

        {/* Layer0 — Interactive Frames (z:15) — behind building, above background */}
        {/* Fireflies + cursor label are portaled above z:40 facade via FrameLayer/MuseumCursorLabel */}
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 15 }}>
          <FrameLayer />
        </div>

        {/* MuseumLighting — spotlight cones + wall wash (z:25, mix-blend: screen) */}
        <MuseumLighting />

        {/* Layer1 — Foreground architectural facade (z:40) — proscenium arch with cut-out openings */}
        {/* ALL UI elements (typography, effects, cursor, modal) must be above this at z:1000+ */}
        <div
          ref={fgRef}
          className="absolute inset-0 pointer-events-none"
          style={{ zIndex: 40, willChange: "transform" }}
        >
          <Image
            src="/assets/Layer1_Foreground.png"
            alt=""
            fill
            priority
            quality={90}
            className="object-cover select-none"
            draggable={false}
            sizes="100vw"
          />
        </div>

        {/* Museum cursor label (z:500 via portal) — above all layers */}
        <MuseumCursorLabel />

      </div>
    </div>
  );
}
