import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import EcosystemSection from "@/components/EcosystemSection";
import PricingSection from "@/components/PricingSection";
import ResourcesSection from "@/components/ResourcesSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-primary">
      <Header />

        <HeroSection />
        <FeaturesSection />
        <EcosystemSection />
        <PricingSection />
        <ResourcesSection />
    
      <Footer />
    </div>
  );
};

export default Index;
