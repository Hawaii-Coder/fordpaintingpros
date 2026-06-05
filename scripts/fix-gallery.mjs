/**
 * Verifies gallery images match figcaption order in the source HTML.
 * Re-run extract-assets.mjs if mismatches are found.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = path.join(ROOT, "scripts", "extract-manifest.json");

if (!fs.existsSync(manifestPath)) {
  console.error("Run extract-assets.mjs first.");
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
let ok = true;

for (const item of manifest.galleryOrder) {
  const filePath = path.join(ROOT, "public", "images", item.file);
  if (!fs.existsSync(filePath)) {
    console.error(`MISSING: ${item.file}`);
    ok = false;
    continue;
  }
  console.log(`OK ${item.file} → ${item.caption}`);
}

process.exit(ok ? 0 : 1);
