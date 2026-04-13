import type { Category, MenuItem } from "@/types";

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "b1",
    name: "Smoky Chipotle Burger",
    description:
      "Double patty with chipotle mayo, caramelised onions & cheddar",
    price: 179,
    image: "/assets/generated/menu-burger.dim_400x300.jpg",
    category: "Burgers",
    isBestseller: true,
    spiceLevel: 2,
  },
  {
    id: "b2",
    name: "Crispy Paneer Burger",
    description: "Golden-fried paneer with mint chutney, slaw & tikka sauce",
    price: 159,
    image: "/assets/generated/menu-burger.dim_400x300.jpg",
    category: "Burgers",
    isVeg: true,
    spiceLevel: 2,
  },
  {
    id: "b3",
    name: "Chicken Zinger Burger",
    description:
      "Fiery crispy chicken, jalapeños, sriracha aioli on brioche bun",
    price: 189,
    image: "/assets/generated/menu-burger.dim_400x300.jpg",
    category: "Burgers",
    isBestseller: true,
    spiceLevel: 3,
  },
  {
    id: "p1",
    name: "Paneer Tikka Pizza",
    description:
      "Tandoori paneer, bell peppers, red onions on a spiced tomato base",
    price: 249,
    image: "/assets/generated/menu-pizza.dim_400x300.jpg",
    category: "Pizza",
    isBestseller: true,
    isVeg: true,
    spiceLevel: 2,
  },
  {
    id: "p2",
    name: "Chicken Keema Pizza",
    description: "Spiced minced chicken, onions, fresh coriander, mozzarella",
    price: 269,
    image: "/assets/generated/menu-pizza.dim_400x300.jpg",
    category: "Pizza",
    spiceLevel: 2,
  },
  {
    id: "r1",
    name: "Chicken Tikka Kathi Roll",
    description:
      "Succulent chicken tikka, onion, chilli and chutney in a flaky paratha",
    price: 129,
    image: "/assets/generated/menu-roll.dim_400x300.jpg",
    category: "Rolls",
    isBestseller: true,
    spiceLevel: 2,
  },
  {
    id: "r2",
    name: "Paneer Cheese Roll",
    description:
      "Grilled paneer, cheese, capsicum and smoky mayo in a soft wrap",
    price: 119,
    image: "/assets/generated/menu-roll.dim_400x300.jpg",
    category: "Rolls",
    isVeg: true,
    spiceLevel: 1,
  },
  {
    id: "r3",
    name: "Egg Masala Roll",
    description:
      "Spiced scrambled egg, onions, green chutney in a crispy paratha",
    price: 99,
    image: "/assets/generated/menu-roll.dim_400x300.jpg",
    category: "Rolls",
    spiceLevel: 2,
  },
  {
    id: "bv1",
    name: "Mango Lassi",
    description: "Thick, creamy yoghurt blended with fresh Alphonso mango pulp",
    price: 89,
    image: "/assets/generated/menu-beverages.dim_400x300.jpg",
    category: "Beverages",
    isVeg: true,
  },
  {
    id: "bv2",
    name: "Masala Lemonade",
    description: "Zesty lemon with cumin, chaat masala, mint and black salt",
    price: 69,
    image: "/assets/generated/menu-beverages.dim_400x300.jpg",
    category: "Beverages",
    isVeg: true,
    isBestseller: true,
  },
  {
    id: "bv3",
    name: "Chilli Lime Soda",
    description:
      "Sparkling chilli-infused soda with fresh lime and Himalayan salt",
    price: 79,
    image: "/assets/generated/menu-beverages.dim_400x300.jpg",
    category: "Beverages",
    isVeg: true,
  },
];

export const CATEGORIES: Category[] = [
  "Burgers",
  "Pizza",
  "Rolls",
  "Beverages",
];

export function useMenuItems(category?: Category) {
  const items = category
    ? MENU_ITEMS.filter((item) => item.category === category)
    : MENU_ITEMS;
  return { items, isLoading: false };
}

export function useBestsellers() {
  return MENU_ITEMS.filter((item) => item.isBestseller);
}
