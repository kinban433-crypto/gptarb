"use client";

import { useLocale } from "@/i18n/LocaleProvider";

const COLORS = ["var(--color-cobalt)", "var(--color-terracotta)", "var(--color-forest)", "var(--color-aubergine)"];

export function ProofBar() {
  const { t } = useLocale();

  return (
    <section aria-label="Key results" className="border-b border-hairline bg-surface">
      <div className="shell">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {t.proof.kpis.map((kpi, index) => (
            <div
              key={kpi.label}
              data-reveal
              className="border-e border-b border-hairline px-4 py-7 last:border-e-0 sm:px-6 lg:border-b-0"
            >
              <div className="tabular flex items-baseline text-[clamp(2.2rem,4vw,3.4rem)] leading-none" style={{ color: COLORS[index % COLORS.length] }}>
                <span>{kpi.prefix}</span>
                <span data-count={kpi.value}>0</span>
                <span className="text-[0.42em]">{kpi.suffix}</span>
              </div>
              <p className="mt-3 max-w-[24ch] text-[11px] font-semibold leading-snug text-ink/65">{kpi.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-hidden border-t border-hairline bg-aubergine py-3.5">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <span key={copy} dir="ltr" className="shrink-0 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.24em] text-white/70">
              {t.proof.marquee.repeat(2)}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
