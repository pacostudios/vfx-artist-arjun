/**
 * All site content lives here. Edit this file to update the portfolio.
 *
 * Images: drop files into /public/work/... and set the `src` fields below.
 * Any image left as `undefined` renders as a labelled placeholder frame.
 */

export type Media = {
  /** CSS object-position used when the image is cropped. */
  position?: string;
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
  portrait: { src: "/profile_v1.webp", alt: "Portrait of Arjun JS", position: "50% 25%" } as Media,
  // TODO: confirm with Arjun — headline on the About section.
  tagline: "I shape light so the story reads before anyone notices how.",
  intro:
    "Production-focused 3D Artist (5+ years) specializing in lighting, asset creation, cfx, and tech anim  for animated series and features, with expertise in Maya, Houdini, Unreal Engine, and cross-department handoffs.",
  // TODO: replace with a short bio in Arjun's own voice.
  bio: [
    "I started in Tech Anim and CFX, fixing intersections, wrangling cloth and hair simulations, and preparing shots for a seamless lighting handoff.",
    "Working closely with lighting teams over four years gradually pulled me into the department. Today, I work as a VFX Lighting Artist, optimising FX and lighting render passes for a feature film.",
  ],
};

/**
 * Demo reel. Fill in ONE of these:
 *  - youtubeId: the id from youtube.com/watch?v=<id>
 *  - vimeoId:   the number from vimeo.com/<id>
 * `loop` is an optional short muted mp4 (in /public) used as the hero background.
 */
