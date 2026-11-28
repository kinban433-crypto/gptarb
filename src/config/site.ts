/**
 * Single source of truth — rebrand the whole site from this file.
 * Replace the marked placeholders with the real GPTARB contact details.
 */
export const site = {
  name: "GPTARB",
  shortName: "GPTARB",
  legalName: "GPTARB Language Center",
  description:
    "GPTARB — centre de langues à Casablanca : allemand A1–B2, IELTS, TCF Canada et préparation au Baccalauréat marocain. Groupes de 12 maximum, examens blancs mensuels, diagnostic de niveau de 45 minutes offert.",
  url: "https://gptarb.ma",
  address: {
    street: "Votre rue",
    district: "Votre quartier",
    city: "Casablanca",
    region: "Casablanca-Settat",
    country: "MA",
    full: "Casablanca, Maroc",
  },
  contact: {
    phoneDisplay: "+212 6XX XXX XXX", // PLACEHOLDER
    phoneRaw: "+212000000000", // PLACEHOLDER
    whatsapp: "212000000000", // PLACEHOLDER
    email: "contact@gptarb.ma",
  },
  hours: { days: "Lun–Sam", time: "09:00–21:00" },
  metrics: {
    maxGroup: 12,
    diagnosticMinutes: 45,
    openDays: 6,
    mockExams: 1,
  },
  geo: { latitude: 33.5731, longitude: -7.5898 },
  /** Mirrored in src/app/globals.css @theme — original limestone / brass / emerald palette. */
  palette: {
    paper: "#F7F4ED",
    surface: "#FFFFFF",
    muted: "#EFECE4",
    ink: "#0F172A",
    emerald: "#0D5C46",
    brass: "#B8863B",
    hairline: "rgba(15, 23, 42, 0.10)",
  },
} as const;

export type SiteConfig = typeof site;
