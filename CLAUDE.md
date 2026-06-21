# SIRIWAN — Work Exhibition · CLAUDE.md

> Interactive digital museum portfolio. Next.js 15 + TypeScript + TailwindCSS + Framer Motion.
> Dev: `npm run dev` → http://localhost:3000

---

## Stack

| Tool | Version / detail |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | TailwindCSS + inline styles (inline preferred inside Room components) |
| Animation | Framer Motion (`motion.div`, `AnimatePresence`) |
| Images | `next/image` with `fill` + `object-cover` |
| Icons | `lucide-react` |
| Fonts | Cormorant Garamond (`--font-cormorant`), Raleway (`--font-raleway`), Italiana (`--font-italiana`) |

---

## Architecture

```
src/
├── app/
│   ├── layout.tsx        ← font vars, metadata, global overflow:hidden
│   ├── page.tsx          ← MuseumProvider wraps MuseumScene
│   └── globals.css       ← CSS vars, .room-scroll, .masonry-grid, .film-grain
├── context/
│   └── MuseumContext.tsx  ← ALL state + ROOMS config array (single source of truth)
├── components/
│   ├── Museum/
│   │   ├── MuseumScene.tsx   ← root orchestrator; renders all layers + modal
│   │   ├── BuildingView.tsx  ← parallax layers + alpha hit-test for frame clicks
│   │   ├── FrameLayer.tsx    ← frame PNGs + EXPLORE label + firefly + glass reflection
│   │   ├── LandingTitle.tsx  ← editorial overlay (auto-dismisses on click after 2s)
│   │   ├── FilmGrain.tsx     ← SVG noise texture, z:48, pointer-events:none
│   │   ├── ParticleSystem.tsx← ambient floating particles, z:5
│   │   └── CustomCursor.tsx  ← (present but system cursor is used — body.cursor:auto)
│   ├── Navigation/
│   │   └── RoomNavigation.tsx← prev/next arrows between rooms, z:1003
│   └── Rooms/
│       ├── ThamaBrand.tsx    ← THAMA corn-husk brand (§1 video, §2 process cards, §3 result, §4 spread)
│       ├── PDMBrands.tsx     ← PDM commercial photography
│       ├── KCERA.tsx         ← KCERA corporate (filtered gallery: jorakay/kcera/porbann)
│       ├── CuratorsNote.tsx  ← Curator's Note / about page
│       └── SecretRoom.tsx    ← personal work (assets/personal/)
└── types/
    └── index.ts              ← RoomId, RoomConfig, MuseumPhase, Particle
```

---

## State Machine — MuseumContext

```
"landing"  →  "overview"  →  "in-room"
              dismissLanding()  enterRoom(id)
                                exitRoom() / navigateRoom()
```

- `transitionLock` ref (600ms) prevents double-fires during animation.
- `ROOMS[]` array in `MuseumContext.tsx` is the **only place** to change frame positions/content.
- `openRoom` field on a RoomConfig lets alias frames (pdm-b, kcera-b) open the real modal.

### ROOMS array (MuseumContext.tsx:19)

| id | openRoom | frameSrc | xPct | yPct |
|---|---|---|---|---|
| thama | — | FRAME 1.png | 0.21 | 0.38 |
| pdm | — | FRAME 2.png | 0.72 | 0.36 |
| pdm-b | pdm | FRAME 3.png | 0.84 | 0.36 |
| kcera | — | FRAME 4.png | 0.73 | 0.65 |
| kcera-b | kcera | FRAME 5.png | 0.86 | 0.65 |

`xPct/yPct` controls both the EXPLORE label position and the `transformOrigin` of the hover scale.

---

## BuildingView — Parallax + Hit Detection

### Parallax layers (BuildingView.tsx)

```
Layer3_Background.png  z:1   BG_STRENGTH  { x:6,  y:4  }   ← barely moves
Layer2_Building.png    z:20  MID_STRENGTH { x:18, y:11 }
Layer0_frames/FRAME*.png z:15 (FrameLayer, static — parallax not applied)
Layer1_Foreground.png  z:30  FG_STRENGTH  { x:34, y:18 }   ← most movement
```

Mouse position is LERP'd at `0.05` per frame via `requestAnimationFrame` for smooth damping.

### Alpha hit-test (BuildingView.tsx:67)

Frame PNGs are pre-loaded onto offscreen `<canvas>` elements. On every `mousemove` and `click`,
`getImageData(x,y,1,1)` samples the pixel under the cursor with `alpha > 20` threshold.
This gives pixel-perfect clickable frame shapes — **do not replace with CSS bounding boxes**.

---

## Modal System (MuseumScene.tsx)

```
z:1000  backdrop  rgba(0,0,0,0.22) + blur(8px), click-to-close
z:1001  modal panel  top:5vh bottom:5vh left:17.5vw right:17.5vw
z:1003  RoomNavigation (prev/next)
```

- Modal uses `AnimatePresence mode="wait"` with `key={currentRoom}` — ensures exit animation
  completes before new room enters.
- Close button: `<X size={44}>` from lucide-react, top-right, color `rgba(74,74,70,0.28)`.
- Scrollable inner: `<div className="h-full overflow-y-auto room-scroll">`.

---

## Room Component Conventions

Each room is a self-contained React component in `src/components/Rooms/`.

**Layout pattern:**
```tsx
<div className="h-full overflow-y-auto room-scroll" style={{ background: "#F9EDED" }}>
  <section style={{ padding: "80px 80px 64px" }}>
    {/* content */}
  </section>
</div>
```

