export const HIJRI_MONTHS = [
  { en: "Muharram", ar: "مُحَرَّم" },
  { en: "Safar", ar: "صَفَر" },
  { en: "Rabi' al-Awwal", ar: "رَبِيع ٱلْأَوَّل" },
  { en: "Rabi' al-Thani", ar: "رَبِيع ٱلثَّانِي" },
  { en: "Jumada al-Awwal", ar: "جُمَادَى ٱلْأُولَى" },
  { en: "Jumada al-Thani", ar: "جُمَادَى ٱلْآخِرَة" },
  { en: "Rajab", ar: "رَجَب" },
  { en: "Sha'ban", ar: "شَعْبَان" },
  { en: "Ramadan", ar: "رَمَضَان" },
  { en: "Shawwal", ar: "شَوَّال" },
  { en: "Dhu al-Qi'dah", ar: "ذُو ٱلْقَعْدَة" },
  { en: "Dhu al-Hijjah", ar: "ذُو ٱلْحِجَّة" },
];

export interface HijriDate {
  day: number;
  month: number;
  year: number;
  monthName: string;
  arabicMonthName: string;
  formatted: string;
  arabicFormatted: string;
}

export function gregorianToHijri(date: Date): HijriDate {
  const jd = Math.floor(date.getTime() / 86400000 + 2440587.5);
  const l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  const l2 = l - 10631 * n + 354;
  const j =
    Math.floor((10985 - l2) / 5316) * Math.floor((50 * l2) / 17719) +
    Math.floor(l2 / 5670) * Math.floor((43 * l2) / 15238);
  const l3 =
    l2 -
    Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
    29;
  const month = Math.floor((24 * l3) / 709);
  const day = l3 - Math.floor((709 * month) / 24);
  const year = 30 * n + j - 30;

  const monthIdx = month - 1;
  const monthName = HIJRI_MONTHS[monthIdx]?.en ?? "Unknown";
  const arabicMonthName = HIJRI_MONTHS[monthIdx]?.ar ?? "";

  return {
    day,
    month,
    year,
    monthName,
    arabicMonthName,
    formatted: `${day} ${monthName} ${year} AH`,
    arabicFormatted: `${day} ${arabicMonthName} ${year} هـ`,
  };
}

export function isRamadan(date: Date): boolean {
  const { month } = gregorianToHijri(date);
  return month === 9;
}

export function getDaysUntilRamadan(date: Date): number {
  let d = new Date(date);
  for (let i = 0; i < 400; i++) {
    const h = gregorianToHijri(d);
    if (h.month === 9) return i;
    d.setDate(d.getDate() + 1);
  }
  return 0;
}
