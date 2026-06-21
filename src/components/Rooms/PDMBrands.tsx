"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useIsMobile } from "@/hooks/useIsMobile";

const BATCH = 12;
const INCREMENT = 9;

type TabId = "1" | "2" | "3" | "4" | "5";
type GridKey = TabId | "all";

interface TabConfig {
  id: TabId;
  num: string;
  label: string;
  icon: string;
}

const TABS: TabConfig[] = [
  { id: "1", num: "01", label: "Shooting",        icon: "/assets/pdm/icon (1).png" },
  { id: "2", num: "02", label: "Retouching",      icon: "/assets/pdm/icon (2).png" },
  { id: "3", num: "03", label: "Layout",          icon: "/assets/pdm/icon (3).png" },
  { id: "4", num: "04", label: "Public",          icon: "/assets/pdm/icon (4).png" },
  { id: "5", num: "05", label: "General Working", icon: "/assets/pdm/icon (5).png" },
];

// ── Image pools ─────────────────────────────────────────────────
const shootImages: string[] = Array.from(
  { length: 34 },
  (_, i) => `/assets/pdm/shoot (${i + 1}).jpg`
);

const layoutImages: string[] = [
  ...Array.from({ length: 35 }, (_, i) => `/assets/pdm/layout (${i + 1}).jpeg`),
  `/assets/pdm/layout (36).jpg`,
  ...Array.from({ length: 17 }, (_, i) => `/assets/pdm/layout (${i + 37}).jpeg`),
];

const generalImages: string[] = [
  "/assets/pdm/General (1).jpg",
  ...Array.from({ length: 29 }, (_, i) => `/assets/pdm/General (${i + 19}).jpg`),
];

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
    case "1": case "2": return shootImages;
    case "3": case "4": return layoutImages;
    case "5": return generalImages;
  }
}

// ── Lightbox ────────────────────────────────────────────────────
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
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 flex items-center justify-center"
      style={{ zIndex: 2000, background: "rgba(0,0,0,0.9)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      <div className="relative" onClick={(e) => e.stopPropagation()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          style={{ maxWidth: "88vw", maxHeight: "86vh", objectFit: "contain", display: "block" }}
        />
        <button onClick={onPrev} style={{ position: "fixed", left: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "rgba(255,255,255,0.65)", fontSize: "36px", cursor: "pointer", padding: "8px 14px", zIndex: 1 }}>‹</button>
        <button onClick={onNext} style={{ position: "fixed", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "rgba(255,255,255,0.65)", fontSize: "36px", cursor: "pointer", padding: "8px 14px", zIndex: 1 }}>›</button>
      </div>
    </motion.div>
  );
}

