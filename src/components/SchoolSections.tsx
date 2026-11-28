"use client";

import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";
import type { Locale } from "@/i18n/translations";
import { whatsappUrl } from "@/lib/whatsapp";

type Item = { title: string; desc: string };
type Copy = {
  strengthsLabel: string; strengthsTitle: string; strengths: Item[];
  clubsLabel: string; clubsTitle: string; clubsDesc: string; clubs: { code: string; title: string; desc: string }[];
  galleryLabel: string; galleryTitle: string;
  whatsapp: string;
};

const COPY: Record<Locale, Copy> = {
  fr: {
    strengthsLabel: "POINTS FORTS", strengthsTitle: "Une école de langues à taille humaine.",
    strengths: [
      { title: "Groupes ≤ 12", desc: "Chaque élève est connu par son formateur." },
      { title: "Examens blancs mensuels", desc: "Un entraînement chronométré et corrigé." },
      { title: "Suivi des parents", desc: "Un bilan clair envoyé sur WhatsApp chaque mois." },
      { title: "Créneaux flexibles", desc: "Soir en semaine et samedi intensif." },
    ],
    clubsLabel: "CLUBS & ACTIVITÉS", clubsTitle: "Apprendre aussi en dehors du cours.",
    clubsDesc: "Des ateliers hebdomadaires pour pratiquer la langue, préparer un examen et se retrouver entre élèves.",
    clubs: [
      { code: "DE-CLUB", title: "Club Allemand", desc: "Conversation hebdomadaire, préparation Goethe et dossier Ausbildung." },
      { code: "EN-LAB", title: "IELTS Lab", desc: "Mock exams complets et entraînement à l'expression orale." },
      { code: "FR-ATL", title: "Atelier TCF", desc: "Compréhension, expression écrite et vocabulaire du test." },
      { code: "BAC-PLUS", title: "Groupe Bac", desc: "Annales corrigées et examens blancs en condition réelle." },
    ],
    galleryLabel: "GALERIE", galleryTitle: "Notre quotidien.",
    whatsapp: "Écrire sur WhatsApp",
  },
  en: {
    strengthsLabel: "STRENGTHS", strengthsTitle: "A language school on a human scale.",
    strengths: [
      { title: "Groups ≤ 12", desc: "Every student is known by their teacher." },
      { title: "Monthly mock exams", desc: "Timed practice with detailed feedback." },
      { title: "Parent tracking", desc: "A clear monthly report on WhatsApp." },
      { title: "Flexible schedules", desc: "Weekday evenings and Saturday intensives." },
    ],
    clubsLabel: "CLUBS & ACTIVITIES", clubsTitle: "Learning beyond the classroom.",
    clubsDesc: "Weekly workshops to practise the language, prepare an exam and meet other students.",
    clubs: [
      { code: "DE-CLUB", title: "German Club", desc: "Weekly conversation, Goethe prep and Ausbildung applications." },
      { code: "EN-LAB", title: "IELTS Lab", desc: "Full mock exams and speaking practice." },
      { code: "FR-ATL", title: "TCF Workshop", desc: "Comprehension, written expression and test vocabulary." },
      { code: "BAC-PLUS", title: "Bac Group", desc: "Corrected past papers and real-condition mock exams." },
    ],
    galleryLabel: "GALLERY", galleryTitle: "Everyday life at GPTARB.",
    whatsapp: "Message us on WhatsApp",
  },
  de: {
    strengthsLabel: "STÄRKEN", strengthsTitle: "Eine Sprachschule in menschlichem Maßstab.",
    strengths: [
      { title: "Gruppen ≤ 12", desc: "Jede Schülerin, jeder Schüler ist der Lehrkraft bekannt." },
      { title: "Monatliche Probeklausuren", desc: "Zeitbegrenztes Training mit ausführlicher Korrektur." },
      { title: "Elterntracking", desc: "Ein klarer Monatsbericht auf WhatsApp." },
      { title: "Flexible Termine", desc: "Abends unter der Woche und samstags intensiv." },
    ],
    clubsLabel: "CLUBS & AKTIVITÄTEN", clubsTitle: "Lernen über den Unterricht hinaus.",
    clubsDesc: "Wöchentliche Workshops zum Üben, zur Prüfungsvorbereitung und zum Austausch.",
    clubs: [
      { code: "DE-CLUB", title: "Deutsch-Club", desc: "Wöchentliche Konversation, Goethe-Vorbereitung und Ausbildung." },
      { code: "EN-LAB", title: "IELTS Lab", desc: "Vollständige Probeklausuren und Sprechtraining." },
      { code: "FR-ATL", title: "TCF-Atelier", desc: "Verstehen, schriftlicher Ausdruck und Testwortschatz." },
      { code: "BAC-PLUS", title: "Bac-Gruppe", desc: "Korrigierte Altklausuren und Probeklausuren." },
    ],
    galleryLabel: "GALERIE", galleryTitle: "Unser Alltag.",
    whatsapp: "Auf WhatsApp schreiben",
  },
  ar: {
    strengthsLabel: "نقاط القوة", strengthsTitle: "مدرسة لغات بحجم إنساني.",
    strengths: [
      { title: "مجموعات ≤ 12", desc: "كل تلميذ معروف من قبل أستاذه." },
      { title: "اختبارات تجريبية شهرية", desc: "تدريب موقوت مع تصحيح مفصل." },
      { title: "متابعة الأولياء", desc: "تقرير واضح شهرياً عبر واتساب." },
      { title: "مواعيد مرنة", desc: "مساءً أيام الأسبوع وسبت مكثف." },
    ],
    clubsLabel: "الأندية والأنشطة", clubsTitle: "تعلّم خارج القسم أيضاً.",
    clubsDesc: "ورش أسبوعية لممارسة اللغة والاستعداد للامتحان والالتقاء بالتلاميذ.",
    clubs: [
      { code: "DE-CLUB", title: "نادي الألمانية", desc: "حوار أسبوعي وتحضير غوته وملف التكوين المهني." },
      { code: "EN-LAB", title: "IELTS Lab", desc: "اختبارات تجريبية كاملة وتدريب على المحادثة." },
      { code: "FR-ATL", title: "ورشة TCF", desc: "الفهم والتعبير الكتابي ومفردات الاختبار." },
      { code: "BAC-PLUS", title: "مجموعة البكالوريا", desc: "امتحانات مصححة وتجريبية في ظروف حقيقية." },
    ],
    galleryLabel: "المعرض", galleryTitle: "يومياتنا.",
    whatsapp: "راسلنا على واتساب",
  },
};

