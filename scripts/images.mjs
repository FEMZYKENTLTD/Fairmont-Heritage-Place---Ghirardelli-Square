import sharp from "sharp";
import { mkdir, readdir } from "node:fs/promises";
await mkdir("public/images", { recursive: true });
for (const file of await readdir("assets/photos")) {
  if (!file.endsWith(".jpg")) continue;
  const source = `assets/photos/${file}`;
  const name = file.replace(".jpg", "");
  const { width, height } = await sharp(source).metadata();
  for (const size of new Set([
    Math.min(480, width),
    Math.min(960, width),
    width,
  ])) {
    await sharp(source)
      .rotate()
      .resize({ width: size, withoutEnlargement: true })
      .webp({ quality: 83, effort: 6 })
      .toFile(`public/images/${name}-${size}.webp`);
  }
  console.log(`${name}: ${width} × ${height}`);
}
