import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(ROOT, "Ford_Painting_Professionals.html"), "utf8");
const clean = html.replace(/data:image\/[^"']+/g, "[IMG]");

// Dump section class/id structure
const sections = [...clean.matchAll(/<(section|div)[^>]*(?:class|id)="([^"]+)"[^>]*>/g)];
console.log("--- KEY SECTIONS ---");
for (const m of sections) {
  const tag = m[2];
  if (/about|services|gallery|reviews|contact|trust|sectors|properties|parallax|hero|why|topbar/i.test(tag)) {
    console.log(m[1], tag);
  }
}

// Services - split svc-grid
const svcGrid = clean.match(/<div class="svc-grid">([\s\S]*?)<\/div>\s*<\/div>\s*<\/section>/)?.[1];
if (svcGrid) {
  const blocks = [...svcGrid.matchAll(/<div class="svc reveal">([\s\S]*?)<\/div>\s*(?=<div class="svc|$)/g)];
  console.log("\n--- SERVICES (" + blocks.length + ") ---");
  blocks.forEach((b, i) => {
    const h3 = b[1].match(/<h3>([^<]+)<\/h3>/)?.[1];
    const p = b[1].match(/<h3>[^<]+<\/h3><p>([^<]+)<\/p>/)?.[1];
    const items = [...b[1].matchAll(/<li>[\s\S]*?<span>([^<]+)<\/span>/g)].map((m) => m[1]);
    console.log(`${i + 1}. ${h3}`);
    console.log(`   ${p}`);
    console.log(`   items (${items.length}): ${items.slice(0, 4).join("; ")}...`);
  });
}

// Reviews
const revGrid = clean.match(/<div class="rev-grid">([\s\S]*?)<\/div>/)?.[1];
if (revGrid) {
  const blocks = [...revGrid.matchAll(/<div class="rc reveal">([\s\S]*?)<\/div>/g)];
  console.log("\n--- REVIEWS (" + blocks.length + ") ---");
  blocks.forEach((b, i) => {
    const quote = b[1].match(/<p>([^<]+)<\/p>/)?.[1];
    const cite = b[1].match(/<cite>([^<]+)<\/cite>/)?.[1];
    console.log(`${i + 1}. ${cite}: ${quote?.slice(0, 100)}...`);
  });
}

// Sectors - look for sec-card or similar
const sectorsSec = clean.match(/<section class="sectors"[\s\S]*?<\/section>/)?.[0];
if (sectorsSec) {
  const cards = [...sectorsSec.matchAll(/<div class="([^"]+)"[^>]*>[\s\S]*?<h3>([^<]+)<\/h3><p>([^<]+)<\/p>/g)];
  console.log("\n--- SECTORS RAW ---");
  console.log(sectorsSec.slice(0, 2000));
}

// About full text
const aboutSec = clean.match(/<section class="about"[\s\S]*?<\/section>/)?.[0];
if (aboutSec) {
  console.log("\n--- ABOUT SECTION (first 3000) ---");
  console.log(aboutSec.slice(0, 3000));
}

// Parallax
const parallax = clean.match(/<section class="parallax">([\s\S]*?)<\/section>/)?.[1];
console.log("\n--- PARALLAX ---");
console.log(parallax);

// Contact
const contact = clean.match(/<section class="contact"[\s\S]*?<\/section>/)?.[0];
if (contact) {
  console.log("\n--- CONTACT (first 2000) ---");
  console.log(contact.slice(0, 2000));
}

// Topbar
const topbar = clean.match(/<div class="topbar">([\s\S]*?)<\/div>/)?.[1];
console.log("\n--- TOPBAR ---");
console.log(topbar);

// Footer
const footer = clean.match(/<footer>([\s\S]*?)<\/footer>/)?.[1];
console.log("\n--- FOOTER (first 1500) ---");
console.log(footer?.slice(0, 1500));

// Gallery figures with object-position
const gal = clean.match(/<div class="gal-grid">([\s\S]*?)<\/div>/)?.[1];
if (gal) {
  const figs = [...gal.matchAll(/<figure class="g reveal">([\s\S]*?)<\/figure>/g)];
  console.log("\n--- GALLERY FIGURES (" + figs.length + ") ---");
  figs.forEach((f, i) => {
    const cap = f[1].match(/<figcaption>([^<]+)<\/figcaption>/)?.[1];
    const style = f[1].match(/<img[^>]*style="([^"]*)"/)?.[1];
    console.log(`${i + 1}. ${cap} | style: ${style || "none"}`);
  });
}

// Properties
const propSec = clean.match(/<section class="properties"[\s\S]*?<\/section>/)?.[0];
if (propSec) {
  const figs = [...propSec.matchAll(/<figure class="prop reveal"[\s\S]*?<figcaption>([^<]+)<\/figcaption>/g)];
  console.log("\n--- PROPERTIES (" + figs.length + ") ---");
  figs.forEach((f, i) => console.log(`${i + 1}. ${f[1]}`));
}
