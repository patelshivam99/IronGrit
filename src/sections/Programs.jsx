import { Flame, Dumbbell, Zap, UserCheck, Heart, Activity } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import ProgramCard from "../components/ProgramCard";

export default function Programs() {
  const programsList = [
    {
      icon: Flame,
      title: "Weight Loss",
      description: "Tailored calorie-burning workouts combined with custom nutrition coaching to shed fat efficiently and sustainably.",
    },
    {
      icon: Dumbbell,
      title: "Muscle Gain",
      description: "Hypertrophy-focused training systems designed to build lean muscle mass, maximize strength, and improve density.",
    },
    {
      icon: Zap,
      title: "Strength Training",
      description: "Powerlifting and structural barbell movements to boost raw power, core stability, and bone health.",
    },
    {
      icon: UserCheck,
      title: "Personal Training",
      description: "1-on-1 private coaching with certified trainers offering customized workouts and strict form monitoring.",
    },
    {
      icon: Heart,
      title: "Cardio Fitness",
      description: "High-intensity aerobic workouts, spin sessions, and endurance training to strengthen cardiovascular health.",
    },
    {
      icon: Activity,
      title: "Functional Training",
      description: "Cross-training, bodyweight movements, and agility drills to enhance everyday physical efficiency and athletic performance.",
    },
  ];

  return (
    <section id="programs" className="py-20 bg-bg border-b border-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionTitle
          title="Our Training Programs"
          subtitle="Explore curated training solutions designed specifically for students, working professionals, and athletes."
        />

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {programsList.map((program, idx) => (
            <ProgramCard
              key={idx}
              icon={program.icon}
              title={program.title}
              description={program.description}
              delay={idx * 0.05}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
