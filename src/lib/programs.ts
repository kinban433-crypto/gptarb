/** Catalog data. All human-readable copy lives in src/i18n/translations.ts. */

export type CourseId =
  | "deA1B2"
  | "goethe"
  | "ielts"
  | "tcf"
  | "maths"
  | "pc"
  | "svt"
  | "eco"
  | "regional";

export type Track = "langues" | "bac";

export type Program = {
  code: string;
  courseId: CourseId;
  track: Track;
  price: number;
  hours: number;
  featured?: boolean;
};

export const programs: Program[] = [
  { code: "DE-A1B2", courseId: "deA1B2", track: "langues", price: 850, hours: 8, featured: true },
  { code: "EN-IELTS", courseId: "ielts", track: "langues", price: 800, hours: 6 },
  { code: "FR-TCF", courseId: "tcf", track: "langues", price: 700, hours: 6 },
  { code: "BAC-2SM", courseId: "maths", track: "bac", price: 900, hours: 8, featured: true },
  { code: "BAC-2PC", courseId: "pc", track: "bac", price: 850, hours: 7 },
  { code: "BAC-2SVT", courseId: "svt", track: "bac", price: 800, hours: 6 },
  { code: "BAC-2ECO", courseId: "eco", track: "bac", price: 800, hours: 6 },
  { code: "BAC-1REG", courseId: "regional", track: "bac", price: 650, hours: 5 },
];

export type Module = { id: CourseId; track: Track; price: number; hours: number };

export const modules: Module[] = [
  { id: "deA1B2", track: "langues", price: 520, hours: 5 },
  { id: "goethe", track: "langues", price: 480, hours: 4 },
  { id: "ielts", track: "langues", price: 560, hours: 4 },
  { id: "tcf", track: "langues", price: 480, hours: 4 },
  { id: "maths", track: "bac", price: 450, hours: 3 },
  { id: "pc", track: "bac", price: 450, hours: 3 },
  { id: "svt", track: "bac", price: 420, hours: 3 },
  { id: "eco", track: "bac", price: 420, hours: 3 },
  { id: "regional", track: "bac", price: 380, hours: 2 },
];

export const bundleDiscount = (count: number) => (count >= 3 ? 0.15 : count === 2 ? 0.1 : 0);

export type Schedule = "evening" | "saturday";
export type ObjectiveId = "germany" | "immigration" | "bac" | "regional";
export type LevelId = "debutant" | "intermediaire" | "sm_pc" | "svt_eco";

export type Recommendation = {
  code: string;
  courseId: CourseId;
  price: number;
  hours: number;
  schedule: Schedule;
};

export function recommend(
  objective: ObjectiveId,
  level: LevelId,
  schedule: Schedule
): Recommendation {
  if (objective === "germany") {
    return level === "debutant"
      ? { code: "DE-A1B2", courseId: "deA1B2", price: 850, hours: 8, schedule }
      : { code: "DE-B2+", courseId: "goethe", price: 950, hours: 8, schedule };
  }
  if (objective === "immigration") {
    return level === "debutant"
      ? { code: "FR-TCF", courseId: "tcf", price: 700, hours: 6, schedule }
      : { code: "EN-IELTS", courseId: "ielts", price: 800, hours: 6, schedule };
  }
  if (objective === "regional") {
    return { code: "BAC-1REG", courseId: "regional", price: 650, hours: 5, schedule };
  }
  return level === "svt_eco"
    ? { code: "BAC-2SVT", courseId: "svt", price: 800, hours: 6, schedule }
    : { code: "BAC-2SM", courseId: "maths", price: 900, hours: 8, schedule };
}
