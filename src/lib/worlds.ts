export type WorldSlug = "westworld" | "severance" | "hannibal" | "squidgame";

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
