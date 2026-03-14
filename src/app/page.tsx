import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import MethodSection from "@/components/MethodSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-planflow-darker min-h-screen">
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <MethodSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
