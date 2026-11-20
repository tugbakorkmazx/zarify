import { TemplateGalleryPreview } from "@/components/templates/TemplateGalleryPreview";
import { templateEventType } from "@/lib/templates";

export default async function HerbaryumPreviewPage({ searchParams }: PageProps<"/sablonlar/nikah-tezhibi">) {
  const { etkinlik } = await searchParams;
  return <TemplateGalleryPreview templateSlug="nikah-tezhibi" eventType={templateEventType(etkinlik)} />;
}
