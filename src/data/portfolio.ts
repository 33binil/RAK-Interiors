import fs from "node:fs";
import path from "node:path";

/**
 * Portfolio projects are read straight from /public/images/portfolio.
 * Every sub-folder is one project; every image inside it is part of its gallery.
 * Add a new folder and it shows up on the Portfolio page automatically.
 *
 * Server-only: import this from Server Components (it uses the file system).
 */

export interface PortfolioProject {
  slug: string;
  title: string;
  meta: string;
  cover: string;
  images: string[];
}

const PORTFOLIO_DIR = path.join(process.cwd(), "public", "images", "portfolio");
const IMAGE_EXT = /\.(webp|jpe?g|png|avif)$/i;

/* Projects listed here come first, in this order. The rest follow alphabetically. */
const FEATURED_ORDER = [
  "lakshmanan",
  "RKK_PILLAI",
  "gireesh_chandran",
  "Rajesh_Divya",
  "SANAL_JOY",
  "Anooja_anoop",
  "MIDHUN_MURALI",
  "Dr_Deepak",
];

/* Optional per-project overrides — change titles, meta or the cover image here. */
const OVERRIDES: Record<string, Partial<Pick<PortfolioProject, "title" | "meta">> & { cover?: string }> = {
  lakshmanan: { cover: "img 14.webp" },
  gireesh_chandran: { cover: "NOV_0134.webp" },
  Rajesh_Divya: { cover: "NOV_0086.webp" },
  Dr_Deepak: { title: "Dr. Deepak Residence", cover: "NOV_6395.JPG.webp" },
  SANAL_JOY: { cover: "Artboard 11.webp" },
  Anooja_anoop: { cover: "NOV_6632.webp" },
  MIDHUN_MURALI: { cover: "Artboard 19.webp" },
  AJITH_BHASI: { cover: "Artboard 14.webp" },
  Anugraha: { cover: "DSC05005.webp" },
  Binsuraj: { cover: "NOV_8779.webp" },
  Dhanya_sooraj: { cover: "img 5.webp" },
  Mishak_Ponraj: { cover: "NOV_1912.webp" },
  Neethu: { cover: "NOV_8986.webp" },
  Nithin_saranya: { cover: "NOV_9098.webp" },
  Renjish_Antony: { cover: "NOV_3064.webp" },
  shibin: { cover: "DSC05118.webp" },
  sreenivasan: { cover: "DSC06076.webp" },
  AGI_AGUSTINE: { title: "Agi Agustine Residence" },
};

const toUrl = (folder: string, file: string) =>
  encodeURI(`/images/portfolio/${folder}/${file}`);

const toTitle = (folder: string) =>
  folder
    .split(/[_\s]+/)
    .filter(Boolean)
    // keep short all-caps words (initials like "RKK") as they are
    .map((w) =>
      w.length <= 3 && w === w.toUpperCase()
        ? w
        : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
    )
    .join(" ") + " Residence";

const naturalSort = (a: string, b: string) =>
  a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

function readProjects(): PortfolioProject[] {
  if (!fs.existsSync(PORTFOLIO_DIR)) return [];

  const folders = fs
    .readdirSync(PORTFOLIO_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith("."))
    .map((d) => d.name);

  const rank = (name: string) => {
    const i = FEATURED_ORDER.indexOf(name);
    return i === -1 ? FEATURED_ORDER.length : i;
  };
  folders.sort((a, b) => rank(a) - rank(b) || naturalSort(a, b));

  return folders
    .map((folder) => {
      const files = fs
        .readdirSync(path.join(PORTFOLIO_DIR, folder))
        .filter((f) => IMAGE_EXT.test(f))
        .sort(naturalSort);
      if (files.length === 0) return null;

      const o = OVERRIDES[folder] ?? {};
      const coverFile = o.cover && files.includes(o.cover) ? o.cover : files[0];

      return {
        slug: folder.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title: o.title ?? toTitle(folder),
        meta: o.meta ?? `Residential · Design & Fit-Out · ${files.length} photos`,
        cover: toUrl(folder, coverFile),
        images: files.map((f) => toUrl(folder, f)),
      };
    })
    .filter((p): p is PortfolioProject => p !== null);
}

export const PORTFOLIO = readProjects();
