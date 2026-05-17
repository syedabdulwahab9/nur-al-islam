import List "mo:core/List";
import Types "../types/islamic";
import Common "../types/common";
import Time "mo:core/Time";

module {
  public func saveJournalEntry(
    entries : List.List<Types.JournalEntry>,
    userId : Common.UserId,
    date : Common.DateStr,
    entryText : Text,
    mood : Text,
  ) : Bool {
    entries.add({
      userId;
      date;
      entryText;
      mood;
      timestamp = Time.now();
    });
    true;
  };

  public func getJournalEntries(
    entries : List.List<Types.JournalEntry>,
    userId : Common.UserId,
  ) : [Types.JournalEntry] {
    entries.filter(func(e) { e.userId == userId }).toArray();
  };
};
