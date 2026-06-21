"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useIsMobile } from "@/hooks/useIsMobile";

type TabId = "jorakay" | "kcera" | "porbann" | "motion";
type GridKey = TabId | "all";

const BATCH = 12;
const INCREMENT = 9;

// ── Asset pools ────────────────────────────────────────────────────────────────
const JORAKAY_VIDEO = "/assets/kcera/CPR (1).mp4";
const JORAKAY_IMAGES = [
  "/assets/kcera/CPR (1).PNG",
  "/assets/kcera/CPR (1).jpg",
  "/assets/kcera/CPR (2).jpg",
  "/assets/kcera/CPR (2).png",
  "/assets/kcera/CPR (3).JPG",
  "/assets/kcera/CPR (4).JPG",
  "/assets/kcera/CPR (5).jpg",
  "/assets/kcera/CPR (6).JPG",
  "/assets/kcera/CPR (7).JPG",
  "/assets/kcera/CPR (8).JPG",
];

const KCERA_VIDEO = "/assets/kcera/LOGO (1).mp4";
const KCERA_IMAGES = [
  "/assets/kcera/logo.JPG",
  "/assets/kcera/LOGO (1).jpg",
  "/assets/kcera/LOGO (2).jpg",
  "/assets/kcera/EP01.jpg",
  "/assets/kcera/EP02.jpg",
  "/assets/kcera/LOGO (1).png",
  "/assets/kcera/LOGO (2).png",
  "/assets/kcera/LOGO (3).png",
  "/assets/kcera/LOGO (4).png",
  "/assets/kcera/LOGO (5).png",
  "/assets/kcera/LOGO (6).png",
  "/assets/kcera/LOGO (7).png",
  "/assets/kcera/LOGO (8).png",
  "/assets/kcera/LOGO (9).PNG",
];

const PORBANN_VIDEO = "/assets/kcera/VDO.mp4";
const PORBANN_IMAGES = [
  "/assets/kcera/porbann.JPEG",
  "/assets/kcera/Porbann (1).JPG",
  "/assets/kcera/Porbann (1).PNG",
  "/assets/kcera/Porbann (2).JPG",
  "/assets/kcera/Porbann (2).PNG",
  "/assets/kcera/Porbann (3).JPG",
  "/assets/kcera/Porbann (3).PNG",
  "/assets/kcera/Porbann (4).JPG",
  "/assets/kcera/Porbann (5).JPG",
  "/assets/kcera/Porbann (6).JPG",
  "/assets/kcera/Porbann (7).jpg",
  "/assets/kcera/Porbann (8).jpg",
  "/assets/kcera/Porbann (9).jpg",
  "/assets/kcera/Porbann (10).jpg",
  "/assets/kcera/Porbann (11).jpg",
  "/assets/kcera/Porbann (12).jpg",
  "/assets/kcera/Porbann (13).jpg",
  "/assets/kcera/Porbann (14).JPG",
  "/assets/kcera/Porbann (15).JPG",
  "/assets/kcera/Porbann (16).JPG",
  "/assets/kcera/Porbann (17).JPG",
];

interface MotionVideoConfig {
  src: string;
  num: string;
  category: string;
  title: string;
  poster?: string;
}

const MOTION_VIDEOS: MotionVideoConfig[] = [
  {
    src: "/assets/kcera/VDO Motion.mp4",
    num: "01",
    category: "Motion Design",
    title: "Motion Graphics",
  },
  {
    src: "/assets/kcera/VDO ColorGrad.MOV",
    num: "02",
    category: "Color Grading",
    title: "Color Grade Reel",
  },
  {
    src: "/assets/kcera/VDO Edit.mp4",
    num: "03",
    category: "Video Editing",
    title: "Edit Reel",
  },
  {
    src: "/assets/kcera/CPR (1).mp4",
    num: "04",
    category: "3D Render",
    title: "3D Animation",
    poster: "/assets/kcera/CPR (1).PNG",
  },
];

const ALL_IMAGES = [...JORAKAY_IMAGES, ...KCERA_IMAGES, ...PORBANN_IMAGES];

