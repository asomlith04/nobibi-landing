import Navbar from "@/app/components/layout/Navbar";
import HeroSection from "@/app/components/sections/HeroSection";
import TrustTicker from "@/app/components/sections/TrustTicker";
import MenuShowcase from "@/app/components/sections/MenuShowcase";
import ExperienceGrid from "@/app/components/sections/ExperienceGrid";
import CampaignOffer from "@/app/components/sections/CampaignOffer";
import Benefits from "@/app/components/sections/Benefits";
import Testimonials from "@/app/components/sections/Testimonials";
import SignupForm from "@/app/components/sections/SignupForm";
import BrandBrag from "@/app/components/sections/BrandBrag";
import LocationFinder from "@/app/components/sections/LocationFinder";
import Footer from "@/app/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <TrustTicker />
        <MenuShowcase />
        <ExperienceGrid />
        <CampaignOffer />
        <Benefits />
        <Testimonials />
        <SignupForm />
        <BrandBrag />
        <LocationFinder />
      </main>
      <Footer />
    </>
  );
}
