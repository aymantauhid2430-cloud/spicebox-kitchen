import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, Truck } from "lucide-react";

const DELIVERY_ZONES = [
  { area: "Koramangala, Bangalore", time: "25–35 min", emoji: "📍" },
  { area: "Indiranagar, Bangalore", time: "30–40 min", emoji: "📍" },
  { area: "HSR Layout, Bangalore", time: "30–40 min", emoji: "📍" },
  { area: "Bandra, Mumbai", time: "35–45 min", emoji: "📍" },
  { area: "Andheri, Mumbai", time: "35–45 min", emoji: "📍" },
  { area: "Kothrud, Pune", time: "30–40 min", emoji: "📍" },
  { area: "Viman Nagar, Pune", time: "30–40 min", emoji: "📍" },
  { area: "Banjara Hills, Hyderabad", time: "35–45 min", emoji: "📍" },
];

const STATS = [
  { icon: Truck, label: "Cities Served", value: "4" },
  { icon: MapPin, label: "Delivery Zones", value: "25+" },
  { icon: Clock, label: "Avg. Delivery Time", value: "38 min" },
];

export function DeliverySection() {
  return (
    <section
      className="py-16 md:py-24 bg-muted/40"
      data-ocid="delivery-section"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-3 bg-primary/10 text-primary border-primary/20 text-sm px-4 py-1">
            Delivery Info
          </Badge>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            We Deliver Near You 🛵
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Currently serving select areas across Bangalore, Mumbai, Pune, and
            Hyderabad. More cities coming soon!
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto mb-12">
          {STATS.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="bg-card rounded-xl p-5 shadow-card text-center"
              data-ocid={`stat-${label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              <Icon size={24} className="text-primary mx-auto mb-2" />
              <p className="font-display font-bold text-2xl text-foreground">
                {value}
              </p>
              <p className="text-muted-foreground text-xs mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* Zones grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {DELIVERY_ZONES.map(({ area, time, emoji }) => (
            <div
              key={area}
              className="bg-card border border-border rounded-xl px-4 py-4 flex items-start gap-3 shadow-xs hover:border-primary hover:shadow-card transition-smooth"
              data-ocid={`zone-${area.toLowerCase().replace(/[\s,]+/g, "-")}`}
            >
              <span className="text-xl mt-0.5" aria-hidden="true">
                {emoji}
              </span>
              <div className="min-w-0">
                <p className="font-semibold text-foreground text-sm leading-snug">
                  {area}
                </p>
                <p className="text-primary text-xs font-semibold mt-1 flex items-center gap-1">
                  <Clock size={10} />
                  {time}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-muted-foreground text-sm mt-8">
          Don't see your area?{" "}
          <button
            type="button"
            onClick={() =>
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="text-primary font-semibold hover:underline"
          >
            Contact us — we're expanding fast!
          </button>
        </p>
      </div>
    </section>
  );
}