export const reel: { youtubeId?: string; vimeoId?: string; channel?: string; loop?: string; poster?: string } = {
  youtubeId: "ANR5HfOLPhg",
  // where the player's "More videos" spot leads
  channel: "https://www.youtube.com/@arjoon-cgi/videos",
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

// Kept for the light-rig viewer; re-enable `passes: defaultPasses` on a project once real pass renders exist.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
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
    slug: "legend-of-karna",
    title: "Legend of Karna",
    year: "2026",
    studio: "Zebu Animation Studios",
    role: "Shot finaling · Asset optimisation",
    software: ["Unreal Engine", "Maya"], // TODO: confirm software
    summary: "Finishing shots and keeping heavy assets lean for an animated mythological series.",
    story: [
      "On Legend of Karna I worked at the end of the shot pipeline, taking shots from animation through finaling so they were clean, consistent and ready for lighting and render. That meant fixing interpenetrations, tidying deformations and contact points, and making sure every shot held up frame by frame before it moved downstream.",
      "Alongside finaling I optimised production assets: reducing geometry and texture weight, cleaning up rigs and scene data, and keeping environments and characters light enough to stay responsive in Unreal Engine without losing the detail the show's look depends on.",
      "The goal on both fronts was the same: hand over shots and assets that the next department could pick up and trust, so lighting time went into the image rather than into fixing problems.",
    ],
    cover: { src: "/karna.webp", alt: "Legend of Karna — final frame" },
    gallery: [],
  },
  {
    slug: "legend-of-hanuman",
    title: "Legend of Hanuman",
    year: "2026",
    studio: "Zebu Animation Studios",
    role: "Unreal light shot build",
    software: ["Unreal Engine", "Maya"],
    summary: "Assembling and lighting shots in Unreal Engine for an animated mythological series.",
    story: [
      "On Legend of Hanuman I built and lit shots in Unreal Engine, bringing together animation, cameras, characters and environments into scenes that were ready for final light and render. Each shot had to match the sequence it sat in, so I worked from the lighting keys and kept mood, direction and colour consistent from one camera to the next.",
      "The show's look leans on strong, dramatic light, so a lot of the work was shaping key and rim light around the characters, balancing atmosphere and volumetrics in large environments, and making sure faces and silhouettes read clearly in every shot.",
      "I also supported the shots technically, with tech anim, CFX and asset optimisation, so scenes stayed stable and responsive in Unreal and could move through the pipeline without surprises at render time.",
    ],
    cover: { src: "/hanuman.webp", alt: "Legend of Hanuman — final lit frame" },
    // Hidden until real frames are available:
    // beforeAfter: {
    //   before: { alt: "Unlit shot" },
    //   after: { alt: "Final lit shot" },
    //   beforeLabel: "Shot build",
    //   afterLabel: "Final light",
    // },
    // passes: defaultPasses,
    gallery: [],
  },
  {
    slug: "wingstar",
    title: "WINGSTAR — Animated Concept",
    year: "2025",
    studio: "TBC", // TODO: studio
    role: "CFX · Cloth sim · Hair sim",
    software: [], // TODO: software used
    summary: "Cloth and hair simulation that brings the characters of an animated concept to life.",
    story: [
      "On WINGSTAR I handled character FX: the cloth and hair that move with the characters and make the animation feel physical. The aim was secondary motion that follows the performance naturally, with weight and drag that suit each costume and hairstyle.",
      "For cloth, that meant setting up garments to collide cleanly with the body and with each other, tuning stiffness and damping so fabric settled believably, and keeping the sims stable through fast action and extreme poses. For hair, I balanced movement against control, so it reacted to motion and wind but never distracted from the characters' faces.",
      "Every sim was cached and checked shot by shot before handoff, so lighting and render picked up clean, consistent results with no popping or intersections.",
    ],
    cover: { src: "/wingstar.webp", alt: "WINGSTAR — frame" },
    gallery: [],
  },
  {
    slug: "santhu-baba",
    title: "Santhu Baba",
    year: "2025",
    studio: "Zebu Animation Studios",
    role: "Blender shot light build",
    software: ["Blender"],
    summary: "Building and lighting shots in Blender for an animated series.",
    story: [
      "On Santhu Baba I assembled and lit shots in Blender, pulling together animation, cameras, characters and sets into scenes ready for render. I worked from the sequence's lighting keys so each shot matched its neighbours in mood, direction and colour, and the look held together across the episode.",
      "Most of the craft was in keeping the characters readable: shaping key and fill so expressions and silhouettes stayed clear, using rim light to separate them from the background, and balancing the environment so it supported the moment without competing for attention.",
      "I also handled tech anim on the show, fixing shot-level issues before lighting so scenes stayed clean and renders went through without surprises.",
    ],
    cover: { src: "/santhu.webp", alt: "Santhu Baba — final lit frame" },
    // Hidden until real frames are available:
    // beforeAfter: {
    //   before: { alt: "Clay render" },
    //   after: { alt: "Final lit render" },
    //   beforeLabel: "Clay",
    //   afterLabel: "Lit",
    // },
    // passes: defaultPasses,
    gallery: [],
  },
  {
    slug: "big-dawgs-lego",
    title: "Hanumankind x Kalmi - Big Dawgs in Lego",
    year: "2025",
    studio: "TBC", // TODO: studio
    role: "Tech Anim · Shot finaling",
    software: [], // TODO: software used
    summary: "Tech anim and shot finaling for a LEGO-style music video for Def Jam India.",
    story: [
      "Big Dawgs in LEGO rebuilt the Hanumankind x Kalmi track as a LEGO-style animated music video for Def Jam India. Music videos live or die on rhythm, so every shot had to hit the beat cleanly and carry the energy of the track.",
      "I worked on tech anim and shot finaling: fixing intersections and deformation problems, tightening contacts and making sure characters held together through fast, high-energy animation, all while respecting the stepped, brick-built feel of the LEGO style.",
      "Finaling meant checking each shot frame by frame and handing over clean, render-ready scenes, so the video could move quickly from animation to final picture on a short music-video schedule.",
    ],
    cover: { src: "/bigdawgs.webp", alt: "Big Dawgs in LEGO — frame" },
    gallery: [],
  },
  {
    slug: "suppandi",
    title: "Wonderful Adventures of Suppandi",
    year: "2025",
    studio: "Zebu Animation Studios",
    role: "Blender shot light build · Assets",
    software: ["Blender"],
    summary: "Lighting shots and building assets in Blender for an animated comedy series.",
    story: [
      "On Wonderful Adventures of Suppandi I built and lit shots in Blender, assembling characters, sets and cameras into scenes ready for render. The show is a comedy, so the lighting had to stay bright, clear and inviting, letting the timing and expressions land without heavy mood getting in the way.",
      "I kept the look consistent across sequences by working from lighting keys, and paid close attention to faces and silhouettes so every gag read instantly, even in busy wide shots.",
      "Alongside lighting I created and prepared assets for the show and handled tech anim fixes before shots reached lighting, so scenes were clean and efficient to render.",
    ],
    cover: { src: "/suppandi.webp", alt: "Suppandi — final lit frame" },
    // Hidden until real frames are available:
    // passes: defaultPasses,
    gallery: [],
  },
  {
    slug: "lego-piece-by-piece",
    title: "LEGO Piece by Piece",
    year: "2024",
    studio: "Zebu Animation Studios",
    role: "CFX · Unreal shot build",
    software: ["Maya", "Unreal Engine"],
    summary: "Layered cloth simulation, assets and Unreal shot builds for an animated feature film.",
    story: [
      "On LEGO Piece by Piece I worked on character FX for a feature told entirely in LEGO. The challenge was cloth that felt real while still belonging to a world of bricks and minifigures, so the fabric had to move with weight and life but keep the clean, graphic shapes of the LEGO style.",
      "I built collision-driven, layered cloth sims, with garments sitting over one another and reacting to the body and to each other, and kept them stable across shots and camera angles. Every sim was cached and checked before it went downstream.",
      "From there I integrated the caches into Unreal Engine and built shots ready for lighting, alongside asset work and tech anim fixes, so each shot arrived complete, consistent and ready to render.",
    ],
    cover: { src: "/pieceBypiece.webp", alt: "LEGO Piece by Piece — frame" },
    // Hidden until real frames are available:
    // beforeAfter: {
    //   before: { alt: "Animation, no sim" },
    //   after: { alt: "Final with cloth sim" },
    //   beforeLabel: "Anim",
    //   afterLabel: "CFX",
    // },
    gallery: [],
  },
  {
    slug: "lego-disney-princess",
    title: "LEGO Disney Princess: The Castle Quest",
    year: "2023",
    studio: "Zebu Animation Studios",
    role: "CFX · Tech Anim",
    software: ["Maya"], // TODO: confirm software
    summary: "Character FX and tech anim for an animated LEGO special.",
    story: [
      "On LEGO Disney Princess: The Castle Quest I worked on character FX, the secondary motion that makes the princesses' costumes and hair feel alive. Flowing gowns, capes and long hair are central to these characters, so they had to move gracefully and with personality.",
      "I set up and ran cloth and hair simulations that followed the animation naturally, collided cleanly with the characters and each other, and stayed stable through action and quick turns, while keeping the clean shapes of the LEGO look.",
      "Alongside CFX I handled tech anim fixes, resolving shot-level issues so every shot reached lighting and render clean and consistent.",
    ],
    cover: { src: "/castlequest.webp", alt: "LEGO Disney Princess: The Castle Quest — frame" },
    gallery: [],
  },
  {
    slug: "lego-dreamzzz",
    title: "LEGO DREAMZZZ — Seasons 1 & 2",
    year: "2023",
    studio: "Zebu Animation Studios",
    role: "CFX · Finaling · Tech Anim",
    software: ["Maya"], // TODO: confirm software
    summary: "Character FX, shot finaling and tech anim across two seasons of an animated series.",
    story: [
      "I worked on LEGO DREAMZZZ across its first two seasons, an episodic series where characters adventure through a world of dreams. Series work means volume: a steady flow of episodes, each with many shots that all have to meet the same standard.",
      "My focus was character FX and finaling, simulating cloth and hair so characters moved naturally, then taking shots through the final pass: fixing intersections, cleaning deformations and making sure every frame held up before it moved on to lighting and render.",
      "Working across two seasons meant keeping results consistent from episode to episode and finding efficient, repeatable setups so quality held steady at series pace.",
    ],
    cover: { src: "/dreams.webp", alt: "LEGO DREAMZZZ — frame" },
    gallery: [],
  },
];

