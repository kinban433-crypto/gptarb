"use client";

import { useId, useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { interpolate } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";

export function FAQ() {
  const { t } = useLocale();
  const uid = useId();
  const [open, setOpen] = useState<number | null>(0);
  const message = interpolate(t.whatsapp.general, { name: "", phone: "" });

  return (
    <section id="faq" className="section-pad border-b border-hairline">
      <div className="shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div data-reveal>
          <p className="eyebrow text-terracotta">{t.faq.eyebrow}</p>
          <h2 className="display mt-6 max-w-[14ch] text-[clamp(2.2rem,4vw,3.6rem)]">{t.faq.title}</h2>
          <p className="mt-5 max-w-[36ch] text-[13px] leading-[1.8] text-ink/65">{t.faq.subtitle}</p>
          <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-7">
            {t.faq.contactCta}
            <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>

        <div className="border-t border-ink" data-reveal>
          {t.faq.items.map((item, index) => {
            const isOpen = open === index;
            return (
              <div key={item.q} className="border-b border-hairline">
                <h3>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-5 py-5 text-start"
                    aria-expanded={isOpen}
                    aria-controls={`${uid}-panel-${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                  >
                    <span className={`text-[13.5px] font-bold leading-snug ${isOpen ? "text-cobalt" : ""}`}>
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-7 w-7 shrink-0 items-center justify-center ${
                        isOpen ? "bg-cobalt text-white" : "border border-hairline"
                      }`}
                    >
                      {isOpen ? <Minus size={13} strokeWidth={2.2} /> : <Plus size={13} strokeWidth={1.8} />}
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div id={`${uid}-panel-${index}`} className="pb-6 pe-10 text-[12.5px] leading-[1.85] text-ink/65">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
