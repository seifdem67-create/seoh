import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AIChat from "@/components/AIChat";
import About from "@/components/About";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <AIChat />
      <About />
      <HowItWorks />
      <Features />
      <Contact />
      <Footer />
    </div>
  );
}
