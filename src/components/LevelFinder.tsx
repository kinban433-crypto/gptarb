"use client";

import { useState } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import { interpolate, mad } from "@/lib/format";
import {
  recommend,
  type LevelId,
  type ObjectiveId,
  type Schedule,
} from "@/lib/programs";
import { whatsappUrl } from "@/lib/whatsapp";

export function LevelFinder() {
  const { t } = useLocale();
  const [objective, setObjective] = useState<ObjectiveId | null>(null);
  const [level, setLevel] = useState<LevelId | null>(null);
  const [schedule, setSchedule] = useState<Schedule | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const result =
    objective && level && schedule ? recommend(objective, level, schedule) : null;
  const step = objective === null ? 0 : level === null ? 1 : schedule === null ? 2 : 3;

  const objectiveLabel = t.orientation.steps[0].options.find((o) => o.id === objective)?.label ?? "";
  const scheduleLabel = t.orientation.steps[2].options.find((o) => o.id === schedule)?.label ?? "";

  const message = result
    ? interpolate(t.whatsapp.orientation, {
        code: result.code,
        objective: objectiveLabel,
        schedule: scheduleLabel,
        price: mad(result.price),
        name: name.trim(),
        phone: phone.trim(),
      })
    : "";

  function reset() {
    setObjective(null);
    setLevel(null);
    setSchedule(null);
    setName("");
    setPhone("");
  }

  return (
    <section id="orientation" className="section-pad border-b border-hairline bg-aubergine text-white">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div data-reveal>
            <p className="eyebrow text-white/60">{t.orientation.eyebrow}</p>
            <h2 className="display mt-6 max-w-[15ch] text-[clamp(2.4rem,5vw,4.4rem)]">
              {t.orientation.title}
            </h2>
            <p className="mt-6 max-w-[46ch] text-[13.5px] leading-[1.8] text-white/70">
              {t.orientation.subtitle}
            </p>

            <ol className="mt-10 border-t border-white/20">
              {t.orientation.steps.map((item, index) => (
                <li
                  key={item.label}
                  className={`flex items-center gap-5 border-b border-white/20 py-4 ${
                    index === step ? "text-white" : index < step ? "text-white/70" : "text-white/35"
                  }`}
                >
                  <span className="tabular text-[11px]">0{index + 1}</span>
                  <span className="text-[12.5px] font-semibold">{item.label}</span>
                  {index === step && <span className="ms-auto h-2 w-2 bg-terracotta" aria-hidden="true" />}
                </li>
              ))}
            </ol>
          </div>

          <div className="hairline-card border-0 bg-white p-6 text-ink sm:p-9" data-reveal>
            {!result ? (
              <>
                <div className="flex items-center justify-between">
                  <p className="eyebrow text-ink/45">
                    {t.common.step} {step + 1} {t.common.of} 3
                  </p>
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        if (step === 2) setLevel(null);
                        else setObjective(null);
                      }}
                      className="text-[11px] font-semibold text-ink/50 hover:text-cobalt"
                    >
                      ← {t.common.back}
                    </button>
                  )}
                </div>
                <h3 className="display mt-5 text-[30px] sm:text-[36px]">{t.orientation.steps[step].title}</h3>
                <p className="mt-2 text-[12px] text-ink/50">{t.orientation.steps[step].hint}</p>

                <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
                  {t.orientation.steps[step].options.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        const id = option.id;
                        if (step === 0) setObjective(id as ObjectiveId);
                        else if (step === 1) setLevel(id as LevelId);
                        else setSchedule(id as Schedule);
                      }}
                      className="group flex min-h-[96px] flex-col justify-between border border-hairline p-4 text-start transition-transform hover:-translate-y-1 hover:border-cobalt"
                    >
                      <span className="text-[13px] font-bold leading-snug">{option.label}</span>
                      <span className="mt-2 text-[11px] text-ink/50">{option.detail}</span>
                      <ArrowUpRight size={14} className="self-end text-cobalt opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <p className="eyebrow text-cobalt">{t.orientation.result.kicker}</p>
                <h3 className="display mt-4 text-[32px]">{t.orientation.result.title}</h3>

                <div className="mt-6 border border-hairline">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-paper p-5">
                    <span className="tabular text-[22px] font-bold text-cobalt">{result.code}</span>
                    <span className="text-[12px] font-semibold">{t.courses[result.courseId].title}</span>
                  </div>
                  <dl className="grid sm:grid-cols-2">
                    <div className="border-b border-hairline p-5 sm:border-e">
                      <dt className="eyebrow text-ink/45">{t.orientation.result.priceLabel}</dt>
                      <dd className="tabular mt-2 text-[24px] font-bold">{mad(result.price)} MAD</dd>
                    </div>
                    <div className="border-b border-hairline p-5">
                      <dt className="eyebrow text-ink/45">{t.orientation.result.hoursLabel}</dt>
                      <dd className="tabular mt-2 text-[24px] font-bold">{result.hours} h</dd>
                    </div>
                    <div className="p-5 sm:col-span-2">
                      <dt className="eyebrow text-ink/45">{t.common.phone}</dt>
                      <dd className="mt-2 text-[12px] text-ink/60">
                        {scheduleLabel} · {t.orientation.result.scheduleNote}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  <input className="field" placeholder={t.common.namePlaceholder} aria-label={t.common.name} value={name} onChange={(e) => setName(e.target.value)} />
                  <input className="field tabular" type="tel" placeholder={t.common.phonePlaceholder} aria-label={t.common.phone} value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="btn-accent">
                    {t.orientation.result.cta}
                    <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
                  </a>
                  <button type="button" onClick={reset} className="btn-ghost">
                    <RotateCcw size={14} strokeWidth={1.8} aria-hidden="true" />
                    {t.orientation.result.restart}
                  </button>
                </div>
                <p className="mt-3 text-[11px] text-ink/45">{t.orientation.result.fineprint}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
