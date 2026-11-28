"use client";

import { useLocale } from "@/i18n/LocaleProvider";
import { locales, type Locale } from "@/i18n/translations";

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLocale();

  return (
    <div
      className="inline-flex items-center gap-0.5 border border-hairline bg-surface p-1"
      role="group"
      aria-label="Language"
    >
      {locales.map((code: Locale) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            dir={code === "ar" ? "rtl" : "ltr"}
            aria-pressed={active}
            onClick={() => setLocale(code)}
            className={`min-h-11 px-2.5 py-1.5 font-mono text-[10px] font-medium tracking-wide transition-colors sm:min-h-0 ${
              active ? "bg-cobalt text-white" : "text-ink/60 hover:text-cobalt"
            }`}
          >
            {t.localeNames[code]}
          </button>
        );
      })}
    </div>
  );
}
