// Imports from compnents to inject
import Hero from "./components/Hero";
import WhyChooseUs from "./components/WhyChooseUs";
import Services from "./components/Services";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FinalCta from "./components/FinalCta";

/*
STYLES:

Background color - #02040F

Main red - #d2241e
*/

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <Hero />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Services Overview */}
      <Services />

      {/* How It Works */}
      <HowItWorks />

      {/* Testimonials */}
      <Testimonials />

      {/* Packages & Pricing */}
      <Pricing />

      {/* Final CTA */}
      <FinalCta />
    </main>
  );
}
