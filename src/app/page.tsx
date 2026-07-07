import ContactoSection from "@/components/ContactoSection";
import Footer from "@/components/Footer";
import GaleriaSection from "@/components/GaleriaSection";
import HeroSection from "@/components/HeroSection";
import MenuSection from "@/components/MenuSection";
import Navbar from "@/components/Navbar";
import SobreNosotrosSection from "@/components/SobreNosotrosSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <SobreNosotrosSection />
      <MenuSection />
      <GaleriaSection />
      <ContactoSection />
      <Footer />
    </>
  );
}
