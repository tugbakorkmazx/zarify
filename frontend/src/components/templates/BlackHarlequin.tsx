"use client";

import Image from "next/image";
import { Cormorant_Garamond, Great_Vibes, Monsieur_La_Doulaise } from "next/font/google";
import type { ComponentProps } from "react";
import { RsvpSection } from "@/components/invitation/RsvpSection";
import { formatDateLine } from "@/lib/formatDateLine";
import { useI18n } from "@/lib/i18n";
import { useCountdown } from "@/lib/useCountdown";
import { venueDirectionsUrl } from "@/lib/mapUrl";
import { engagementCopy } from "@/lib/engagementCopy";
import type { HerbaryumTemplate } from "./HerbaryumTemplate";
import styles from "./BlackHarlequin.module.css";

const script = Great_Vibes({ weight: "400", subsets: ["latin", "latin-ext"], variable: "--harlequin-script" });
const coverScript = Monsieur_La_Doulaise({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--harlequin-cover-script",
  adjustFontFallback: false,
});
const serif = Cormorant_Garamond({ weight: ["400", "600"], subsets: ["latin", "latin-ext"], variable: "--harlequin-serif" });
const assets = "/black-harlequin";

function Divider() {
  return <Image className={styles.divider} src={`${assets}/ornamental-divider.png`} alt="" width={736} height={280} unoptimized />;
}

function coverNameSize(name: string) {
  if (name.length > 52) return styles.extendedName;
  if (name.length > 26) return styles.longName;
  if (name.length > 13) return styles.mediumName;
  return undefined;
}

export function BlackHarlequinFrame({
  names, date, dateTime, label, miniature = false,
}: { names: string; date: string; dateTime: string; label: string; miniature?: boolean }) {
  const [firstName, ...rest] = names.split(" & ");
  const secondName = rest.join(" & ");
  const Names = miniature ? "div" : "h1";
  return (
    <div className={`${styles.frame} ${serif.variable} ${miniature ? styles.miniatureFrame : ""}`} aria-hidden={miniature || undefined}>
      <Image src={`${assets}/gold-frame-display.webp`} alt="" width={1200} height={1697} unoptimized preload={!miniature} />
      <div className={`${styles.inscription} ${coverScript.variable}`}>
        <p className={styles.coverLabel}>{label}</p>
        <Names className={`${styles.coverNames} ${/[ĞğİŞş]/u.test(names) ? styles.extendedScript : ""}`}>
          <span className={coverNameSize(firstName)}>{firstName}</span>
          {secondName && <><Divider /><span className={coverNameSize(secondName)}>{secondName}</span></>}
        </Names>
        <time dateTime={dateTime}>{date}</time>
      </div>
    </div>
  );
}

export function BlackHarlequin({
  eventDate, eventType, names = "Elif & Kerem", dateLine, timeLine, venueName, venueAddress,
  content, rsvpEnabled = true, invitationSlug, rsvpClosesAtUtc,
}: ComponentProps<typeof HerbaryumTemplate> & { timeLine?: string }) {
  const { t, lang } = useI18n();
  const tr = lang === "tr";
  const engagement = eventType === "nisan" ? engagementCopy(lang) : undefined;
  const countdown = useCountdown(eventDate);
  const date = dateLine ?? formatDateLine("2027-06-12", lang);
  const time = timeLine ?? new Intl.DateTimeFormat(tr ? "tr-TR" : "en-GB", {
    hour: "2-digit", minute: "2-digit", timeZone: "Europe/Istanbul",
  }).format(eventDate);
  const message = content ? content.storyText : engagement?.message ?? (tr
    ? "Birlikte yazacağımız yeni hikâyenin ilk gününde sizi de yanımızda görmek isteriz."
    : "We would love you to join us for the first day of our next chapter.");
  const schedule = content ? content.schedule : (engagement?.schedule ?? t.schedule.items);
  const destination = venueName ?? t.venue.name;
  const address = venueAddress ?? t.venue.address;
  const directions = venueDirectionsUrl(destination, address);
  const units = [
    [countdown.days, t.countdown.days], [countdown.hours, t.countdown.hours],
    [countdown.minutes, t.countdown.minutes], [countdown.seconds, t.countdown.seconds],
  ];

  return (
    <div className={`${styles.ground} ${script.variable} ${serif.variable}`}>
      <article className={styles.invitation}>
        <header className={styles.cover}>
          <BlackHarlequinFrame names={names} date={date} dateTime={eventDate.toISOString()}
            label={engagement?.label ?? (tr ? "Düğün Davetiyesi" : "Wedding Invitation")} />
        </header>
        <section className={styles.section}>
          <h2>{engagement?.invitation ?? (tr ? "Düğünümüze davetlisiniz" : "You are invited")}</h2>
          {message && <p className={styles.message}>{message}</p>}
          <p className={styles.date}>{date}</p>
          <Divider />
          <div className={styles.photographs}>
            <Image src={`${assets}/holding-hands.jpg`} alt={tr ? "El ele tutuşan çift" : "Couple holding hands"} width={735} height={1008} sizes="(max-width: 760px) 47vw, 320px" />
            <Image src={`${assets}/wedding-rings.jpg`} alt={tr ? "Alyanslar" : "Wedding rings"} width={736} height={920} sizes="(max-width: 760px) 35vw, 240px" />
          </div>
        </section>
        <section className={`${styles.section} ${styles.dark}`}>
          <h2>{tr ? "Büyük güne doğru" : engagement ? "Until the engagement" : "Until the wedding"}</h2>
          <p className={styles.date}>{date} · {time}</p>
          <dl className={styles.countdown}>
            {units.map(([value, label]) => (
              <div key={label}><dt>{label}</dt><dd>{String(value).padStart(2, "0")}</dd></div>
            ))}
          </dl>
        </section>
        <section className={styles.section}>
          <h2>{tr ? "Buluşma yeri" : "Where we meet"}</h2>
          <p className={styles.venue}>{destination}</p>
          <p className={styles.message}>{address}</p>
          <p className={styles.date}>{time}</p>
          {directions && <a className={styles.directions} href={directions} target="_blank" rel="noopener noreferrer">
            {tr ? "Yol Tarifi Al" : "Get directions"}
          </a>}
          <Divider />
        </section>
        {schedule.length > 0 && (
          <section className={styles.section}>
            <h2>{tr ? "Günün akışı" : "Order of the day"}</h2>
            <ol className={styles.schedule}>
              {schedule.map((item, index) => (
                <li key={index}>
                  <time>{item.time.slice(0, 5)}</time>
                  <div><h3>{item.title}</h3>{item.description && <p>{item.description}</p>}</div>
                </li>
              ))}
            </ol>
          </section>
        )}
        {rsvpEnabled && (
          <section className={styles.section}>
            <Divider />
            <h2>{t.rsvp.heading}</h2>
            <p className={styles.message}>{t.rsvp.intro}</p>
            <RsvpSection bookPage names={names} invitationSlug={invitationSlug}
              deadline={content?.rsvpDeadline} closesAtUtc={rsvpClosesAtUtc} />
          </section>
        )}
        <footer className={`${styles.section} ${styles.closing}`}>
          <Divider />
          <p>{tr ? "Bu günü bizimle paylaşacağınız için teşekkür ederiz." : "Thank you for sharing this day with us."}</p>
          <p className={styles.signature}>{names}</p>
        </footer>
      </article>
    </div>
  );
}
