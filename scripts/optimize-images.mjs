// Converts the Figma exports in src/assets/img into WebP sized for ~2x display.
import sharp from "sharp";
import { readdir, unlink } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = fileURLToPath(new URL("../src/assets/img/", import.meta.url));
const width = (f) => (f.startsWith("avatar") ? 96 : f.startsWith("hero") || f.startsWith("cta") ? 2000 : 1400);
const files = (await readdir(dir)).filter((f) => f.endsWith(".png"));
for (const f of files) {
  const src = join(dir, f);
  await sharp(src)
    .resize({ width: width(f), withoutEnlargement: true })
    .webp({ quality: f.startsWith("avatar") ? 85 : 78 })
    .toFile(src.replace(/\.png$/, ".webp"));
  await unlink(src);
  console.log("optimized", f);
}
