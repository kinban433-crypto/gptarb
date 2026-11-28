const madFormatter = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });

/** Tabular, locale-stable MAD amounts — paired with JetBrains Mono in the UI. */
export function mad(value: number): string {
  return madFormatter.format(Math.round(value)).replace(/\u202f|\u00a0/g, " ");
}

export function interpolate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match
  );
}
