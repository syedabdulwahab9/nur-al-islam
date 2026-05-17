import List "mo:core/List";
import Types "../types/islamic";
import Common "../types/common";
import Time "mo:core/Time";

module {
  public func bookmarkDua(
    bookmarks : List.List<Types.BookmarkedDua>,
    userId : Common.UserId,
    duaId : Text,
    category : Text,
  ) : Bool {
    // Avoid duplicate bookmarks for the same dua
    let alreadyBookmarked = bookmarks.find(func(b) {
      b.userId == userId and b.duaId == duaId
    });
    switch (alreadyBookmarked) {
      case (?_) { true };
      case null {
        bookmarks.add({
          userId;
          duaId;
          category;
          timestamp = Time.now();
        });
        true;
      };
    };
  };

  public func getBookmarkedDuas(
    bookmarks : List.List<Types.BookmarkedDua>,
    userId : Common.UserId,
  ) : [Types.BookmarkedDua] {
    bookmarks.filter(func(b) { b.userId == userId }).toArray();
  };
};
