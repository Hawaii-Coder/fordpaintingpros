import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const HTML_PATH = path.join(ROOT, "Ford_Painting_Professionals.html");
const OUT_CSS = path.join(ROOT, "src", "app", "globals.css");
const OUT_IMAGES = path.join(ROOT, "public", "images");

const html = fs.readFileSync(HTML_PATH, "utf8");

const styleMatch = html.match(/<style[^>]*>([\s\S]*?)<\/style>/);
if (!styleMatch) throw new Error("No <style> block found");
let css = styleMatch[1];

const imageMap = new Map();
const imageFiles = [];

function saveImage(dataUrl, filename, force = false) {
  if (!force && imageMap.has(dataUrl)) return imageMap.get(dataUrl);
  const match = dataUrl.match(/^data:image\/(jpeg|png|webp);base64,(.+)$/);
  if (!match) return dataUrl;
  const ext = match[1] === "jpeg" ? "jpg" : match[1];
  const buf = Buffer.from(match[2], "base64");
  const filePath = `/images/${filename}.${ext}`;
  const outPath = path.join(OUT_IMAGES, `${filename}.${ext}`);
  fs.mkdirSync(OUT_IMAGES, { recursive: true });
  fs.writeFileSync(outPath, buf);
  if (!force) imageMap.set(dataUrl, filePath);
  imageFiles.push({ filename: `${filename}.${ext}`, bytes: buf.length });
  return filePath;
}

// Logo (nav brand)
const logoMatch = html.match(/class="brand"[\s\S]*?<img class="lc" src="(data:image\/[^"]+)"/);
if (logoMatch) saveImage(logoMatch[1], "logo");

// Hero photo
const heroMatch = html.match(/class="hero-photo"[\s\S]*?<img src="(data:image\/[^"]+)"/);
if (heroMatch) saveImage(heroMatch[1], "hero-photo");

// About photo
const aboutMatch = html.match(/class="about-card reveal"[\s\S]*?<img src="(data:image\/[^"]+)"/);
if (aboutMatch) saveImage(aboutMatch[1], "about-photo");

// Parallax background in CSS
const parallaxMatch = css.match(/\.parallax\{[^}]*url\('(data:image\/[^']+)'\)/);
if (parallaxMatch) {
  const url = saveImage(parallaxMatch[1], "parallax-bg");
  css = css.replace(parallaxMatch[1], url);
}

// Gallery — HTML figcaption order (force separate files)
const galleryMatch = html.match(/<div class="gal-grid">([\s\S]*?)<\/div>\s*<\/div>\s*<\/section>/);
if (galleryMatch) {
  const figures = [...galleryMatch[1].matchAll(/<figure class="g reveal">([\s\S]*?)<\/figure>/g)];
  figures.forEach((fig, i) => {
    const imgMatch = fig[1].match(/<img src="(data:image\/[^"]+)"/);
    if (imgMatch) saveImage(imgMatch[1], `gallery-${i + 1}`, true);
  });
}

// Properties
const propMatch = html.match(/<section class="properties"[\s\S]*?<\/section>/);
if (propMatch) {
  const imgs = [...propMatch[0].matchAll(/<img src="(data:image\/[^"]+)"/g)];
  imgs.forEach((m, i) => saveImage(m[1], `property-${i + 1}`, true));
}

// Replace remaining base64 in CSS
for (const [dataUrl, filePath] of imageMap) {
  css = css.split(dataUrl).join(filePath);
}

// Map fonts to next/font CSS variables
css = css
  .replace(/'Source Sans 3'/g, "var(--font-body)")
  .replace(/'Oswald'/g, "var(--font-heading)");

// Fix progress bar id: original uses #prog, Next uses #progress
css = css.replace(/#prog\b/g, "#progress");

// Multi-page additions
css += `

/* Multi-page additions */
.page-hero{padding:5rem 0 3rem;background:var(--cream);border-bottom:1px solid var(--line)}
.page-hero h1{font-family:var(--font-heading);font-size:clamp(2.2rem,5vw,3.5rem);text-transform:uppercase;line-height:1.05;color:var(--ink)}
.page-hero .sub{margin-top:.8rem;color:var(--slate);font-size:1.05rem;max-width:52ch}
.preview-cta{margin-top:2rem;text-align:center}
.preview-cta a{font-family:var(--font-heading);font-size:.95rem;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--red);transition:color .2s}
.preview-cta a:hover{color:var(--ink)}
.section-tight{padding:3.5rem 0}
.navlinks a.active{color:var(--red);border-bottom:2px solid var(--gold);padding-bottom:2px}
.about-grid.about-page{align-items:start}
.about-grid.about-page .about-copy .sec-head{margin-bottom:1.5rem}
.about-teaser p{color:var(--slate);font-size:1.05rem;max-width:62ch;margin:0 auto;text-align:center}
`;

fs.mkdirSync(path.dirname(OUT_CSS), { recursive: true });
fs.writeFileSync(OUT_CSS, css.trim() + "\n");

const caps = [...html.matchAll(/<figcaption>([^<]+)<\/figcaption>/g)].map((m) =>
  m[1]
    .replace(/&mdash;/g, "—")
    .replace(/&amp;/g, "&")
    .replace(/&apos;/g, "'"),
);

const manifest = {
  images: imageFiles,
  galleryOrder: caps.slice(0, 6).map((caption, i) => ({
    index: i + 1,
    caption,
    file: `gallery-${i + 1}.jpg`,
  })),
  propertyCaptions: caps.slice(6).map((caption, i) => ({
    index: i + 1,
    caption,
    file: `property-${i + 1}.jpg`,
  })),
};

fs.writeFileSync(
  path.join(ROOT, "scripts", "extract-manifest.json"),
  JSON.stringify(manifest, null, 2),
);

console.log(`Extracted CSS → ${OUT_CSS} (${css.length} chars)`);
console.log(`Extracted ${imageFiles.length} images → ${OUT_IMAGES}`);
imageFiles.forEach((f) =>
  console.log(`  ${f.filename} (${Math.round(f.bytes / 1024)}KB)`),
);
console.log("Gallery order:");
manifest.galleryOrder.forEach((g) => console.log(`  ${g.file}: ${g.caption}`));
