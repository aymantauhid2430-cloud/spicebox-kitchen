import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { Flame, Menu, ShoppingCart, X } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  onCartOpen: () => void;
}

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function scrollTo(id: string) {
  const el = document.querySelector(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export function Navbar({ onCartOpen }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount } = useCart();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-primary shadow-elevated"
      data-ocid="navbar"
    >
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <button
          type="button"
          onClick={() => scrollTo("#home")}
          className="flex items-center gap-2 min-w-0"
          aria-label="SpiceBox Kitchen Home"
        >
          <span className="text-2xl" aria-hidden="true">
            🌶️
          </span>
          <span className="font-display text-xl font-bold text-primary-foreground truncate">
            SpiceBox Kitchen
          </span>
        </button>

        {/* Desktop nav */}
        <nav
          className="hidden md:flex items-center gap-6"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.href);
              }}
              className="text-primary-foreground/90 hover:text-primary-foreground font-body font-semibold text-sm transition-colors duration-200"
              data-ocid={`nav-${link.label.toLowerCase()}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Cart + hamburger */}
        <div className="flex items-center gap-2">
          <button
            onClick={onCartOpen}
            type="button"
            className="relative p-2 text-primary-foreground hover:bg-primary-foreground/10 rounded-full transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
            aria-label={`Open cart (${cartCount} items)`}
            data-ocid="cart-btn"
          >
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-card text-primary text-xs font-bold leading-none">
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            className="md:hidden p-2 text-primary-foreground hover:bg-primary-foreground/10 rounded-full transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            data-ocid="hamburger-btn"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav
          className="md:hidden bg-primary border-t border-primary-foreground/10 px-4 pb-4 animate-fade-in"
          aria-label="Mobile navigation"
          data-ocid="mobile-nav"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.href);
                setMenuOpen(false);
              }}
              className="flex items-center gap-2 py-3 text-primary-foreground font-body font-semibold border-b border-primary-foreground/10 last:border-0"
              data-ocid={`mobile-nav-${link.label.toLowerCase()}`}
            >
              <Flame size={14} className="opacity-70" />
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
