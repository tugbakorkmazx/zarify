export interface EventCategory {
  slug: string;
  name: string;
}

export const eventCategories: EventCategory[] = [
  { slug: "dugun", name: "Düğün" },
  { slug: "nisan", name: "Nişan" },
  { slug: "soz", name: "Söz" },
  { slug: "isteme", name: "İsteme" },
  { slug: "kina-gecesi", name: "Kına gecesi" },
  { slug: "sunnet", name: "Sünnet" },
  { slug: "dogum-gunu", name: "Doğum günü" },
  { slug: "baby-shower", name: "Baby shower" },
  { slug: "cinsiyet-partisi", name: "Cinsiyet partisi" },
  { slug: "mevlit", name: "Mevlit" },
  { slug: "kurumsal", name: "Açılış / kurumsal davet" },
  { slug: "yildonumu", name: "Yıldönümü" },
];

export interface TemplateSummary {
  slug: string;
  name: string;
  description: string;
  categorySlugs: readonly string[];
}

export type TemplateEventType = "dugun" | "nisan";
export function templateEventType(value: unknown): TemplateEventType {
  return value === "nisan" ? "nisan" : "dugun";
}

export function templatePreviewHref(slug: string, eventType: TemplateEventType) {
  return `/sablonlar/${slug}${eventType === "nisan" ? "?etkinlik=nisan" : ""}`;
}

export function templateSelectionHref(path: string, slug: string, eventType: TemplateEventType) {
  return `${path}?sablon=${encodeURIComponent(slug)}${eventType === "nisan" ? "&etkinlik=nisan" : ""}`;
}

export const STORYBOOK_NAME = "Olivarya";
export const BLACK_HARLEQUIN_NAME = "Black Harlequin";

export const templates: TemplateSummary[] = [
  {
    slug: "hikaye-kitabi",
    name: STORYBOOK_NAME,
    description: "Altın işlemeli bir kapağın ardında açılan, sayfa sayfa kişiselleştirebileceğiniz romantik bir düğün davetiyesi.",
    categorySlugs: ["dugun", "nisan"],
  },
  {
    slug: "nikah-tezhibi",
    name: "Herbaryum",
    description:
      "Klasik yağlı boya tabloların üzerinde dantel kart ve yaldızlı çerçeveler: kuğulu göl, bordo ve zeytin bantlar, gün batımında bir kapanış.",
    categorySlugs: ["dugun", "nisan"],
  },
  {
    slug: "black-harlequin",
    name: BLACK_HARLEQUIN_NAME,
    description: "Siyah-krem baklava deseni, antika altın çerçeve ve kaligrafiyle vintage bir düğün davetiyesi.",
    categorySlugs: ["dugun", "nisan"],
  },
];

export function getTemplate(slug: string) {
  return templates.find((tpl) => tpl.slug === slug);
}

export function getEventCategory(slug: string) {
  return eventCategories.find((category) => category.slug === slug);
}
