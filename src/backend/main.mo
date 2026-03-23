import Text "mo:core/Text";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";

actor {
  type MenuItem = {
    name : Text;
    description : Text;
    price : Float;
  };

  module MenuItem {
    public func compare(item1 : MenuItem, item2 : MenuItem) : Order.Order {
      Text.compare(item1.name, item2.name);
    };
  };

  type RestaurantInfo = {
    name : Text;
    phone : Text;
    address : Text;
    hours : Text;
  };

  let menuMap = Map.empty<Text, MenuItem>();

  var restaurantInfo : RestaurantInfo = {
    name = "Shri Kanth Hotel";
    phone = "123-456-7890";
    address = "123 Main St, City";
    hours = "9am - 9pm";
  };

  public shared ({ caller }) func addMenuItem(item : MenuItem) : async () {
    if (menuMap.containsKey(item.name)) {
      Runtime.trap("Menu item already exists");
    };
    menuMap.add(item.name, item);
  };

  public query ({ caller }) func getMenuItems() : async [MenuItem] {
    menuMap.values().toArray().sort();
  };

  public query ({ caller }) func getMenuItem(name : Text) : async MenuItem {
    switch (menuMap.get(name)) {
      case (null) { Runtime.trap("Menu item not found") };
      case (?item) { item };
    };
  };

  public query ({ caller }) func getRestaurantInfo() : async RestaurantInfo {
    restaurantInfo;
  };
};
