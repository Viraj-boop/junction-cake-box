import StickyHeader from "@/components/StickyHeader";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import GallerySection from "@/components/GallerySection";
import ReviewsSection from "@/components/ReviewsSection";
import WeddingSection from "@/components/WeddingSection";
import AboutSection from "@/components/AboutSection";
import LocationSection from "@/components/LocationSection";
import OrderFormSection from "@/components/OrderFormSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <StickyHeader />
      <main>
        <HeroSection />
        <ServicesSection />
        <GallerySection />
        <ReviewsSection />
        <WeddingSection />
        <AboutSection />
        <OrderFormSection />
        <LocationSection />
      </main>
      <Footer />
    </>
  );
};

export default Index;
