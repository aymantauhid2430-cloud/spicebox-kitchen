import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";

const SOCIAL_LINKS = [
  {
    icon: FaInstagram,
    label: "Instagram",
    href: "https://instagram.com/spicebox.kitchen",
  },
  {
    icon: FaFacebook,
    label: "Facebook",
    href: "https://facebook.com/spicebox.kitchen",
  },
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    href: "https://wa.me/+919876543210",
  },
];

export function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer className="bg-card border-t border-border" data-ocid="footer">
      <div className="container mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl" aria-hidden="true">
                🌶️
              </span>
              <span className="font-display text-xl font-bold text-foreground">
                SpiceBox Kitchen
              </span>
            </div>
            <p className="text-muted-foreground text-sm text-center md:text-left">
              Fresh. Fast. Flavorful. Delivered to your door.
            </p>
          </div>

          {/* Social links */}
          <div
            className="flex items-center gap-4"
            aria-label="Social media links"
          >
            {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-muted text-foreground hover:bg-primary hover:text-primary-foreground transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                data-ocid={`social-${label.toLowerCase()}`}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2 text-muted-foreground text-sm">
          <p>© {year} SpiceBox Kitchen. All rights reserved.</p>
          <p>
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-semibold hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
