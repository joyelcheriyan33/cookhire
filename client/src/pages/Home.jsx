import { useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Cuisine from "../components/Cuisine";
import FourSteps from "../components/home/FourSteps";
import StatSection from "../components/StatSection";
import CoverageMap from "../components/CoverageMap";
import WhyCookHire from "../components/WhyCookHire";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

import FindCookModal from "../components/FindCookModal";
import FindCookSuccess from "../components/FindCookSuccess";

import RegisterCookModal from "../components/registerCook/RegisterCookModal";
import RegisterSuccessModal from "../components/registerCook/RegisterSuccessModal";

export default function Home() {
  const [openFindCook, setOpenFindCook] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const [openRegisterCook, setOpenRegisterCook] = useState(false);
  const [showRegisterSuccess, setShowRegisterSuccess] = useState(false);

  return (
    <>
      {/* Navbar */}

      <Navbar
        onOpenRegisterCook={() => setOpenRegisterCook(true)}
      />

      {/* Hero */}

      <Hero
        onOpenFindCook={() => setOpenFindCook(true)}
      />

      {/* Find Cook Modal */}

      <FindCookModal
        open={openFindCook}
        onClose={() => setOpenFindCook(false)}
        onSuccess={() => {
          setOpenFindCook(false);
          setShowSuccess(true);
        }}
      />

      {/* Find Cook Success */}

      <FindCookSuccess
        open={showSuccess}
        onClose={() => setShowSuccess(false)}
      />

      {/* Register Cook */}

      <RegisterCookModal
        open={openRegisterCook}
        onClose={() => setOpenRegisterCook(false)}
        onSuccess={() => {
          setOpenRegisterCook(false);
          setShowRegisterSuccess(true);
        }}
      />

      {/* Register Success */}

      <RegisterSuccessModal
        open={showRegisterSuccess}
        onClose={() => setShowRegisterSuccess(false)}
      />

      {/* Sections */}

      <Cuisine />
      <FourSteps />
      <StatSection />
      <CoverageMap />
      <WhyCookHire />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  );
}