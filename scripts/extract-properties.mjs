import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const html = fs.readFileSync(
  path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "Ford_Painting_Professionals.html"),
  "utf8",
);
const sec = html.match(/<section class="properties"[\s\S]*?<\/section>/)?.[0] ?? "";
const imgs = [...sec.matchAll(/<img src="data:image[^"]+" alt="([^"]*)"/g)];
console.log(JSON.stringify(imgs.map((m, i) => ({
  src: `/images/property-${i + 1}.jpg`,
  alt: m[1].replace(/&amp;/g, "&").replace(/&apos;/g, "'"),
  caption: m[1].replace(/&amp;/g, "&").replace(/&apos;/g, "'"),
})), null, 2));
