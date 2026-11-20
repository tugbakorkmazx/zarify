import { eventCategories, templates } from "./templates";
const pages = new Set(["/", "/sablonlar", "/gizlilik", "/cerez-politikasi", "/kullanim-sartlari", "/kvkk-aydinlatma-metni",
  ...eventCategories.map(c => `/sablonlar/kategori/${c.slug}`), ...templates.map(t => `/sablonlar/${t.slug}`)]);
const icons = new Set(["/favicon.ico", "/icon.png", "/apple-icon.png", "/icon-192.png", "/icon-512.png", "/icon-maskable-512.png", "/manifest.webmanifest", "/robots.txt", "/sitemap.xml"]);
export function showcasePathAllowed(pathname: string): boolean {
  let path: string;
  try { path = decodeURIComponent(pathname); } catch { return false; }
  if (/[\\\x00-\x1f]/.test(path) || path.split("/").some(p => p === "." || p === "..")) return false;
  path = path.replace(/\/+$/, "") || "/";
  return pages.has(path) || icons.has(path) || path === "/_next/image" ||
    path.startsWith("/_next/static/") || /^\/(?:images\/art|storybook|black-harlequin)\/[a-zA-Z0-9_./-]+\.(?:png|jpe?g|webp|svg|avif|gif|woff2?)$/.test(path);
}
