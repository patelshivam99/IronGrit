import { motion } from "framer-motion";
import { Award, Target, Apple, Shield, Clock, Sparkles } from "lucide-react";
import SectionTitle from "../components/SectionTitle";

export default function WhyChooseUs() {
  const features = [
    {
      icon: Award,
      title: "Certified Trainers",
      description: "Learn from premium certified fitness professionals with years of competitive coaching experience.",
    },
    {
      icon: Target,
      title: "Personalized Plans",
      description: "Workouts tailored for your specific goals, fitness level, and timeline, adjusting as you progress.",
    },
    {
      icon: Apple,
      title: "Nutrition Guidance",
      description: "Receive custom macro counts, diet charts, and supplement guides to fuel workouts and optimize recovery.",
    },
    {
      icon: Shield,
      title: "Modern Equipment",
      description: "Train on state-of-the-art strength lines, dumbbells, cardio systems, and turf functional tracks.",
    },
    {
      icon: Clock,
      title: "Flexible Timings",
      description: "Workout at your convenience. We are open early mornings to late nights to fit busy workdays.",
    },
    {
      icon: Sparkles,
      title: "Clean Environment",
      description: "Strict sanitation protocols, purified air, clean towels, and well-maintained changing lockers.",
    },
  ];

  return (
    <section className="py-20 bg-surface border-b border-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionTitle
          title="Why Choose Iron Grit"
          subtitle="We focus on delivering results through structured training systems, convenience, and professional standards."
        />

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                y: { duration: 0.8, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] },
                opacity: { duration: 0.8, delay: idx * 0.04 },
                scale: { type: "spring", stiffness: 350, damping: 25 },
                borderColor: { duration: 0.25 }
              }}
              whileHover={{ scale: 1.03, borderColor: "rgba(255, 122, 0, 0.5)" }}
              className="bg-bg border border-border/40 p-6 md:p-8 rounded-2xl flex gap-5 text-left hover:shadow-2xl hover:shadow-accent/5 cursor-pointer"
            >
              {/* Icon Container */}
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <feat.icon className="w-6 h-6 stroke-[1.5]" />
              </div>

              {/* Text */}
              <div className="space-y-2">
                <h3 className="text-lg font-display uppercase tracking-wider text-white">
                  {feat.title}
                </h3>
                <p className="text-sm font-sans font-light text-muted leading-relaxed">
                  {feat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
