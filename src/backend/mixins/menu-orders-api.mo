import Types "../types/menu-orders";
import MenuOrdersLib "../lib/menu-orders";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  menuItems : List.List<Types.MenuItem>,
  orders : List.List<Types.Order>,
  nextOrderId : { var value : Nat },
) {
  /// Returns all menu items grouped by category
  public query func getMenuByCategory() : async [Types.CategoryGroup] {
    MenuOrdersLib.getItemsGroupedByCategory(menuItems);
  };

  /// Returns menu items for a specific category
  public query func getMenuItemsByCategory(category : Types.Category) : async [Types.MenuItem] {
    MenuOrdersLib.getItemsByCategory(menuItems, category);
  };

  /// Returns all menu items
  public query func getAllMenuItems() : async [Types.MenuItem] {
    MenuOrdersLib.getAllItems(menuItems);
  };

  /// Places an order; returns order ID on success or an error message
  public func placeOrder(req : Types.PlaceOrderRequest) : async Types.PlaceOrderResult {
    if (req.items.size() == 0) {
      return #err("Order must contain at least one item");
    };
    switch (MenuOrdersLib.calculateTotal(menuItems, req.items)) {
      case null {
        #err("One or more items in the order do not exist");
      };
      case (?total) {
        let orderId = nextOrderId.value;
        nextOrderId.value += 1;
        let order = MenuOrdersLib.createOrder(orderId, req, total, Time.now());
        orders.add(order);
        #ok(orderId);
      };
    };
  };

  /// Returns an order by its ID
  public query func getOrder(id : Nat) : async ?Types.Order {
    MenuOrdersLib.getOrderById(orders, id);
  };
};
