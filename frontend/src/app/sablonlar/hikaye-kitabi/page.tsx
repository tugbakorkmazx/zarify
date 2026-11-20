import type { Metadata } from "next";
import { TemplateGalleryPreview } from "@/components/templates/TemplateGalleryPreview";
import { templateEventType } from "@/lib/templates";
import { STORYBOOK_NAME } from "@/lib/templates";

export const metadata: Metadata = {
  title: `${STORYBOOK_NAME} · Zarify`,
  description: "Olivarya, sayfaları çevrilen etkileşimli düğün davetiyesi şablonu.",
};

export default async function StorybookPage({ searchParams }: PageProps<"/sablonlar/hikaye-kitabi">) {
  const { etkinlik } = await searchParams;
  return <TemplateGalleryPreview templateSlug="hikaye-kitabi" eventType={templateEventType(etkinlik)} />;
}
