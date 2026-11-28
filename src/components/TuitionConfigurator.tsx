"use client";

import { useId, useState } from "react";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { interpolate, mad } from "@/lib/format";
import { bundleDiscount, modules, type CourseId, type Schedule } from "@/lib/programs";
import { whatsappUrl } from "@/lib/whatsapp";

export function TuitionConfigurator() {
  const { t } = useLocale();
  const uid = useId();
  const [selected, setSelected] = useState<CourseId[]>([]);
  const [schedule, setSchedule] = useState<Schedule>("evening");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  function toggle(id: CourseId) {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : current.length >= 3
          ? current
          : [...current, id]
    );
  }

  const chosen = modules.filter((module) => selected.includes(module.id));
  const subtotal = chosen.reduce((sum, module) => sum + module.price, 0);
  const rate = bundleDiscount(chosen.length);
  const total = Math.round(subtotal * (1 - rate));
  const saved = subtotal - total;
  const hours = chosen.reduce((sum, module) => sum + module.hours, 0);

  const discountText =
    chosen.length >= 3
      ? t.programs.config.discountThree
      : chosen.length === 2
        ? t.programs.config.discountTwo
        : t.programs.config.discountOne;

  const moduleLines = chosen.length
    ? chosen.map((module) => `• ${t.courses[module.id].title} — ${mad(module.price)} MAD`).join("\n")
    : "—";

  const message = interpolate(t.whatsapp.configurator, {
    modules: moduleLines,
    total: mad(total),
    hours: String(hours),
    schedule: t.programs.config.schedules[schedule].label,
    name: name.trim(),
    phone: phone.trim(),
  });

  return (
    <div className="mt-16 border-t border-hairline pt-14" data-reveal>
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="eyebrow text-cobalt">{t.programs.config.eyebrow}</p>
          <h3 className="display mt-5 text-[clamp(2rem,3.6vw,3.2rem)]">{t.programs.config.title}</h3>
          <p className="mt-5 max-w-[40ch] text-[13px] leading-[1.8] text-ink/65">
            {t.programs.config.subtitle}
          </p>

          <p className="eyebrow mt-9 text-ink/45">{t.programs.config.scheduleTitle}</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {(["evening", "saturday"] as Schedule[]).map((value) => {
              const active = schedule === value;
              return (
                <label
                  key={value}
                  className="cursor-pointer border p-4 transition-colors"
                  style={{ background: active ? "rgba(29,78,216,.07)" : "transparent", borderColor: active ? "var(--color-cobalt)" : "var(--color-hairline)" }}
                >
                  <input type="radio" name={`${uid}-schedule`} className="sr-only" checked={active} onChange={() => setSchedule(value)} />
                  <span className={`block text-[12.5px] font-bold ${active ? "text-cobalt" : ""}`}>
                    {t.programs.config.schedules[value].label}
                  </span>
                  <span className="mt-1 block text-[11px] text-ink/50">
                    {t.programs.config.schedules[value].detail}
                  </span>
                </label>
              );
            })}
          </div>

          <p className="eyebrow mt-9 text-ink/45">{t.programs.config.modulesHint}</p>
          <p className="tabular mt-2 text-[11px] text-ink/40">{selected.length} / 3</p>
        </div>

        <div className="hairline-card">
          <div className="border-b border-hairline px-5 py-4">
            <p className="eyebrow text-ink/45">{t.programs.config.modulesTitle}</p>
          </div>
          <div className="grid max-h-[320px] gap-px overflow-y-auto bg-hairline sm:grid-cols-2">
            {modules.map((module) => {
              const active = selected.includes(module.id);
              return (
                <button
                  key={module.id}
                  type="button"
                  onClick={() => toggle(module.id)}
                  aria-pressed={active}
                  className="flex items-center justify-between gap-3 bg-surface px-4 py-3 text-start transition-colors hover:bg-paper"
                >
                  <span className="min-w-0">
                    <span className={`block truncate text-[12px] font-bold ${active ? "text-cobalt" : ""}`}>
                      {t.courses[module.id].title}
                    </span>
                    <span className="tabular mt-1 block text-[10px] text-ink/45">
                      {mad(module.price)} MAD · {module.hours} h
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex h-6 w-6 shrink-0 items-center justify-center border ${
                      active ? "border-cobalt bg-cobalt text-white" : "border-hairline text-ink/50"
                    }`}
                  >
                    {active ? <Check size={13} strokeWidth={2.2} /> : <Plus size={13} strokeWidth={1.8} />}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="border-t border-hairline bg-paper px-5 py-5 sm:px-6">
            <p className="eyebrow text-ink/45">{t.programs.config.summaryTitle}</p>
            {chosen.length === 0 ? (
              <p className="mt-3 text-[12px] text-ink/50">{t.programs.config.empty}</p>
            ) : (
              <>
                <dl className="mt-3 space-y-2 text-[12.5px]">
                  <div className="flex justify-between"><dt className="text-ink/60">{t.programs.config.subtotal}</dt><dd className="tabular">{mad(subtotal)} MAD</dd></div>
                  <div className="flex justify-between"><dt className="text-cobalt">{discountText}</dt><dd className="tabular text-cobalt">{rate > 0 ? `−${mad(saved)} MAD` : "—"}</dd></div>
                  <div className="flex justify-between"><dt className="text-ink/60">{t.programs.config.hours}</dt><dd className="tabular">{hours} h</dd></div>
                </dl>

                <div className="mt-4 flex items-end justify-between border-t border-hairline pt-4">
                  <div>
                    <p className="eyebrow text-ink/45">{t.programs.config.total}</p>
                    <p className="tabular mt-1 text-[34px] font-bold leading-none text-cobalt">
                      {mad(total)} <span className="text-[12px] font-medium text-ink/55">MAD</span>
                    </p>
                  </div>
                  {rate > 0 && (
                    <span className="bg-terracotta px-2 py-1 font-mono text-[10px] font-semibold text-white">
                      −{Math.round(rate * 100)}%
                    </span>
                  )}
                </div>

                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  <input className="field" placeholder={t.common.namePlaceholder} aria-label={t.common.name} value={name} onChange={(e) => setName(e.target.value)} />
                  <input className="field tabular" type="tel" placeholder={t.common.phonePlaceholder} aria-label={t.common.phone} value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
                <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-3 w-full">
                  {t.programs.config.cta}
                  <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
                </a>
              </>
            )}
            <p className="mt-3 text-[10.5px] text-ink/45">{t.programs.config.note}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
