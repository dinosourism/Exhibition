"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMuseum } from "@/context/MuseumContext";

const IT = "var(--font-italiana)";
const EASE = [0.4, 0, 0.2, 1] as const;

function storageTryGet(key: string): boolean {
  try { if (localStorage.getItem(key) === "true") return true; } catch {}
  try { if (sessionStorage.getItem(key) === "true") return true; } catch {}
  return false;
}

function storageTrySet(key: string): void {
  try { localStorage.setItem(key, "true"); return; } catch {}
  try { sessionStorage.setItem(key, "true"); } catch {}
}

export default function WelcomeCard() {
  const { phase, dismissLanding } = useMuseum();
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [hoverBtn, setHoverBtn] = useState(false);

  // Check first-visit on mount — independent of phase
  useEffect(() => {
    if (!storageTryGet("museumWelcomeSeen")) {
      setVisible(true);
    }
  }, []);

  const handleDismiss = useCallback(() => {
    setDismissed(true);
    storageTrySet("museumWelcomeSeen");
    // If still on landing, advance to the overview
    if (phase === "landing") dismissLanding();
  }, [phase, dismissLanding]);

  // Show during landing + overview; hide once inside a room
  const show = visible && !dismissed && phase !== "in-room";

  return (
    <AnimatePresence>
      {show && (
        <div
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 200,
            pointerEvents: "none",
          }}
        >
          <motion.div
            style={{
              width: "min(640px, 92vw)",
              background: "rgba(252,249,244,0.95)",
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              border: "1px solid rgba(184,168,122,0.20)",
              borderRadius: "12px",
              boxShadow: "0 28px 80px rgba(0,0,0,0.14), 0 6px 24px rgba(0,0,0,0.06)",
              padding: "clamp(24px,5vw,56px) clamp(16px,7vw,68px) clamp(20px,5vw,52px)",
              pointerEvents: "auto",
              position: "relative",
              overflow: "hidden",
            }}
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: 0.88, ease: EASE }}
          >
            {/* Subtle grain texture overlay */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.045'/%3E%3C/svg%3E")`,
                backgroundSize: "160px",
                opacity: 0.65,
                pointerEvents: "none",
                borderRadius: "12px",
              }}
            />

            {/* Thai header */}
            <p style={{
              fontFamily: IT,
              fontSize: "0.70rem",
              letterSpacing: "0.16em",
              color: "rgba(74,70,60,0.38)",
              margin: "0 0 3px",
            }}>
              โน้ตสำหรับผู้มาเยือน
            </p>

            {/* Museum plaque title */}
            <h2 style={{
              fontFamily: IT,
              fontSize: "clamp(1.2rem, 3.5vw, 1.80rem)",
              letterSpacing: "0.18em",
              color: "rgba(46,46,43,0.88)",
              lineHeight: 1.05,
              margin: "0 0 30px",
            }}>
              VISITOR&rsquo;S NOTE
            </h2>

            {/* Gold rule */}
            <div style={{
              width: "52px",
              height: "1px",
              background: "rgba(184,168,122,0.48)",
              margin: "0 0 30px",
            }} />

            {/* Welcome subtitle */}
            <p style={{
              fontFamily: IT,
              fontSize: "0.82rem",
              letterSpacing: "0.08em",
              color: "rgba(74,70,60,0.42)",
              margin: "0 0 5px",
            }}>
              Welcome to
            </p>
            <h3 style={{
              fontFamily: IT,
              fontSize: "clamp(1.4rem, 4vw, 2.10rem)",
              letterSpacing: "0.10em",
              color: "rgba(46,46,43,0.90)",
              lineHeight: 1.08,
              margin: "0 0 34px",
            }}>
              SIRIWAN – Work Exhibition
            </h3>

            {/* Bilingual body */}
            <div style={{ display: "flex", flexDirection: "column", gap: "22px", marginBottom: "38px" }}>

              <div>
                <p style={{
                  fontFamily: IT,
                  fontSize: "0.92rem",
                  color: "rgba(74,70,60,0.50)",
                  lineHeight: 1.80,
                  margin: "0 0 3px",
                }}>
                  คลิกที่กรอบรูปเพื่อเข้าชมห้องจัดแสดงผลงาน
                </p>
                <p style={{
                  fontFamily: IT,
                  fontSize: "0.86rem",
                  color: "rgba(74,70,60,0.75)",
                  lineHeight: 1.80,
                  margin: 0,
                }}>
                  Select a picture frame to enter each archive.
                </p>
              </div>

              <div>
                <p style={{
                  fontFamily: IT,
                  fontSize: "0.84rem",
                  color: "rgba(74,70,60,0.46)",
                  lineHeight: 1.78,
                  margin: "0 0 3px",
                }}>
                  แต่ละกรอบรูปจะพาคุณไปพบกับผลงาน ประสบการณ์ และเรื่องราวที่แตกต่างกัน
                </p>
                <p style={{
                  fontFamily: IT,
                  fontSize: "0.82rem",
                  color: "rgba(74,70,60,0.66)",
                  lineHeight: 1.78,
                  margin: 0,
                }}>
                  Each frame opens a different collection of works.
                </p>
              </div>

              <div>
                <p style={{
                  fontFamily: IT,
                  fontSize: "0.82rem",
                  color: "rgba(74,70,60,0.44)",
                  lineHeight: 1.75,
                  margin: "0 0 3px",
                }}>
                  ใช้เวลาไปกับการสำรวจได้อย่างอิสระ
                </p>
                <p style={{
                  fontFamily: IT,
                  fontSize: "0.80rem",
                  color: "rgba(74,70,60,0.63)",
                  lineHeight: 1.75,
                  margin: 0,
                }}>
                  Take your time and enjoy the exhibition.
                </p>
              </div>
            </div>

            {/* Signature */}
            <p style={{
              fontFamily: IT,
              fontSize: "0.82rem",
              fontStyle: "italic",
              letterSpacing: "0.04em",
              color: "rgba(139,124,98,0.52)",
              margin: "0 0 38px",
            }}>
              &mdash; Curator
            </p>

            {/* Thin cobalt divider before CTA */}
            <div style={{
              width: "100%",
              height: "1px",
              background: "rgba(35,68,217,0.09)",
              margin: "0 0 26px",
            }} />

            {/* CTA: Begin Exhibition */}
            <button
              onClick={handleDismiss}
              onMouseEnter={() => setHoverBtn(true)}
              onMouseLeave={() => setHoverBtn(false)}
              style={{
                background: "none",
                border: "none",
                padding: 0,
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                gap: "3px",
                alignItems: "flex-start",
              }}
            >
              <span style={{
                fontFamily: IT,
                fontSize: "1.08rem",
                letterSpacing: "0.20em",
                color: hoverBtn ? "#2344D9" : "rgba(35,68,217,0.68)",
                transition: "color 300ms ease",
                display: "block",
              }}>
                Begin Exhibition
              </span>
              <span style={{
                fontFamily: IT,
                fontSize: "0.74rem",
                letterSpacing: "0.12em",
                color: hoverBtn ? "rgba(35,68,217,0.62)" : "rgba(35,68,217,0.38)",
                transition: "color 300ms ease",
                display: "block",
              }}>
                เริ่มเข้าชมนิทรรศการ
              </span>
              <div style={{
                height: "1px",
                background: "#2344D9",
                opacity: hoverBtn ? 0.78 : 0.28,
                width: hoverBtn ? "100%" : "56%",
                transition: "opacity 300ms ease, width 400ms ease",
                marginTop: "2px",
              }} />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
