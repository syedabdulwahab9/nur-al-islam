import List "mo:core/List";
import Types "../types/islamic";
import Common "../types/common";
import Time "mo:core/Time";

module {
  public func saveZakatRecord(
    records : List.List<Types.ZakatRecord>,
    userId : Common.UserId,
    date : Common.DateStr,
    goldGrams : Float,
    silverGrams : Float,
    cash : Float,
    businessAssets : Float,
    zakatAmount : Float,
  ) : Bool {
    records.add({
      userId;
      date;
      goldGrams;
      silverGrams;
      cash;
      businessAssets;
      zakatAmount;
      timestamp = Time.now();
    });
    true;
  };

  public func getZakatHistory(
    records : List.List<Types.ZakatRecord>,
    userId : Common.UserId,
  ) : [Types.ZakatRecord] {
    records.filter(func(r) { r.userId == userId }).toArray();
  };
};
