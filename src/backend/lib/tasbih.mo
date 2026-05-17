import List "mo:core/List";
import Types "../types/islamic";
import Common "../types/common";
import Time "mo:core/Time";

module {
  public func saveTasbih(
    sessions : List.List<Types.TasbihSession>,
    userId : Common.UserId,
    date : Common.DateStr,
    dhikrType : Text,
    count : Nat,
    target : Nat,
  ) : Bool {
    sessions.add({
      userId;
      date;
      dhikrType;
      count;
      target;
      timestamp = Time.now();
    });
    true;
  };

  public func getTasbihHistory(
    sessions : List.List<Types.TasbihSession>,
    userId : Common.UserId,
  ) : [Types.TasbihSession] {
    sessions.filter(func(s) { s.userId == userId }).toArray();
  };
};
