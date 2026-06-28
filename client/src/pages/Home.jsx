import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Cuisine from "../components/Cuisine";
import FeaturedCooks from "../components/FeaturedCooks";
import WhyCookHire from "../components/WhyCookHire";
import FourSteps from "../components/home/FourSteps";
import HowItWorks from "../components/HowItWorks";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Cuisine />
      <FourSteps />
      <FeaturedCooks />
      <WhyCookHire />
      <HowItWorks />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}

export default Home;