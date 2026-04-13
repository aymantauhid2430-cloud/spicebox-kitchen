import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { CATEGORIES, useMenuItems } from "@/hooks/useMenu";
import type { Category, MenuItem } from "@/types";
import { Flame, ShoppingCart } from "lucide-react";
import { useState } from "react";

function SpiceIndicator({ level }: { level?: 1 | 2 | 3 }) {
  if (!level) return null;
  return (
    <span
      className="flex items-center gap-0.5"
      aria-label={`Spice level ${level} of 3`}
    >
      {Array.from({ length: level }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: fixed-length render
        <Flame key={i} size={10} className="text-accent fill-accent" />
      ))}
    </span>
  );
}

function MenuCard({ item }: { item: MenuItem }) {
  const { addItem } = useCart();

  return (
    <article
      className="bg-card rounded-lg overflow-hidden shadow-card food-card-hover group flex flex-col"
      data-ocid={`menu-card-${item.id}`}
    >
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-smooth group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {item.isBestseller && (
            <span
              className="badge-bestseller"
              data-ocid={`bestseller-badge-${item.id}`}
            >
              🔥 Bestseller
            </span>
          )}
          {item.isVeg && (
            <span className="inline-flex items-center gap-1 rounded-full bg-green-600 px-2.5 py-0.5 text-xs font-semibold text-white">
              🌿 Veg
            </span>
          )}
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-display font-bold text-foreground text-base leading-snug">
            {item.name}
          </h3>
          <SpiceIndicator level={item.spiceLevel} />
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-3">
          {item.description}
        </p>
        <div className="flex items-center justify-between mt-auto">
          <span className="font-display font-bold text-primary text-xl">
            ₹{item.price}
          </span>
          <Button
            size="sm"
            onClick={() => addItem(item)}
            className="gap-1.5 font-semibold"
            data-ocid={`add-to-cart-${item.id}`}
          >
            <ShoppingCart size={14} />
            Add
          </Button>
        </div>
      </div>
    </article>
  );
}

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<Category | undefined>(
    undefined,
  );
  const { items } = useMenuItems(activeCategory);

  return (
    <section
      id="menu"
      className="py-16 md:py-24 bg-background"
      data-ocid="menu-section"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <Badge className="mb-3 bg-primary/10 text-primary border-primary/20 text-sm px-4 py-1">
            Our Menu
          </Badge>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Something for Every Craving
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Freshly prepared with quality ingredients. Pick your favourite and
            let us do the rest.
          </p>
        </div>

        {/* Category filter */}
        <div
          className="flex flex-wrap justify-center gap-3 mb-10"
          role="tablist"
          aria-label="Menu categories"
          data-ocid="category-filter"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === undefined}
            onClick={() => setActiveCategory(undefined)}
            className={`px-5 py-2 rounded-full font-semibold text-sm transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              activeCategory === undefined
                ? "bg-primary text-primary-foreground shadow-card"
                : "bg-card text-foreground border border-border hover:border-primary hover:text-primary"
            }`}
            data-ocid="filter-all"
          >
            All
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full font-semibold text-sm transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-card"
                  : "bg-card text-foreground border border-border hover:border-primary hover:text-primary"
              }`}
              data-ocid={`filter-${cat.toLowerCase()}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          data-ocid="menu-grid"
        >
          {items.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