**Typography:**
- `var(--font-italiana)` (`IT` constant) — primary editorial font in all rooms
- `var(--font-raleway)` — UI labels, EXPLORE text
- `var(--font-cormorant)` — exhibit numbers, decorative serif

**Standard font sizes (Italiana):**
- Section title: `48px`
- Sub-label: `13–14px`, `letterSpacing: "0.14em"`, uppercase
- Body copy: `11–11.5px`, `lineHeight: 1.85`
- Number/accent: `64px`, `lineHeight: 0.9`

**Lightbox pattern (reuse across rooms):**
```tsx
const [lightbox, setLightbox] = useState<string | null>(null);
// On image: onClick={() => setLightbox(src)}  cursor: "zoom-in"
// AnimatePresence → motion.div fixed inset-0 z-[500] rgba(0,0,0,0.9)
```

---

## Design System

### Colors (globals.css CSS vars)

| Var | Hex | Use |
|---|---|---|
| `--museum-gold` | `#b8a87a` | EXPLORE label, gold accents |
| `--museum-cream` | `#f8f5f0` | room overlay fallback |
| `--museum-dark` | `#4a4a46` | text, X button |
| `--museum-mid` | `#8d8677` | scrollbar, captions |
| Background | `#2e2e2b` | html/body, scene bg |
| THAMA room bg | `#F9EDED` | warm blush |

### Easing

```ts
const EASE = [0.4, 0, 0.2, 1]  // used for modal open/close
```

Framer Motion durations: modal `0.6s`, hover feedback `600ms ease-in-out`.

---

## Assets

All assets are in `assets/` at project root, served via `public/assets` Windows junction symlink.
Always reference as `/assets/...` in `src`.

```
public/assets → assets/ (Windows junction)

assets/
  Layer3_Background.png     ← parallax bg (1920×1080)
  Layer2_Building.png       ← parallax building
  Layer1_Foreground.png     ← parallax fg
  Layer0_frames/
    FRAME 1.png … FRAME 5.png  ← transparent-bg frame PNGs (1920×1080)
  thama/
    THAMA VIDEO (1).mp4       ← horizontal 919:517
    THAMA VIDEO (2).mp4       ← vertical 9:16
    THAMA Atmosphere (1–6).png
    icon thama (1–5).png      ← process icons (step 2 uses 2.1/2.2/2.3)
    info (1–3).jpg            ← final spread
  pdm/
    shoot (1–34).jpg/png
    layout (1–53).jpg/png
    General (1–47).jpg/png
  kcera/
    CPR (1–8).jpg/PNG         ← Jorakay sub-gallery
    LOGO (1–7).jpg/png        ← KCERA logos
    EP, IMG, Porbann images
    *.mp4 videos
  personal/
    (1–7)                     ← Secret room content
```

---

## Adding a New Room

1. Add a `RoomConfig` entry to `ROOMS[]` in `MuseumContext.tsx` with a new frame PNG path.
2. Add the `RoomId` union type to `src/types/index.ts`.
3. Create `src/components/Rooms/MyRoom.tsx` — follow the layout/font conventions above.
4. Add a `case "myroom": return <MyRoom />;` in `MuseumScene.tsx` `RoomContent` switch.
5. Add to `ROOM_ORDER` in `MuseumContext.tsx` if it should appear in prev/next navigation.

---

## Known Patterns / Gotchas

- **No `Math.random()` at render** — causes hydration mismatch. Use hardcoded arrays (see `FIREFLY_DEFS` in `FrameLayer.tsx`).
- **Inline styles preferred** inside Room components — avoids Tailwind purge issues for dynamic values.
- **`willReadFrequently: true`** must be passed to canvas `getContext("2d")` to suppress GPU readback warnings.
- **`object-cover` + `fill`** is the standard for all `next/image` usage — never set explicit `width`/`height` unless an aspect-ratio wrapper is already provided.
- **`room-scroll`** class must be on the scrollable inner div — provides the 3px styled scrollbar.
- The `CustomCursor` component exists but the project uses the **system cursor** (`body { cursor: auto }`). Hover state sets `cursor: pointer` imperatively via `document.body.style.cursor`.
- Modal panel dimensions (`17.5vw` left/right, `5vh` top/bottom) are intentional — do not widen.

---

## What's Complete

- [x] Landing → Building → Room phase flow
- [x] Parallax 3-layer mouse tracking (LERP 0.05, 60fps RAF)
- [x] Alpha-channel pixel hit-test for frame clicks
- [x] Frame hover: scale + warm glow + glass reflection sweep + fireflies + EXPLORE label
- [x] Modal system: backdrop blur + animated panel + X close + scroll
- [x] Room navigation (prev/next, circular)
- [x] ThamaBrand — §1 videos, §2 process cards, §3 result grid, §4 image spread, lightbox
- [x] KCERA — filtered gallery (jorakay / kcera / porbann tabs)
- [x] PDMBrands, CuratorsNote, SecretRoom components
- [x] FilmGrain, ParticleSystem, LandingTitle atmosphere

## Potential Next Steps

- [ ] CuratorsNote / SecretRoom — content fill (assets/personal/ 1–7)
- [ ] Mobile/tablet responsiveness (currently desktop-only experience)
- [ ] Keyboard navigation (Esc to close room, ← → for prev/next)
- [ ] OG image for social sharing
- [ ] Deploy (Vercel recommended — fix Windows symlink → copy assets to `public/assets/` directly)
