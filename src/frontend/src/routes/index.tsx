import { AboutSection } from "@/pages/AboutSection";
import { ContactSection } from "@/pages/ContactSection";
import { DeliverySection } from "@/pages/DeliverySection";
import { HeroSection } from "@/pages/HeroSection";
import { MenuSection } from "@/pages/MenuSection";
import { TestimonialsSection } from "@/pages/TestimonialsSection";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <HeroSection />
      <MenuSection />
      <AboutSection />
      <TestimonialsSection />
      <DeliverySection />
      <ContactSection />
    </>
  );
}
