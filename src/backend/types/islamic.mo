import Common "common";

module {
  // Prayer tracking
  public type PrayerStatus = { #ontime; #late; #missed };

  public type PrayerLog = {
    userId : Common.UserId;
    date : Common.DateStr;
    prayerName : Text;
    status : Text;
    timestamp : Common.Timestamp;
  };

  // Tasbih / Dhikr
  public type TasbihSession = {
    userId : Common.UserId;
    date : Common.DateStr;
    dhikrType : Text;
    count : Nat;
    target : Nat;
    timestamp : Common.Timestamp;
  };

  // Sunnah practice
  public type SunnahCompletion = {
    userId : Common.UserId;
    date : Common.DateStr;
    practiceId : Text;
    completed : Bool;
    timestamp : Common.Timestamp;
  };

  // Zakat
  public type ZakatRecord = {
    userId : Common.UserId;
    date : Common.DateStr;
    goldGrams : Float;
    silverGrams : Float;
    cash : Float;
    businessAssets : Float;
    zakatAmount : Float;
    timestamp : Common.Timestamp;
  };

  // Journal
  public type JournalEntry = {
    userId : Common.UserId;
    date : Common.DateStr;
    entryText : Text;
    mood : Text;
    timestamp : Common.Timestamp;
  };

  // Hayd (menstrual) cycle
  public type HaydCycle = {
    userId : Common.UserId;
    startDate : Common.DateStr;
    endDate : Common.DateStr;
    cycleLength : Nat;
  };

  // User preferences
  public type UserPreferences = {
    userId : Common.UserId;
    theme : Text;
    language : Text;
    prayerMethod : Text;
    notifications : Bool;
  };

  // Bookmarked Dua
  public type BookmarkedDua = {
    userId : Common.UserId;
    duaId : Text;
    category : Text;
    timestamp : Common.Timestamp;
  };

  // Analytics result
  public type AnalyticsResult = {
    totalPrayersLogged : Nat;
    prayersOnTime : Nat;
    prayersLate : Nat;
    prayersMissed : Nat;
    totalTasbihSessions : Nat;
    totalDhikrCount : Nat;
    totalSunnahCompletions : Nat;
    totalJournalEntries : Nat;
    totalZakatRecords : Nat;
    totalBookmarkedDuas : Nat;
  };
};
