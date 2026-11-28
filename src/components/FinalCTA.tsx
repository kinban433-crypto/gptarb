"use client";

import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { site } from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { interpolate } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";

export function FinalCTA() {
  const { t } = useLocale();
  const booking = whatsappUrl(
    interpolate(t.whatsapp.booking, { track: t.hero.card.tracks[0], name: "", phone: "" })
  );

  return (
    <section className="relative overflow-hidden bg-aubergine text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(45deg, rgba(255,255,255,.10) 25%, transparent 25%, transparent 75%, rgba(255,255,255,.10) 75%), linear-gradient(45deg, rgba(255,255,255,.10) 25%, transparent 25%, transparent 75%, rgba(255,255,255,.10) 75%)",
          backgroundSize: "120px 120px",
          backgroundPosition: "0 0, 60px 60px",
        }}
      />
      <div className="shell relative section-pad">
        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div data-reveal>
            <div className="stitch-rule mb-6" style={{ filter: "brightness(1.6)" }} aria-hidden="true" />
            <p className="eyebrow text-terracotta">{t.finalCta.eyebrow}</p>
            <h2 className="display mt-6 max-w-[16ch] text-[clamp(2.8rem,6vw,5.6rem)]">
              {t.finalCta.title}
            </h2>
          </div>
          <div data-reveal>
            <p className="max-w-[38ch] text-[13.5px] leading-[1.8] text-white/75">{t.finalCta.desc}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={booking} target="_blank" rel="noopener noreferrer" className="btn-accent">
                {t.finalCta.cta}
                <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
              </a>
              <a href="#programmes" className="btn-ghost border-white/40 text-white hover:border-white">
                {t.finalCta.secondary}
                <ArrowDownRight size={15} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
            <p className="mt-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
              <MapPin size={13} strokeWidth={1.6} aria-hidden="true" />
              {site.address.full} · {site.hours.days} {site.hours.time}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
