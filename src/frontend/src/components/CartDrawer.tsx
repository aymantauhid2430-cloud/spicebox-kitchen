import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/hooks/useCart";
import type { Order } from "@/types";
import { CheckCircle, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useState } from "react";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

type Step = "cart" | "checkout" | "success";

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const {
    cartItems,
    cartCount,
    cartTotal,
    removeItem,
    updateQuantity,
    clearCart,
  } = useCart();
  const [step, setStep] = useState<Step>("cart");
  const [form, setForm] = useState({ name: "", address: "", phone: "" });
  const [errors, setErrors] = useState<Partial<typeof form>>({});

  function validate() {
    const e: Partial<typeof form> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.address.trim()) e.address = "Address is required";
    if (!/^[6-9]\d{9}$/.test(form.phone))
      e.phone = "Enter a valid 10-digit phone number";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handlePlaceOrder() {
    if (!validate()) return;
    const order: Order = {
      items: cartItems,
      total: cartTotal,
      name: form.name,
      address: form.address,
      phone: form.phone,
      paymentMethod: "cod",
      status: "confirmed",
      createdAt: Date.now(),
    };
    console.log("Order placed:", order);
    clearCart();
    setStep("success");
  }

  function handleClose() {
    onClose();
    setTimeout(() => {
      setStep("cart");
      setForm({ name: "", address: "", phone: "" });
      setErrors({});
    }, 300);
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      data-ocid="cart-drawer"
    >
      {/* Backdrop */}
      <button
        type="button"
        className="absolute inset-0 bg-foreground/30 backdrop-blur-sm cursor-default"
        onClick={handleClose}
        aria-label="Close cart"
        tabIndex={-1}
      />

      {/* Panel */}
      <div className="relative w-full max-w-md bg-card shadow-elevated flex flex-col h-full animate-slide-up md:animate-fade-in overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-primary text-primary-foreground">
          <h2 className="font-display text-xl font-bold">
            {step === "cart" && `Your Cart (${cartCount})`}
            {step === "checkout" && "Checkout"}
            {step === "success" && "Order Confirmed!"}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="p-1.5 rounded-full hover:bg-primary-foreground/10 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
            aria-label="Close cart"
            data-ocid="cart-close-btn"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Cart step */}
          {step === "cart" && (
            <div className="flex flex-col h-full">
              {cartItems.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center h-full p-8 gap-4"
                  data-ocid="cart-empty"
                >
                  <ShoppingBag
                    size={56}
                    className="text-muted-foreground opacity-40"
                  />
                  <p className="font-display text-xl text-foreground font-semibold">
                    Your cart is empty
                  </p>
                  <p className="text-muted-foreground text-sm text-center">
                    Add some delicious items from our menu!
                  </p>
                  <Button
                    onClick={handleClose}
                    className="mt-2"
                    data-ocid="browse-menu-btn"
                  >
                    Browse Menu
                  </Button>
                </div>
              ) : (
                <ul className="divide-y divide-border px-4 py-2">
                  {cartItems.map(({ item, quantity }) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-3 py-4"
                      data-ocid={`cart-item-${item.id}`}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-foreground text-sm truncate">
                          {item.name}
                        </p>
                        <p className="text-primary font-bold text-sm mt-0.5">
                          ₹{item.price}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, quantity - 1)
                            }
                            className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-smooth"
                            aria-label={`Decrease ${item.name} quantity`}
                            data-ocid={`qty-dec-${item.id}`}
                          >
                            <Minus size={12} />
                          </button>
                          <span className="font-bold text-sm w-5 text-center">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, quantity + 1)
                            }
                            className="w-7 h-7 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-smooth"
                            aria-label={`Increase ${item.name} quantity`}
                            data-ocid={`qty-inc-${item.id}`}
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <span className="font-bold text-foreground text-sm">
                          ₹{item.price * quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="p-1.5 rounded-full text-muted-foreground hover:text-accent hover:bg-accent/10 transition-smooth"
                          aria-label={`Remove ${item.name}`}
                          data-ocid={`cart-remove-${item.id}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Checkout step */}
          {step === "checkout" && (
            <form
              className="px-5 py-6 flex flex-col gap-5"
              onSubmit={(e) => {
                e.preventDefault();
                handlePlaceOrder();
              }}
              noValidate
              data-ocid="checkout-form"
            >
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  placeholder="e.g. Priya Sharma"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  onBlur={() => validate()}
                  aria-invalid={!!errors.name}
                  data-ocid="checkout-name"
                />
                {errors.name && (
                  <p className="text-accent text-xs mt-1">{errors.name}</p>
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="e.g. 9876543210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  onBlur={() => validate()}
                  aria-invalid={!!errors.phone}
                  data-ocid="checkout-phone"
                />
                {errors.phone && (
                  <p className="text-accent text-xs mt-1">{errors.phone}</p>
                )}
              </div>
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="address">Delivery Address</Label>
                <textarea
                  id="address"
                  rows={3}
                  placeholder="House no., street, landmark, city..."
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                  onBlur={() => validate()}
                  aria-invalid={!!errors.address}
                  className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 resize-none"
                  data-ocid="checkout-address"
                />
                {errors.address && (
                  <p className="text-accent text-xs mt-1">{errors.address}</p>
                )}
              </div>
              <div className="rounded-lg border border-border p-4 bg-muted/40 flex items-center gap-3">
                <span className="text-2xl" aria-hidden="true">
                  💵
                </span>
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    Cash on Delivery
                  </p>
                  <p className="text-muted-foreground text-xs">
                    Pay when your order arrives
                  </p>
                </div>
              </div>
            </form>
          )}

          {/* Success step */}
          {step === "success" && (
            <div
              className="flex flex-col items-center justify-center h-full p-8 gap-4 text-center"
              data-ocid="order-success"
            >
              <CheckCircle size={64} className="text-primary animate-fade-in" />
              <h3 className="font-display text-2xl font-bold text-foreground">
                Order Placed! 🎉
              </h3>
              <p className="text-muted-foreground">
                Your food is being prepared with love. Estimated delivery:{" "}
                <strong className="text-foreground">30–45 min</strong>
              </p>
              <Button
                onClick={handleClose}
                className="mt-4 w-full"
                data-ocid="continue-shopping-btn"
              >
                Continue Ordering
              </Button>
            </div>
          )}
        </div>

        {/* Footer actions */}
        {step === "cart" && cartItems.length > 0 && (
          <div className="px-5 py-4 border-t border-border bg-card">
            <div className="flex items-center justify-between mb-4">
              <span className="font-body font-semibold text-muted-foreground">
                Total
              </span>
              <span className="font-display text-2xl font-bold text-foreground">
                ₹{cartTotal}
              </span>
            </div>
            <Button
              className="w-full"
              onClick={() => setStep("checkout")}
              data-ocid="proceed-checkout-btn"
            >
              Proceed to Checkout
            </Button>
          </div>
        )}

        {step === "checkout" && (
          <div className="px-5 py-4 border-t border-border bg-card">
            <Separator className="mb-4" />
            <div className="flex items-center justify-between mb-4">
              <span className="font-body font-semibold text-muted-foreground">
                Order Total
              </span>
              <span className="font-display text-2xl font-bold text-foreground">
                ₹{cartTotal}
              </span>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setStep("cart")}
                className="flex-1"
                data-ocid="back-to-cart-btn"
              >
                Back
              </Button>
              <Button
                onClick={handlePlaceOrder}
                className="flex-1"
                data-ocid="place-order-btn"
              >
                Place Order
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
