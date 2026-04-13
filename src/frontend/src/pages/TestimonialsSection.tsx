import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";

const TESTIMONIALS = [
  {
    id: "t1",
    name: "Priya Sharma",
    role: "Marketing Manager, Bangalore",
    avatar: "🧑‍💼",
    rating: 5,
    text: "The Chipotle Burger is absolutely incredible — better than any restaurant near me. And it arrived in 35 minutes piping hot. SpiceBox is now my weekly go-to!",
    item: "Smoky Chipotle Burger",
  },
  {
    id: "t2",
    name: "Arjun Mehta",
    role: "Engineering Student, Mumbai",
    avatar: "👨‍💻",
    rating: 5,
    text: "As a student on a budget, SpiceBox hits the perfect balance of quality and price. The Chicken Kathi Roll and Masala Lemonade combo is unbeatable value for ₹199!",
    item: "Chicken Tikka Roll",
  },
  {
    id: "t3",
    name: "Sneha Kapoor",
    role: "Graphic Designer, Pune",
    avatar: "👩‍🎨",
    rating: 5,
    text: "I ordered the Paneer Tikka Pizza for my WFH lunch and honestly, I've never ordered from anywhere else since. The flavours are bold and the packaging is spotless.",
    item: "Paneer Tikka Pizza",
  },
  {
    id: "t4",
    name: "Rahul Nair",
    role: "Startup Founder, Hyderabad",
    avatar: "🧑‍🚀",
    rating: 5,
    text: "We regularly order for the whole team during late-night sprints. The food is consistent, always on time, and the Chicken Zinger Burger has become our team mascot.",
    item: "Chicken Zinger Burger",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: rating }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: fixed-length star render
        <Star key={i} size={14} className="text-yellow-500 fill-yellow-500" />
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section
      className="py-16 md:py-24 bg-background"
      data-ocid="testimonials-section"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-3 bg-primary/10 text-primary border-primary/20 text-sm px-4 py-1">
            Happy Customers
          </Badge>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            What People Are Saying 💬
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Over 10,000 orders delivered and counting. Here's what our regulars
            have to say.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TESTIMONIALS.map(
            ({ id, name, role, avatar, rating, text, item }) => (
              <div
                key={id}
                className="bg-card rounded-xl p-6 shadow-card flex flex-col gap-4 animate-fade-in"
                data-ocid={`testimonial-${id}`}
              >
                <StarRating rating={rating} />
                <p className="text-foreground text-sm leading-relaxed flex-1">
                  "{text}"
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-3xl" aria-hidden="true">
                    {avatar}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground text-sm truncate">
                      {name}
                    </p>
                    <p className="text-muted-foreground text-xs truncate">
                      {role}
                    </p>
                  </div>
                </div>
                <div className="bg-primary/8 rounded-full px-3 py-1 text-primary text-xs font-semibold w-fit">
                  ❤️ Loves: {item}
                </div>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
