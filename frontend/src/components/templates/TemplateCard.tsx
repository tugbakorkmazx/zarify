"use client";

import Link from "next/link";
import { templatePreviewHref, type TemplateEventType, type TemplateSummary } from "@/lib/templates";
import { useI18n } from "@/lib/i18n";
import { CoverMiniature } from "@/components/art/CoverMiniature";
import { StorybookCover } from "./StorybookCover";
import { BlackHarlequinFrame } from "./BlackHarlequin";
import { formatDateLine } from "@/lib/formatDateLine";
import { engagementCopy } from "@/lib/engagementCopy";
import harlequin from "./BlackHarlequin.module.css";

/** A template's card doubles as its own preview: the real cover in
 * miniature — swan lake and lace card — with the name and description
 * centred under it. */
export function TemplateCard({ template, eventType = "dugun" }: { template: TemplateSummary; eventType?: TemplateEventType }) {
  const { t, lang } = useI18n();
  const l = t.landing.templateTeaser;

  return (
    <Link
      href={templatePreviewHref(template.slug, eventType)}
      className="group paper-card block bg-paper transition-transform duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 active:scale-[0.99]"
    >
      {template.slug === "hikaye-kitabi" ? (
        <div className="flex aspect-[16/10] items-center justify-center bg-[#a5a28b] bg-[linear-gradient(#4d4a3c3d,#4d4a3c3d),url(/storybook/background.png)] bg-cover bg-center">
          <div className="relative aspect-[7/10] h-[86%]">
            <StorybookCover miniature />
          </div>
        </div>
      ) : template.slug === "black-harlequin" ? (
        <div className={harlequin.miniature}>
          <BlackHarlequinFrame miniature names="Elif & Kerem" dateTime="2027-06-12"
            date={formatDateLine("2027-06-12", lang)}
            label={eventType === "nisan" ? engagementCopy(lang).label : (lang === "tr" ? "Düğün Davetiyesi" : "Wedding Invitation")} />
        </div>
      ) : (
        <CoverMiniature
          names={t.landing.hero.mockupNames}
          sizes="(min-width: 768px) 48rem, 100vw"
          className="aspect-[16/10]"
        />
      )}
      <div className="flex flex-col items-center gap-3 px-6 py-8 text-center sm:px-10">
        <h3 className="font-display text-3xl leading-tight text-soot sm:text-4xl">{template.name}</h3>
        <p className="max-w-[46ch] font-body text-lg leading-relaxed text-soot-soft">{eventType === "nisan" ? template.description.replace("düğün davetiyesi", "nişan davetiyesi") : template.description}</p>
        <span className="apparatus mt-2 inline-flex items-center gap-2 text-sm text-wine">
          {l.liveLabel}
          <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
