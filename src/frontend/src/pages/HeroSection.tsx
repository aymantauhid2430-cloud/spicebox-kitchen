import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Zap } from "lucide-react";

function scrollTo(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
}

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-64px)] flex items-center overflow-hidden"
      data-ocid="hero-section"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-food-spread.dim_1200x700.jpg"
          alt="SpiceBox Kitchen delicious food spread"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-foreground/55" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 py-16 md:py-24">
        <div className="max-w-2xl">
          <Badge className="mb-5 bg-primary/90 text-primary-foreground border-0 text-sm px-4 py-1.5 font-semibold animate-fade-in">
            <Zap size={14} className="mr-1.5" /> Free delivery on orders over
            ₹299
          </Badge>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-5 animate-slide-up">
            Delicious Food
            <br />
            <span className="text-primary">Delivered Fast</span> 🔥
          </h1>

          <p className="font-body text-white/80 text-lg md:text-xl mb-8 max-w-xl leading-relaxed animate-fade-in">
            Restaurant-quality meals crafted fresh in our cloud kitchen.
            Burgers, pizzas, rolls & more — straight to your door in under 45
            minutes.
          </p>

          <div className="flex flex-wrap gap-4 animate-slide-up">
            <Button
              size="lg"
              className="font-semibold text-base px-8 py-6 shadow-elevated hover:scale-105 transition-smooth"
              onClick={() => scrollTo("#menu")}
              data-ocid="hero-explore-btn"
            >
              Explore Menu
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="font-semibold text-base px-8 py-6 border-white text-white hover:bg-white hover:text-foreground transition-smooth"
              onClick={() => scrollTo("#menu")}
              data-ocid="hero-order-btn"
            >
              Order Now
            </Button>
          </div>

          {/* Social proof */}
          <div className="mt-10 flex items-center gap-6 flex-wrap animate-fade-in">
            {[
              { icon: "⭐", text: "4.8/5 Rating" },
              { icon: "🛵", text: "30-45 min delivery" },
              { icon: "🍽️", text: "10,000+ orders served" },
            ].map(({ icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-2 text-white/90 text-sm font-semibold"
              >
                <span aria-hidden="true">{icon}</span>
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
