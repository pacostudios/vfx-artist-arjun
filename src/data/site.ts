/**
 * All site content lives here. Edit this file to update the portfolio.
 *
 * Images: drop files into /public/work/... and set the `src` fields below.
 * Any image left as `undefined` renders as a labelled placeholder frame.
 */

export type Media = {
  /** Path under /public, e.g. "/work/hanuman/final.jpg". Leave undefined for a placeholder. */
  src?: string;
  alt: string;
};

export type Pass = {
  name: string;
  /** Short render-setting style label, e.g. "KEY · 5600K". */
  label: string;
  /** Placeholder tint used until a real pass image is added. */
  tint: string;
  /** Where the placeholder light comes from (CSS background-position). */
  from: string;
  image?: string;
};

export type Project = {
  slug: string;
  title: string;
  year: string;
  studio: string;
  role: string;
  software: string[];
  summary: string;
  /** First-person write-up. One string per paragraph. */
  story: string[];
  cover: Media;
  /** Optional hover-preview / hero video (mp4 under /public). */
  previewVideo?: string;
  beforeAfter?: { before: Media; after: Media; beforeLabel: string; afterLabel: string };
  passes?: Pass[];
  gallery: Media[];
};

export const profile = {
  name: "Arjun JS",
  role: "Lighting Artist",
  location: "India",
  email: "arjunjs3557@gmail.com",
  linkedin: "https://linkedin.com/in/arjun-js",
  artstation: "https://artstation.com/arjooon",
  cv: "/Arjun_JS_Lighting Artist_CV.pdf",
  portrait: { src: undefined, alt: "Portrait of Arjun JS" } as Media,
  // TODO: confirm with Arjun — headline on the About section.
  tagline: "I shape light so the story reads before anyone notices how.",
  intro:
    "Lighting artist with 5+ years across animated series and features, from cloth and hair sims to final light in Houdini, Unreal, Maya and Blender.",
  // TODO: replace with a short bio in Arjun's own voice.
  bio: [
    "I started in tech anim and CFX at Zebu Animation Studios, fixing intersections, wrangling cloth and hair sims and getting shots clean enough for lighting to pick up.",
    "Being that close to the lighting handoff for four years pulled me across it. Today I light shots at ZEBU Fx, optimising FX and light render passes for a VFX feature.",
  ],
};

/**
 * Demo reel. Fill in ONE of these:
 *  - youtubeId: the id from youtube.com/watch?v=<id>
 *  - vimeoId:   the number from vimeo.com/<id>
 * `loop` is an optional short muted mp4 (in /public) used as the hero background.
 */
export const reel: { youtubeId?: string; vimeoId?: string; loop?: string; poster?: string } = {
  youtubeId: undefined,
  vimeoId: undefined,
  loop: undefined,
  poster: undefined,
};

export const tools = ["Houdini", "Unreal Engine", "Maya", "Blender", "Nuke", "Substance Painter"];

export const skills = [
  "Shot lighting",
  "Render pass optimisation",
  "Real-time rendering",
  "Hair & cloth simulation",
  "Nuke compositing",
  "Modeling & texturing",
];

export const path = [
  {
    when: "Aug 2026 — Now",
    where: "ZEBU Fx",
    what: "Lighting Artist",
    note: "Shot lighting for a VFX film; optimising FX and light render passes.",
  },
  {
    when: "2022 — Jul 2026",
    where: "Zebu Animation Studios",
    what: "Tech Anim · CFX Artist",
    note: "Character FX, shot finaling and technical art; Unreal shot builds and lighting-ready handoffs.",
  },
  {
    when: "Education",
    where: "Vismayasmax Animations",
    what: "Bachelor's in Animation & VFX",
    note: "",
  },
];

