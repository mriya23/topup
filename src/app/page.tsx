import Navbar from "@/components/sections/navbar";
import HeroSection from "@/components/sections/hero";
import Stats from "@/components/sections/stats";
import FeaturesSection from "@/components/sections/features";
import Testimonials from "@/components/sections/testimonials";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <Stats />
        <FeaturesSection />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
