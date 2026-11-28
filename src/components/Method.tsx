"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocale } from "@/i18n/LocaleProvider";
import type { Locale } from "@/i18n/translations";

const CAPTION: Record<Locale, string> = {
  fr: "Chaque chapitre commence par un geste simple : écrire, corriger, recommencer.",
  en: "Every chapter starts with a simple act: write, correct, repeat.",
  de: "Jedes Kapitel beginnt mit einer einfachen Geste: schreiben, korrigieren, wiederholen.",
  ar: "كل فصل يبدأ بفعل بسيط: الكتابة، التصحيح، ثم التكرار.",
};

export function Method() {
  const { t, locale } = useLocale();
  const photoRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        photoRef.current,
        { clipPath: "inset(10% 0% 10% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: photoRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, photoRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="methode" className="section-pad border-b border-hairline bg-paper">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end" data-reveal>
          <div>
            <p className="eyebrow text-cobalt">{t.method.eyebrow}</p>
            <h2 className="display mt-6 max-w-[16ch] text-[clamp(2.6rem,5.4vw,4.6rem)]">
              {t.method.title}
            </h2>
          </div>
          <p className="max-w-[46ch] text-[13px] leading-[1.8] text-ink/65">{t.method.subtitle}</p>
        </div>

        <div className="stitch-rule mt-10" aria-hidden="true" />

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
          <figure ref={photoRef} className="relative min-h-[420px] overflow-hidden border border-hairline bg-muted lg:min-h-full" data-reveal>
            <Image
              src="/images/gptars/method-closeup.webp"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 38vw"
              className="object-cover grayscale-[75%] contrast-[1.05]"
            />
            <div className="absolute inset-0 bg-cobalt/10" aria-hidden="true" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-ink/80 px-5 py-4 text-[11px] leading-relaxed text-white/85">
              {CAPTION[locale]}
              <span className="mt-2 block font-mono text-[8px] uppercase tracking-[0.16em] text-white/45">
                Visual · GPTARB Language Center
              </span>
            </figcaption>
          </figure>

          <ol className="grid gap-px border border-hairline bg-hairline sm:grid-cols-2" data-reveal>
            {t.method.steps.map((step, index) => (
              <li key={step.num} className="flex flex-col bg-surface p-6">
                <span
                  className="index-numeral"
                  style={{ color: ["var(--color-cobalt)", "var(--color-terracotta)", "var(--color-forest)", "var(--color-aubergine)"][index % 4] }}
                  aria-hidden="true"
                >
                  {step.num}
                </span>
                <h3 className="mt-8 text-[16px] font-bold leading-snug">{step.title}</h3>
                <p className="mt-3 text-[12px] leading-[1.75] text-ink/60">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
