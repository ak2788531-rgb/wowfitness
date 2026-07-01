import { useEffect } from "react";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Marquee from "@/components/site/Marquee";
import About from "@/components/site/About";
import Programs from "@/components/site/Programs";
import Membership from "@/components/site/Membership";
import Trainers from "@/components/site/Trainers";
import Transformation from "@/components/site/Transformation";
import Gallery from "@/components/site/Gallery";
import Testimonials from "@/components/site/Testimonials";
import Facilities from "@/components/site/Facilities";
import FAQSection from "@/components/site/FAQSection";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import FloatingActions from "@/components/site/FloatingActions";
import Loader from "@/components/site/Loader";

export default function Home() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div data-testid="home-page" className="min-h-screen bg-[#050505] text-white">
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Programs />
        <Membership />
        <Trainers />
        <Transformation />
        <Gallery />
        <Testimonials />
        <Facilities />
        <FAQSection />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
