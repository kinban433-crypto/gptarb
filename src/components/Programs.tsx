"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Clock3, Users2 } from "lucide-react";
import { site } from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { interpolate, mad } from "@/lib/format";
import { programs, type CourseId, type Track } from "@/lib/programs";
import { whatsappUrl } from "@/lib/whatsapp";
import { TuitionConfigurator } from "./TuitionConfigurator";

type Filter = "all" | Track;

const PROGRAM_IMAGES: Record<CourseId, string> = {
  deA1B2: "/images/gptars/program-german.webp",
  goethe: "/images/gptars/program-german.webp",
  ielts: "/images/gptars/program-english.webp",
  tcf: "/images/gptars/program-french.webp",
  maths: "/images/gptars/program-bac-math.webp",
  pc: "/images/gptars/program-bac-math.webp",
  svt: "/images/gptars/program-french.webp",
  eco: "/images/gptars/program-french.webp",
  regional: "/images/gptars/program-french.webp",
};

/** Different focus points keep the repeated Bac photo from looking identical. */
const IMAGE_FOCUS: Record<CourseId, string> = {
  deA1B2: "45% 25%",
  goethe: "55% 60%",
  ielts: "35% 40%",
  tcf: "65% 55%",
  maths: "55% 8%",
  pc: "72% 25%",
  svt: "30% 38%",
  eco: "85% 18%",
  regional: "45% 65%",
};

export function Programs() {
  const { t, rtl } = useLocale();
  const [filter, setFilter] = useState<Filter>("all");
  const visible = programs.filter((p) => filter === "all" || p.track === filter);

  return (
    <section id="programmes" className="section-pad border-b border-hairline">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end" data-reveal>
          <div>
            <p className="eyebrow text-terracotta">{t.programs.eyebrow}</p>
            <h2 className="display mt-6 text-[clamp(2.6rem,5.4vw,4.6rem)]">
              {t.programs.title}
            </h2>
          </div>
          <p className="max-w-[46ch] text-[13px] leading-[1.8] text-ink/65">{t.programs.subtitle}</p>
        </div>

        <div className="mt-10 flex flex-wrap gap-1 border-b border-hairline" role="tablist">
          {(["all", "langues", "bac"] as Filter[]).map((value, index) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={filter === value}
              onClick={() => setFilter(value)}
              className={`border-b-2 px-4 pb-3 text-[12px] font-bold transition-colors ${
                filter === value
                  ? "border-cobalt text-cobalt"
                  : "border-transparent text-ink/45 hover:text-ink"
              }`}
            >
              {t.programs.tabs[index]}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((program, index) => {
            const course = t.courses[program.courseId];
            const accent = program.track === "langues"
              ? index % 2 === 0 ? "var(--color-cobalt)" : "var(--color-terracotta)"
              : "var(--color-forest)";
            const message = interpolate(t.whatsapp.program, {
              code: program.code,
              title: course.title,
              schedule: "",
              name: "",
              phone: "",
            });
            return (
              <article
                key={program.code}
                data-reveal
                className="hairline-card group relative flex min-h-[280px] flex-col overflow-hidden bg-paper p-6 transition-transform duration-200 hover:-translate-y-1"
              >
                {/* Faint photo inside the card — matches the programme description. */}
                <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                  <Image
                    src={PROGRAM_IMAGES[program.courseId]}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    style={{ objectPosition: IMAGE_FOCUS[program.courseId] }}
                    className="object-cover opacity-[0.15] mix-blend-multiply grayscale transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        rtl
                          ? "linear-gradient(to left, #F7F4ED 0%, rgba(247,244,237,.96) 42%, rgba(247,244,237,.35) 100%)"
                          : "linear-gradient(to right, #F7F4ED 0%, rgba(247,244,237,.96) 42%, rgba(247,244,237,.35) 100%)",
                    }}
                  />
                </div>

                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <p className="eyebrow tabular" style={{ color: accent }}>
                      {String(visible.indexOf(program) + 1).padStart(2, "0")} / {program.code}
                    </p>
                    <a
                      href={whatsappUrl(message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-11 w-11 shrink-0 items-center justify-center transition-colors"
                      style={{ color: accent }}
                      aria-label={`${t.programs.card.enroll} — ${program.code}`}
                    >
                      <ArrowUpRight size={19} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  </div>

                  <div className="stitch-mark mt-5" aria-hidden="true" />
                  <p className="eyebrow mt-4 text-ink/40">{course.tag}</p>
                  <h3 className="font-editorial mt-2 max-w-[22ch] text-[clamp(27px,3vw,38px)] leading-[1.02] text-ink">
                    {course.title}
                  </h3>
                  <p className="mt-3 max-w-[44ch] text-[12px] leading-[1.7] text-ink/65">{course.desc}</p>

                  <div className="mt-auto pt-5">
                    <div className="flex flex-wrap gap-5 border-t border-hairline pt-4 text-[11px] text-ink/55">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock3 size={13} strokeWidth={1.6} aria-hidden="true" />
                        {program.hours} {t.programs.card.hoursWeek}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users2 size={13} strokeWidth={1.6} aria-hidden="true" />
                        {t.programs.card.group}
                      </span>
                    </div>

                    <div className="mt-4 flex items-end justify-between gap-3">
                      <div>
                        <p className="eyebrow text-ink/40">{t.programs.card.from}</p>
                        <p className="tabular mt-1 text-[24px] font-semibold leading-none">
                          {mad(program.price)} <span className="text-[11px] font-medium text-ink/50">MAD</span>
                        </p>
                        <p className="mt-0.5 text-[10.5px] text-ink/45">{t.common.perMonth}</p>
                      </div>
                      <a
                        href={whatsappUrl(message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] transition-colors hover:text-brass"
                        style={{ color: accent }}
                      >
                        {t.programs.card.enroll} →
                      </a>
                    </div>
                    {program.featured && (
                      <span className="mt-3 inline-block bg-aubergine px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-white">
                        {t.programs.card.diagnostic}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-ink/35">
          {t.common.noCommitment} · {site.address.city}
        </p>

        <TuitionConfigurator />
      </div>
    </section>
  );
}