// ── Tab config ─────────────────────────────────────────────────────────────────
interface TabConfig {
  id: TabId;
  num: string;
  label: string;
  icon?: string;
  iconBg: string;
  iconBgActive: string;
  clip: string;
  tilt: number;
}

const CLIPS = [
  "polygon(7%  0%,  98%  2%, 100% 100%,  0%  96%)",
  "polygon(0%  3%, 100%  0%,  93% 100%,  4%  98%)",
  "polygon(5%  0%, 100%  4%,  95%  99%,  0% 100%)",
  "polygon(0%  0%,  95%  3%, 100%  96%,  5% 100%)",
];
const TILTS = [-2.2, 1.4, -0.9, 1.8];

const TABS: TabConfig[] = [
  {
    id: "jorakay", num: "01", label: "Jorakay",
    icon: "/assets/kcera/icon (Jorakay).jpg",
    iconBg: "#2E6640",
    iconBgActive: "#3D8050",
    clip: CLIPS[0], tilt: TILTS[0],
  },
  {
    id: "kcera", num: "02", label: "KCERA",
    icon: "/assets/kcera/icon (kcera).png",
    iconBg: "#C9A84C",
    iconBgActive: "#D9BB5E",
    clip: CLIPS[1], tilt: TILTS[1],
  },
  {
    id: "porbann", num: "03", label: "Porbann",
    icon: "/assets/kcera/icon (porbann).jpg",
    iconBg: "#ffffff",
    iconBgActive: "#f5f5f5",
    clip: CLIPS[2], tilt: TILTS[2],
  },
  {
    id: "motion", num: "04", label: "Motion",
    iconBg: "#DFD7C2",
    iconBgActive: "#CDC4AC",
    clip: CLIPS[3], tilt: TILTS[3],
  },
];

// ── Helpers ────────────────────────────────────────────────────────────────────
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getImages(tab: TabId): string[] {
  switch (tab) {
    case "jorakay": return JORAKAY_IMAGES;
    case "kcera":   return KCERA_IMAGES;
    case "porbann": return PORBANN_IMAGES;
    case "motion":  return [];
  }
}

// ── Lightbox ──────────────────────────────────────────────────────────────────
function Lightbox({ src, onClose, onPrev, onNext }: {
  src: string; onClose: () => void; onPrev: () => void; onNext: () => void;
}) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape")      onClose();
      if (e.key === "ArrowLeft")  onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      style={{
        position: "fixed", inset: 0, zIndex: 2000,
        background: "rgba(0,0,0,0.92)", backdropFilter: "blur(8px)",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}
      onClick={onClose}
    >
      <div style={{ position: "relative" }} onClick={(e) => e.stopPropagation()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt=""
          style={{ maxWidth: "88vw", maxHeight: "86vh", objectFit: "contain", display: "block" }}
        />
        <button onClick={onPrev} style={{ position: "fixed", left: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "rgba(255,255,255,0.65)", fontSize: "36px", cursor: "pointer", padding: "8px 14px", zIndex: 1 }}>‹</button>
        <button onClick={onNext} style={{ position: "fixed", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "rgba(255,255,255,0.65)", fontSize: "36px", cursor: "pointer", padding: "8px 14px", zIndex: 1 }}>›</button>
      </div>
    </motion.div>
  );
}

