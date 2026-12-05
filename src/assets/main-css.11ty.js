// Spojí CSS soubory ze src/styles do jednoho /assets/css/main.css (jeden request).
// Pořadí určují číselné prefixy názvů souborů: tokens → base → layout → komponenty.
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const STYLES_DIR = "src/styles";

export const data = {
  permalink: "/assets/css/main.css",
  eleventyExcludeFromCollections: true,
};

export async function render() {
  const files = (await readdir(STYLES_DIR)).filter((file) => file.endsWith(".css")).sort();
  const parts = await Promise.all(
    files.map(async (file) => `/* ${file} */\n${await readFile(path.join(STYLES_DIR, file), "utf8")}`),
  );
  return parts.join("\n");
}
