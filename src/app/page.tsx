import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import SpecialOffers from "@/components/sections/SpecialOffers";
import HowItWorks from "@/components/sections/HowItWorks";
import CuisineCarousel from "@/components/sections/CuisineCarousel";
import AIChef from "@/components/sections/AIChef";
import PersonalizedMealPlan from "@/components/sections/PersonalizedMealPlan";
import DiscoverCommunities from "@/components/sections/DiscoverCommunities";
import UniqueIngredients from "@/components/sections/UniqueIngredients";
import Testimonials from "@/components/sections/Testimonials";
import DownloadApp from "@/components/sections/DownloadApp";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <SpecialOffers />
      <HowItWorks />
      <CuisineCarousel />
      <AIChef />
      <PersonalizedMealPlan />
      <DiscoverCommunities />
      <UniqueIngredients />
      <Testimonials />
      <DownloadApp />
      <Footer />
    </main>
  );
}