// ── Inline video (click-to-play, for jorakay/kcera section video) ─────────────
function InlineVideo({ src, label }: { src: string; label?: string }) {
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => { if (playing) ref.current?.play(); }, [playing]);

  return (
    <div style={{ position: "relative", background: "#0a0a0a", width: "100%", overflow: "hidden" }}>
      {label && (
        <p style={{ position: "absolute", top: "12px", left: "14px", zIndex: 2,
          fontSize: "0.45rem", letterSpacing: "0.3em", textTransform: "uppercase",
          color: "rgba(255,255,255,0.55)", fontFamily: "var(--font-raleway)", margin: 0 }}>
          {label}
        </p>
      )}
      {playing ? (
        <video ref={ref} src={src} controls playsInline
          style={{ width: "100%", height: "auto", display: "block" }} />
      ) : (
        <div style={{ position: "relative", width: "100%", aspectRatio: "16/9" }}>
          <button
            onClick={() => setPlaying(true)}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
              position: "absolute", inset: 0, width: "100%", height: "100%",
              background: "rgba(10,10,10,0.88)", border: "none", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <div style={{
              width: "64px", height: "64px", borderRadius: "50%",
              background: hover ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.12)",
              border: `2px solid ${hover ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.35)"}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "all 220ms ease",
            }}>
              <div style={{
                width: 0, height: 0,
                borderTop: "11px solid transparent",
                borderBottom: "11px solid transparent",
                borderLeft: `19px solid ${hover ? "#fff" : "rgba(255,255,255,0.75)"}`,
                marginLeft: "5px",
                transition: "border-left-color 220ms ease",
              }} />
            </div>
          </button>
        </div>
      )}
    </div>
  );
}

// ── Video thumbnail generator ─────────────────────────────────────────────────
function useVideoThumbnail(src: string, staticPoster?: string): string | null {
  const [thumb, setThumb] = useState<string | null>(staticPoster ?? null);

  useEffect(() => {
    if (staticPoster) return;

    const video = document.createElement("video");
    video.preload = "metadata";
    video.muted = true;
    video.playsInline = true;
    video.crossOrigin = "anonymous";
    video.src = src;

    const onSeeked = () => {
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 360;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        try {
          setThumb(canvas.toDataURL("image/jpeg", 0.75));
        } catch {
          // crossOrigin restriction — leave null
        }
      }
      video.src = "";
    };

    const onLoadedMetadata = () => { video.currentTime = 1; };

    video.addEventListener("loadedmetadata", onLoadedMetadata, { once: true });
    video.addEventListener("seeked", onSeeked, { once: true });
    video.load();

    return () => {
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      video.removeEventListener("seeked", onSeeked);
      video.src = "";
    };
  }, [src, staticPoster]);

  return thumb;
}

// ── Motion content ────────────────────────────────────────────────────────────
function MotionVideoCard({ v, index }: { v: MotionVideoConfig; index: number }) {
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  const thumb = useVideoThumbnail(v.src, v.poster);

  useEffect(() => { if (playing) ref.current?.play(); }, [playing]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.44, delay: index * 0.1 }}
      style={{ background: "#0e0e0c", borderRadius: "4px", overflow: "hidden" }}
    >
      {/* Header row */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "10px 14px 8px",
      }}>
        <span style={{
          fontFamily: "var(--font-italiana)",
          fontSize: "24px", color: "rgba(255,255,255,0.5)",
          letterSpacing: "0.03em", lineHeight: 1,
        }}>
          {v.num}
        </span>
        <span style={{
          fontFamily: "var(--font-raleway)",
          fontSize: "0.42rem", letterSpacing: "0.28em", textTransform: "uppercase",
          color: "rgba(184,168,122,0.88)",
        }}>
          {v.category}
        </span>
      </div>

      {/* Video player */}
      {playing ? (
        <video
          ref={ref}
          src={v.src}
          controls
          playsInline
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      ) : (
        <div style={{ position: "relative", width: "100%", aspectRatio: "16/9" }}>
          {/* Thumbnail */}
          {thumb && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={thumb}
              alt=""
              style={{
                position: "absolute", inset: 0,
                width: "100%", height: "100%",
                objectFit: "cover", display: "block",
              }}
            />
          )}

          {/* Overlay + play button */}
          <button
            onClick={() => setPlaying(true)}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
              position: "absolute", inset: 0, width: "100%", height: "100%",
              background: thumb
                ? (hover ? "rgba(0,0,0,0.38)" : "rgba(0,0,0,0.28)")
                : "rgba(14,14,12,0.88)",
              border: "none", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              transition: "background 220ms ease",
            }}
          >
            <div style={{
              width: "62px", height: "62px", borderRadius: "50%",
              background: hover ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.12)",
              border: `1.5px solid ${hover ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.45)"}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              backdropFilter: "blur(4px)",
              transition: "all 220ms ease",
            }}>
              <div style={{
                width: 0, height: 0,
                borderTop: "10px solid transparent",
                borderBottom: "10px solid transparent",
                borderLeft: `18px solid ${hover ? "#fff" : "rgba(255,255,255,0.85)"}`,
                marginLeft: "5px",
                transition: "border-left-color 220ms ease",
              }} />
            </div>
          </button>
        </div>
      )}

      {/* Footer label */}
      <div style={{ padding: "8px 14px 12px" }}>
        <span style={{
          fontFamily: "var(--font-italiana)",
          fontSize: "15px", color: "rgba(255,255,255,0.42)",
          letterSpacing: "0.07em",
        }}>
          {v.title}
        </span>
      </div>
    </motion.div>
  );
}

