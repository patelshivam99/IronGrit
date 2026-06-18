import { useEffect } from "react";
import Lenis from "lenis";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import SocialProof from "./sections/SocialProof";
import FreeTrial from "./sections/FreeTrial";
import Stats from "./sections/Stats";
import Programs from "./sections/Programs";
import WhyChooseUs from "./sections/WhyChooseUs";
import InsideOurGym from "./sections/InsideOurGym";
import Trainers from "./sections/Trainers";
import SuccessStories from "./sections/SuccessStories";
import Pricing from "./sections/Pricing";
import MembershipComparison from "./sections/MembershipComparison";
import Contact from "./sections/Contact";
import ReadyToTransform from "./sections/ReadyToTransform";
import Footer from "./sections/Footer";
import StickyMobileCTA from "./components/StickyMobileCTA";

export default function App() {
  useEffect(() => {
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Global click listener to route hash links through Lenis smooth scroll
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest("a");
      if (anchor && anchor.hash && anchor.origin === window.location.origin) {
        const targetElement = document.querySelector(anchor.hash);
        if (targetElement) {
          e.preventDefault();
          const offset = 80; // height offset of nav
          
          lenis.scrollTo(targetElement, {
            offset: -offset,
            duration: 1.2,
            immediate: false,
          });
        }
      }
    };
    document.addEventListener("click", handleAnchorClick);

    // Also handle button clicks that scroll to trial
    const handleButtonClick = (e) => {
      const button = e.target.closest("button");
      if (button && button.textContent && button.textContent.includes("Free Trial")) {
        const targetElement = document.querySelector("#freetrial");
        if (targetElement) {
          e.preventDefault();
          lenis.scrollTo(targetElement, {
            offset: -80,
            duration: 1.2,
            immediate: false,
          });
        }
      }
    };
    document.addEventListener("click", handleButtonClick);

    return () => {
      lenis.destroy();
      document.removeEventListener("click", handleAnchorClick);
      document.removeEventListener("click", handleButtonClick);
    };
  }, []);

  return (
    <div className="min-h-screen bg-bg text-white relative font-sans">
      {/* Main Header navigation */}
      <Navbar />

      {/* Hero Intro */}
      <Hero />

      {/* Social Proof Stats Strip */}
      <SocialProof />

      {/* Free Trial Form Section */}
      <FreeTrial />

      {/* Achievement Stats Counter */}
      <Stats />

      {/* Program Details */}
      <Programs />

      {/* Feature Pillars */}
      <WhyChooseUs />

      {/* Photo Gallery Grid */}
      <InsideOurGym />

      {/* Coaches */}
      <Trainers />

      {/* Transformation Testimonials */}
      <SuccessStories />

      {/* Package Rates */}
      <Pricing />

      {/* Feature Matrix Table */}
      <MembershipComparison />

      {/* Phone/Maps Contact Section */}
      <Contact />

      {/* Final Action Banner */}
      <ReadyToTransform />

      {/* Site Footer */}
      <Footer />

      {/* Sticky Bottom Actions on Small Screens */}
      <StickyMobileCTA />
    </div>
  );
}
