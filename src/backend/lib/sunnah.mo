import List "mo:core/List";
import Types "../types/islamic";
import Common "../types/common";
import Time "mo:core/Time";

module {
  public func completeSunnah(
    completions : List.List<Types.SunnahCompletion>,
    userId : Common.UserId,
    date : Common.DateStr,
    practiceId : Text,
  ) : Bool {
    // Upsert: update existing or add new
    let existing = completions.findIndex(func(c) {
      c.userId == userId and c.date == date and c.practiceId == practiceId
    });
    switch (existing) {
      case (?idx) {
        let entry = completions.at(idx);
        completions.put(idx, { entry with completed = true; timestamp = Time.now() });
      };
      case null {
        completions.add({
          userId;
          date;
          practiceId;
          completed = true;
          timestamp = Time.now();
        });
      };
    };
    true;
  };

  public func getSunnahCompletions(
    completions : List.List<Types.SunnahCompletion>,
    userId : Common.UserId,
    date : Common.DateStr,
  ) : [Types.SunnahCompletion] {
    completions.filter(func(c) {
      c.userId == userId and c.date == date
    }).toArray();
  };
};