/**
 * Personal projects (from ArtStation): the 4 shown on the home page.
 * Everything else lives on ArtStation, linked from the section's button.
 * Images: save each cover into /public/personal/ and set image.src, e.g. "/personal/robot.webp".
 * url: the project's ArtStation page, e.g. "https://www.artstation.com/artwork/AbC123".
 */
export type PersonalProject = { title: string; url: string; image: Media };

export const artstation = "https://www.artstation.com/arjooon";

export const personalProjects: PersonalProject[] = [
  {
    title: "Environment Lighting | Unreal Engine 5",
    url: "https://www.artstation.com/artwork/XaPqGy",
    image: { src: "/personal/Environment Lighting.webp", alt: "Environment Lighting — Unreal Engine 5" },
  },
  {
    title: "K A T A N A",
    url: "https://www.artstation.com/artwork/VJVxmZ",
    image: { src: "/personal/datana.webp", alt: "K A T A N A" },
  },
  {
    title: "Apex Legends Wattson Heirloom",
    url: "https://www.artstation.com/artwork/QXOeoL",
    image: { src: "/personal/watson.webp", alt: "Apex Legends Wattson Heirloom" },
  },
  {
    title: "Froggy | Houdini Groom",
    url: "https://www.artstation.com/artwork/4NDaQ2",
    image: { src: "/personal/frogy.webp", alt: "Froggy — Houdini groom" },
  },
];
