export type Category = "Burgers" | "Pizza" | "Rolls" | "Beverages";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: Category;
  isBestseller?: boolean;
  isVeg?: boolean;
  spiceLevel?: 1 | 2 | 3;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface Order {
  id?: string;
  items: CartItem[];
  total: number;
  name: string;
  address: string;
  phone: string;
  paymentMethod: "cod";
  status?: "pending" | "confirmed" | "delivered";
  createdAt?: number;
}
