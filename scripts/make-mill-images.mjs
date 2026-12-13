/**
 * Converts the mill photos in images/Factory-Images/ to web-sized AVIF:
 *   public/images/mill/<name>.avif   1200 px on the long edge
 *
 * Run after adding or replacing a photo:
 *   node scripts/make-mill-images.mjs
 *
 * Add the source file and its output name to PHOTOS below first, then list
 * the photo in src/content/mill.ts.
 */
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const SOURCE_DIR = "images/Factory-Images";
const OUTPUT_DIR = "public/images/mill";

const PHOTOS = {
  "processing-line": "Industrial Coco Coir Processing Facility.png",
  "raw-coir": "Coir Storage Under Tropical Canopy.png",
  "block-presses": "sk-ceylon-block-manufacturing-correct-official-logo.webp",
  "pressed-pallet": "SK-CEYLON-cocopeat-production-exact-logo.webp",
  "blocks-closeup": "sk-ceylon-coir-blocks-closeup-branded.webp",
  "pallets-wrapped": "SK Ceylon Warehouse Pallet Storage.png",
  "pallets-bagged": "SK CEYLON Warehouse Pallet Storage (1).png",
};

await mkdir(OUTPUT_DIR, { recursive: true });

for (const [name, file] of Object.entries(PHOTOS)) {
  const out = await sharp(`${SOURCE_DIR}/${file}`)
    .resize({ width: 1200, height: 1200, fit: "inside", withoutEnlargement: true })
    .avif({ quality: 55 })
    .toFile(`${OUTPUT_DIR}/${name}.avif`);
  console.log(`${name}.avif  ${out.width}×${out.height}  ${Math.round(out.size / 1024)} KB`);
}
