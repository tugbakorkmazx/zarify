import { isShowcaseMode } from "@/lib/siteMode";
import { ShowcaseInformation } from "@/components/ShowcaseInformation";
import type { Metadata } from "next";
import { PrivacyPolicy } from "@/components/legal/docs/PrivacyPolicy";

export const metadata: Metadata = {
  title: "Gizlilik Politikası — Zarify",
  description: "Zarify gizlilik taahhütlerinin özeti.",
};

export default function Page() {
  if (isShowcaseMode()) return <ShowcaseInformation title="Gizlilik Politikası — Zarify" />;
  return <PrivacyPolicy />;
}
