import { Badge } from "@/components/ui/badge";
import { Clock, Leaf, Shield } from "lucide-react";

const PILLARS = [
  {
    icon: Shield,
    title: "FSSAI Certified Kitchen",
    description:
      "Our cloud kitchen maintains the highest hygiene standards — fully FSSAI certified, deep-cleaned daily, and open for inspection any time.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Leaf,
    title: "Farm-Fresh Ingredients",
    description:
      "We source vegetables, herbs, and proteins from trusted local farms every morning, ensuring maximum freshness in every bite.",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: Clock,
    title: "45-Minute Guarantee",
    description:
      "We promise hot, fresh delivery within 45 minutes — or your next order is on us. Because cold food is never acceptable.",
    color: "text-accent",
    bg: "bg-accent/10",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 md:py-24 bg-secondary"
      data-ocid="about-section"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <Badge className="mb-3 bg-primary/10 text-primary border-primary/20 text-sm px-4 py-1">
            Our Story
          </Badge>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Born in a Kitchen, Driven by Passion 🌶️
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            SpiceBox Kitchen started in 2021 when three food-obsessed friends
            got tired of bland, overpriced delivery food. We built a cloud
            kitchen with one mission: deliver bold, restaurant-quality flavours
            at street-food prices — fast, fresh, and always consistent.
          </p>
          <p className="text-muted-foreground text-base mt-4 leading-relaxed">
            Today we serve thousands of happy customers across the city, but our
            commitment remains the same — every dish is made to order, every
            ingredient is chosen with care, and every delivery is treated like
            it's going to family.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {PILLARS.map(({ icon: Icon, title, description, color, bg }) => (
            <div
              key={title}
              className="bg-card rounded-xl p-7 shadow-card flex flex-col items-start gap-4 animate-fade-in"
              data-ocid={`about-pillar-${title.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <div className={`${bg} ${color} p-3 rounded-xl`}>
                <Icon size={28} />
              </div>
              <div>
                <h3 className="font-display font-bold text-foreground text-lg mb-2">
                  {title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
