import SectionTitle from "../components/SectionTitle";
import TrainerCard from "../components/TrainerCard";

export default function Trainers() {
  const trainersList = [
    {
      name: "Vikram Singh",
      role: "Strength & Conditioning Coach",
      experience: "8+ Years Experience",
      image: "/images/trainer_1.png",
    },
    {
      name: "Priya Sharma",
      role: "Functional Training & Fat Loss Specialist",
      experience: "6+ Years Experience",
      image: "/images/trainer_2.png",
    },
    {
      name: "Kabir Mehta",
      role: "Bodybuilding & Nutrition Expert",
      experience: "10+ Years Experience",
      image: "/images/trainer_3.png",
    },
  ];

  return (
    <section id="trainers" className="py-20 bg-surface border-b border-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionTitle
          title="Meet Our Certified Trainers"
          subtitle="Work with certified coaches who specialize in athletic program design, functional mechanics, and nutrition."
        />

        {/* Responsive Trainer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {trainersList.map((trainer, idx) => (
            <TrainerCard
              key={idx}
              name={trainer.name}
              role={trainer.role}
              experience={trainer.experience}
              image={trainer.image}
              delay={idx * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
