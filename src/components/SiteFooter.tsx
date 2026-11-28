"use client";

import { ArrowUpRight, Clock3, MapPin, Phone } from "lucide-react";
import { site } from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function SiteFooter() {
  const { t } = useLocale();

  return (
    <footer className="bg-ink text-white">
      <div className="shell py-14">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
                <path d="M13 1 16.6 9.4 25 13l-8.4 3.6L13 25l-3.6-8.4L1 13l8.4-3.6L13 1Z" fill="#B8863B" />
                <path d="M13 7 15 11l4 2-4 2-2 4-2-4-4-2 4-2 2-4Z" fill="#0F172A" />
              </svg>
              <span className="font-display text-[22px] font-extrabold tracking-[-0.04em]">{site.name}</span>
            </div>
            <p className="mt-5 max-w-[36ch] text-[12.5px] leading-[1.8] text-white/55">{t.footer.tagline}</p>
            <div className="mt-7"><LanguageSwitcher /></div>
          </div>

          <div>
            <p className="eyebrow text-white/40">{t.footer.contactLabel}</p>
            <ul className="mt-5 grid gap-3 text-[12.5px] text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin size={14} strokeWidth={1.6} className="mt-0.5 shrink-0 text-[#D9A441]" aria-hidden="true" />
                {site.address.full}
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={14} strokeWidth={1.6} className="shrink-0 text-[#D9A441]" aria-hidden="true" />
                <a href={`tel:${site.contact.phoneRaw}`} className="tabular hover:text-white">{site.contact.phoneDisplay}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock3 size={14} strokeWidth={1.6} className="shrink-0 text-[#D9A441]" aria-hidden="true" />
                {site.hours.days} · {site.hours.time}
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-white/40">{t.footer.exploreLabel}</p>
            <nav className="mt-5 grid gap-2.5 text-[12.5px] text-white/75" aria-label="Footer">
              {[
                { id: "programmes", label: t.nav.programs },
                { id: "orientation", label: t.nav.orientation },
                { id: "methode", label: t.nav.method },
                { id: "ressources", label: t.nav.resources },
                { id: "faq", label: t.nav.faq },
              ].map((link) => (
                <a key={link.id} href={`#${link.id}`} className="inline-flex items-center gap-2 hover:text-white">
                  <span className="h-px w-3 bg-white/30" aria-hidden="true" />
                  {link.label}
                </a>
              ))}
              <a href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 font-semibold text-[#D9A441] hover:text-white">
                WhatsApp <ArrowUpRight size={13} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </nav>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/12 pt-6 text-[10.5px] text-white/40 sm:flex-row sm:items-center">
          <p>{t.footer.legal}</p>
          <p className="font-mono uppercase tracking-[0.12em]">{t.footer.seo}</p>
          <a href="#top" className="hover:text-white">{t.footer.backToTop} ↑</a>
        </div>
      </div>
    </footer>
  );
}
