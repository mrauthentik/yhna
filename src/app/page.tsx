import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import NameMeaning from "@/components/NameMeaning";
import Mission from "@/components/Mission";
import WaysWeShowUp from "@/components/WaysWeShowUp";
import Founder from "@/components/Founder";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollAnimations from "@/components/ScrollAnimations";

export default function Home() {
  return (
    <>
      <ScrollAnimations />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <NameMeaning />
        <Mission />
        <WaysWeShowUp />
        <Founder />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
