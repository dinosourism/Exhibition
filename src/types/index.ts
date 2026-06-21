export type RoomId = "thama" | "pdm" | "kcera" | "curator" | "secret";

export interface RoomConfig {
  id: string;          // unique frame identifier (may be "kcera-b", "pdm-b" for alias frames)
  openRoom?: RoomId;   // if set, clicking this frame opens a different room's modal
  label: string;
  subtitle: string;
  xPct: number;        // horizontal center of frame (0–1) — used for EXPLORE label
  yPct: number;        // vertical center of frame (0–1) — used for EXPLORE label
  frameSrc: string;    // path to the 1920×1080 transparent-bg frame PNG
  visible: boolean;    // true = show EXPLORE label on hover
}

// "zooming-in" / "zooming-out" removed — camera stays at scale 1 always
export type MuseumPhase = "landing" | "overview" | "in-room";

export interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  life: number;
  maxLife: number;
}
