import List "mo:core/List";
import Types "../types/islamic";
import Common "../types/common";

module {
  public func getAnalytics(
    prayerLogs : List.List<Types.PrayerLog>,
    tasbihSessions : List.List<Types.TasbihSession>,
    sunnahCompletions : List.List<Types.SunnahCompletion>,
    journalEntries : List.List<Types.JournalEntry>,
    zakatRecords : List.List<Types.ZakatRecord>,
    duaBookmarks : List.List<Types.BookmarkedDua>,
    userId : Common.UserId,
  ) : Types.AnalyticsResult {
    let myPrayers = prayerLogs.filter(func(p) { p.userId == userId });
    let prayersOnTime = myPrayers.filter(func(p) { p.status == "ontime" }).size();
    let prayersLate   = myPrayers.filter(func(p) { p.status == "late" }).size();
    let prayersMissed = myPrayers.filter(func(p) { p.status == "missed" }).size();

    let myTasbih = tasbihSessions.filter(func(t) { t.userId == userId });
    let totalDhikrCount = myTasbih.foldLeft(0, func(acc : Nat, t : Types.TasbihSession) : Nat { acc + t.count });

    {
      totalPrayersLogged     = myPrayers.size();
      prayersOnTime;
      prayersLate;
      prayersMissed;
      totalTasbihSessions    = myTasbih.size();
      totalDhikrCount;
      totalSunnahCompletions = sunnahCompletions.filter(func(s) { s.userId == userId and s.completed }).size();
      totalJournalEntries    = journalEntries.filter(func(j) { j.userId == userId }).size();
      totalZakatRecords      = zakatRecords.filter(func(z) { z.userId == userId }).size();
      totalBookmarkedDuas    = duaBookmarks.filter(func(d) { d.userId == userId }).size();
    };
  };
};
