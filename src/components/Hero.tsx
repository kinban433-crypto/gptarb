"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowUpRight, Check } from "lucide-react";
import { site } from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";
import type { Locale } from "@/i18n/translations";
import { interpolate } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";

const LADDER: Record<Locale, string[]> = {
  fr: ["Débutant", "Élémentaire", "Intermédiaire", "Autonome", "Avancé", "Maîtrise"],
  en: ["Beginner", "Elementary", "Intermediate", "Upper-intermediate", "Advanced", "Mastery"],
  de: ["Anfänger", "Grundstufe", "Mittelstufe", "Oberstufe", "Fortgeschritten", "Meisterschaft"],
  ar: ["مبتدئ", "أساسي", "متوسط", "فوق المتوسط", "متقدم", "إتقان"],
};
const CODES = ["A1", "A2", "B1", "B2", "C1", "C2"];

type LevelCopy = { exam: string; outcome: string; duration: string; cohort: string };
type CefrCopy = {
  objectiveLabel: string;
  durationLabel: string;
  cohortLabel: string;
  test: string;
  pdf: string;
  testMsg: string;
  pdfMsg: string;
  levels: LevelCopy[];
};

/** Mini-diagnostic copy, colocated with the control that owns it. */
const CEFR: Record<Locale, CefrCopy> = {
  fr: {
    objectiveLabel: "Objectif", durationLabel: "Durée estimée", cohortLabel: "Prochaine rentrée",
    test: "Tester mon niveau (2 min)",
    pdf: "Recevoir le programme PDF sur WhatsApp",
    testMsg: "Bonjour GPTARB, je souhaite tester mon niveau {level} (test de 2 minutes).",
    pdfMsg: "Bonjour GPTARB, merci d'envoyer le programme PDF du niveau {level} sur WhatsApp.",
    levels: [
      { exam: "Goethe-Zertifikat A1 / TELC A1", outcome: "Premiers échanges et intégration quotidienne", duration: "8 semaines", cohort: "Lundi prochain — cours du soir ou samedi" },
      { exam: "Goethe-Zertifikat A2 / TELC A2", outcome: "Regroupement familial et voyages", duration: "9 semaines", cohort: "Lundi prochain — cours du soir ou samedi" },
      { exam: "Goethe-Zertifikat B1 / TELC B1", outcome: "Regroupement familial et études en Allemagne", duration: "10 semaines", cohort: "Lundi prochain — cours du soir ou samedi" },
      { exam: "Goethe-Zertifikat B2 / TELC B2", outcome: "Ausbildung et études universitaires", duration: "12 semaines", cohort: "Lundi prochain — cours du soir ou samedi" },
      { exam: "Goethe-Zertifikat C1", outcome: "Études avancées et milieu professionnel", duration: "14 semaines", cohort: "Lundi prochain — cours du soir ou samedi" },
      { exam: "Goethe-Zertifikat C2", outcome: "Maîtrise académique et professionnelle", duration: "16 semaines", cohort: "Lundi prochain — cours du soir ou samedi" },
    ],
  },
  en: {
    objectiveLabel: "Goal", durationLabel: "Estimated length", cohortLabel: "Next cohort",
    test: "Test my level (2 min)",
    pdf: "Get the programme PDF on WhatsApp",
    testMsg: "Hello GPTARB, I'd like to test my {level} level (2-minute test).",
    pdfMsg: "Hello GPTARB, please send the {level} programme PDF on WhatsApp.",
    levels: [
      { exam: "Goethe-Zertifikat A1 / TELC A1", outcome: "First conversations and everyday integration", duration: "8 weeks", cohort: "Next Monday — evening or Saturday classes" },
      { exam: "Goethe-Zertifikat A2 / TELC A2", outcome: "Family reunion and travel", duration: "9 weeks", cohort: "Next Monday — evening or Saturday classes" },
      { exam: "Goethe-Zertifikat B1 / TELC B1", outcome: "Family reunion and studies in Germany", duration: "10 weeks", cohort: "Next Monday — evening or Saturday classes" },
      { exam: "Goethe-Zertifikat B2 / TELC B2", outcome: "Ausbildung and university studies", duration: "12 weeks", cohort: "Next Monday — evening or Saturday classes" },
      { exam: "Goethe-Zertifikat C1", outcome: "Advanced studies and professional life", duration: "14 weeks", cohort: "Next Monday — evening or Saturday classes" },
      { exam: "Goethe-Zertifikat C2", outcome: "Academic and professional mastery", duration: "16 weeks", cohort: "Next Monday — evening or Saturday classes" },
    ],
  },
  de: {
    objectiveLabel: "Ziel", durationLabel: "Geschätzte Dauer", cohortLabel: "Nächster Kursbeginn",
    test: "Niveau testen (2 Min.)",
    pdf: "Programm-PDF auf WhatsApp erhalten",
    testMsg: "Guten Tag GPTARB, ich möchte mein {level}-Niveau testen (2-Minuten-Test).",
    pdfMsg: "Guten Tag GPTARB, bitte senden Sie das Programm-PDF für {level} auf WhatsApp.",
    levels: [
      { exam: "Goethe-Zertifikat A1 / TELC A1", outcome: "Erste Gespräche und Alltagseingliederung", duration: "8 Wochen", cohort: "Nächsten Montag — Abend- oder Samstagskurs" },
      { exam: "Goethe-Zertifikat A2 / TELC A2", outcome: "Familiennachzug und Reisen", duration: "9 Wochen", cohort: "Nächsten Montag — Abend- oder Samstagskurs" },
      { exam: "Goethe-Zertifikat B1 / TELC B1", outcome: "Familiennachzug und Studium in Deutschland", duration: "10 Wochen", cohort: "Nächsten Montag — Abend- oder Samstagskurs" },
      { exam: "Goethe-Zertifikat B2 / TELC B2", outcome: "Ausbildung und Universitätsstudium", duration: "12 Wochen", cohort: "Nächsten Montag — Abend- oder Samstagskurs" },
      { exam: "Goethe-Zertifikat C1", outcome: "Fortgeschrittenes Studium und Berufsleben", duration: "14 Wochen", cohort: "Nächsten Montag — Abend- oder Samstagskurs" },
      { exam: "Goethe-Zertifikat C2", outcome: "Akademische und berufliche Meisterschaft", duration: "16 Wochen", cohort: "Nächsten Montag — Abend- oder Samstagskurs" },
    ],
  },
  ar: {
    objectiveLabel: "الهدف", durationLabel: "المدة التقديرية", cohortLabel: "الدورة القادمة",
    test: "اختبر مستواي (دقيقتان)",
    pdf: "استلم البرنامج PDF على واتساب",
    testMsg: "مرحباً GPTARB، أود اختبار مستواي {level} (اختبار دقيقتان).",
    pdfMsg: "مرحباً GPTARB، يرجى إرسال برنامج مستوى {level} على واتساب.",
    levels: [
      { exam: "شهادة غوته A1 / TELC A1", outcome: "أول حوار والاندماج اليومي", duration: "٨ أسابيع", cohort: "الاثنين القادم — مساءً أو سبت" },
      { exam: "شهادة غوته A2 / TELC A2", outcome: "لم شمل الأسرة والسفر", duration: "٩ أسابيع", cohort: "الاثنين القادم — مساءً أو سبت" },
      { exam: "شهادة غوته B1 / TELC B1", outcome: "لم شمل الأسرة والدراسة في ألمانيا", duration: "١٠ أسابيع", cohort: "الاثنين القادم — مساءً أو سبت" },
      { exam: "شهادة غوته B2 / TELC B2", outcome: "التكوين المهني والدراسة الجامعية", duration: "١٢ أسبوعاً", cohort: "الاثنين القادم — مساءً أو سبت" },
      { exam: "شهادة غوته C1", outcome: "الدراسات المتقدمة والحياة المهنية", duration: "١٤ أسبوعاً", cohort: "الاثنين القادم — مساءً أو سبت" },
      { exam: "شهادة غوته C2", outcome: "الإتقان الأكاديمي والمهني", duration: "١٦ أسبوعاً", cohort: "الاثنين القادم — مساءً أو سبت" },
    ],
  },
};