const STRENGTH_PHOTOS = [
  "/images/gptars/program-german.webp",
  "/images/gptars/hero-architecture.webp",
  "/images/gptars/program-bac-math.webp",
  "/images/gptars/casablanca-campus.webp",
];
const GALLERY_PHOTOS = [
  "/images/gptars/hero-architecture.webp",
  "/images/gptars/program-german.webp",
  "/images/gptars/program-bac-math.webp",
  "/images/gptars/casablanca-campus.webp",
];

export function UtilityBar() {
  const { locale } = useLocale();
  const copy = COPY[locale];
  return (
    <div className="border-b border-white/10 bg-ink text-white/70">
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-2.5 font-mono text-[9px] uppercase tracking-[0.14em]">
        <span className="inline-flex items-center gap-2"><MapPin size={12} aria-hidden="true" />{site.address.full}</span>
        <span className="inline-flex items-center gap-2"><Mail size={12} aria-hidden="true" />{site.contact.email}</span>
        <span className="inline-flex items-center gap-2"><Phone size={12} aria-hidden="true" />{site.contact.phoneDisplay}</span>
        <a
          href={whatsappUrl("")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-white hover:text-brass"
        >
          <ArrowUpRight size={12} aria-hidden="true" />
          <span>{copy.whatsapp}</span>
        </a>
      </div>
    </div>
  );
}

export function Strengths() {
  const { locale } = useLocale();
  const copy = COPY[locale];
  return (
    <section id="services" className="section-pad border-b border-hairline bg-surface">
      <div className="shell">
        <p className="eyebrow text-brass">{copy.strengthsLabel}</p>
        <h2 className="display mt-5 max-w-[20ch] text-[clamp(2rem,4vw,3.4rem)]">{copy.strengthsTitle}</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
          {copy.strengths.map((item, index) => (
            <article key={item.title} className="group border border-hairline">
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={STRENGTH_PHOTOS[index]}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
              </div>
              <div className="p-5">
                <h3 className="font-editorial text-[24px] leading-tight">{item.title}</h3>
                <p className="mt-2 text-[12px] leading-relaxed text-ink/60">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Clubs() {
  const { locale } = useLocale();
  const copy = COPY[locale];
  return (
    <section id="clubs" className="section-pad border-b border-hairline bg-muted/40">
      <div className="shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div data-reveal>
          <p className="eyebrow text-brass">{copy.clubsLabel}</p>
          <h2 className="display mt-5 max-w-[14ch] text-[clamp(2rem,4vw,3.4rem)]">{copy.clubsTitle}</h2>
          <p className="mt-5 max-w-[40ch] text-[13px] leading-relaxed text-ink/65">{copy.clubsDesc}</p>
        </div>
        <div className="border-t border-ink" data-reveal>
          {copy.clubs.map((club) => (
            <div key={club.code} className="grid gap-2 border-b border-hairline py-6 md:grid-cols-[100px_1fr]">
              <span className="tabular text-[10px] font-semibold text-cobalt">{club.code}</span>
              <div>
                <h3 className="font-editorial text-[26px] leading-tight">{club.title}</h3>
                <p className="mt-2 text-[12px] leading-relaxed text-ink/60">{club.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  const { locale } = useLocale();
  const copy = COPY[locale];
  return (
    <section id="gallery" className="section-pad border-b border-hairline bg-surface">
      <div className="shell">
        <p className="eyebrow text-brass">{copy.galleryLabel}</p>
        <h2 className="display mt-5 text-[clamp(2rem,4vw,3.4rem)]">{copy.galleryTitle}</h2>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
          {GALLERY_PHOTOS.map((src, index) => (
            <figure key={src} className="relative aspect-[4/5] overflow-hidden border border-hairline bg-muted">
              <Image
                src={src}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, 25vw"
                className={`object-cover grayscale-[70%] ${index % 2 ? "object-[60%_40%]" : "object-center"}`}
              />
              <div className="absolute inset-0 bg-brass/10" aria-hidden="true" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
