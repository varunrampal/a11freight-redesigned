import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Hero from "./sections/Hero";
import TrustBar from "./sections/TrustBar";
import Services from "./sections/Services";
import ServiceArea from "./sections/ServiceArea";
import WhyUs from "./sections/WhyUs";
import Industries from "./sections/Industries";
import Testimonials from "./sections/Testimonials";
import CTA from "./sections/CTA";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <ServiceArea />
        <WhyUs />
        <Industries />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}