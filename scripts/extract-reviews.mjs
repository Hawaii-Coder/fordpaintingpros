import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const html = fs.readFileSync(
  path.join(ROOT, "Ford_Painting_Professionals.html"),
  "utf8",
);
const section = html.match(/<section class="reviews"[\s\S]*?<\/section>/)?.[0] ?? "";
const blocks = [...section.matchAll(/<div class="rc reveal">/g)];
console.log("count", blocks.length);
const parts = section.split(/<div class="rc reveal">/).slice(1);
const reviews = parts.map((part) => {
  const quote = part.match(/<p>([\s\S]*?)<\/p>/)?.[1]?.trim();
  const cite = part.match(/<cite>([^<]+)<\/cite>/)?.[1]?.trim();
  return { quote, cite };
});
console.log(JSON.stringify(reviews, null, 2));