export const filmography = [
  { year: "2026", title: "Legend of Hanuman", role: "Unreal light shot build · Tech Anim · CFX · Asset optimisation" },
  { year: "2026", title: "Legend of Karna", role: "Shot finaling · Asset optimisation · Tech Anim" },
  { year: "2025", title: "Santhu Baba", role: "Blender shot light build · Tech Anim" },
  { year: "2025", title: "Wonderful Adventures of Suppandi", role: "Blender shot light build · Assets · Tech Anim" },
  { year: "2024", title: "LEGO Piece by Piece", role: "CFX · Assets · Unreal shot build · Tech Anim" },
  { year: "2023", title: "LEGO DREAMZZZ — Seasons 1 & 2", role: "CFX · Finaling · Tech Anim" },
  { year: "2023", title: "LEGO Disney Princess: The Castle Quest", role: "CFX · Tech Anim" },
];

const defaultPasses: Pass[] = [
  { name: "Key", label: "KEY · 5600K", tint: "255,214,170", from: "20% 15%" },
  { name: "Fill", label: "FILL · 0.25", tint: "0,180,216", from: "90% 60%" },
  { name: "Rim", label: "RIM · +1.5EV", tint: "190,240,255", from: "70% 0%" },
  { name: "FX", label: "FX · VOLUME", tint: "120,90,255", from: "40% 100%" },
];

/**
 * Selected work. These are drafts built from the CV credits; check with each
 * studio what can be shown publicly (NDA) and swap in real frames.
 */
export const projects: Project[] = [
  {
    slug: "legend-of-hanuman",
    title: "Legend of Hanuman",
    year: "2026",
    studio: "Zebu Animation Studios",
    role: "Unreal light shot build",
    software: ["Unreal Engine", "Maya"],
    summary: "Building lit shots in Unreal Engine for an animated series.",
    story: [
      "TODO: a few lines on the shots, the look the show needed, and what Arjun did in Unreal to get there.",
    ],
    cover: { alt: "Legend of Hanuman — final lit frame" },
    beforeAfter: {
      before: { alt: "Unlit shot" },
      after: { alt: "Final lit shot" },
      beforeLabel: "Shot build",
      afterLabel: "Final light",
    },
    passes: defaultPasses,
    gallery: [{ alt: "Frame 01" }, { alt: "Frame 02" }, { alt: "Frame 03" }],
  },
  {
    slug: "santhu-baba",
    title: "Santhu Baba",
    year: "2025",
    studio: "Zebu Animation Studios",
    role: "Blender shot light build",
    software: ["Blender"],
    summary: "Shot assembly and light builds in Blender.",
    story: ["TODO: write-up for Santhu Baba."],
    cover: { alt: "Santhu Baba — final lit frame" },
    beforeAfter: {
      before: { alt: "Clay render" },
      after: { alt: "Final lit render" },
      beforeLabel: "Clay",
      afterLabel: "Lit",
    },
    passes: defaultPasses,
    gallery: [{ alt: "Frame 01" }, { alt: "Frame 02" }],
  },
  {
    slug: "suppandi",
    title: "Wonderful Adventures of Suppandi",
    year: "2025",
    studio: "Zebu Animation Studios",
    role: "Blender shot light build · Assets",
    software: ["Blender"],
    summary: "Light builds and asset work for an animated series.",
    story: ["TODO: write-up for Suppandi."],
    cover: { alt: "Suppandi — final lit frame" },
    passes: defaultPasses,
    gallery: [{ alt: "Frame 01" }, { alt: "Frame 02" }],
  },
  {
    slug: "lego-piece-by-piece",
    title: "LEGO Piece by Piece",
    year: "2024",
    studio: "Zebu Animation Studios",
    role: "CFX · Unreal shot build",
    software: ["Maya", "Unreal Engine"],
    summary: "Layered cloth simulation and Unreal shot builds for a feature.",
    story: [
      "Collision-driven layered cloth sims, kept stable across shots and cameras, then cached and integrated into Unreal Engine.",
    ],
    cover: { alt: "LEGO Piece by Piece — frame" },
    beforeAfter: {
      before: { alt: "Animation, no sim" },
      after: { alt: "Final with cloth sim" },
      beforeLabel: "Anim",
      afterLabel: "CFX",
    },
    gallery: [{ alt: "Frame 01" }, { alt: "Frame 02" }],
  },
];
