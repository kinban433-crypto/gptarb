"use client";

import { useLocale } from "@/i18n/LocaleProvider";
import type { Locale } from "@/i18n/translations";

const COPY: Record<Locale, { eyebrow: string; title: string; sub: string; rows: [string, string, number][]; note: string }> = {
  fr: {
    eyebrow: "RÉSULTATS & ÉCHÉANCES",
    title: "Des objectifs chiffrés, pas des promesses.",
    sub: "Chaque module vise un examen daté. Voici les cibles que nous préparons et les repères que nous suivons chaque mois.",
    rows: [
      ["Goethe A1 → B2", "Allemand · telc & Goethe", 94],
      ["IELTS Academic", "Band 7.5+ visé", 88],
      ["TCF Canada / DAP", "Score seuil visé", 91],
      ["Bac Maroc", "Mention Bien & Très Bien", 86],
    ],
    note: "Objectifs de progression suivis en examens blancs chronométrés. Résultats indicatifs mis à jour chaque session.",
  },
  en: {
    eyebrow: "RESULTS & DEADLINES",
    title: "Numbered goals, not promises.",
    sub: "Every module targets a dated exam. Here are the certifications we prepare and the benchmarks we track monthly.",
    rows: [
      ["Goethe A1 → B2", "German · telc & Goethe", 94],
      ["IELTS Academic", "Target Band 7.5+", 88],
      ["TCF Canada / DAP", "Target threshold score", 91],
      ["Moroccan Bac", "Distinction & High Distinction", 86],
    ],
    note: "Progress goals tracked through timed mock exams. Indicative results updated each session.",
  },
  de: {
    eyebrow: "ERGEBNISSE & TERMINE",
    title: "Bezahlbare Ziele statt Versprechen.",
    sub: "Jedes Modul zielt auf eine Prüfung mit Datum. Hier sind die Zertifikate und Monatswerte, die wir verfolgen.",
    rows: [
      ["Goethe A1 → B2", "Deutsch · telc & Goethe", 94],
      ["IELTS Academic", "Ziel Band 7,5+", 88],
      ["TCF Canada / DAP", "Zielwert", 91],
      ["Marokkanisches Bac", "Gute & sehr gute Abschlüsse", 86],
    ],
    note: "Fortschrittsziele in zeitbegrenzten Probeklausuren. Indikative Werte, jede Session aktualisiert.",
  },
  ar: {
    eyebrow: "النتائج والمواعيد",
    title: "أهداف مرقّمة، لا وعود.",
    sub: "كل وحدة تستهدف امتحاناً بتاريخ محدد. إليك الشهادات والمؤشرات التي نتابعها كل شهر.",
    rows: [
      ["غوته A1 → B2", "الألمانية · telc وغوته", 94],
      ["IELTS Academic", "الهدف 7.5+", 88],
      ["TCF كندا / DAP", "الدرجة المستهدفة", 91],
      ["البكالوريا المغربية", "حسن وجميل جدا", 86],
    ],
    note: "أهداف تقدم تُتابع عبر اختبارات تجريبية موقوتة. مؤشرات إرشادية تُحدّث كل دورة.",
  },
};

export function Results() {
  const { locale } = useLocale();
  const copy = COPY[locale];

  return (
    <section className="section-pad border-b border-hairline bg-aubergine text-white">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-end" data-reveal>
          <div>
            <p className="eyebrow text-terracotta">{copy.eyebrow}</p>
            <h2 className="display mt-6 max-w-[18ch] text-[clamp(2.4rem,5vw,4.2rem)]">{copy.title}</h2>
          </div>
          <p className="max-w-[46ch] text-[13px] leading-[1.8] text-white/70">{copy.sub}</p>
        </div>

        <div className="mt-12 border-t border-white/20" data-reveal>
          {copy.rows.map(([label, detail, value], index) => (
            <div key={label} className="grid gap-4 border-b border-white/20 py-6 md:grid-cols-[1.1fr_1fr_0.5fr] md:items-center">
              <p className="font-display text-[clamp(1.2rem,2.4vw,2rem)] leading-tight">{label}</p>
              <p className="text-[12px] text-white/60">{detail}</p>
              <div className="flex items-center gap-3">
                <div className="h-1.5 flex-1 bg-white/15">
                  <div
                    className="h-full"
                    style={{
                      width: `${value}%`,
                      background: ["#4FD1A5", "#D9A441", "#7FB69A", "#C9A45C"][index % 4],
                    }}
                  />
                </div>
                <span className="tabular text-[13px] font-semibold">{value}%</span>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-white/40">
          {copy.note}
        </p>
      </div>
    </section>
  );
}
