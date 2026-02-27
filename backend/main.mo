import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";



actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // ── User Profile ──────────────────────────────────────────────────────────

  public type UserProfile = {
    name : Text;
    bio : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can get their profile");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // ── Domain types ──────────────────────────────────────────────────────────

  type Author = {
    authorId : Nat;
    name : Text;
    bio : Text;
  };

  type Book = {
    bookId : Nat;
    title : Text;
    description : Text;
    authorIds : [Nat];
    publicationDate : Time.Time;
  };

  type Segment = {
    segmentId : Nat;
    bookId : Nat;
    text : Text;
    pageNumber : Nat;
    order : Nat;
  };

  type Poem = {
    poemId : Nat;
    title : Text;
    content : Text;
    authorId : Nat;
    published : Bool;
    componentId : Nat;
    theme : Text;
    poemType : Text;
    poetName : Text;
    isIndian : Bool;
  };

  type Feedback = {
    userId : Nat;
    comment : Text;
    rating : Nat;
    timestamp : Time.Time;
  };

  public type PoemQuery = {
    searchText : Text;
    theme : ?Text;
    poetName : ?Text;
    isIndian : ?Bool;
  };

  public type PoemResponse = {
    title : Text;
    content : Text;
    poetName : Text;
    theme : Text;
  };

  // ── State ─────────────────────────────────────────────────────────────────

  var nextAuthorId = 1;
  var nextBookId = 1;
  var nextSegmentId = 1;
  var nextPoemId = 1;

  let authors = Map.empty<Nat, Author>();
  let books = Map.empty<Nat, Book>();
  let segments = Map.empty<Nat, Segment>();
  let poems = Map.empty<Nat, Poem>();
  let feedbackList = List.empty<Feedback>();

  // ── Landing page lotus reflection journey ─────────────────────────────────

  public query func lotusReflections(poemQuery : PoemQuery) : async [PoemResponse] {
    let allPoemsIter = poems.values();
    let filteredPoemsIter = allPoemsIter.filter(
      func(poem) {
        let matchesQuery = poem.title.toLower().contains(#text(poemQuery.searchText.toLower())) or
          poem.content.toLower().contains(#text(poemQuery.searchText.toLower()));

        let matchesTheme = switch (poemQuery.theme, poem.theme) {
          case (?queryTheme, poemTheme) {
            poemTheme.toLower().contains(#text(queryTheme.toLower()));
          };
          case (null, _) { true };
        };

        let matchesPoet = switch (poemQuery.poetName, poem.poetName) {
          case (?queryPoet, poemPoet) {
            poemPoet.toLower().contains(#text(queryPoet.toLower()));
          };
          case (null, _) { true };
        };

        let matchesOrigin = switch (poemQuery.isIndian, poem.isIndian) {
          case (?qIndian, pIndian) { qIndian == pIndian };
          case (null, _) { true };
        };

        matchesQuery and matchesTheme and matchesPoet and matchesOrigin;
      }
    );

    filteredPoemsIter.map(
      func(poem) {
        {
          title = poem.title;
          content = poem.content;
          poetName = poem.poetName;
          theme = poem.theme;
        };
      }
    ).toArray();
  };

  // ── Admin write operations ────────────────────────────────────────────────

  public shared ({ caller }) func addAuthor(name : Text, bio : Text) : async Nat {
    assertAdmin(caller);
    let authorId = nextAuthorId;
    authors.add(authorId, { authorId; name; bio });
    nextAuthorId += 1;
    authorId;
  };

  public shared ({ caller }) func addBook(
    title : Text,
    description : Text,
    authorIds : [Nat],
    publicationDate : Time.Time,
  ) : async Nat {
    assertAdmin(caller);
    let bookId = nextBookId;
    books.add(bookId, { bookId; title; description; authorIds; publicationDate });
    nextBookId += 1;
    bookId;
  };

  public shared ({ caller }) func addSegment(
    bookId : Nat,
    text : Text,
    pageNumber : Nat,
    order : Nat,
  ) : async Nat {
    assertAdmin(caller);
    let segmentId = nextSegmentId;
    segments.add(segmentId, { segmentId; bookId; text; pageNumber; order });
    nextSegmentId += 1;
    segmentId;
  };

  public shared ({ caller }) func addPoem(
    title : Text,
    content : Text,
    authorId : Nat,
    published : Bool,
    componentId : Nat,
    theme : Text,
    poemType : Text,
    poetName : Text,
    isIndian : Bool,
  ) : async Nat {
    assertAdmin(caller);
    let poemId = nextPoemId;
    poems.add(
      poemId,
      {
        poemId;
        title;
        content;
        authorId;
        published;
        componentId;
        theme;
        poemType;
        poetName;
        isIndian;
      },
    );
    nextPoemId += 1;
    poemId;
  };

  public shared ({ caller }) func updateSegmentOrder(segmentId : Nat, newOrder : Nat) : async () {
    assertAdmin(caller);
    switch (segments.get(segmentId)) {
      case (null) { Runtime.trap("Segment not found") };
      case (?segment) {
        segments.add(segmentId, { segment with order = newOrder });
      };
    };
  };

  // ── User write operations ─────────────────────────────────────────────────

  public shared ({ caller }) func addFeedback(userId : Nat, comment : Text, rating : Nat) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can submit feedback");
    };
    feedbackList.add({
      userId;
      comment;
      rating;
      timestamp = Time.now();
    });
  };

  // ── Public read operations (no auth required) ─────────────────────────────

  public query func getAllSegments() : async [Segment] {
    segments.values().toArray();
  };

  public query func getAllPoems() : async [Poem] {
    poems.values().toArray();
  };

  public query func getAllBooks() : async [Book] {
    books.values().toArray();
  };

  public query func getAllAuthors() : async [Author] {
    authors.values().toArray();
  };

  public query func getFeedback() : async [Feedback] {
    feedbackList.toArray();
  };

  public query func getSegmentsByBook(bookId : Nat) : async [Segment] {
    let filteredList = List.empty<Segment>();
    segments.values().forEach(
      func(segment) {
        if (segment.bookId == bookId) {
          filteredList.add(segment);
        };
      }
    );
    filteredList.sliceToArray(0, filteredList.size());
  };

  public query func getSortedFeedback() : async [Feedback] {
    feedbackList.toArray().sort(
      func(f1 : Feedback, f2 : Feedback) : Order.Order {
        Nat.compare(f1.rating, f2.rating);
      }
    );
  };

  // ── Internal helpers ──────────────────────────────────────────────────────

  func assertAdmin(caller : Principal) {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
  };
};
