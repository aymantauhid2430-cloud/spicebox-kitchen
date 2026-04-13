import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type PlaceOrderResult = {
    __kind__: "ok";
    ok: bigint;
} | {
    __kind__: "err";
    err: string;
};
export interface PlaceOrderRequest {
    customerName: string;
    paymentMethod: PaymentMethod;
    address: string;
    phone: string;
    items: Array<OrderItem>;
}
export interface MenuItem {
    id: bigint;
    name: string;
    description: string;
    imageUrl: string;
    isBestseller: boolean;
    category: Category;
    price: bigint;
}
export interface OrderItem {
    itemId: bigint;
    quantity: bigint;
}
export interface CategoryGroup {
    category: Category;
    items: Array<MenuItem>;
}
export interface Order {
    id: bigint;
    customerName: string;
    status: OrderStatus;
    paymentMethod: PaymentMethod;
    createdAt: bigint;
    address: string;
    phone: string;
    items: Array<OrderItem>;
    totalPrice: bigint;
}
export enum Category {
    Burger = "Burger",
    Roll = "Roll",
    Pizza = "Pizza",
    Beverage = "Beverage"
}
export enum OrderStatus {
    Delivered = "Delivered",
    Placed = "Placed",
    Preparing = "Preparing",
    OutForDelivery = "OutForDelivery"
}
export enum PaymentMethod {
    CashOnDelivery = "CashOnDelivery"
}
export interface backendInterface {
    getAllMenuItems(): Promise<Array<MenuItem>>;
    getMenuByCategory(): Promise<Array<CategoryGroup>>;
    getMenuItemsByCategory(category: Category): Promise<Array<MenuItem>>;
    getOrder(id: bigint): Promise<Order | null>;
    placeOrder(req: PlaceOrderRequest): Promise<PlaceOrderResult>;
}
