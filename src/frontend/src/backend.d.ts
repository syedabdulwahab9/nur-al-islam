import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type DateStr = string;
export type UserId = string;
export interface UserPreferences {
    prayerMethod: string;
    theme: string;
    notifications: boolean;
    userId: UserId;
    language: string;
}
export type Timestamp = bigint;
export interface JournalEntry {
    entryText: string;
    userId: UserId;
    date: DateStr;
    mood: string;
    timestamp: Timestamp;
}
export interface PrayerLog {
    status: string;
    userId: UserId;
    date: DateStr;
    prayerName: string;
    timestamp: Timestamp;
}
export interface HaydCycle {
    endDate: DateStr;
    userId: UserId;
    cycleLength: bigint;
    startDate: DateStr;
}
export interface AnalyticsResult {
    prayersOnTime: bigint;
    totalTasbihSessions: bigint;
    prayersLate: bigint;
    prayersMissed: bigint;
    totalBookmarkedDuas: bigint;
    totalZakatRecords: bigint;
    totalPrayersLogged: bigint;
    totalSunnahCompletions: bigint;
    totalJournalEntries: bigint;
    totalDhikrCount: bigint;
}
export interface ZakatRecord {
    cash: number;
    userId: UserId;
    date: DateStr;
    silverGrams: number;
    goldGrams: number;
    businessAssets: number;
    timestamp: Timestamp;
    zakatAmount: number;
}
export interface TasbihSession {
    userId: UserId;
    date: DateStr;
    count: bigint;
    dhikrType: string;
    target: bigint;
    timestamp: Timestamp;
}
export interface BookmarkedDua {
    userId: UserId;
    timestamp: Timestamp;
    category: string;
    duaId: string;
}
export interface SunnahCompletion {
    userId: UserId;
    date: DateStr;
    completed: boolean;
    timestamp: Timestamp;
    practiceId: string;
}
export interface backendInterface {
    bookmarkDua(duaId: string, category: string): Promise<boolean>;
    completeSunnah(date: string, practiceId: string): Promise<boolean>;
    getAnalytics(): Promise<AnalyticsResult>;
    getBookmarkedDuas(): Promise<Array<BookmarkedDua>>;
    getHaydCycles(): Promise<Array<HaydCycle>>;
    getJournalEntries(): Promise<Array<JournalEntry>>;
    getPrayerLogs(startDate: string, endDate: string): Promise<Array<PrayerLog>>;
    getPreferences(): Promise<UserPreferences | null>;
    getSunnahCompletions(date: string): Promise<Array<SunnahCompletion>>;
    getTasbihHistory(): Promise<Array<TasbihSession>>;
    getZakatHistory(): Promise<Array<ZakatRecord>>;
    logPrayer(date: string, prayerName: string, status: string): Promise<boolean>;
    saveHaydCycle(startDate: string, endDate: string): Promise<boolean>;
    saveJournalEntry(entryText: string, mood: string): Promise<boolean>;
    savePreferences(theme: string, language: string, prayerMethod: string, notifications: boolean): Promise<boolean>;
    saveTasbih(dhikrType: string, count: bigint, target: bigint): Promise<boolean>;
    saveZakatRecord(goldGrams: number, silverGrams: number, cash: number, businessAssets: number, zakatAmount: number): Promise<boolean>;
}
