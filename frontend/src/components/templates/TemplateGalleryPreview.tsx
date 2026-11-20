import { isShowcaseMode } from "@/lib/siteMode";
import type { TemplateEventType } from "@/lib/templates";
import { ShowcaseTemplatePreview } from "./ShowcaseTemplatePreview";
import { AccountTemplateGalleryPreview } from "./AccountTemplateGalleryPreview";
export function TemplateGalleryPreview(props: { templateSlug: "nikah-tezhibi" | "hikaye-kitabi" | "black-harlequin"; eventType: TemplateEventType }) {
  return isShowcaseMode() ? <ShowcaseTemplatePreview {...props} /> : <AccountTemplateGalleryPreview {...props} />;
}
