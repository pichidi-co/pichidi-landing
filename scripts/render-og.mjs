import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const require = createRequire(import.meta.url);
let canvasPkg;
try {
  canvasPkg = require("@napi-rs/canvas");
} catch {
  canvasPkg = createRequire("F:/pichidi/_seo-tools/package.json")("@napi-rs/canvas");
}
const { createCanvas, GlobalFonts, loadImage } = canvasPkg;

const root = process.cwd();
const NAVY = "#063A6B";
const BLUE = "#0A4C8B";
const GOLD = "#F6C86A";
const MIST = "#DDEFF9";

GlobalFonts.registerFromPath(
  join(root, "public/fonts/iranyekan/Qs_Iranyekan.ttf"),
  "Yekan",
);

const wordmarkPng = await sharp(join(root, "public/images/hero/پیچیدی.svg"))
  .resize({ width: 760 })
  .png()
  .toBuffer();

const avatarMeta = await sharp(join(root, "public/images/charactor/pichidi-avatar-3.png")).metadata();
const avatarSize = 780;
const avatarBase = await sharp(join(root, "public/images/charactor/pichidi-avatar-3.png"))
  .resize(avatarSize, avatarSize, { fit: "cover", position: "centre" })
  .png()
  .toBuffer();
const mask = Buffer.from(
  `<svg width="${avatarSize}" height="${avatarSize}" xmlns="http://www.w3.org/2000/svg"><circle cx="${avatarSize / 2}" cy="${avatarSize / 2}" r="${avatarSize / 2}" fill="#fff"/></svg>`,
);
const avatarPng = await sharp(avatarBase)
  .composite([{ input: mask, blend: "dest-in" }])
  .png()
  .toBuffer();

const wordmark = await loadImage(wordmarkPng);
const avatar = await loadImage(avatarPng);
console.log("wordmark", wordmark.width, wordmark.height, "avatar source", avatarMeta.width, avatarMeta.height);

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawCard({ kicker, title, subtitle, chips }) {
  const canvas = createCanvas(1200, 630);
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createLinearGradient(0, 0, 1200, 630);
  gradient.addColorStop(0, NAVY);
  gradient.addColorStop(0.58, BLUE);
  gradient.addColorStop(1, "#1A6FA8");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1200, 630);

  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.strokeStyle = "rgba(255,255,255,0.28)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(250, 315, 210, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.drawImage(avatar, 60, 125, 380, 380);

  ctx.direction = "rtl";
  ctx.textAlign = "right";
  ctx.font = "28px Yekan";
  const kickerWidth = ctx.measureText(kicker).width + 40;
  const kickerX = 1136 - kickerWidth;
  roundRect(ctx, kickerX, 78, kickerWidth, 48, 24);
  ctx.fillStyle = GOLD;
  ctx.fill();
  ctx.fillStyle = NAVY;
  ctx.direction = "rtl";
  ctx.textBaseline = "middle";
  ctx.fillText(kicker, 1116, 102);

  const markW = 460;
  const markH = Math.round((wordmark.height / wordmark.width) * markW);
  ctx.drawImage(wordmark, 1136 - markW, 142, markW, markH);

  ctx.fillStyle = "#ffffff";
  ctx.font = "42px Yekan";
  ctx.direction = "rtl";
  ctx.textAlign = "right";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(title, 1136, 142 + markH + 62);

  ctx.fillStyle = MIST;
  ctx.font = "28px Yekan";
  ctx.fillText(subtitle, 1136, 142 + markH + 108);

  ctx.font = "24px Yekan";
  let cursor = 1136;
  const chipY = 142 + markH + 140;
  for (const chip of chips) {
    const width = ctx.measureText(chip).width + 36;
    cursor -= width;
    roundRect(ctx, cursor, chipY, width, 46, 23);
    ctx.strokeStyle = "rgba(246,200,106,0.9)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.direction = "rtl";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(chip, cursor + width - 18, chipY + 24);
    cursor -= 12;
  }

  return canvas.toBuffer("image/png");
}

const cards = [
  {
    file: "public/og/pichidi-brand.png",
    kicker: "pichidi.ir",
    title: "نرم‌افزار حضور و غیاب آنلاین",
    subtitle: "برای کارفرما، بدون دستگاه",
    chips: ["لوکیشن", "شیفت", "گزارش"],
  },
  {
    file: "public/og/pichidi-landing.png",
    kicker: "حضور و غیاب آنلاین",
    title: "ثبت ورود و خروج با موبایل",
    subtitle: "موقعیت مکانی یا تشخیص چهره",
    chips: ["بدون دستگاه", "شیفت", "گزارش"],
  },
  {
    file: "public/og/pichidi-pricing.png",
    kicker: "اشتراک یک‌ماهه",
    title: "تعرفه‌های ماهانه",
    subtitle: "سقف هر پلن روی همان پلن است",
    chips: ["رایگان", "پایه", "رشد", "حرفه‌ای"],
  },
];

await mkdir(join(root, "public/og"), { recursive: true });
for (const card of cards) {
  const png = drawCard(card);
  const compressed = await sharp(png).png({ compressionLevel: 9 }).toBuffer();
  await writeFile(join(root, card.file), compressed);
  console.log(card.file, compressed.length);
}
