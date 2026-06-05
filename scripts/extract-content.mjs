import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = fs.readFileSync(path.join(ROOT, "Ford_Painting_Professionals.html"), "utf8");
const clean = html.replace(/data:image\/[^"']+/g, "[IMG]");

function decode(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&apos;/g, "'")
    .replace(/&mdash;/g, "—")
    .replace(/&quot;/g, '"');
}

const svcGrid = html.match(/<div class="svc-grid">([\s\S]*?)<\/div>\s*<\/div>\s*<\/section>/)?.[1];
const services = [...(svcGrid?.matchAll(/<div class="svc reveal">([\s\S]*?)<\/div>\s*(?=<div class="svc|$)/g) ?? [])].map((b, i) => {
  const block = b[1];
  const title = decode(block.match(/<h3>([^<]+)<\/h3>/)?.[1] ?? "");
  const description = decode(block.match(/<h3>[^<]+<\/h3><p>([^<]+)<\/p>/)?.[1] ?? "");
  const items = [...block.matchAll(/<li>[\s\S]*?<span>([^<]+)<\/span>/g)].map((m) => decode(m[1]));
  const svg = block.match(/<div class="svc-ic">([\s\S]*?)<\/div>/)?.[1]?.trim();
  return { id: i + 1, title, description, items, svg };
});

const sectorsSec = clean.match(/<section class="sectors"[\s\S]*?<\/section>/)?.[0] ?? "";
const sectors = [...sectorsSec.matchAll(/<div class="sec-item reveal">([\s\S]*?)<\/div>\s*(?=<div class="sec-item|$)/g)].map((m) => {
  const h4 = decode(m[1].match(/<h4>([^<]+)<\/h4>/)?.[1] ?? "");
  const p = decode(m[1].match(/<h4>[^<]+<\/h4><p>([^<]+)<\/p>/)?.[1] ?? "");
  const svg = m[1].match(/<div class="si-ic">([\s\S]*?)<\/div>/)?.[1]?.trim();
  return { title: h4, text: p, svg };
});

const galleryMatch = html.match(/<div class="gal-grid">([\s\S]*?)<\/div>\s*<\/div>\s*<\/section>/);
const gallery = [...(galleryMatch?.[1].matchAll(/<figure class="g reveal">([\s\S]*?)<\/figure>/g) ?? [])].map((f, i) => {
  const cap = decode(f[1].match(/<figcaption>([^<]+)<\/figcaption>/)?.[1] ?? "");
  const style = f[1].match(/style="([^"]*)"/)?.[1] ?? "";
  const objPos = style.match(/object-position:\s*([^;"]+)/)?.[1]?.trim() ?? "center center";
  return { src: `/images/gallery-${i + 1}.jpg`, alt: cap, caption: cap, objectPosition: objPos };
});

const propSec = html.match(/<section class="properties"[\s\S]*?<\/section>/)?.[0] ?? "";
const properties = [...propSec.matchAll(/<figure class="prop reveal"[\s\S]*?<img[^>]*alt="([^"]*)"[\s\S]*?<figcaption>([^<]+)<\/figcaption>/g)].map((m, i) => ({
  src: `/images/property-${i + 1}.jpg`,
  alt: decode(m[1]),
  caption: decode(m[2]),
}));

const revSec = html.match(/<section class="reviews"[\s\S]*?<\/section>/)?.[0] ?? "";
const reviews = revSec.split(/<div class="rc reveal">/).slice(1).map((part) => {
  const quote = decode(part.match(/<p>([\s\S]*?)<\/p>/)?.[1]?.trim() ?? "");
  const cite = decode(part.match(/<cite>([^<]+)<\/cite>/)?.[1]?.trim() ?? "Verified Yelp Review");
  return { quote, attr: cite };
});

const trust = [...clean.matchAll(/<div class="ti">[\s\S]*?<div class="ic">([\s\S]*?)<\/div>[\s\S]*?<strong>([^<]+)<\/strong><small>([^<]+)<\/small>/g)].map((m) => ({
  title: decode(m[2]),
  text: decode(m[3]),
  svg: m[1].trim(),
}));

fs.writeFileSync(path.join(ROOT, "scripts", "extracted-content.json"), JSON.stringify({ services, sectors, gallery, properties, reviews, trust }, null, 2));
console.log("Wrote extracted-content.json");
console.log("services:", services.length, "gallery:", gallery.length, "reviews:", reviews.length);
