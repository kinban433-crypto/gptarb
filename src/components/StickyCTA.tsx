"use client";

import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { interpolate } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";

/** One primary action, always reachable on small screens. */
export function StickyCTA() {
  const { t } = useLocale();
  const href = whatsappUrl(
    interpolate(t.whatsapp.booking, { track: t.hero.card.tracks[0], name: "", phone: "" })
  );

  return (
    <div className="fixed inset-x-0 bottom-0 z-[45] border-t border-hairline bg-surface/95 p-2 md:hidden">
      <a href={href} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">
        {t.nav.book}
        <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
      </a>
    </div>
  );
}
