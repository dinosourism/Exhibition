"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const IT = "var(--font-italiana)";

/* GL = narrow col proportional flex so col1 (69/124) and col2 (3/4) share equal height */
const GL = "0.742";
const GR = "1";

const processSteps = [
  {
    num: "01",
    icon: "/assets/thama/icon thama (1).png",
    title: "01. FLATTENING THE HUSKS",
    text: "Fresh corn husks are cleaned, softened, and carefully pressed flat using heat and pressure. This process prepares the fibers for further treatment while preserving their natural texture and character.",
  },
  {
    num: "02",
    icon: "/assets/thama/icon thama (2.1).png",
    title: "02. NATURAL DYEING",
    text: "The flattened husks are dyed using natural pigments inspired by traditional materials:\n• Yellow from marigold flowers\n• Red from sappanwood\n• Blue from indigo leaves\nEach color penetrates the fibers differently, creating rich organic variations that cannot be replicated artificially.",
  },
  {
    num: "03",
    icon: "/assets/thama/icon thama (3).png",
    title: "03. LAYERING & BONDING",
    text: "The dyed husks are arranged and bonded together with adhesive, layer by layer. Similar to building a natural composite material, multiple sheets are stacked until a thicker and stronger panel is formed.",
  },
  {
    num: "04",
    icon: "/assets/thama/icon thama (4).png",
    title: "04. HOT HYDRAULIC PRESSING",
    text: "The layered panels are compressed using a heated hydraulic press. Heat and pressure permanently fuse the fibers together, producing a durable sheet with distinctive organic edges and unique surface patterns.",
  },
  {
    num: "05",
    icon: "/assets/thama/icon thama (5).png",
    title: "05. CNC CUTTING & MODULAR DESIGN",
    text: "The finished sheets are digitally cut using CNC technology into modular geometric components. These pieces can be arranged in countless configurations, allowing each installation to become a customizable work of art.",
  },
];

