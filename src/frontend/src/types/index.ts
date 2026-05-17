// Re-export backend types
export type {
  UserPreferences,
  JournalEntry,
  PrayerLog,
  HaydCycle,
  AnalyticsResult,
  ZakatRecord,
  TasbihSession,
  BookmarkedDua,
  SunnahCompletion,
} from "../backend.d";

export interface PrayerTime {
  name: string;
  arabicName: string;
  time: string; // HH:MM
  timestamp: number;
}

export interface PrayerTimesResult {
  fajr: PrayerTime;
  sunrise: PrayerTime;
  dhuhr: PrayerTime;
  asr: PrayerTime;
  maghrib: PrayerTime;
  isha: PrayerTime;
  timezone: string;
  city: string;
  nextPrayer: PrayerTime | null;
  countdown: string;
}

export interface QuranVerse {
  surahNumber: number;
  verseNumber: number;
  arabicText: string;
  transliteration: string;
  englishTranslation: string;
  words?: QuranWord[];
}

export interface QuranWord {
  arabic: string;
  transliteration: string;
  meaning: string;
}

export interface QuranSurah {
  number: number;
  arabicName: string;
  englishName: string;
  meaning: string;
  totalVerses: number;
  verses: QuranVerse[];
}

export interface DuaItem {
  id: string;
  category: string;
  title: string;
  arabic: string;
  transliteration: string;
  translation: string;
  source: string;
  benefit?: string;
}

export interface DuaCategory {
  id: string;
  name: string;
  arabicName: string;
  icon: string;
  duas: DuaItem[];
}

export interface NameOfAllah {
  number: number;
  arabic: string;
  transliteration: string;
  meaning: string;
  benefit: string;
}

export interface HadithItem {
  id: number;
  arabic: string;
  english: string;
  source: string;
  bookNumber: string;
}

export interface SunnahPractice {
  id: string;
  title: string;
  arabicTitle: string;
  description: string;
  reference: string;
  category: string;
  icon: string;
}

export interface NavItem {
  id: string;
  label: string;
  arabicLabel: string;
  icon: string;
  path: string;
  color: string;
}

export interface HijriDate {
  day: number;
  month: number;
  year: number;
  monthName: string;
  arabicMonthName: string;
}
