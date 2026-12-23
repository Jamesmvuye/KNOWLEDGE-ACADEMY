// Génère les icônes PWA et l'icône Apple à partir du logo provisoire « K ».
// Usage : npm run icons   (utilise sharp, déjà installé avec Next.js)
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const COPPER = "#B4531B";
const K_PATH = "M168 128v256M344 128 200 272M236 240l120 144";

/** Pastille arrondie (icône classique). */
const rounded = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="112" fill="${COPPER}"/>
  <path d="${K_PATH}" stroke="#fff" stroke-width="64" stroke-linecap="square" fill="none"/>
</svg>`;

/** Icône « maskable » Android : fond plein, lettre réduite dans la zone sûre (80 %). */
const maskable = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="${COPPER}"/>
  <g transform="translate(76.8 76.8) scale(0.7)">
    <path d="${K_PATH}" stroke="#fff" stroke-width="64" stroke-linecap="square" fill="none"/>
  </g>
</svg>`;

await mkdir("public/icons", { recursive: true });

const outputs = [
  { svg: rounded, size: 192, file: "public/icons/icon-192.png" },
  { svg: rounded, size: 512, file: "public/icons/icon-512.png" },
  { svg: maskable, size: 512, file: "public/icons/maskable-512.png" },
  // Icône iOS : fond plein (iOS arrondit lui-même les coins).
  { svg: maskable, size: 180, file: "src/app/apple-icon.png" },
];

for (const { svg, size, file } of outputs) {
  await sharp(Buffer.from(svg)).resize(size, size).png({ compressionLevel: 9 }).toFile(file);
  console.log(`✓ ${file}`);
}

// Favicon vectoriel (très léger).
await writeFile("src/app/icon.svg", rounded);
console.log("✓ src/app/icon.svg");
