/* Content + media registry for InkHot Tattoos  */

const px = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800`;

export const IMG = {
  heroMachine: px(19143224),
  studioDim: px(31376109),
  artistFocus: px(32465386),
  artistInk: px(35172630),
  armDark: px(19491555),
  glovedHand: px(7005661),
  workArm: px(7147786),
  workGloves: px(7147781),
  floral: px(9356536),
  backPiece: px(7005787),
  roseFace: px(29004935),
  bwArm: px(20531514),
  handsDraw: px(18875614),
  closeup: px(11364054),
  sun: px(12509430),
  torso: px(32207719),
  piercePortrait: px(30579162),
  pierceLow: px(30579165),
  ear: px(15799256),
  earSoft: px(7803534),
  pierceShort: px(30579150),
  hoodieNeck: px(11540353),
  hoodieNight: px(16168515),
  hoodieWoman: px(29996245),
  hoodieWhite: px(29996214),
  hoodieUrban: px(32430590),
};

export type ServiceRow = {
  index: string;
  title: string;
  blurb: string;
  meta: string;
  image: string;
};

export const SERVICES: ServiceRow[] = [
  {
    index: "01",
    title: "Custom Tattoos",
    blurb: "One-of-one pieces drawn from your story, never repeated.",
    meta: "From ₹700 / sq in",
    image: IMG.backPiece,
  },
  {
    index: "02",
    title: "Fine Line & Micro",
    blurb: "Single-needle precision. Delicate, deliberate, permanent.",
    meta: "From ₹1,500",
    image: IMG.roseFace,
  },
  {
    index: "03",
    title: "Blackwork & Ornamental",
    blurb: "Heavy saturation, geometry and ritual pattern work.",
    meta: "From ₹800 / sq in",
    image: IMG.torso,
  },
  {
    index: "04",
    title: "Piercing & Curation",
    blurb: "Safe, stylish piercing with implant-grade jewelry only.",
    meta: "From ₹500 · walk-in",
    image: IMG.ear,
  },
  {
    index: "05",
    title: "Cover-Ups & Reworks",
    blurb: "Old ink reborn. Consultation-first transformations.",
    meta: "Consult free",
    image: IMG.bwArm,
  },
  {
    index: "06",
    title: "Get Inked, Pay Later",
    blurb: "Flexible EMI plans so budget never limits the vision.",
    meta: "0% plans available",
    image: IMG.glovedHand,
  },
];

export type Artist = {
  name: string;
  role: string;
  handle: string;
  years: string;
  image: string;
};

export const ARTISTS: Artist[] = [
  {
    name: "Arjun Rao",
    role: "Blackwork / Ornamental",
    handle: "@arjun.inkhot",
    years: "11 yrs",
    image: IMG.studioDim,
  },
  {
    name: "Meera Nair",
    role: "Fine Line / Botanical",
    handle: "@meera.needle",
    years: "8 yrs",
    image: IMG.artistFocus,
  },
  {
    name: "Sana Kapoor",
    role: "Piercing / Curation",
    handle: "@sana.pierce",
    years: "9 yrs",
    image: IMG.piercePortrait,
  },
  {
    name: "Karthik Menon",
    role: "Realism / Cover-Ups",
    handle: "@karthik.rework",
    years: "13 yrs",
    image: IMG.artistInk,
  },
];

export type GalleryItem = {
  src: string;
  title: string;
  category: "Blackwork" | "Fine Line" | "Process" | "Piercing";
  tall?: boolean;
};

export const GALLERY: GalleryItem[] = [
  { src: IMG.torso, title: "Torso study, Arjun", category: "Blackwork", tall: true },
  { src: IMG.floral, title: "Botanical sleeve, Meera", category: "Fine Line" },
  { src: IMG.workArm, title: "Session 04 - shading", category: "Process" },
  { src: IMG.ear, title: "Curated ear, Sana", category: "Piercing", tall: true },
  { src: IMG.bwArm, title: "Rework, Karthik", category: "Blackwork" },
  { src: IMG.roseFace, title: "Micro portrait, Meera", category: "Fine Line", tall: true },
  { src: IMG.handsDraw, title: "Stencil transfer", category: "Process" },
  { src: IMG.pierceShort, title: "Helix stack, Sana", category: "Piercing" },
  { src: IMG.sun, title: "Solar sigil, Arjun", category: "Blackwork" },
  { src: IMG.closeup, title: "Needle pass 02", category: "Process" },
  { src: IMG.pierceLow, title: "Studio portrait", category: "Piercing", tall: true },
  { src: IMG.armDark, title: "Healed blackwork", category: "Blackwork" },
];

export const TESTIMONIALS = [
  {
    quote:
      "Chennai's best, hands down. Arjun turned a vague feeling into the piece I've wanted for a decade.",
    name: "Karthik S.",
    piece: "Ornamental backpiece",
  },
  {
    quote:
      "Spotless studio, sealed needles opened in front of me, and Meera's line work is unreal. Felt safe the whole time.",
    name: "Divya R.",
    piece: "Fine line forearm",
  },
  {
    quote:
      "Sana re-curated my ears with so much patience. Implant-grade jewelry only, zero pressure, perfect symmetry.",
    name: "Aishwarya T.",
    piece: "Piercing curation",
  },
  {
    quote:
      "The Pay Later plan made my dream sleeve happen. Karthik's cover-up is now the tattoo everyone asks about.",
    name: "Rohit B.",
    piece: "Cover-up rework",
  },
];

export const STATS = [
  { value: 10, suffix: "+", label: "Years inking Chennai" },
  { value: 5000, suffix: "+", label: "Pieces healed" },
  { value: 5, suffix: ".0", label: "Google rating" },
  { value: 100, suffix: "%", label: "Custom, never repeated" },
];

export const MARQUEE_WORDS = [
  "Body Art",
  "Piercing",
  "Custom Tattoos",
  "Blackwork",
  "Fine Line",
  "Cover-Ups",
  "Pay Later",
];
