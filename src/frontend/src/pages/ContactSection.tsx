import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";

const CONTACT_INFO = [
  {
    icon: Phone,
    label: "Call Us",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "hello@spicebox.kitchen",
    href: "mailto:hello@spicebox.kitchen",
  },
  {
    icon: MapPin,
    label: "Our Kitchen",
    value: "Koramangala, Bangalore — 560034",
    href: "#",
  },
];

const SOCIAL = [
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    href: "https://wa.me/+919876543210?text=Hi%2C%20I%20want%20to%20order%20from%20SpiceBox%20Kitchen!",
    color: "bg-green-500 hover:bg-green-600 text-white",
    cta: "Chat on WhatsApp",
  },
  {
    icon: FaInstagram,
    label: "Instagram",
    href: "https://instagram.com/spicebox.kitchen",
    color: "bg-pink-500 hover:bg-pink-600 text-white",
    cta: "Follow on Instagram",
  },
  {
    icon: FaFacebook,
    label: "Facebook",
    href: "https://facebook.com/spicebox.kitchen",
    color: "bg-blue-600 hover:bg-blue-700 text-white",
    cta: "Like on Facebook",
  },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-16 md:py-24 bg-card"
      data-ocid="contact-section"
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-3 bg-primary/10 text-primary border-primary/20 text-sm px-4 py-1">
            Get in Touch
          </Badge>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            We're Here to Help 📞
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Questions, feedback, or bulk orders? Reach out — we respond within
            the hour.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact info */}
          <div className="flex flex-col gap-5">
            <h3 className="font-display font-bold text-foreground text-xl mb-2">
              Contact Details
            </h3>
            {CONTACT_INFO.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                className="flex items-center gap-4 p-4 rounded-xl border border-border bg-background hover:border-primary hover:shadow-card transition-smooth group"
                data-ocid={`contact-${label.toLowerCase().replace(/\s/g, "-")}`}
              >
                <div className="bg-primary/10 text-primary p-3 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
                  <Icon size={20} />
                </div>
                <div className="min-w-0">
                  <p className="text-muted-foreground text-xs font-semibold uppercase tracking-wide">
                    {label}
                  </p>
                  <p className="font-semibold text-foreground text-sm truncate">
                    {value}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Social + WhatsApp */}
          <div className="flex flex-col gap-5">
            <h3 className="font-display font-bold text-foreground text-xl mb-2">
              Connect With Us
            </h3>
            {SOCIAL.map(({ icon: Icon, label, href, color, cta }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-4 px-5 py-4 rounded-xl font-semibold transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${color}`}
                data-ocid={`social-cta-${label.toLowerCase()}`}
              >
                <Icon size={22} />
                {cta}
              </a>
            ))}

            <div className="bg-primary/8 rounded-xl p-5 border border-primary/20 mt-2">
              <p className="text-foreground font-semibold text-sm mb-1">
                🕐 Kitchen Hours
              </p>
              <p className="text-muted-foreground text-sm">Monday – Sunday</p>
              <p className="text-foreground font-bold text-sm">
                10:00 AM – 11:00 PM
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
