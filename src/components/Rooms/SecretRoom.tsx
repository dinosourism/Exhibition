"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const personalFiles = [
  { src: "/assets/personal/personal (1).png", label: "Character Study I", note: "Exploration of modern Hanbok silhouettes" },
  { src: "/assets/personal/personal (2).png", label: "Character Study II", note: "Me and My Cat — lazy day concept" },
  { src: "/assets/personal/personal (3).png", label: "Sketch 03", note: "Early character design notes" },
  { src: "/assets/personal/personal (4).png", label: "Experiment 04", note: "Color palette studies" },
  { src: "/assets/personal/personal (5).png", label: "Personal Work 05", note: "Unfinished ideas worth keeping" },
  { src: "/assets/personal/personal (6).png", label: "WIP 06", note: "Work in progress — shelved for now" },
  { src: "/assets/personal/personal (7).png", label: "Private Study 07", note: "Learning session captures" },
];

const staggerIn = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } },
};
const child = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function SecretRoom() {
  const [lightbox, setLightbox] = useState<(typeof personalFiles)[0] | null>(null);

  return (
    <div className="h-full bg-[#1e1c19] text-[#c8c2b7] overflow-y-auto room-scroll">
      {/* Atmospheric header */}
      <div className="relative py-16 px-12 border-b border-[#4a4a46]/30">
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(184,168,122,0.3) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(184,168,122,0.3) 40px)",
            }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative"
        >
          <p className="caption text-museum-gold/60 tracking-[0.5em] mb-5">— you found it —</p>
          <h1
            className="font-serif text-[#c8c2b7] leading-tight mb-4"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2.5rem, 5vw, 5.5rem)",
              fontWeight: 300,
              letterSpacing: "0.1em",
            }}
          >
            Behind<br />
            <em>The Museum</em>
          </h1>
          <p className="text-[#8d8677] text-sm leading-relaxed max-w-md" style={{ fontFamily: "var(--font-raleway)", fontWeight: 300 }}>
            This is the private studio. The sketches, experiments, failed ideas, and personal work
            that never made it to the main gallery — but shaped everything that did.
          </p>
        </motion.div>
      </div>

      {/* Content */}
      <div className="px-12 py-12">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="caption text-museum-gold/50 tracking-[0.4em] mb-8"
        >
          personal archives · experiments · character design
        </motion.p>

        <motion.div
          variants={staggerIn}
          initial="hidden"
          animate="show"
          className="masonry-grid"
        >
          {personalFiles.map((file, i) => (
            <motion.div
              key={i}
              variants={child}
              className="group cursor-zoom-in overflow-hidden"
              onClick={() => setLightbox(file)}
            >
              <div className="relative overflow-hidden rounded-sm border border-[#4a4a46]/30 hover:border-museum-gold/20 transition-all duration-500">
                <div className="relative w-full">
                  <Image
                    src={file.src}
                    alt={file.label}
                    width={600}
                    height={800}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0"
                    style={{ filter: "brightness(0.8)" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e1c19]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                    <div className="absolute bottom-3 left-3 right-3">
                      <p className="caption text-museum-cream/70 text-[0.6rem]">{file.label}</p>
                      <p className="text-museum-cream/40 text-[0.58rem] mt-1" style={{ fontFamily: "var(--font-raleway)" }}>
                        {file.note}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Studio note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 py-10 border-t border-[#4a4a46]/30 text-center"
        >
          <p
            className="font-serif italic text-[#8d8677]"
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.3rem", fontWeight: 300 }}
          >
            &ldquo;Not everything is meant to be finished.<br />
            But everything is meant to be started.&rdquo;
          </p>
          <p className="caption text-museum-gold/30 mt-4 tracking-widest">— Studio Notes</p>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="fixed inset-0 z-[500] bg-[#0a0909]/95 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="relative max-w-3xl w-full mx-8"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative mb-4">
                <Image
                  src={lightbox.src}
                  alt={lightbox.label}
                  width={900}
                  height={1200}
                  className="w-full h-auto max-h-[75vh] object-contain"
                />
              </div>
              <div className="text-center">
                <p className="font-serif text-[#c8c2b7] text-base" style={{ fontFamily: "var(--font-cormorant)" }}>
                  {lightbox.label}
                </p>
                <p className="caption text-[#8d8677] mt-1 text-[0.65rem]">{lightbox.note}</p>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-museum-dark/60 text-museum-cream text-xs flex items-center justify-center hover:bg-museum-dark transition-colors"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
