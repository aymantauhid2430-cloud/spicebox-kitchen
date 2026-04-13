import Types "types/menu-orders";
import MenuOrdersMixin "mixins/menu-orders-api";
import MenuOrdersLib "lib/menu-orders";
import List "mo:core/List";

actor {
  let menuItems = List.empty<Types.MenuItem>();
  let orders = List.empty<Types.Order>();
  var _nextOrderId = { var value : Nat = 1 };

  MenuOrdersLib.seedMenuItems(menuItems);

  include MenuOrdersMixin(menuItems, orders, _nextOrderId);
};
