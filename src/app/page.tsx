import { ApproachSection } from "@/components/ApproachSection";
import { BookingProvider } from "@/components/BookingContext";
import { ContactBookingSection } from "@/components/ContactBookingSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ProcessComparison } from "@/components/ProcessComparison";
import { ProcessFlowBanner } from "@/components/ProcessFlowBanner";
import { SolutionsSection } from "@/components/SolutionsSection";

export default function Home() {
  return (
    <BookingProvider>
      <div className="min-h-screen bg-white text-ink">
        <Navbar />
        <main>
          <HeroSection />
          <ApproachSection />
          <ProcessComparison />
          <SolutionsSection />
          <ProcessFlowBanner />
          <FaqSection />
          <ContactBookingSection />
        </main>
        <Footer />
      </div>
    </BookingProvider>
  );
}
