import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import Statistics from "@/components/statistics/Statistics";
import Features from "@/components/features/Features";
import HowItWorks from "@/components/how-it-works/HowItWorks";
import OSConcept from "@/components/premium-section/OSConcept";
import Pricing from "@/components/pricing/Pricing";
import Roadmap from "@/components/coming-soon/Roadmap";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <main className="relative bg-obsidian">
      <Navbar />
      <Hero />
      <Statistics />
      <Features />
      <HowItWorks />
      <OSConcept />
      <Pricing />
      <Roadmap />
      <Footer />
    </main>
  );
}
