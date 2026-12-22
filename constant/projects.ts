export interface Project {
  id: string;
  index: string;
  short?: string;
  name: string;
  kind: string;
  url?: string;
  repo?: string;
  linkLabel?: string;
  image: string;
  imageAlt: string;
  summary: string;
  role: string;
  highlights: string[];
  stack: string[];
  result?: string;
  status?: string;
  schemaType: "SoftwareApplication" | "WebApplication" | "CreativeWork";
  applicationCategory?: string;
  operatingSystem?: string;
  inLanguage?: string[];
}

import { base } from "@/lib/base";

const items: Project[] = [
  {
    id: "chinora-academy",
    index: "01",
    name: "Chinora Academy",
    kind: "Online learning platform",
    url: "https://chinoraacademy.uz",
    linkLabel: "chinoraacademy.uz",
    image: "/work/chinora.webp",
    imageAlt: "Chinora Academy landing page with course headline and a photo of thread spools",
    summary:
      "An online course platform for sewing and fashion design, built from scratch in two months.",
    role: "Full-stack developer",
    highlights: [
      "Course catalog, authentication and enrollment.",
      "Server-side rendering for fast loads and search visibility.",
      "Built with Cursor as an AI pair-programmer.",
    ],
    stack: ["SvelteKit", "TypeScript"],
    result: "Live in production",
    schemaType: "WebApplication",
    inLanguage: ["uz", "ru"],
  },
  {
    id: "qrsnip",
    index: "02",
    name: "QRSnip",
    kind: "Chrome extension · Manifest V3",
    url: "https://chromewebstore.google.com/detail/qrsnip-qr-code-barcode-sc/pjecadbnlcipeofmeammkpchfgeagmmg",
    linkLabel: "Chrome Web Store",
    image: "/work/qrsnip.webp",
    imageAlt: "QRSnip promo showing a QR code being scanned on screen",
    summary:
      "Scans QR codes and 30+ barcode formats from screen snips, images and PDFs, fully offline.",
    role: "Designer and developer",
    highlights: [
      "WebAssembly decoder, so nothing leaves the device.",
      "Offline phishing-link detection.",
      "Smart actions for Wi-Fi, contacts, events and payment codes.",
      "Localized into 14 languages, including right-to-left Arabic and Persian.",
    ],
    stack: ["JavaScript", "WebAssembly", "Manifest V3"],
    result: "1,000+ users · 4.8 rating",
    schemaType: "SoftwareApplication",
    applicationCategory: "BrowserExtension",
    operatingSystem: "Google Chrome",
  },
  {
    id: "c108",
    index: "03",
    short: "C108",
    name: "C108",
    kind: "Telegram Mini App · multiplayer card game",
    url: "https://t.me/C108BOT",
    linkLabel: "Open @C108BOT",
    image: "/work/c108.webp",
    imageAlt: "Three screens of the C108 mini app: home, leaderboard and a live card table",
    summary:
      "A real-time online version of the classic card game 108, playable with friends inside Telegram.",
    role: "Creator and developer",
    highlights: [
      "Live multiplayer rooms with turn timers and chat, over WebSockets.",
      "Quick play against bots, private rooms by code, friends and invite links.",
      "Leaderboard, player levels and profile stats stored in MongoDB.",
      "Telegram sign-in verified on the server (initData validation).",
    ],
    stack: ["React", "Vite", "Node.js", "Express", "Socket.IO", "MongoDB"],
    status: "Live on Telegram",
    schemaType: "WebApplication",
    applicationCategory: "GameApplication",
    inLanguage: ["uz"],
  },
  {
    id: "tmdb-teasers",
    index: "04",
    name: "TMDB Teasers",
    kind: "Telegram bot",
    repo: "https://github.com/lazizbekdev/tmdb",
    linkLabel: "Source on GitHub",
    image: "/work/bot.webp",
    imageAlt: "TMDB Teasers title card",
    summary:
      "A movie and TV bot with search, watchlists and weekly recommendations.",
    role: "Creator and developer",
    highlights: [
      "Automated weekly recommendations.",
      "Sponsor-channel membership verification.",
    ],
    stack: ["Node.js", "Telegram Bot API"],
    result: "840+ registered users",
    schemaType: "SoftwareApplication",
    applicationCategory: "TelegramBot",
  },
  {
    id: "attendance",
    index: "05",
    short: "Attend.",
    name: "Attendance System",
    kind: "Mobile app · client project",
    image: "/work/attendance.webp",
    imageAlt: "Attendance System title card",
    summary:
      "An employee attendance app with face recognition, on a 12–14 day delivery timeline.",
    role: "Full-stack developer",
    highlights: [
      "Server-side face recognition with DeepFace and ArcFace.",
      "On-device liveness detection with ML Kit.",
    ],
    stack: ["Flutter", "FastAPI", "DeepFace / ArcFace", "ML Kit"],
    status: "In development",
    schemaType: "CreativeWork",
  },
];

export const projects: Project[] = items.map((p) => ({ ...p, image: base + p.image }));
