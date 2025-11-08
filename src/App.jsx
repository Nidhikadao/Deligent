import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedCompanies from "./components/TrustedCompanies";
import Services from "./components/Services";
import OurWork from "./components/OurWork";
import TeamSection from "@/components/TeamSection";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"


export default function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <TrustedCompanies />
      <Services />
      <OurWork />
      <TeamSection />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
