"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocale } from "@/i18n/LocaleProvider";
import type { Locale } from "@/i18n/translations";

const COPY: Record<
  Locale,
  { eyebrow: string; title: string; body: string; deco: string; palms: string }
> = {
  fr: {
    eyebrow: "CASABLANCA · MAROC",
    title: "Une ville qui apprend.",
    body: "Nous sommes à Casablanca. L’architecture, la lumière et le rythme de la ville font partie de la manière dont nous travaillons chaque jour.",
    deco: "Un palmier devant la façade, Casablanca.",
    palms: "Boulevard planté de palmiers, Casablanca.",
  },
  en: {
    eyebrow: "CASABLANCA · MOROCCO",
    title: "A city that learns.",
    body: "We are in Casablanca. The architecture, the light and the rhythm of the city are part of how we work every day.",
    deco: "A palm tree against the façade, Casablanca.",
    palms: "Palm-lined boulevard, Casablanca.",
  },
  de: {
    eyebrow: "CASABLANCA · MAROKKO",
    title: "Eine Stadt, die lernt.",
    body: "Wir sind in Casablanca. Architektur, Licht und Rhythmus der Stadt sind Teil unserer täglichen Arbeit.",
    deco: "Eine Palme vor der Fassade, Casablanca.",
    palms: "Palmallee in Casablanca.",
  },
  ar: {
    eyebrow: "الدار البيضاء · المغرب",
    title: "مدينة تتعلّم.",
    body: "نحن في الدار البيضاء. العمارة والضوء وإيقاع المدينة جزء من طريقة عملنا كل يوم.",
    deco: "نخلة أمام الواجهة، الدار البيضاء.",
    palms: "شارع مزدان بالنخيل بالدار البيضاء.",
  },
};

export function CasablancaStrip() {
  const { locale } = useLocale();
  const copy = COPY[locale];
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-city-photo]").forEach((element) => {
        gsap.fromTo(
          element,
          { yPercent: -3 },
          {
            yPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-pad border-b border-hairline bg-surface">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end" data-reveal>
          <div>
            <p className="eyebrow text-terracotta">{copy.eyebrow}</p>
            <h2 className="display mt-6 text-[clamp(2.2rem,4.5vw,3.8rem)]">{copy.title}</h2>
          </div>
          <p className="max-w-[48ch] text-[13px] leading-[1.8] text-ink/65">{copy.body}</p>
        </div>

        <div className="mt-11 grid gap-7 lg:grid-cols-[1.25fr_0.75fr] lg:items-center" data-reveal>
          <figure className="relative aspect-[16/10] overflow-hidden border border-hairline bg-muted">
            <div data-city-photo className="absolute inset-0">
              <Image
                src="/images/gptars/casablanca-campus.webp"
                alt={copy.deco}
                fill
                sizes="(max-width: 1024px) 100vw, 62vw"
                className="object-cover object-[50%_32%] grayscale-[70%] contrast-[1.04]"
              />
              <div className="absolute inset-0 bg-brass/10" aria-hidden="true" />
            </div>
          </figure>
          <figcaption className="border-t border-hairline pt-5">
            <p className="eyebrow text-brass">{copy.eyebrow}</p>
            <p className="mt-4 text-[13px] leading-relaxed text-ink/80">{copy.deco}</p>
            <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/40">
              Visual · GPTARB Language Center
            </p>
          </figcaption>
        </div>
      </div>
    </section>
  );
}