function MotionContent() {
  return (
    <div>
      {/* Section header */}
      <div style={{
        marginBottom: "24px",
        paddingBottom: "18px",
        borderBottom: "1px solid rgba(0,0,0,0.08)",
      }}>
        <p style={{
          fontSize: "0.42rem", letterSpacing: "0.34em", textTransform: "uppercase",
          color: "rgba(35,68,217,0.5)", marginBottom: "5px",
          fontFamily: "var(--font-raleway)",
        }}>
          Motion &amp; Video Production
        </p>
        <h3 style={{
          fontFamily: "var(--font-italiana)",
          fontSize: "clamp(1.4rem, 2.4vw, 2rem)",
          fontWeight: 400, letterSpacing: "0.08em",
          color: "#1a1a18", lineHeight: 1, margin: 0,
        }}>
          Video Reel
        </h3>
      </div>

      {/* 2×2 grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        {MOTION_VIDEOS.map((v, i) => (
          <MotionVideoCard key={v.src} v={v} index={i} />
        ))}
      </div>
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
export default function KCERA() {
  const isMobile = useIsMobile(1024);
  const [activeTab, setActiveTab] = useState<TabId | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [visible, setVisible] = useState(BATCH);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  const [displayImages, setDisplayImages] = useState<string[]>(() => shuffle(ALL_IMAGES));

  const gridKey: GridKey = activeTab ?? "all";

  useEffect(() => {
    if (!activeTab || activeTab === "motion") {
      if (!activeTab) setDisplayImages(shuffle(ALL_IMAGES));
      setVisible(BATCH);
      return;
    }
    setDisplayImages(shuffle(getImages(activeTab)));
    setVisible(BATCH);
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTab]);

  const images = displayImages;

  // Hide header on scroll-down, reveal on scroll-up (mobile only)
  useEffect(() => {
    const container = scrollRef.current;
    const header = headerRef.current;
    if (!container || !header || !isMobile) return;

    lastScrollY.current = container.scrollTop;

    const onScroll = () => {
      const y = container.scrollTop;
      const delta = y - lastScrollY.current;
      if (delta > 4) {
        header.style.transform = "translateY(-100%)";
      } else if (delta < -4) {
        header.style.transform = "translateY(0)";
      }
      lastScrollY.current = y;
    };

    container.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      container.removeEventListener("scroll", onScroll);
      if (header) header.style.transform = "translateY(0)";
    };
  }, [isMobile]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || activeTab === "motion") return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible((v) => Math.min(v + INCREMENT, images.length)); },
      { threshold: 0.1, rootMargin: "0px 0px 200px 0px", root: scrollRef.current }
    );
    obs.observe(sentinel);
    return () => obs.disconnect();
  }, [images.length, gridKey, activeTab]);

  const openLightbox = useCallback((idx: number) => setLightboxIdx(idx), []);
  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const prevImage = useCallback(() => {
    if (lightboxIdx === null) return;
    setLightboxIdx((lightboxIdx - 1 + images.length) % images.length);
  }, [lightboxIdx, images.length]);
  const nextImage = useCallback(() => {
    if (lightboxIdx === null) return;
    setLightboxIdx((lightboxIdx + 1) % images.length);
  }, [lightboxIdx, images.length]);

  return (
    <div
      ref={scrollRef}
      className="room-scroll"
      style={{
        height: "100%",
        overflowY: "auto",
        background: "#ffffff",
        fontFamily: "var(--font-raleway)",
      }}
    >
      {/* ══ STICKY HEADER ══ */}
      <div
        ref={headerRef}
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          background: "rgba(255,255,255,0.97)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          borderBottom: "1px solid rgba(0,0,0,0.07)",
          transition: "transform 280ms ease",
        }}
      >

        {/* Title — compact single-line on mobile, full block on desktop */}
        {isMobile ? (
          <div style={{ padding: "6px clamp(12px,4vw,52px) 0", textAlign: "center" }}>
            <h2 style={{
              fontFamily: "var(--font-italiana)",
              fontSize: "clamp(1.4rem, 3.5vh, 2rem)",
              fontWeight: 400, letterSpacing: "0.1em",
              color: "#1a1a18", lineHeight: 1, marginBottom: "2px",
            }}>
              KCERA
            </h2>
            <p style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "0.65rem",
              fontStyle: "italic", letterSpacing: "0.18em",
              color: "#6b5d4a", lineHeight: 1,
            }}>
              Multimedia Designer
            </p>
          </div>
        ) : (
          <div style={{ padding: "clamp(20px,4vh,44px) clamp(12px,4vw,52px) 0", textAlign: "center" }}>
            <p style={{
              fontSize: "0.48rem", letterSpacing: "0.34em", textTransform: "uppercase",
              color: "rgba(35,68,217,0.55)", marginBottom: "6px", fontFamily: "var(--font-raleway)",
            }}>
              Archive No. 002 · Corporate
            </p>
            <h2 style={{
              fontFamily: "var(--font-italiana)",
              fontSize: "clamp(2rem, 4.5vw, 3.8rem)",
              fontWeight: 400, letterSpacing: "0.1em",
              color: "#1a1a18", lineHeight: 1, marginBottom: "6px",
            }}>
              KCERA
            </h2>
            <p style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(0.75rem, 1.4vw, 1rem)",
              fontStyle: "italic", letterSpacing: "0.18em",
              color: "#6b5d4a", lineHeight: 1,
            }}>
              Multimedia Designer
            </p>
          </div>
        )}

        {/* Tab icons row */}
        {(() => {
          return (
            <div style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-end",
              gap: isMobile ? "6px" : "10px",
              padding: isMobile ? "10px clamp(8px,4vw,40px) 8px" : "36px clamp(8px,4vw,40px) 26px",
              overflowX: "auto",
              WebkitOverflowScrolling: "touch",
            }}>
              {TABS.map((tab, i) => {
                const isActive = activeTab === tab.id;
                const bg = isActive ? tab.iconBgActive : tab.iconBg;
                return (
                  <div
                    key={tab.id}
                    style={{ transform: `rotate(${tab.tilt}deg)`, transformOrigin: "bottom center" }}
                  >
                    <motion.button
                      onClick={() => setActiveTab(isActive ? null : tab.id)}
                      whileHover={{ y: -6, scale: 1.04 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 340, damping: 22 }}
                      style={{
                        position: "relative",
                        width: isMobile ? "clamp(64px, 14vw, 90px)" : "clamp(110px, 17.8vw, 150px)",
                        paddingTop: isMobile ? "14px" : "22px",
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        display: "block",
                        filter: isActive
                          ? "drop-shadow(0 6px 20px rgba(35,68,217,0.20)) drop-shadow(0 2px 8px rgba(0,0,0,0.12))"
                          : "drop-shadow(0 3px 9px rgba(0,0,0,0.1))",
                        transition: "filter 280ms ease",
                      }}
                    >
                      {/* Number + label overlay */}
                      <div style={{
                        position: "absolute", top: "4px", left: "7px",
                        zIndex: 3, lineHeight: 1, pointerEvents: "none",
                      }}>
                        <span style={{
                          fontFamily: "var(--font-italiana)",
                          fontSize: isMobile ? "clamp(11px, 2.5vh, 16px)" : "clamp(18px, 3vw, 26px)",
                          color: isActive ? "rgba(35,68,217,0.88)" : "#000",
                          letterSpacing: "0.02em",
                          transition: "color 280ms ease",
                        }}>
                          {tab.num}
                        </span>
                        {!isMobile && (
                          <span style={{
                            fontFamily: "var(--font-italiana)",
                            fontSize: "clamp(12px, 2vw, 16px)", color: "#000",
                            letterSpacing: "0.02em", marginLeft: "4px",
                          }}>
                            {tab.label}
                          </span>
                        )}
                      </div>

                      {/* Distorted box */}
                      <div style={{
                        position: "relative", zIndex: 1,
                        height: isMobile ? "clamp(58px, 13vh, 80px)" : "clamp(110px, 18vw, 152px)",
                        background: bg,
                        clipPath: tab.clip,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "background 280ms ease",
                      }}>
                        {tab.icon ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={tab.icon}
                            alt={tab.label}
                            style={{ width: "82%", maxWidth: isMobile ? "50px" : "106px", height: "auto", objectFit: "contain", display: "block" }}
                          />
                        ) : (
                          /* Motion: text label instead of icon */
                          <span style={{
                            fontFamily: "var(--font-irish-grover)",
                            fontSize: "clamp(1.4rem, 2.2vw, 2rem)",
                            color: "#5a4e3a",
                            letterSpacing: "0.04em",
                            textAlign: "center",
                            lineHeight: 1.1,
                          }}>
                            Motion
                          </span>
                        )}
                      </div>
                    </motion.button>
                  </div>
                );
              })}
            </div>
          );
        })()}
      </div>

      {/* ══ CONTENT ══ */}
      <div style={{ padding: "22px clamp(12px,4vw,40px) 64px" }}>

        {/* Motion: autoplay video */}
        {activeTab === "motion" && <MotionContent />}

        {/* Image grid (all tabs except motion) */}
        {activeTab !== "motion" && (
          <AnimatePresence mode="wait">
            <motion.div
              key={gridKey}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Section video — only when a specific image tab is active */}
              {activeTab === "jorakay" && (
                <div style={{ marginBottom: "18px" }}>
                  <InlineVideo src={JORAKAY_VIDEO} label="Jorakay · Video" />
                </div>
              )}
              {activeTab === "kcera" && (
                <div style={{ marginBottom: "18px" }}>
                  <InlineVideo src={KCERA_VIDEO} label="KCERA · Brand Video" />
                </div>
              )}
              {activeTab === "porbann" && (
                <div style={{ marginBottom: "18px" }}>
                  <InlineVideo src={PORBANN_VIDEO} label="Porbann · Campaign Video" />
                </div>
              )}

              {/* Masonry image grid — natural ratio, no crop */}
              <div style={{ columns: 3, columnGap: "10px" }}>
                {images.slice(0, visible).map((src, idx) => (
                  <motion.div
                    key={src + idx}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.38, delay: Math.min(idx * 0.022, 0.38) }}
                    style={{
                      breakInside: "avoid",
                      marginBottom: "10px",
                      cursor: "zoom-in",
                      lineHeight: 0,
                      borderRadius: "3px",
                      overflow: "hidden",
                    }}
                    onClick={() => openLightbox(idx)}
                    whileHover={{ scale: 1.012 }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      style={{ width: "100%", height: "auto", display: "block", transition: "filter 400ms ease" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLImageElement).style.filter = "brightness(1.06)"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLImageElement).style.filter = "none"; }}
                    />
                  </motion.div>
                ))}

                {visible < images.length && (
                  <div ref={sentinelRef} style={{ breakInside: "avoid", height: "40px" }} />
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* ══ LIGHTBOX ══ */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <Lightbox
            src={images[lightboxIdx]}
            onClose={closeLightbox}
            onPrev={prevImage}
            onNext={nextImage}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