function VideoSpinner() {
  return (
    <div style={{
      position: "absolute", inset: 0,
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "#e8dcd0",
    }}>
      <div style={{
        width: "36px", height: "36px",
        borderRadius: "50%",
        border: "2px solid rgba(184,168,122,0.25)",
        borderTopColor: "#b8a87a",
        animation: "thama-spin 0.8s linear infinite",
      }} />
      <style>{`@keyframes thama-spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export default function ThamaBrand() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [vid1Ready, setVid1Ready] = useState(false);
  const [vid2Ready, setVid2Ready] = useState(false);

  return (
    <div className="h-full overflow-y-auto room-scroll" style={{ background: "#F9EDED" }}>

      {/* ══════════════════════════════════════════
          §1  INTRODUCTION + VIDEOS
          LEFT : vertical video  (9/16)
          RIGHT: floating title → horizontal video
                 → generous breathing → objective
          ══════════════════════════════════════════ */}
      <section style={{ padding: "clamp(20px,6vh,80px) clamp(16px,5vw,80px) clamp(20px,6vh,96px)" }}>
        <div style={{ display: "flex", gap: "36px", alignItems: "flex-start" }}>

          {/* LEFT — tall vertical video */}
          <div style={{
            width: "30%",
            flexShrink: 0,
            position: "relative",
            aspectRatio: "9/16",
            overflow: "hidden",
          }}>
            {!vid2Ready && <VideoSpinner />}
            <video
              src="/assets/thama/THAMA VIDEO (2).mp4"
              autoPlay muted playsInline preload="auto"
              onCanPlay={() => setVid2Ready(true)}
              onEnded={e => { (e.target as HTMLVideoElement).play(); }}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: vid2Ready ? 1 : 0, transition: "opacity 0.4s ease" }}
            />
          </div>

          {/* RIGHT — editorial column */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>

            {/* Title — right-aligned, floats above the horizontal video */}
            <div style={{ textAlign: "right", marginBottom: "20px" }}>
              <p style={{
                fontFamily: IT,
                fontSize: "clamp(22px, 5vw, 42px)",
                color: "#000",
                fontWeight: 400,
                lineHeight: 1.0,
              }}>
                THAMA BRAND
              </p>
              <p style={{
                fontFamily: IT,
                fontSize: "13px",
                color: "#000",
                fontWeight: 400,
                letterSpacing: "0.14em",
                marginTop: "4px",
              }}>
                CORN HUSKS INTO ART
              </p>
            </div>

            {/* Horizontal video */}
            <div style={{ position: "relative", aspectRatio: "919/517", overflow: "hidden" }}>
              {!vid1Ready && <VideoSpinner />}
              <video
                src="/assets/thama/THAMA VIDEO (1).mp4"
                autoPlay muted playsInline preload="auto"
                onCanPlay={() => setVid1Ready(true)}
                onEnded={e => { (e.target as HTMLVideoElement).play(); }}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: vid1Ready ? 1 : 0, transition: "opacity 0.4s ease" }}
              />
            </div>

            {/* OBJECTIVE — generous breathing room below video */}
            <div style={{ paddingTop: "52px", marginTop: "auto" }}>
              <p style={{
                fontFamily: IT,
                fontSize: "13px",
                color: "#000",
                letterSpacing: "0.14em",
                marginBottom: "10px",
              }}>
                OBJECTIVE
              </p>
              <p style={{
                fontFamily: IT,
                fontSize: "11.5px",
                color: "#000",
                lineHeight: 1.85,
              }}>
                THAMA transforms discarded corn husks—an agricultural byproduct often burned after
                harvest—into sustainable wall art. The goal is to give natural waste a second life by
                creating beautiful, functional interior pieces while reducing environmental impact and
                celebrating the unique textures of natural fibers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          §2  HOW TO
          Fixed editorial grid — content-width cards
          Icons enlarged to match visual weight
          ══════════════════════════════════════════ */}
      <section style={{ padding: "clamp(20px,4vh,44px) clamp(16px,5vw,80px) clamp(20px,6vh,80px)" }}>

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
          marginBottom: "30px",
        }}>
          <h2 style={{
            fontFamily: IT,
            fontSize: "clamp(28px, 5.5vw, 48px)",
            color: "#000",
            fontWeight: 400,
            lineHeight: 1,
            flexShrink: 0,
          }}>
            How to
          </h2>
          <div style={{ flex: 1, height: "1px", background: "rgba(0,0,0,0.18)" }} />
        </div>

        {/* Cards — content-determined widths, natural heights, center-aligned */}
        <div style={{
          display: "flex",
          gap: "10px",
          alignItems: "flex-start",
          justifyContent: "center",
          overflowX: "auto",
          paddingBottom: "4px",
        }}>
          {processSteps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
              style={{
                background: "#fff",
                padding: "22px 20px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: "fit-content",
                minWidth: "160px",
                maxWidth: "210px",
              }}
            >
              <p style={{
                fontFamily: IT,
                fontSize: "clamp(36px, 7.5vw, 64px)",
                color: "#000",
                fontWeight: 400,
                lineHeight: 0.9,
                textAlign: "center",
                marginBottom: "16px",
              }}>
                {step.num}
              </p>

              {i === 1 ? (
                /* Step 2 — 3 icons stacked */
                <div style={{
                  position: "relative",
                  width: "150px",
                  height: "210px",
                  marginBottom: "14px",
                  flexShrink: 0,
                }}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "120px" }}>
                    <Image src="/assets/thama/icon thama (2.1).png" alt="" fill className="object-contain" />
                  </div>
                  <div style={{ position: "absolute", top: "45px", left: 0, right: 0, height: "120px" }}>
                    <Image src="/assets/thama/icon thama (2.2).png" alt="" fill className="object-contain" />
                  </div>
                  <div style={{ position: "absolute", top: "90px", left: 0, right: 0, height: "120px" }}>
                    <Image src="/assets/thama/icon thama (2.3).png" alt="" fill className="object-contain" />
                  </div>
                </div>
              ) : (
                /* Single icon — enlarged to match step 2 visual weight */
                <div style={{
                  position: "relative",
                  width: "150px",
                  height: "150px",
                  marginBottom: "14px",
                  flexShrink: 0,
                }}>
                  <Image src={step.icon} alt={step.title} fill className="object-contain" />
                </div>
              )}

              <p style={{
                fontFamily: IT,
                fontSize: "10px",
                color: "#000",
                textAlign: "center",
                lineHeight: 1.4,
                marginBottom: "8px",
                width: "150px",
              }}>
                {step.title}
              </p>
              <p style={{
                fontFamily: IT,
                fontSize: "9.5px",
                color: "#000",
                textAlign: "center",
                lineHeight: 1.75,
                whiteSpace: "pre-line",
                width: "150px",
              }}>
                {step.text}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════
          §3  RESULT
          Full-width editorial image composition
          Col 1+2 tall portrait · Col 3 shorter (1:1)
          RESULT text lives in empty space below col 3
          ══════════════════════════════════════════ */}
      <section style={{ padding: "0 0 3px" }}>
        <div style={{ display: "flex", gap: "3px", alignItems: "stretch" }}>

          {/* Col 1 — fills full row height */}
          <div
            style={{ flex: GL, position: "relative", overflow: "hidden", cursor: "zoom-in" }}
            onClick={() => setLightbox("/assets/thama/THAMA Atmosphere (1).png")}
          >
            <Image src="/assets/thama/THAMA Atmosphere (1).png" alt="THAMA" fill className="object-cover" />
          </div>

          {/* Col 2 — fills full row height */}
          <div
            style={{ flex: GR, position: "relative", overflow: "hidden", cursor: "zoom-in" }}
            onClick={() => setLightbox("/assets/thama/THAMA Atmosphere (6).png")}
          >
            <Image src="/assets/thama/THAMA Atmosphere (6).png" alt="THAMA" fill className="object-cover" />
          </div>

          {/* Col 3 — image top, RESULT text bottom */}
          <div style={{ flex: GR, display: "flex", flexDirection: "column" }}>
            <div
              style={{ position: "relative", aspectRatio: "1/1", overflow: "hidden", cursor: "zoom-in", flexShrink: 0 }}
              onClick={() => setLightbox("/assets/thama/THAMA Atmosphere (5).png")}
            >
              <Image src="/assets/thama/THAMA Atmosphere (5).png" alt="THAMA" fill className="object-cover" />
            </div>

            <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "28px 24px 48px 28px" }}>
              <p style={{
                fontFamily: IT,
                fontSize: "14px",
                color: "#000",
                letterSpacing: "0.14em",
                marginBottom: "12px",
              }}>
                RESULT
              </p>
              <p style={{
                fontFamily: IT,
                fontSize: "11px",
                color: "#000",
                lineHeight: 1.85,
                marginBottom: "12px",
              }}>
                The result is a biodegradable wall art system made entirely from upcycled agricultural
                waste. Beyond its sculptural beauty, the modular surface helps diffuse sound reflections
                and adds warmth, texture, and storytelling to interior spaces.
              </p>
              <p style={{
                fontFamily: IT,
                fontSize: "11px",
                color: "#000",
                lineHeight: 1.85,
              }}>
                Each piece carries the memory of its natural origin while demonstrating how waste
                materials can be transformed into meaningful design.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════
          §4  FINAL — pure visual spread
          Images only. No title. No text. No labels.
          Quiet ending — exhibition catalogue close.
          ══════════════════════════════════════════ */}
      <section style={{ paddingTop: "60px" }}>
        <div style={{ display: "flex", gap: "0" }}>
          {[
            "/assets/thama/info (1).jpg",
            "/assets/thama/info (3).jpg",
            "/assets/thama/info (2).jpg",
          ].map((src, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                position: "relative",
                aspectRatio: "3/4",
                overflow: "hidden",
                cursor: "zoom-in",
              }}
              onClick={() => setLightbox(src)}
            >
              <Image src={src} alt="" fill className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════
          LIGHTBOX
          ══════════════════════════════════════════ */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[500] flex items-center justify-center cursor-zoom-out"
            style={{ background: "rgba(0,0,0,0.9)" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="relative m-8"
              style={{ maxWidth: "82vw", maxHeight: "88vh", width: "100%", height: "100%" }}
              initial={{ scale: 0.93 }} animate={{ scale: 1 }} exit={{ scale: 0.93 }}
            >
              <Image src={lightbox} alt="Lightbox" fill className="object-contain" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
