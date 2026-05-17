import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/islamic";
import Common "../types/common";

module {
  public func logPrayer(
    logs : List.List<Types.PrayerLog>,
    userId : Common.UserId,
    date : Common.DateStr,
    prayerName : Text,
    status : Text,
  ) : Bool {
    logs.add({
      userId;
      date;
      prayerName;
      status;
      timestamp = Time.now();
    });
    true;
  };

  public func getPrayerLogs(
    logs : List.List<Types.PrayerLog>,
    userId : Common.UserId,
    startDate : Common.DateStr,
    endDate : Common.DateStr,
  ) : [Types.PrayerLog] {
    logs.filter(func(entry) {
      entry.userId == userId and
      entry.date >= startDate and
      entry.date <= endDate
    }).toArray();
  };
};
