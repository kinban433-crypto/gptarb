"use client";

import { useEffect, useId, useState } from "react";
import { ArrowUpRight, Download, FileText, LockKeyhole, X } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { interpolate } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";

type Resource = { id: string; title: string; detail: string; kind: string };

export function Vault() {
  const { t } = useLocale();
  const uid = useId();
  const [active, setActive] = useState<Resource | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  function download() {
    if (!active) return;
    const body = [
      t.vault.file.intro, "", active.title, active.detail, "",
      t.vault.file.tip, "", t.vault.file.footer,
    ].join("\n");
    const url = URL.createObjectURL(new Blob([body], { type: "text/plain;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${active.id}.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  const message = active
    ? interpolate(t.whatsapp.vault, { resource: active.title, name: name.trim(), phone: phone.trim() })
    : "";

  return (
    <section id="ressources" className="section-pad border-b border-hairline bg-surface">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end" data-reveal>
          <div>
            <p className="eyebrow text-forest">{t.vault.eyebrow}</p>
            <h2 className="display mt-6 text-[clamp(2.4rem,5vw,4.2rem)]">{t.vault.title}</h2>
          </div>
          <p className="max-w-[46ch] text-[13px] leading-[1.8] text-ink/65">{t.vault.subtitle}</p>
        </div>

        <div className="mt-11 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {t.vault.resources.map((resource) => (
            <button
              key={resource.id}
              type="button"
              onClick={() => { setActive(resource); setUnlocked(false); setName(""); setPhone(""); }}
              data-reveal
              className="group flex items-center gap-4 border border-hairline bg-paper p-5 text-start transition-transform hover:-translate-y-1 hover:border-cobalt"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-cobalt/10 text-cobalt">
                <FileText size={18} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-bold leading-snug">{resource.title}</span>
                <span className="mt-1 block text-[11px] text-ink/50">{resource.detail}</span>
                <span className="tabular mt-2 block text-[10px] text-ink/40">{resource.kind}</span>
              </span>
              <LockKeyhole size={15} strokeWidth={1.6} className="shrink-0 text-ink/35 group-hover:text-cobalt" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/50 p-4"
          onMouseDown={(event) => { if (event.target === event.currentTarget) setActive(null); }}
        >
          <div role="dialog" aria-modal="true" aria-labelledby={`${uid}-title`} className="hairline-card max-h-[90vh] w-full max-w-lg overflow-y-auto">
            <div className="flex items-start justify-between gap-4 border-b border-hairline px-6 py-4">
              <div>
                <p className="eyebrow text-cobalt">{t.vault.preview}</p>
                <h3 id={`${uid}-title`} className="display mt-2 text-[24px]">{active.title}</h3>
              </div>
              <button type="button" onClick={() => setActive(null)} aria-label={t.common.close} className="flex h-11 w-11 items-center justify-center border border-hairline">
                <X size={16} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>

            <div className="px-6 py-5">
              <div className="border border-hairline bg-paper p-4 font-mono text-[11px] leading-relaxed text-ink/60">
                <p className="font-semibold text-ink">{active.detail}</p>
                <p className="mt-3">{t.vault.file.tip}</p>
                <p className="mt-2">{t.vault.file.footer}</p>
              </div>

              {!unlocked ? (
                <div className="mt-6">
                  <h4 className="text-[14px] font-bold">{t.vault.gate.title}</h4>
                  <p className="mt-1 text-[12px] text-ink/60">{t.vault.gate.desc}</p>
                  <form
                    className="mt-4 grid gap-2.5 sm:grid-cols-2"
                    onSubmit={(event) => {
                      event.preventDefault();
                      if (name.trim() && phone.trim()) setUnlocked(true);
                    }}
                  >
                    <input className="field" placeholder={t.common.namePlaceholder} aria-label={t.common.name} required value={name} onChange={(e) => setName(e.target.value)} />
                    <input className="field tabular" type="tel" placeholder={t.common.phonePlaceholder} aria-label={t.common.phone} required value={phone} onChange={(e) => setPhone(e.target.value)} />
                    <button type="submit" className="btn-primary sm:col-span-2">{t.vault.gate.cta}</button>
                  </form>
                  <p className="mt-2 text-[10.5px] text-ink/45">{t.vault.gate.note}</p>
                </div>
              ) : (
                <div className="mt-6">
                  <h4 className="text-[14px] font-bold text-forest">{t.vault.unlocked.title}</h4>
                  <p className="mt-1 text-[12px] text-ink/60">{t.vault.unlocked.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <button type="button" onClick={download} className="btn-primary">
                      <Download size={15} strokeWidth={1.8} aria-hidden="true" />
                      {t.vault.unlocked.download}
                    </button>
                    <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                      {t.vault.gate.cta}
                      <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
