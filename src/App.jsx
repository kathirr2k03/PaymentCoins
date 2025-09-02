import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Logos from "./components/Logos";
import Features from "./components/Features";
import KeyBenefits from "./components/KeyBenefits";
import Integrations from "./components/Integrations";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import ReadyToSpeakSection from "./components/ReadyToSpeakSection";
import KeyMarketsSolutions from "./components/KeyMarketsSolutions";

export default function App() {
  return (
    <div className="min-h-dvh bg-white text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <Logos />
        <Features />
        <KeyBenefits />
        <Integrations />
        <CTA />
        <KeyMarketsSolutions />
        <ReadyToSpeakSection />
      </main>
      <Footer />
    </div>
  );
}
