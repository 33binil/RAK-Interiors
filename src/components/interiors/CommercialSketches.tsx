import React from "react";

/*
  Minimal gold line elevations for the commercial page, used where we do not
  yet have project photography. Paths marked "f" render as faint lines.
*/

type Sketch = { d: string; f?: boolean }[];

function LineSketch({ paths, viewBox = "0 0 400 300" }: { paths: Sketch; viewBox?: string }) {
  return (
    <svg className="ic-sketch-svg" viewBox={viewBox} fill="none" aria-hidden="true" focusable="false">
      {paths.map((p, i) => (
        <path key={i} d={p.d} className={p.f ? "is-faint" : undefined} />
      ))}
    </svg>
  );
}

const FLOOR = { d: "M20 260H380" };
const pendant = (x: number, drop: number) => [
  { d: `M${x} 20V${drop}` },
  { d: `M${x - 16} ${drop + 16}c0-10 7-16 16-16s16 6 16 16z` },
];
const plant = (x: number) => [
  { d: `M${x - 12} 260l-4-28h32l-4 28z` },
  { d: `M${x} 232c-3-18-12-28-22-36M${x} 232c2-20 11-32 21-38M${x} 232V188` },
];

const SKETCHES: Record<string, Sketch> = {
  "office-interiors": [
    FLOOR,
    { d: "M230 40h130v150H230z" },
    { d: "M295 40v150M230 115h130", f: true },
    ...pendant(135, 78),
    { d: "M60 190h150v10H60z" },
    { d: "M72 200v60M198 200v60" },
    { d: "M110 148h50v34h-50zM135 182v8", f: true },
    { d: "M220 222h40M256 222v-48M224 222v38M256 222v38" },
    ...plant(330),
  ],
  "retail-interiors": [
    FLOOR,
    { d: "M40 40h150v220H40z" },
    { d: "M40 95h150M40 150h150M40 205h150", f: true },
    { d: "M55 95V73h24v22M95 95V81h30v14M60 150v-16h40v16M140 150v-26h20v26M110 205v-24h28v24" },
    { d: "M220 70h140M230 70v190M350 70v190" },
    { d: "M250 70l-12 14h24zM285 70l-12 14h24zM320 70l-12 14h24z", f: true },
    { d: "M240 84v60h20V84M275 84v70h20V84M310 84v55h20V84" },
  ],
  "restaurant-interiors": [
    FLOOR,
    ...pendant(100, 80),
    ...pendant(300, 80),
    { d: "M60 190h80M100 190v70M80 260h40" },
    { d: "M260 190h80M300 190v70M280 260h40" },
    { d: "M95 190v-12h10v12M295 190v-12h10v12", f: true },
    { d: "M30 225h25M30 225v-40M30 225v35M55 225v35" },
    { d: "M170 225h-25M170 225v-40M170 225v35M145 225v35" },
    { d: "M230 225h25M230 225v-40M230 225v35M255 225v35" },
    { d: "M370 225h-25M370 225v-40M370 225v35M345 225v35" },
  ],
  "hotel-interiors": [
    FLOOR,
    { d: "M160 50h80v50h-80z", f: true },
    { d: "M100 120h200v70H100z" },
    { d: "M150 120v70M200 120v70M250 120v70", f: true },
    { d: "M90 190h220v40H90z" },
    { d: "M120 190c0-16 60-16 60 0zM220 190c0-16 60-16 60 0z", f: true },
    { d: "M100 230v30M300 230v30" },
    { d: "M40 200h40v60H40zM320 200h40v60h-40z" },
    { d: "M60 200v-34M48 166h24l-6-22H54zM340 200v-34M328 166h24l-6-22h-12z" },
  ],
  "salon-beauty-interiors": [
    FLOOR,
    { d: "M150 210V95a50 50 0 0 1 100 0v115" },
    { d: "M162 210V97a38 38 0 0 1 76 0v113", f: true },
    { d: "M115 210h170M115 218h170" },
    { d: "M200 260v-18M184 260h32" },
    { d: "M172 232h56v10h-56zM178 232v-44h44v44" },
    { d: "M128 210v-14h14v14M262 210v-20h10v20", f: true },
    ...plant(340),
  ],
  "corporate-interiors": [
    FLOOR,
    { d: "M130 40h140v80H130z" },
    { d: "M140 50h120v60H140z", f: true },
    { d: "M110 30h180M130 20v10M270 20v10", f: true },
    { d: "M90 200v-36a6 6 0 0 1 6-6h28a6 6 0 0 1 6 6v36M150 200v-36a6 6 0 0 1 6-6h28a6 6 0 0 1 6 6v36M210 200v-36a6 6 0 0 1 6-6h28a6 6 0 0 1 6 6v36M270 200v-36a6 6 0 0 1 6-6h28a6 6 0 0 1 6 6v36" },
    { d: "M60 200h280M60 210h280" },
    { d: "M80 210v50M320 210v50" },
  ],
};

/* Reception and lobby elevation for the hero */
const HERO_SKETCH: Sketch = [
  { d: "M0 455H600" },
  { d: "M40 30H560", f: true },
  { d: "M70 30v425M530 30v425", f: true },
  { d: "M180 110h240v170H180z", f: true },
  { d: "M255 180h90v24h-90z" },
  ...[220, 300, 380].flatMap((x, i) => [
    { d: `M${x} 30V${i === 1 ? 92 : 72}` },
    {
      d: `M${x - 18} ${i === 1 ? 110 : 90}c0-11 8-18 18-18s18 7 18 18z`,
    },
  ]),
  { d: "M130 330h340" },
  { d: "M140 330v125h320V330" },
  { d: "M140 360h320", f: true },
  { d: "M104 455l-5-34h36l-5 34zM117 421c-4-22-14-34-26-44M117 421c2-24 13-38 25-46M117 421v-52" },
  { d: "M496 455l-5-34h36l-5 34zM509 421c-4-22-14-34-26-44M509 421c2-24 13-38 25-46M509 421v-52" },
];

export function CommercialTypeSketch({ slug }: { slug: string }) {
  const paths = SKETCHES[slug];
  if (!paths) return null;
  return <LineSketch paths={paths} />;
}

export function CommercialHeroSketch() {
  return <LineSketch paths={HERO_SKETCH} viewBox="0 0 600 500" />;
}

export const COMMERCIAL_SKETCH_SLUGS = Object.keys(SKETCHES);
