import Map "mo:core/Map";
import Types "../types/islamic";
import Common "../types/common";

module {
  public func savePreferences(
    prefsMap : Map.Map<Common.UserId, Types.UserPreferences>,
    userId : Common.UserId,
    theme : Text,
    language : Text,
    prayerMethod : Text,
    notifications : Bool,
  ) : Bool {
    prefsMap.add(userId, { userId; theme; language; prayerMethod; notifications });
    true;
  };

  public func getPreferences(
    prefsMap : Map.Map<Common.UserId, Types.UserPreferences>,
    userId : Common.UserId,
  ) : ?Types.UserPreferences {
    prefsMap.get(userId);
  };
};
