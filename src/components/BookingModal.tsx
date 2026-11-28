"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { site } from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";
import type { Locale } from "@/i18n/translations";
import { interpolate } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";

const DAYS: Record<Locale, string[]> = {
  fr: ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"],
  en: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  de: ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"],
  ar: ["الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
};
const TIMES: Record<Locale, string[]> = {
  fr: ["09:00", "11:00", "14:00", "16:00", "18:30", "20:00"],
  en: ["09:00", "11:00", "14:00", "16:00", "18:30", "20:00"],
  de: ["09:00", "11:00", "14:00", "16:00", "18:30", "20:00"],
  ar: ["٠٩:٠٠", "١١:٠٠", "١٤:٠٠", "١٦:٠٠", "١٨:٣٠", "٢٠:٠٠"],
};

export function BookingModal() {
  const { t, locale } = useLocale();
  const [open, setOpen] = useState(false);
  const [track, setTrack] = useState("");
  const [day, setDay] = useState(DAYS[locale][0]);
  const [time, setTime] = useState(TIMES[locale][1]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const trigger = (event.target as HTMLElement).closest<HTMLElement>("[data-booking]");
      if (!trigger) return;
      setTrack(trigger.dataset.module || trigger.dataset.context || "");
      setDay(trigger.dataset.day || DAYS[locale][0]);
      setTime(trigger.dataset.time || TIMES[locale][1]);
      setOpen(true);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("click", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [locale]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  const base = interpolate(t.whatsapp.booking, {
    track: track || site.name,
    name: name.trim(),
    phone: phone.trim(),
  });
  const message = `${base}\n${t.common.perMonth} — ${day} · ${time}`;

  return (
    <div
      className={`fixed inset-0 z-[80] flex items-center justify-center p-4 transition-opacity duration-200 ${
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!open}
    >
      <button
        type="button"
        className="absolute inset-0 bg-ink/55"
        onClick={() => setOpen(false)}
        aria-label={t.common.close}
        tabIndex={open ? 0 : -1}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="gptarb-booking-title"
        className="hairline-card relative max-h-[92vh] w-full max-w-lg overflow-y-auto p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="eyebrow text-cobalt">{t.hero.card.kicker}</p>
            <h2 id="gptarb-booking-title" className="display mt-3 text-[30px]">
              {t.nav.book}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.common.close}
            className="flex h-11 w-11 items-center justify-center border border-hairline"
            tabIndex={open ? 0 : -1}
          >
            <X size={16} strokeWidth={1.6} />
          </button>
        </div>

        <p className="mt-5 text-[13px] leading-relaxed text-ink/65">{t.hero.card.subtitle}</p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-2">
            <span className="eyebrow text-ink/50">{t.common.name}</span>
            <input
              className="field"
              placeholder={t.common.namePlaceholder}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="eyebrow text-ink/50">{t.common.phone}</span>
            <input
              className="field tabular"
              type="tel"
              placeholder={t.common.phonePlaceholder}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="eyebrow text-ink/50">{t.hero.card.trackLabel}</span>
            <input className="field" value={track} onChange={(e) => setTrack(e.target.value)} />
          </label>
          <label className="flex flex-col gap-2">
            <span className="eyebrow text-ink/50">{t.common.send}</span>
            <select className="field" value={day} onChange={(e) => setDay(e.target.value)}>
              {DAYS[locale].map((value) => <option key={value}>{value}</option>)}
            </select>
          </label>
          <label className="flex flex-col gap-2 sm:col-span-2">
            <span className="eyebrow text-ink/50">{t.hero.card.footnote.split("·")[0]}</span>
            <select className="field" value={time} onChange={(e) => setTime(e.target.value)}>
              {TIMES[locale].map((value) => <option key={value}>{value}</option>)}
            </select>
          </label>
        </div>

        <p dir="auto" className="mt-5 whitespace-pre-line border-t border-hairline pt-4 font-mono text-[10.5px] leading-relaxed text-ink/60">
          {message}
        </p>

        <a
          href={whatsappUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
          className="btn-accent mt-5 w-full"
          tabIndex={open ? 0 : -1}
        >
          {t.hero.card.cta}
          <ArrowUpRightIcon />
        </a>
      </div>
    </div>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 12 12 4M6 4h6v6" />
    </svg>
  );
}
