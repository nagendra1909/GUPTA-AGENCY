import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import Features from "@/components/Features";
import PopularDestinations from "@/components/PopularDestinations";
import VehicleFleet from "@/components/VehicleFleet";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Index() {
  return (
    <div className="min-h-screen bg-[#FAF8ED]">
      <Header />
      <Hero />
      <Categories />
      <Features />
      <PopularDestinations />
      <VehicleFleet />
      <Newsletter />
      <Footer />
    </div>
  );
}
