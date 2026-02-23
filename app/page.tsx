import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import ServicesGrid from "@/components/ServicesGrid";
import HowItWorks from "@/components/HowItWorks";
import FoundingPartner from "@/components/FoundingPartner";
import FounderSection from "@/components/FounderSection";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <ServicesGrid />
        <HowItWorks />
        <FoundingPartner />
        <FounderSection />
        <BookingForm />
      </main>
      <Footer />
    </>
  );
}
