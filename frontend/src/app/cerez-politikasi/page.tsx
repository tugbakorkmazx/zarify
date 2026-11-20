import { isShowcaseMode } from "@/lib/siteMode";
import { ShowcaseInformation } from "@/components/ShowcaseInformation";
import type { Metadata } from "next";
import { CookiePolicy } from "@/components/legal/docs/CookiePolicy";

export const metadata: Metadata = {
  title: "Çerez Politikası — Zarify",
  description: "Zarify çerez kullanmaz; tarayıcıda tutulan zorunlu bilgiler ve süreleri.",
};

export default function Page() {
  if (isShowcaseMode()) return <ShowcaseInformation title="Çerez Politikası — Zarify" />;
  return <CookiePolicy />;
}
