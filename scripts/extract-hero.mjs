import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const html = fs.readFileSync(
  path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "Ford_Painting_Professionals.html"),
  "utf8",
);
const clean = html.replace(/data:image\/[^"']+/g, "[IMG]");
const hero = clean.match(/<header class="hero"[\s\S]*?<\/header>/)?.[0];
console.log(hero);
