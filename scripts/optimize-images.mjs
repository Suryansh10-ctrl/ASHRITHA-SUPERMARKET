import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const RAW_DIR = path.resolve("scripts/raw-images");
const OUT_DIR = path.resolve("public/images");
const WIDTHS = [480, 640, 960, 1280, 1600];

const IMAGE_MAP = [
  { name: "hero-produce", source: "u-crates2.jpg" },
  { name: "brand-intro", source: "u-bask1.jpg" },
  { name: "departments-hero", source: "u-tote1.jpg" },
  { name: "dept-produce", source: "u-bask3.jpg" },
  { name: "dept-rice-pulses", source: "u-bowl2.jpg" },
  { name: "dept-dairy", source: "u-dairy2.jpg" },
  { name: "dept-cooking-essentials", source: "u-oil1.jpg" },
  { name: "dept-snacks", source: "u-nuts1.jpg" },
  { name: "dept-home-care", source: "u-brush1.jpg" },
  { name: "experience-aisle", source: "u-prod1.jpg" },
  { name: "experience-freshness", source: "u-herbs1.jpg" },
  { name: "experience-care", source: "u-tomatobag.jpg" },
  { name: "stores-hero", source: "u-sarah.jpg" },
  { name: "dish-tomato-pappu", source: "u-soup1.jpg" },
  { name: "dish-lemon-rice", source: "u-pulao1.jpg" },
  { name: "dish-vegetable-upma", source: "u-bowl1.jpg" },
];

fs.mkdirSync(OUT_DIR, { recursive: true });

let totalBytes = 0;

for (const item of IMAGE_MAP) {
  const inputPath = path.join(RAW_DIR, item.source);
  if (!fs.existsSync(inputPath)) {
    throw new Error(`Missing raw image: ${inputPath}`);
  }

  for (const width of WIDTHS) {
    const outPath = path.join(OUT_DIR, `${item.name}-${width}w.webp`);
    const info = await sharp(inputPath)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 82, effort: 4 })
      .toFile(outPath);
    totalBytes += info.size;
  }

  // Also check file creation for base reference visibility if needed.
  console.log(`Generated ${item.name} (${WIDTHS.length} widths) from ${item.source}`);
}

console.log(`Done! Total WebP output: ${(totalBytes / (1024 * 1024)).toFixed(2)} MB`);