export function Hero() {
  const { t, locale } = useLocale();
  const [level, setLevel] = useState(2);
  const sectionRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const cefr = CEFR[locale];
  const info = cefr.levels[level];
  const testHref = whatsappUrl(interpolate(cefr.testMsg, { level: CODES[level] }));
  const pdfHref = whatsappUrl(interpolate(cefr.pdfMsg, { level: CODES[level] }));

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    let ctx: gsap.Context | undefined;
    let timer = 0;
    let idle = 0;

    const boot = () => {
      ctx = gsap.context(() => {
        // Parallax on the daylight photo — transform only.
        gsap.fromTo(
          backdropRef.current,
          { yPercent: -6, scale: 1 },
          {
            yPercent: 6,
            scale: 1.06,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        );

        // Initial-load choreography: headline lines → gold rule → card.
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.fromTo(
          "[data-hero-line]",
          { y: 32, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.12 }
        )
          .fromTo(
            ruleRef.current,
            { scaleX: 0 },
            { scaleX: 1, duration: 0.7, ease: "power2.out" },
            "-=0.45"
          )
          .fromTo(
            cardRef.current,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8 },
            "-=0.6"
          )
          .fromTo(
            "[data-hero-fade]",
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 },
            "-=0.55"
          );
      }, sectionRef);
    };

    // Boot after hydration + load so GSAP's inline styles never create a
    // server/client mismatch.
    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        idle = window.requestIdleCallback(boot, { timeout: 300 });
      } else {
        timer = window.setTimeout(boot, 120);
      }
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      window.removeEventListener("load", schedule);
      window.clearTimeout(timer);
      if (idle && typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle);
      ctx?.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} id="top" className="relative overflow-hidden border-b border-hairline">
      {/* Rich daylight study architecture — no video, no WebGL. */}
      <div ref={backdropRef} className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/images/gptars/hero-architecture.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          style={{ opacity: 0.9 }}
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background: locale === "ar"
            ? "linear-gradient(to left, #F6F5F0 48%, rgba(246,245,240,0.45) 100%)"
            : "linear-gradient(90deg, #F6F5F0 48%, rgba(246,245,240,0.45) 100%)",
        }}
      />

      <div className="shell relative z-10 grid gap-14 py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-20 lg:py-28">
        <div>
          <div className="flex items-center gap-3" data-hero-fade>
            <span className="h-2 w-2 bg-brass" aria-hidden="true" />
            <p className="eyebrow text-cobalt">{site.name} · {t.hero.eyebrow}</p>
          </div>

          <h1
            className="display mt-7 text-[clamp(2.75rem,4.5vw,4.25rem)] tracking-[-0.045em]"
            style={{ lineHeight: 1.04 }}
          >
            <span className="block" data-hero-line>{t.hero.h1Line1}</span>
            <span className="relative mt-1 block w-fit text-cobalt" data-hero-line>
              {t.hero.h1Line2}
              <span
                ref={ruleRef}
                className="absolute -bottom-2 start-0 h-[6px] w-full origin-start bg-brass"
                aria-hidden="true"
              />
            </span>
          </h1>

          <div className="mt-9 grid gap-5 border-t border-hairline pt-6 sm:grid-cols-2" data-hero-fade>
            <div>
              <p className="eyebrow mb-2 text-brass">{t.hero.parentsLabel}</p>
              <p className="max-w-[40ch] text-[13px] leading-[1.7] text-ink/70">{t.hero.subParents}</p>
            </div>
            <div>
              <p className="eyebrow mb-2 text-forest">{t.hero.studentsLabel}</p>
              <p className="max-w-[40ch] text-[13px] leading-[1.7] text-ink/70">{t.hero.subStudents}</p>
            </div>
          </div>

          <ul className="mt-7 flex flex-wrap gap-2" data-hero-fade>
            {t.hero.pills.map((pill) => (
              <li key={pill} className="inline-flex items-center gap-2 border border-hairline bg-surface px-3 py-1.5 text-[11px] font-semibold">
                <Check size={13} strokeWidth={2.4} className="text-forest" aria-hidden="true" />
                {pill}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4" data-hero-fade>
            <a href="#orientation" className="btn-primary">
              {t.nav.orientation}
              <ArrowDownRight size={15} strokeWidth={2} aria-hidden="true" />
            </a>
            <a href="#programmes" className="btn-ghost">
              {t.nav.programs}
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* CEFR mini-diagnostic */}
        <div ref={cardRef} className="hairline-card bg-surface/95 p-6 sm:p-8">
          <div className="flex items-baseline justify-between gap-4">
            <p className="eyebrow text-ink/45">CEFR · A1 → C2</p>
            <span className="tabular text-[11px] font-semibold text-cobalt">
              {CODES[level]} / {CODES.length}
            </span>
          </div>

          <div className="mt-7 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {CODES.map((code, index) => {
              const active = index === level;
              const passed = index < level;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLevel(index)}
                  aria-pressed={active}
                  className="ladder-step flex h-16 flex-col items-center justify-center border text-center"
                  style={{
                    background: active
                      ? "var(--color-cobalt)"
                      : passed
                        ? "rgba(13,92,70,.10)"
                        : "var(--color-surface)",
                    color: active ? "#fff" : "var(--color-ink)",
                    borderColor: active ? "var(--color-cobalt)" : "var(--color-hairline)",
                  }}
                >
                  <span className="tabular text-[15px] font-semibold">{code}</span>
                  <span className="mt-1 text-[8px] uppercase tracking-wider opacity-65">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 border-t border-hairline pt-5">
            <p className="font-display text-[26px] leading-tight">{LADDER[locale][level]}</p>
            <p className="mt-3 text-[12px] leading-relaxed text-ink/75">
              <span className="eyebrow me-1 text-brass">{cefr.objectiveLabel}</span>
              {info.exam}
            </p>
            <p className="mt-1 text-[12px] leading-relaxed text-ink/60">{info.outcome}</p>
            <p className="tabular mt-2 text-[11px] text-ink/55">
              {cefr.durationLabel} : {info.duration}
            </p>
            <p className="mt-2 text-[11px] font-semibold text-cobalt">
              {cefr.cohortLabel} : {info.cohort}
            </p>
          </div>

          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            <a href={testHref} target="_blank" rel="noopener noreferrer" className="btn-primary">
              {cefr.test}
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </a>
            <a href={pdfHref} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              {cefr.pdf}
            </a>
          </div>
        </div>
      </div>

      <p className="pointer-events-none absolute bottom-16 end-[var(--gutter)] z-10 font-mono text-[8px] uppercase tracking-[0.16em] text-ink/35">
        Visual · GPTARB Language Center
      </p>
    </section>
  );
}
