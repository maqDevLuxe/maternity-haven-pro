import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/home/HeroSection";
import AffiliationsSection from "@/components/home/AffiliationsSection";
import CarePackagesSection from "@/components/home/CarePackagesSection";
import JourneySection from "@/components/home/JourneySection";
import MetricsSection from "@/components/home/MetricsSection";
import FacilitiesSection from "@/components/home/FacilitiesSection";
import ConsultantProfilesSection from "@/components/home/ConsultantProfilesSection";
import NurserySection from "@/components/home/NurserySection";
import CountersSection from "@/components/home/CountersSection";
import JournalSection from "@/components/home/JournalSection";
import ConciergeSection from "@/components/home/ConciergeSection";
import ReviewsSection from "@/components/home/ReviewsSection";
import BookCTASection from "@/components/home/BookCTASection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AffiliationsSection />
      <CarePackagesSection />
      <JourneySection />
      <MetricsSection />
      <FacilitiesSection />
      <ConsultantProfilesSection />
      <NurserySection />
      <CountersSection />
      <JournalSection />
      <ConciergeSection />
      <ReviewsSection />
      <BookCTASection />
      <Footer />
    </div>
  );
};

export default Index;
