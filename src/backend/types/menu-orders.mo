module {
  public type Category = {
    #Burger;
    #Pizza;
    #Roll;
    #Beverage;
  };

  public type PaymentMethod = {
    #CashOnDelivery;
  };

  public type OrderStatus = {
    #Placed;
    #Preparing;
    #OutForDelivery;
    #Delivered;
  };

  public type MenuItem = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat; // in paise
    category : Category;
    imageUrl : Text;
    isBestseller : Bool;
  };

  public type CategoryGroup = {
    category : Category;
    items : [MenuItem];
  };

  public type OrderItem = {
    itemId : Nat;
    quantity : Nat;
  };

  public type PlaceOrderRequest = {
    customerName : Text;
    address : Text;
    phone : Text;
    items : [OrderItem];
    paymentMethod : PaymentMethod;
  };

  public type Order = {
    id : Nat;
    customerName : Text;
    address : Text;
    phone : Text;
    items : [OrderItem];
    paymentMethod : PaymentMethod;
    status : OrderStatus;
    totalPrice : Nat; // in paise
    createdAt : Int;
  };

  public type PlaceOrderResult = {
    #ok : Nat; // order id
    #err : Text;
  };
};
