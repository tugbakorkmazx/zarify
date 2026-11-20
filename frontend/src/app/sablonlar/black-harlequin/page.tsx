import type { Metadata } from "next";
import { TemplateGalleryPreview } from "@/components/templates/TemplateGalleryPreview";
import { templateEventType } from "@/lib/templates";
import { BLACK_HARLEQUIN_NAME } from "@/lib/templates";

export const metadata: Metadata = {
  title: `${BLACK_HARLEQUIN_NAME} · Zarify`,
  description: "Siyah-krem baklava desenli, altın oval çerçeveli vintage düğün davetiyesi.",
};

export default async function BlackHarlequinPage({ searchParams }: PageProps<"/sablonlar/black-harlequin">) {
  const { etkinlik } = await searchParams;
  return <TemplateGalleryPreview templateSlug="black-harlequin" eventType={templateEventType(etkinlik)} />;
}
