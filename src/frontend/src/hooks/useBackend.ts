import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  AnalyticsResult,
  BookmarkedDua,
  HaydCycle,
  JournalEntry,
  PrayerLog,
  SunnahCompletion,
  TasbihSession,
  UserPreferences,
  ZakatRecord,
} from "../backend.d";

function useAct() {
  return useActor(createActor);
}

// ─── Prayer logs ─────────────────────────────────────────────────────────────

export function usePrayerLogs(
  userId: string,
  startDate: string,
  endDate: string,
) {
  const { actor, isFetching } = useAct();
  return useQuery<PrayerLog[]>({
    queryKey: ["prayerLogs", userId, startDate, endDate],
    queryFn: async () => {
      try {
        if (!actor) return [];
        return await actor.getPrayerLogs(userId, startDate, endDate);
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useLogPrayer() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation<
    boolean,
    Error,
    { date: string; prayerName: string; status: string }
  >({
    mutationFn: async ({ date, prayerName, status }) => {
      if (!actor) return false;
      return actor.logPrayer(date, prayerName, status);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["prayerLogs"] }),
  });
}

// ─── Tasbih ───────────────────────────────────────────────────────────────────

export function useTasbihHistory(userId: string) {
  const { actor, isFetching } = useAct();
  return useQuery<TasbihSession[]>({
    queryKey: ["tasbihHistory", userId],
    queryFn: async () => {
      try {
        if (!actor) return [];
        return await actor.getTasbihHistory(userId);
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveTasbih() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation<
    boolean,
    Error,
    { dhikrType: string; count: bigint; target: bigint }
  >({
    mutationFn: async ({ dhikrType, count, target }) => {
      if (!actor) return false;
      return actor.saveTasbih(dhikrType, count, target);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasbihHistory"] }),
  });
}

// ─── Sunnah ───────────────────────────────────────────────────────────────────

export function useSunnahCompletions(userId: string, date: string) {
  const { actor, isFetching } = useAct();
  return useQuery<SunnahCompletion[]>({
    queryKey: ["sunnahCompletions", userId, date],
    queryFn: async () => {
      try {
        if (!actor) return [];
        return await actor.getSunnahCompletions(userId, date);
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCompleteSunnah() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation<boolean, Error, { date: string; practiceId: string }>({
    mutationFn: async ({ date, practiceId }) => {
      if (!actor) return false;
      return actor.completeSunnah(date, practiceId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["sunnahCompletions"] }),
  });
}

// ─── Zakat ────────────────────────────────────────────────────────────────────

export function useZakatHistory(userId: string) {
  const { actor, isFetching } = useAct();
  return useQuery<ZakatRecord[]>({
    queryKey: ["zakatHistory", userId],
    queryFn: async () => {
      try {
        if (!actor) return [];
        return await actor.getZakatHistory(userId);
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveZakat() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation<
    boolean,
    Error,
    {
      goldGrams: number;
      silverGrams: number;
      cash: number;
      businessAssets: number;
      zakatAmount: number;
    }
  >({
    mutationFn: async ({
      goldGrams,
      silverGrams,
      cash,
      businessAssets,
      zakatAmount,
    }) => {
      if (!actor) return false;
      return actor.saveZakatRecord(
        goldGrams,
        silverGrams,
        cash,
        businessAssets,
        zakatAmount,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["zakatHistory"] }),
  });
}

// ─── Journal ──────────────────────────────────────────────────────────────────

export function useJournalEntries(userId: string) {
  const { actor, isFetching } = useAct();
  return useQuery<JournalEntry[]>({
    queryKey: ["journalEntries", userId],
    queryFn: async () => {
      try {
        if (!actor) return [];
        return await actor.getJournalEntries(userId);
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveJournal() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation<boolean, Error, { entryText: string; mood: string }>({
    mutationFn: async ({ entryText, mood }) => {
      if (!actor) return false;
      return actor.saveJournalEntry(entryText, mood);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["journalEntries"] }),
  });
}

// ─── Hayd cycles ─────────────────────────────────────────────────────────────

export function useHaydCycles(userId: string) {
  const { actor, isFetching } = useAct();
  return useQuery<HaydCycle[]>({
    queryKey: ["haydCycles", userId],
    queryFn: async () => {
      try {
        if (!actor) return [];
        return await actor.getHaydCycles(userId);
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveHayd() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation<boolean, Error, { startDate: string; endDate: string }>({
    mutationFn: async ({ startDate, endDate }) => {
      if (!actor) return false;
      return actor.saveHaydCycle(startDate, endDate);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["haydCycles"] }),
  });
}

// ─── Preferences ─────────────────────────────────────────────────────────────

export function usePreferences(userId: string) {
  const { actor, isFetching } = useAct();
  return useQuery<UserPreferences | null>({
    queryKey: ["preferences", userId],
    queryFn: async () => {
      try {
        if (!actor) return null;
        return await actor.getPreferences(userId);
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSavePreferences() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation<
    boolean,
    Error,
    {
      theme: string;
      language: string;
      prayerMethod: string;
      notifications: boolean;
    }
  >({
    mutationFn: async ({ theme, language, prayerMethod, notifications }) => {
      if (!actor) return false;
      return actor.savePreferences(
        theme,
        language,
        prayerMethod,
        notifications,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["preferences"] }),
  });
}

// ─── Bookmarked Duas ─────────────────────────────────────────────────────────

export function useBookmarkedDuas(userId: string) {
  const { actor, isFetching } = useAct();
  return useQuery<BookmarkedDua[]>({
    queryKey: ["bookmarkedDuas", userId],
    queryFn: async () => {
      try {
        if (!actor) return [];
        return await actor.getBookmarkedDuas(userId);
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBookmarkDua() {
  const { actor } = useAct();
  const qc = useQueryClient();
  return useMutation<boolean, Error, { duaId: string; category: string }>({
    mutationFn: async ({ duaId, category }) => {
      if (!actor) return false;
      return actor.bookmarkDua(duaId, category);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["bookmarkedDuas"] }),
  });
}

// ─── Analytics ───────────────────────────────────────────────────────────────

export function useAnalytics(userId: string) {
  const { actor, isFetching } = useAct();
  return useQuery<AnalyticsResult | null>({
    queryKey: ["analytics", userId],
    queryFn: async () => {
      try {
        if (!actor) return null;
        return await actor.getAnalytics(userId);
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching,
  });
}
