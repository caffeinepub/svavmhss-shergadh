import List "mo:core/List";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";

actor {
  type Timestamp = Time.Time;

  // School Info
  type SchoolInfo = {
    principal : Text;
    established : Nat;
    contact : Text;
    address : Text;
  };

  module SchoolInfo {
    public func toText(info : SchoolInfo) : Text {
      "Principal: " # info.principal # " | Established: " # info.established.toText() # " | Contact: " # info.contact # " | Address: " # info.address;
    };
  };

  var schoolInfo : SchoolInfo = {
    principal = "Swami Vivekananda";
    established = 2005;
    contact = "564448168";
    address = "Post Shergarh, Dist. Shimla, H.P.";
  };

  public shared ({ caller }) func updateSchoolInfo(newInfo : SchoolInfo) : async () {
    assert caller != Principal.fromText("2vxsx-fae");
    schoolInfo := newInfo;
  };

  public query ({ caller }) func getSchoolInfo() : async SchoolInfo {
    schoolInfo;
  };

  // Announcements/Notices
  type Notice = {
    title : Text;
    content : Text;
    date : Timestamp;
    category : Text;
  };

  module Notice {
    public func compare(notice1 : Notice, notice2 : Notice) : Order.Order {
      Text.compare(notice1.title, notice2.title);
    };
  };

  let notices = Map.empty<Int, Notice>();
  var nextNoticeId = 0;

  func getNextNoticeId() : Int {
    let id = nextNoticeId;
    nextNoticeId += 1;
    id;
  };

  public shared ({ caller }) func addNotice(title : Text, content : Text, category : Text) : async Int {
    assert caller != Principal.fromText("2vxsx-fae");
    let id = getNextNoticeId();
    let notice : Notice = {
      title;
      content;
      date = Time.now();
      category;
    };
    notices.add(id, notice);
    id;
  };

  public shared ({ caller }) func deleteNotice(id : Int) : async () {
    assert caller != Principal.fromText("2vxsx-fae");
    if (notices.containsKey(id)) {
      notices.remove(id);
    } else {
      Runtime.trap("Announcement not found.");
    };
  };

  public query ({ caller }) func getAllNotices() : async [Notice] {
    notices.values().toArray().sort();
  };

  // Teachers
  type Teacher = {
    name : Text;
    subject : Text;
    qualification : Text;
    designation : Text;
  };

  module Teacher {
    public func compare(teacher1 : Teacher, teacher2 : Teacher) : Order.Order {
      Text.compare(teacher1.name, teacher2.name);
    };
  };

  let teachers = Map.empty<Int, Teacher>();
  var nextTeacherId = 0;

  func getNextTeacherId() : Int {
    let id = nextTeacherId;
    nextTeacherId += 1;
    id;
  };

  public shared ({ caller }) func addTeacher(teacher : Teacher) : async Int {
    assert caller != Principal.fromText("2vxsx-fae");
    let id = getNextTeacherId();
    teachers.add(id, teacher);
    id;
  };

  public shared ({ caller }) func deleteTeacher(id : Int) : async () {
    assert caller != Principal.fromText("2vxsx-fae");
    if (teachers.containsKey(id)) {
      teachers.remove(id);
    } else {
      Runtime.trap("Teacher not found.");
    };
  };

  public query ({ caller }) func getAllTeachers() : async [Teacher] {
    teachers.values().toArray().sort();
  };

  // Contact Messages
  type ContactMessage = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Timestamp;
  };

  module ContactMessage {
    public func compare(message1 : ContactMessage, message2 : ContactMessage) : Order.Order {
      Int.compare(message1.timestamp, message2.timestamp);
    };
  };

  let messages = List.empty<ContactMessage>();

  public shared ({ caller }) func submitContactMessage(name : Text, email : Text, message : Text) : async () {
    let contactMessage : ContactMessage = {
      name;
      email;
      message;
      timestamp = Time.now();
    };
    messages.add(contactMessage);
  };

  public shared ({ caller }) func clearContactMessages() : async () {
    assert caller != Principal.fromText("2vxsx-fae");
    messages.clear();
  };

  public shared ({ caller }) func deleteContactMessage(timestamp : Timestamp) : async () {
    assert caller != Principal.fromText("2vxsx-fae");
    let filteredMessages = messages.filter(func(msg) { msg.timestamp != timestamp });
    messages.clear();
    messages.addAll(filteredMessages.values());
  };

  public query ({ caller }) func getAllContactMessages() : async [ContactMessage] {
    messages.toArray().sort();
  };
};
