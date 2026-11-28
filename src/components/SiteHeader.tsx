"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "@/config/site";
import { useLocale } from "@/i18n/LocaleProvider";
import { interpolate } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";
import { LanguageSwitcher } from "./LanguageSwitcher";

const links = [
  { id: "programmes", key: "programs" as const },
  { id: "orientation", key: "orientation" as const },
  { id: "methode", key: "method" as const },
  { id: "ressources", key: "resources" as const },
  { id: "faq", key: "faq" as const },
];

export function SiteHeader() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const booking = whatsappUrl(
    interpolate(t.whatsapp.booking, { track: site.name, name: "", phone: "" })
  );

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-paper/90 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-6">
        <a href="#top" className="group flex shrink-0 items-center gap-2.5" aria-label={site.name}>
          <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
            <path d="M13 1 16.6 9.4 25 13l-8.4 3.6L13 25l-3.6-8.4L1 13l8.4-3.6L13 1Z" fill="#0D5C46" />
            <path d="M13 7 15 11l4 2-4 2-2 4-2-4-4-2 4-2 2-4Z" fill="#F7F4ED" />
          </svg>
          <span className="font-display text-[20px] font-extrabold tracking-[-0.04em]">
            {site.name}
            <span className="ms-2 font-mono text-[8px] font-medium uppercase tracking-[0.2em] text-ink/45">
              Language Center
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-[12px] font-semibold text-ink/65 transition-colors hover:text-cobalt"
            >
              {t.nav[link.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block"><LanguageSwitcher /></div>
          <a
            href={booking}
            target="_blank"
            rel="noopener noreferrer"
            data-booking
            onClick={(event) => event.preventDefault()}
            className="btn-primary hidden md:inline-flex"
          >
            {t.nav.book}
            <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center border border-hairline lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? t.nav.close : t.nav.menu}
          >
            {open ? <X size={17} strokeWidth={1.6} /> : <Menu size={17} strokeWidth={1.6} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-hairline bg-surface lg:hidden">
          <div className="shell flex flex-col py-4">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="border-b border-hairline py-3 text-sm font-semibold"
              >
                {t.nav[link.key]}
              </a>
            ))}
            <div className="mt-4 flex items-center justify-between gap-4">
              <LanguageSwitcher />
              <a
                href={booking}
                target="_blank"
                rel="noopener noreferrer"
                data-booking
                onClick={(event) => event.preventDefault()}
                className="btn-primary"
              >
                {t.nav.book}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
