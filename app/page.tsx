import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeatureBlocks from "@/components/FeatureBlocks";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero — id="hero" defined inside component */}
        <HeroSection />

        {/* Feature showcase — id="animations" (Navbar links to #animations) */}
        <FeatureBlocks />

        {/* Pricing cards — id="pricing" (Navbar links to #pricing) */}
        <PricingSection />

        {/* FAQ accordion — id="faq" (Navbar links to #faq) */}
        <FAQSection />
      </main>

      <Footer />
    </div>
  );
}
