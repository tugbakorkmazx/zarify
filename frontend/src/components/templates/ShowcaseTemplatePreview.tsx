"use client";
import Link from "next/link";
import { useState } from "react";
import { InvitationTemplate, STORYBOOK_BACKGROUND } from "./InvitationTemplate";
import { EnvelopeIntro } from "@/components/invitation/EnvelopeIntro";
import { getTemplate, type TemplateEventType } from "@/lib/templates";
import { useI18n } from "@/lib/i18n";
export function ShowcaseTemplatePreview({ templateSlug, eventType }: {
  templateSlug: "nikah-tezhibi" | "hikaye-kitabi" | "black-harlequin"; eventType: TemplateEventType;
}) {
  const [replay, setReplay] = useState(0);
  const { lang } = useI18n();
  const tr = lang === "tr";
  const storybook = templateSlug === "hikaye-kitabi";
  const template = <InvitationTemplate templateSlug={templateSlug} eventType={eventType}
    eventDate={new Date("2027-06-12T16:00:00+03:00")} names="Elif & Kerem" rsvpEnabled
    mapUrl="https://www.google.com/maps/search/?api=1&query=Bo%C4%9Fazi%C3%A7i+Yal%C4%B1s%C4%B1+%C3%9Csk%C3%BCdar" />;
  return <main className={storybook ? STORYBOOK_BACKGROUND : undefined}>
    <div className={`flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-paper sm:px-10 ${storybook ? "[text-shadow:0_1px_4px_#242b25]" : "bg-soot"}`}>
      <Link className="apparatus text-sm text-paper/80 hover:text-paper" href={`/sablonlar/kategori/${eventType}`}>
        {tr ? "← Şablonlara dön" : "← Back to templates"}</Link>
      <span className="apparatus text-sm text-olive-pale">{getTemplate(templateSlug)?.name} · {tr ? "Örnek davetiye" : "Sample invitation"}</span>
      {templateSlug === "nikah-tezhibi" && <button type="button" className="apparatus text-sm underline" onClick={() => {window.scrollTo({top:0});setReplay(k=>k+1);}}>{tr ? "Zarf açılışını izle" : "Replay envelope"}</button>}
    </div>
    <p className={`px-5 py-2 text-center font-body text-sm ${storybook ? "text-paper [text-shadow:0_1px_3px_#242b25]" : "bg-paper text-soot"}`}>
      {tr ? "Tasarım önizlemesi · İsim, tarih ve mekân örnektir. Kayıt ve satış henüz açık değildir." : "Design preview · Names, date and venue are samples. Registration and sales are not open yet."}
    </p>
    {templateSlug === "nikah-tezhibi" ? <EnvelopeIntro key={replay} invitationId="showcase" names="Elif & Kerem" remember={false}>{template}</EnvelopeIntro> : template}
  </main>;
}
