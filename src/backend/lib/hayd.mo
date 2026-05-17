import List "mo:core/List";
import Types "../types/islamic";
import Common "../types/common";

module {
  public func saveHaydCycle(
    cycles : List.List<Types.HaydCycle>,
    userId : Common.UserId,
    startDate : Common.DateStr,
    endDate : Common.DateStr,
  ) : Bool {
    // Compute cycleLength as days between startDate and endDate (simple text diff not available,
    // so we store 0 as a placeholder; frontend supplies the computed length if needed)
    cycles.add({
      userId;
      startDate;
      endDate;
      cycleLength = 0;
    });
    true;
  };

  public func getHaydCycles(
    cycles : List.List<Types.HaydCycle>,
    userId : Common.UserId,
  ) : [Types.HaydCycle] {
    cycles.filter(func(c) { c.userId == userId }).toArray();
  };
};
