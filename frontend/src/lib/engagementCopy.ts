import type { Lang } from "./i18n";

export function engagementCopy(lang: Lang) {
  const tr = lang === "tr";
  return {
    label: tr ? "Nişan Davetiyesi" : "Engagement Invitation",
    invitation: tr ? "Nişan Törenimize Davetlisiniz" : "You’re invited to our engagement",
    message: tr
      ? "Nişan sevincimizi paylaşmak için sizi de aramızda görmek isteriz."
      : "We would love for you to share the joy of our engagement with us.",
    schedule: [
      { time: "18:30", title: tr ? "Karşılama" : "Welcome", description: null },
      { time: "19:00", title: tr ? "Nişan töreni" : "Engagement ceremony", description: null },
      { time: "19:30", title: tr ? "Yüzük merasimi" : "Ring ceremony", description: null },
      { time: "20:00", title: tr ? "Kutlama" : "Celebration", description: null },
    ],
  };
}
