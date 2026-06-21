"use client";

import { MuseumProvider } from "@/context/MuseumContext";
import MuseumScene from "@/components/Museum/MuseumScene";

export default function Home() {
  return (
    <MuseumProvider>
      <MuseumScene />
    </MuseumProvider>
  );
}