// ── Main component ───────────────────────────────────────────────
export default function PDMBrands() {
  const isMobile = useIsMobile(1024);
  const [activeTab, setActiveTab] = useState<TabId | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [visible, setVisible] = useState(BATCH);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  const [displayImages, setDisplayImages] = useState<string[]>(() =>
    shuffle([...shootImages, ...layoutImages, ...generalImages])
  );

  const gridKey: GridKey = activeTab ?? "all";

  // Re-shuffle every time the tab changes — including switching between 01↔02 or 03↔04
  useEffect(() => {
    if (activeTab) {
      setDisplayImages(shuffle(getImages(activeTab)));
    } else {
      setDisplayImages(shuffle([...shootImages, ...layoutImages, ...generalImages]));
    }
    setVisible(BATCH);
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
    if (!sentinel) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible((v) => Math.min(v + INCREMENT, images.length));
      },
      { threshold: 0.1, rootMargin: "0px 0px 200px 0px", root: scrollRef.current }
    );
    obs.observe(sentinel);
    return () => obs.disconnect();
  }, [images.length, gridKey]);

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
      style={{ height: "100%", overflowY: "auto", background: "#DEEEEB", fontFamily: "var(--font-raleway)" }}
    >

      {/* ══ STICKY HEADER ══ */}
      <div
        ref={headerRef}
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          background: "rgba(222,238,235,0.97)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          borderBottom: "1px solid rgba(46,95,62,0.1)",
          transition: "transform 280ms ease",
        }}
      >

        {/* Title block */}
        {isMobile ? (
          <div style={{ padding: "6px clamp(12px,4vw,52px) 0", textAlign: "center" }}>
            <h2 style={{
              fontFamily: "var(--font-italiana)",
              fontSize: "clamp(1.4rem, 3.5vh, 2rem)",
              fontWeight: 400, letterSpacing: "0.1em",
              color: "#1e4a30", lineHeight: 1, marginBottom: "2px",
            }}>
              PDM BRANDS
            </h2>
            <p style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "0.65rem", fontStyle: "italic",
              letterSpacing: "0.18em", color: "#4a7a5a", lineHeight: 1,
            }}>
              Communication Designer
            </p>
          </div>
        ) : (
          <div style={{ padding: "clamp(20px,4vh,44px) clamp(12px,4vw,52px) 0", textAlign: "center" }}>
            <p style={{
              fontSize: "0.48rem", letterSpacing: "0.34em", textTransform: "uppercase",
              color: "rgba(35,68,217,0.55)", marginBottom: "6px", fontFamily: "var(--font-raleway)",
            }}>
              Archive No. 003 · Commercial Design
            </p>
            <h2 style={{
              fontFamily: "var(--font-italiana)",
              fontSize: "clamp(2rem, 4.5vw, 3.8rem)",
              fontWeight: 400, letterSpacing: "0.1em",
              color: "#1e4a30", lineHeight: 1, marginBottom: "6px",
            }}>
              PDM BRANDS
            </h2>
            <p style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(0.75rem, 1.4vw, 1rem)",
              fontStyle: "italic", letterSpacing: "0.18em",
              color: "#4a7a5a", lineHeight: 1,
            }}>
              Communication Designer
            </p>
          </div>
        )}

        {/* ── Filter cards — fixed-width, centered, each with unique distorted shape ── */}
        {(() => {
          // 5 visually distinct irregular quadrilaterals — each clearly non-rectangular
          const CLIPS = [
            "polygon(7%  0%,  98%  2%, 100% 100%,  0%  96%)",   // lean-right trapezoid
            "polygon(0%  3%, 100%  0%,  93% 100%,  4%  98%)",   // lean-left, wider top
            "polygon(5%  0%, 100%  4%,  95%  99%,  0% 100%)",   // parallelogram right
            "polygon(0%  0%,  95%  3%, 100%  96%,  5% 100%)",   // parallelogram left
            "polygon(6%  2%,  99%  0%, 100% 100%,  0%  97%)",   // right-lean, wider bottom
          ];
          // Subtle but visible tilts — each card tips a different direction
          const TILTS = [-2.2, 1.4, -0.6, 1.8, -1.3];
          return (
            <div style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-end",
              gap: isMobile ? "6px" : "10px",
              padding: isMobile ? "8px clamp(8px,4vw,40px) 6px" : "36px clamp(8px,4vw,40px) 26px",
              overflowX: "auto",
              WebkitOverflowScrolling: "touch",
            }}>
              {TABS.map((tab, i) => {
                const isActive = activeTab === tab.id;
                return (
                  /* Rotation wrapper — keeps tilt independent from hover motion */
                  <div
                    key={tab.id}
                    style={{ transform: `rotate(${TILTS[i]}deg)`, transformOrigin: "bottom center" }}
                  >
                    <motion.button
                      onClick={() => setActiveTab(isActive ? null : tab.id)}
                      whileHover={{ y: -6, scale: 1.04 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 340, damping: 22 }}
                      style={{
                        position: "relative",
                        width: isMobile ? "clamp(64px, 14vw, 90px)" : "clamp(110px, 17.8vw, 150px)",
                        paddingTop: isMobile ? "14px" : "22px",   /* reserves space for text above white box */
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        display: "block",
                        filter: isActive
                          ? "drop-shadow(0 6px 20px rgba(0,0,0,0.22))"
                          : "drop-shadow(0 3px 9px rgba(0,0,0,0.1))",
                        transition: "filter 280ms ease",
                      }}
                    >
                      {/* ── Label — Italiana, black, overlaps top of white box ── */}
                      <div style={{
                        position: "absolute",
                        top: "4px",            /* text bottom dips ~4px into box → "เหลื่อมนิดนึง" */
                        left: "7px",
                        zIndex: 3,
                        lineHeight: 1,
                        pointerEvents: "none",
                      }}>
                        <span style={{
                          fontFamily: "var(--font-italiana)",
                          fontSize: isMobile ? "clamp(11px, 2.5vh, 16px)" : "clamp(18px, 3vw, 26px)",
                          color: "#000",
                          letterSpacing: "0.02em",
                        }}>
                          {tab.num}
                        </span>
                        {!isMobile && (
                          <span style={{
                            fontFamily: "var(--font-italiana)",
                            fontSize: "clamp(12px, 2vw, 16px)",
                            color: "#000",
                            letterSpacing: "0.02em",
                            marginLeft: "3px",
                          }}>
                            {tab.label}
                          </span>
                        )}
                      </div>

                      {/* ── Distorted white box ── */}
                      <div style={{
                        position: "relative",
                        zIndex: 1,
                        height: isMobile ? "clamp(58px, 13vh, 80px)" : "clamp(110px, 18vw, 152px)",
                        background: isActive ? "#eef8f2" : "#ffffff",
                        clipPath: CLIPS[i],
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        paddingTop: i === 4 ? "22px" : "0px",
                        transition: "background 280ms ease",
                      }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={tab.icon}
                          alt={tab.label}
                          style={{ width: "82%", maxWidth: isMobile ? "50px" : "106px", height: "auto", objectFit: "contain", display: "block" }}
                        />
                      </div>
                    </motion.button>
                  </div>
                );
              })}
            </div>
          );
        })()}

      </div>

      {/* ══ IMAGE GRID ══ */}
      <div style={{ padding: "22px clamp(12px,4vw,40px) 64px" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={gridKey}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ columns: 3, columnGap: "10px" }}
          >
            {images.slice(0, visible).map((src, idx) => (
              <motion.div
                key={src}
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
          </motion.div>
        </AnimatePresence>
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
