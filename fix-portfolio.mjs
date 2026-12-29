import fs from "node:fs";

const expPath = "public/experience.html";
let html = fs.readFileSync(expPath, "utf8");

function replaceChecked(source, pattern, replacement, label) {
  const next = source.replace(pattern, replacement);
  if (next === source) {
    console.warn(`⚠️ مورد پیدا نشد یا قبلاً اصلاح شده: ${label}`);
  } else {
    console.log(`✅ اعمال شد: ${label}`);
  }
  return next;
}

const newInkAccentCss = `.ink-accent {
      position: relative;
      display: inline;
      background-image: linear-gradient(90deg, #C8211B 0%, #E6392E 78%, rgba(200, 33, 27, 0.15) 100%);
      background-repeat: no-repeat;
      background-position: left bottom;
      background-size: 0% max(2px, 0.065em);
      padding-bottom: 0.06em;
      -webkit-box-decoration-break: clone;
      box-decoration-break: clone;
      transition: background-size 0.82s cubic-bezier(0.16, 1, 0.3, 1) 0.34s;
    }
    html[dir="rtl"] .ink-accent {
      background-image: linear-gradient(270deg, #C8211B 0%, #E6392E 78%, rgba(200, 33, 27, 0.15) 100%);
      background-position: right bottom;
      padding-bottom: 0.08em;
    }
    .is-kt-in .ink-accent {
      background-size: 100% max(2px, 0.065em);
    }
    .ink-accent::after {
      display: none !important;
    }
    @media (prefers-reduced-motion: reduce) {
      .ink-accent {
        background-size: 100% max(2px, 0.065em) !important;
        transition: none !important;
      }
    }`;

html = replaceChecked(
  html,
  /\.ink-accent\s*\{[\s\S]*?\.is-kt-in\s+\.ink-accent::after\s*\{[\s\S]*?\}/,
  newInkAccentCss,
  "خط قرمز زیر تیتر به اندازه عرض متن"
);

// 2) اصلاح فونت و سایز «۳ تا سوال سریع جواب بده.» در فارسی
html = replaceChecked(
  html,
  "<span class='font-serif-ed text-[#C8211B]'>\\u06F3",
  "<span class='text-[#C8211B]'>\\u06F3",
  "فونت و سایز «۳ تا سوال سریع جواب بده.»"
);

html = replaceChecked(
  html,
  /No, I'm not picking one\./g,
  "No, I'm not confused.",
  "متن انگلیسی (No, I'm not confused.)"
);

html = replaceChecked(
  html,
  /(aboutHead:"\\u0622\\u0631\\u0647[^"]*<span class='text-\[#C8211B\]'>)[^<]*(<\/span>")/,
  "$1\\u0646\\u0647\\u060C \\u06AF\\u06CC\\u062C \\u0646\\u0645\\u06CC\\u200C\\u0634\\u0645!$2",
  "متن فارسی (نه، گیج نمی‌شم!)"
);

// 5) تبدیل دکمه‌های Graphic و Video به باز کردن لینک زنده
html = replaceChecked(
  html,
  'data-preview-dossier="hannibal"',
  'data-open-world="hannibal"',
  "دکمه لایو پورتفولیو Graphic (Hannibal)"
);
html = replaceChecked(
  html,
  'data-preview-dossier="squidgame"',
  'data-open-world="squidgame"',
  "دکمه لایو پورتفولیو Video (Squid Game)"
);

// 6) ست کردن ۴ لینک لایو پورتفولیو در experience.html
html = replaceChecked(
  html,
  /worlds:\{westworld:\{url:"[^"]*",status:"live"\},severance:\{url:"[^"]*",status:"live"\},hannibal:\{url:"[^"]*",status:"live"\},squidgame:\{url:"[^"]*",status:"live"\}\}/,
  'worlds:{westworld:{url:"https://developer.zarghn.workers.dev/",status:"live"},severance:{url:"https://marketing.zarghn.workers.dev/",status:"live"},hannibal:{url:"https://graphic.zarghn.workers.dev/",status:"live"},squidgame:{url:"https://video.zarghn.workers.dev/",status:"live"}}',
  "لینک‌های ۴ دنیا در experience.html"
);

fs.writeFileSync(expPath, html, "utf8");

// 7) آپدیت کردن فایل src/lib/worlds.ts
const worldsTsPath = "src/lib/worlds.ts";
if (fs.existsSync(worldsTsPath)) {
  const worldsTs = `export type WorldSlug = "westworld" | "severance" | "hannibal" | "squidgame";

export interface WorldConfig {
  id: string;
  slug: WorldSlug;
  index: string;
  title: { en: string; fa: string };
  statusTag: { en: string; fa: string };
  status: "live";
  ctaLabel: { en: string; fa: string };
  accent: string;
  url: string;
}

export const WORLDS: WorldConfig[] = [
  {
    id: "world-1",
    slug: "westworld",
    index: "01",
    title: { en: "Programming", fa: "برنامه‌نویسی" },
    statusTag: { en: "COMPILED ↗", fa: "کامپایل‌شده ↖" },
    status: "live",
    ctaLabel: { en: "OPEN LIVE PORTFOLIO ↗", fa: "مشاهده پورتفولیوی زنده ↖" },
    accent: "#C8211B",
    url: "https://developer.zarghn.workers.dev/",
  },
  {
    id: "world-2",
    slug: "severance",
    index: "02",
    title: { en: "Marketing", fa: "مارکتینگ" },
    statusTag: { en: "ON AIR ↗", fa: "روی آنتن ↖" },
    status: "live",
    ctaLabel: { en: "OPEN LIVE PORTFOLIO ↗", fa: "مشاهده پورتفولیوی زنده ↖" },
    accent: "#1F5E4B",
    url: "https://marketing.zarghn.workers.dev/",
  },
  {
    id: "world-3",
    slug: "hannibal",
    index: "03",
    title: { en: "Graphic & UI/UX", fa: "گرافیک و UI/UX" },
    statusTag: { en: "EXHIBITED ↗", fa: "در نمایشگاه ↖" },
    status: "live",
    ctaLabel: { en: "OPEN LIVE PORTFOLIO ↗", fa: "مشاهده پورتفولیوی زنده ↖" },
    accent: "#4E1621",
    url: "https://graphic.zarghn.workers.dev/",
  },
  {
    id: "world-4",
    slug: "squidgame",
    index: "04",
    title: { en: "Video & 3D", fa: "ویدیو و سه‌بعدی" },
    statusTag: { en: "ROLLING ↗", fa: "در حال پخش ↖" },
    status: "live",
    ctaLabel: { en: "OPEN LIVE PORTFOLIO ↗", fa: "مشاهده پورتفولیوی زنده ↖" },
    accent: "#C8211B",
    url: "https://video.zarghn.workers.dev/",
  },
];
`;
  fs.writeFileSync(worldsTsPath, worldsTs, "utf8");
  console.log("✅ اعمال شد: لینک‌های ۴ دنیا در src/lib/worlds.ts");
}
