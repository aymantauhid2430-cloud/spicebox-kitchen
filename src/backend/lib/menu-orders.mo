import Types "../types/menu-orders";
import List "mo:core/List";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Nat "mo:core/Nat";

module {
  public type MenuItem = Types.MenuItem;
  public type Order = Types.Order;
  public type Category = Types.Category;
  public type CategoryGroup = Types.CategoryGroup;
  public type OrderItem = Types.OrderItem;
  public type PlaceOrderRequest = Types.PlaceOrderRequest;
  public type OrderStatus = Types.OrderStatus;

  /// Seed menu data — called once at startup
  public func seedMenuItems(menuItems : List.List<MenuItem>) {
    let items : [MenuItem] = [
      // Burgers
      {
        id = 1;
        name = "Classic Spicy Burger";
        description = "Juicy beef patty with fiery jalapeños, crispy lettuce, and our signature spice sauce in a toasted bun";
        price = 14900;
        category = #Burger;
        imageUrl = "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80";
        isBestseller = true;
      },
      {
        id = 2;
        name = "Double Cheese Burger";
        description = "Two flame-grilled patties loaded with double cheddar, caramelized onions, and tangy pickles";
        price = 17900;
        category = #Burger;
        imageUrl = "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80";
        isBestseller = true;
      },
      {
        id = 3;
        name = "Chicken BBQ Burger";
        description = "Crispy fried chicken breast glazed with smoky BBQ sauce, coleslaw, and cheese";
        price = 15900;
        category = #Burger;
        imageUrl = "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&q=80";
        isBestseller = false;
      },
      {
        id = 4;
        name = "Veg Crispy Burger";
        description = "Golden crispy veggie patty with fresh cucumber, tomatoes, and mint chutney mayo";
        price = 11900;
        category = #Burger;
        imageUrl = "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80";
        isBestseller = false;
      },
      // Pizza
      {
        id = 5;
        name = "Margherita";
        description = "Classic Italian-style pizza with fresh mozzarella, ripe tomatoes, and fragrant basil on a thin crispy base";
        price = 22900;
        category = #Pizza;
        imageUrl = "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80";
        isBestseller = false;
      },
      {
        id = 6;
        name = "Spicy Chicken Supreme";
        description = "Loaded with spiced chicken tikka, capsicum, onions, and extra cheese on a zesty tomato base";
        price = 27900;
        category = #Pizza;
        imageUrl = "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80";
        isBestseller = true;
      },
      {
        id = 7;
        name = "Pepperoni Feast";
        description = "Generously topped with premium pepperoni slices, mushrooms, and a blend of mozzarella and cheddar";
        price = 29900;
        category = #Pizza;
        imageUrl = "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80";
        isBestseller = false;
      },
      // Rolls
      {
        id = 8;
        name = "Paneer Tikka Roll";
        description = "Smoky grilled paneer cubes marinated in tandoori spices, wrapped in a flaky paratha with mint chutney";
        price = 12900;
        category = #Roll;
        imageUrl = "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80";
        isBestseller = true;
      },
      {
        id = 9;
        name = "Chicken Kathi Roll";
        description = "Tender chicken seekh kebab with onions, capsicum, and spicy green chutney rolled in a soft wheat paratha";
        price = 13900;
        category = #Roll;
        imageUrl = "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&q=80";
        isBestseller = false;
      },
      {
        id = 10;
        name = "Egg Roll";
        description = "Fluffy egg omelette with fresh veggies and tangy sauces wrapped in a crispy paratha — a street-food classic";
        price = 9900;
        category = #Roll;
        imageUrl = "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&q=80";
        isBestseller = false;
      },
      // Beverages
      {
        id = 11;
        name = "Mango Lassi";
        description = "Thick, creamy blend of fresh Alphonso mangoes and chilled yogurt — the perfect cooling companion";
        price = 7900;
        category = #Beverage;
        imageUrl = "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=400&q=80";
        isBestseller = true;
      },
      {
        id = 12;
        name = "Cold Coffee";
        description = "Rich espresso blended with chilled milk and a hint of vanilla — your afternoon pick-me-up";
        price = 8900;
        category = #Beverage;
        imageUrl = "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80";
        isBestseller = false;
      },
    ];
    for (item in items.vals()) {
      menuItems.add(item);
    };
  };

  /// Returns all menu items as an array
  public func getAllItems(menuItems : List.List<MenuItem>) : [MenuItem] {
    menuItems.toArray();
  };

  /// Returns all menu items grouped by category
  public func getItemsGroupedByCategory(menuItems : List.List<MenuItem>) : [CategoryGroup] {
    let categories : [Category] = [#Burger, #Pizza, #Roll, #Beverage];
    categories.map<Category, CategoryGroup>(
      func(cat) {
        {
          category = cat;
          items = menuItems.filter(func(item) { item.category == cat }).toArray();
        };
      },
    );
  };

  /// Returns menu items filtered by category
  public func getItemsByCategory(menuItems : List.List<MenuItem>, category : Category) : [MenuItem] {
    menuItems.filter(func(item) { item.category == category }).toArray();
  };

  /// Validates that all ordered items exist and calculates total price.
  /// Returns null if any item is not found.
  public func calculateTotal(menuItems : List.List<MenuItem>, orderItems : [OrderItem]) : ?Nat {
    var total : Nat = 0;
    for (orderItem in orderItems.vals()) {
      let found = menuItems.find(func(m : MenuItem) : Bool = Nat.equal(m.id, orderItem.itemId));
      switch found {
        case null { return null };
        case (?menuItem) {
          total += menuItem.price * orderItem.quantity;
        };
      };
    };
    ?total;
  };

  /// Creates a new order record
  public func createOrder(
    id : Nat,
    req : PlaceOrderRequest,
    totalPrice : Nat,
    createdAt : Int,
  ) : Order {
    {
      id;
      customerName = req.customerName;
      address = req.address;
      phone = req.phone;
      items = req.items;
      paymentMethod = req.paymentMethod;
      status = #Placed;
      totalPrice;
      createdAt;
    };
  };

  /// Returns an order by ID
  public func getOrderById(orders : List.List<Order>, id : Nat) : ?Order {
    orders.find(func(o : Order) : Bool = Nat.equal(o.id, id));
  };

  /// Converts a Category to its display text
  public func categoryToText(category : Category) : Text {
    switch (category) {
      case (#Burger) "Burger";
      case (#Pizza) "Pizza";
      case (#Roll) "Roll";
      case (#Beverage) "Beverage";
    };
  };
};
