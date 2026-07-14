import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturesStrip from "./components/FeaturesStrip";
import MenuHighlights from "./components/MenuHighlights";
import FamilyMeals from "./components/FamilyMeals";
import AdditionalSections from "./components/AdditionalSections";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#070707] text-[#F5F5F5] antialiased overflow-x-hidden selection:bg-[#FFC400] selection:text-[#070707]">
      {/* Dynamic Header */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Features Strip */}
      <FeaturesStrip />

      {/* Menu Highlights Carousel */}
      <MenuHighlights />

      {/* Family Meals Promo Banner */}
      <FamilyMeals />

      {/* Remaining Sections: Why Choose Us, Best Sellers, Specials, Catalog, Reviews, Contact, Footer */}
      <AdditionalSections />
    </main>
  );
}
