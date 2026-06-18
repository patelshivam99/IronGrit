import { motion } from "framer-motion";
import { Shield, Award, Activity, MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "../utils/whatsappLink";

export default function Hero() {
  // Stagger Container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  // Mask reveal for text lines
  const textLineVariants = {
    hidden: { y: "110%" },
    visible: {
      y: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
    },
  };

  // Fade up for subheaders and buttons
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  // Zoom/Fade for background image
  const bgVariants = {
    hidden: { scale: 1.1, opacity: 0 },
    visible: {
      scale: 1.02,
      opacity: 1,
      transition: { duration: 1.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-[95vh] flex items-center justify-center pt-24 pb-16 overflow-hidden bg-bg"
    >
      {/* Background Image with Cinematic Pan/Zoom */}
      <motion.div 
        variants={bgVariants}
        initial="hidden"
        animate="visible"
        className="absolute inset-0 z-0"
      >
        <img
          src="/images/gym_hero.png"
          alt="Premium functional fitness gym interior"
          className="w-full h-full object-cover object-center"
          style={{ filter: "brightness(0.25) contrast(1.1)" }}
        />
        {/* Radial vignette for cinematic premium feel */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-bg/95 via-transparent to-bg/85"></div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center mt-8 md:mt-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Micro Subheadline */}
          <div className="overflow-hidden py-1 mb-4">
            <motion.p
              variants={textLineVariants}
              className="text-accent text-xs sm:text-sm font-sans font-bold uppercase tracking-[0.25em] border border-accent/20 px-4 py-1.5 rounded-full bg-accent/5"
            >
              Personal Training • Weight Loss • Muscle Gain • Functional Fitness
            </motion.p>
          </div>

          {/* Nike-Style Large Energetic Mask Revealed Typography */}
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-display font-extrabold tracking-tight text-white uppercase leading-[0.9] mb-6 max-w-4xl">
            <div className="overflow-hidden py-1">
              <motion.span variants={textLineVariants} className="block">
                Build Strength.
              </motion.span>
            </div>
            <div className="overflow-hidden py-1">
              <motion.span variants={textLineVariants} className="block">
                Create Discipline.
              </motion.span>
            </div>
            <div className="overflow-hidden py-1">
              <motion.span variants={textLineVariants} className="block text-accent">
                Transform Your Life.
              </motion.span>
            </div>
          </h1>

          {/* Subheading */}
          <motion.p
            variants={fadeUpVariants}
            className="text-muted text-base sm:text-lg md:text-xl font-sans font-light max-w-2xl leading-relaxed mb-10 text-white/85"
          >
            India's trusted fitness destination with certified trainers, modern equipment, and proven results.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUpVariants}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-16 justify-center items-center"
          >
            <a
              href="#freetrial"
              className="w-full sm:w-auto inline-flex items-center justify-center bg-accent hover:bg-accent-hover text-bg px-8 py-4 rounded-full font-sans text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:scale-105 shadow-lg shadow-accent/25"
            >
              Book Free Trial
            </a>
            <a
              href={getWhatsAppLink("trial")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-surface/80 border border-border hover:border-white text-white px-8 py-4 rounded-full font-sans text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300 hover:scale-105 backdrop-blur-sm shadow-md"
            >
              <MessageCircle className="w-5 h-5 text-whatsapp animate-pulse" />
              Chat on WhatsApp
            </a>
          </motion.div>

          {/* Trust Badges - Anytime Fitness style */}
          <motion.div
            variants={fadeUpVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl border-t border-border/40 pt-8 mt-4 text-left"
          >
            <div className="flex items-center gap-4 bg-surface/40 p-4 rounded-2xl border border-border/20 backdrop-blur-sm hover:border-accent/30 transition-colors duration-300">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white text-sm font-sans font-semibold">Certified Trainers</p>
                <p className="text-muted text-xs font-sans font-light">Expert coaching & guidance</p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-surface/40 p-4 rounded-2xl border border-border/20 backdrop-blur-sm hover:border-accent/30 transition-colors duration-300">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white text-sm font-sans font-semibold">Modern Equipment</p>
                <p className="text-muted text-xs font-sans font-light">State-of-the-art facilities</p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-surface/40 p-4 rounded-2xl border border-border/20 backdrop-blur-sm hover:border-accent/30 transition-colors duration-300">
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white text-sm font-sans font-semibold">Personal Guidance</p>
                <p className="text-muted text-xs font-sans font-light">Custom nutrition & routines</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
