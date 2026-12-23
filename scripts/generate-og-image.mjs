// Génère l'image de partage (Open Graph) 1200 × 630 : public/og-image.png
// Usage : npm run og-image   (utilise sharp, déjà installé avec Next.js)
import sharp from "sharp";

const COPPER = "#B4531B";
const NAVY = "#14213D";
const CREAM = "#FBF8F4";
const K_PATH = "M168 128v256M344 128 200 272M236 240l120 144";
const FONT = "Segoe UI, Arial, Helvetica, sans-serif";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${CREAM}"/>
  <rect x="0" y="0" width="24" height="630" fill="${COPPER}"/>
  <g transform="translate(96 88) scale(0.25)">
    <rect width="512" height="512" rx="112" fill="${COPPER}"/>
    <path d="${K_PATH}" stroke="#fff" stroke-width="64" stroke-linecap="square" fill="none"/>
  </g>
  <text x="248" y="150" font-family="${FONT}" font-size="44" font-weight="700" fill="${NAVY}">Knowledge Academy</text>
  <text x="96" y="300" font-family="${FONT}" font-size="64" font-weight="700" fill="${NAVY}">Formations à Lubumbashi</text>
  <text x="96" y="380" font-family="${FONT}" font-size="36" fill="#3F4756">Langues · Bureautique · Analyse de données</text>
  <text x="96" y="436" font-family="${FONT}" font-size="36" fill="#3F4756">À domicile, au bureau ou en ligne</text>
  <rect x="96" y="492" width="470" height="72" rx="36" fill="${COPPER}"/>
  <text x="331" y="540" text-anchor="middle" font-family="${FONT}" font-size="34" font-weight="700" fill="#fff">+243 989 342 097</text>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile("public/og-image.png");
console.log("✓ public/og-image.png");
