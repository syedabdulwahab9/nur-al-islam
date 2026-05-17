import List "mo:core/List";
import Map "mo:core/Map";
import IslamicTypes "types/islamic";
import Common "types/common";
import IslamicApi "mixins/islamic-api";

actor {
  let prayerLogs = List.empty<IslamicTypes.PrayerLog>();
  let tasbihSessions = List.empty<IslamicTypes.TasbihSession>();
  let sunnahCompletions = List.empty<IslamicTypes.SunnahCompletion>();
  let zakatRecords = List.empty<IslamicTypes.ZakatRecord>();
  let journalEntries = List.empty<IslamicTypes.JournalEntry>();
  let haydCycles = List.empty<IslamicTypes.HaydCycle>();
  let prefsMap = Map.empty<Common.UserId, IslamicTypes.UserPreferences>();
  let duaBookmarks = List.empty<IslamicTypes.BookmarkedDua>();

  include IslamicApi(
    prayerLogs,
    tasbihSessions,
    sunnahCompletions,
    zakatRecords,
    journalEntries,
    haydCycles,
    prefsMap,
    duaBookmarks,
  );
};
