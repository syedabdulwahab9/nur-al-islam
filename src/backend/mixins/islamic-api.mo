import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Types "../types/islamic";
import Common "../types/common";
import Prayer "../lib/prayer";
import Tasbih "../lib/tasbih";
import Sunnah "../lib/sunnah";
import Zakat "../lib/zakat";
import Journal "../lib/journal";
import Hayd "../lib/hayd";
import Prefs "../lib/preferences";
import Dua "../lib/dua";
import Analytics "../lib/analytics";

mixin (
  prayerLogs : List.List<Types.PrayerLog>,
  tasbihSessions : List.List<Types.TasbihSession>,
  sunnahCompletions : List.List<Types.SunnahCompletion>,
  zakatRecords : List.List<Types.ZakatRecord>,
  journalEntries : List.List<Types.JournalEntry>,
  haydCycles : List.List<Types.HaydCycle>,
  prefsMap : Map.Map<Common.UserId, Types.UserPreferences>,
  duaBookmarks : List.List<Types.BookmarkedDua>,
) {
  // ── Prayer ──────────────────────────────────────────────────────────
  public shared ({ caller }) func logPrayer(
    date : Text,
    prayerName : Text,
    status : Text,
  ) : async Bool {
    Prayer.logPrayer(prayerLogs, caller.toText(), date, prayerName, status);
  };

  public shared ({ caller }) func getPrayerLogs(
    startDate : Text,
    endDate : Text,
  ) : async [Types.PrayerLog] {
    Prayer.getPrayerLogs(prayerLogs, caller.toText(), startDate, endDate);
  };

  // ── Tasbih ───────────────────────────────────────────────────────────
  public shared ({ caller }) func saveTasbih(
    dhikrType : Text,
    count : Nat,
    target : Nat,
  ) : async Bool {
    let date = Time.now().toText();
    Tasbih.saveTasbih(tasbihSessions, caller.toText(), date, dhikrType, count, target);
  };

  public shared ({ caller }) func getTasbihHistory() : async [Types.TasbihSession] {
    Tasbih.getTasbihHistory(tasbihSessions, caller.toText());
  };

  // ── Sunnah ───────────────────────────────────────────────────────────
  public shared ({ caller }) func completeSunnah(
    date : Text,
    practiceId : Text,
  ) : async Bool {
    Sunnah.completeSunnah(sunnahCompletions, caller.toText(), date, practiceId);
  };

  public shared ({ caller }) func getSunnahCompletions(
    date : Text,
  ) : async [Types.SunnahCompletion] {
    Sunnah.getSunnahCompletions(sunnahCompletions, caller.toText(), date);
  };

  // ── Zakat ────────────────────────────────────────────────────────────
  public shared ({ caller }) func saveZakatRecord(
    goldGrams : Float,
    silverGrams : Float,
    cash : Float,
    businessAssets : Float,
    zakatAmount : Float,
  ) : async Bool {
    let date = Time.now().toText();
    Zakat.saveZakatRecord(zakatRecords, caller.toText(), date, goldGrams, silverGrams, cash, businessAssets, zakatAmount);
  };

  public shared ({ caller }) func getZakatHistory() : async [Types.ZakatRecord] {
    Zakat.getZakatHistory(zakatRecords, caller.toText());
  };

  // ── Journal ───────────────────────────────────────────────────────────
  public shared ({ caller }) func saveJournalEntry(
    entryText : Text,
    mood : Text,
  ) : async Bool {
    let date = Time.now().toText();
    Journal.saveJournalEntry(journalEntries, caller.toText(), date, entryText, mood);
  };

  public shared ({ caller }) func getJournalEntries() : async [Types.JournalEntry] {
    Journal.getJournalEntries(journalEntries, caller.toText());
  };

  // ── Hayd ─────────────────────────────────────────────────────────────
  public shared ({ caller }) func saveHaydCycle(
    startDate : Text,
    endDate : Text,
  ) : async Bool {
    Hayd.saveHaydCycle(haydCycles, caller.toText(), startDate, endDate);
  };

  public shared ({ caller }) func getHaydCycles() : async [Types.HaydCycle] {
    Hayd.getHaydCycles(haydCycles, caller.toText());
  };

  // ── Preferences ───────────────────────────────────────────────────────
  public shared ({ caller }) func savePreferences(
    theme : Text,
    language : Text,
    prayerMethod : Text,
    notifications : Bool,
  ) : async Bool {
    Prefs.savePreferences(prefsMap, caller.toText(), theme, language, prayerMethod, notifications);
  };

  public shared ({ caller }) func getPreferences() : async ?Types.UserPreferences {
    Prefs.getPreferences(prefsMap, caller.toText());
  };

  // ── Dua bookmarks ────────────────────────────────────────────────────
  public shared ({ caller }) func bookmarkDua(
    duaId : Text,
    category : Text,
  ) : async Bool {
    Dua.bookmarkDua(duaBookmarks, caller.toText(), duaId, category);
  };

  public shared ({ caller }) func getBookmarkedDuas() : async [Types.BookmarkedDua] {
    Dua.getBookmarkedDuas(duaBookmarks, caller.toText());
  };

  // ── Analytics ─────────────────────────────────────────────────────────
  public shared ({ caller }) func getAnalytics() : async Types.AnalyticsResult {
    Analytics.getAnalytics(
      prayerLogs,
      tasbihSessions,
      sunnahCompletions,
      journalEntries,
      zakatRecords,
      duaBookmarks,
      caller.toText(),
    );
  };
};
