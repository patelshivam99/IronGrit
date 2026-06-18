import SectionTitle from "../components/SectionTitle";
import TestimonialCard from "../components/TestimonialCard";

export default function SuccessStories() {
  const stories = [
    {
      name: "Aman Verma",
      transformation: "Lost 18kg in 6 Months",
      quote: "The personalized coaching at IRON GRIT completely reshaped my lifestyle. The trainers kept me accountable, and the diet plan was practical and easy to follow.",
      beforeImg: "/images/success_before_1.png",
      afterImg: "/images/success_after_1.png",
      rating: 5,
    },
    {
      name: "Neha Sen",
      transformation: "Toned & Gained Strength",
      quote: "As a working professional, I struggled to find time. IRON GRIT's flexible hours and functional training plans helped me get stronger, improve mobility, and reduce stress.",
      beforeImg: "/images/success_before_2.png",
      afterImg: "/images/success_after_2.png",
      rating: 5,
    },
    {
      name: "Rohan Roy",
      transformation: "Gained 8kg Lean Muscle",
      quote: "I was skinny and had low confidence. The hypertrophy strength program designed by Vikram helped me pack on solid muscle mass and correct my lifting posture.",
      beforeImg: "/images/success_before_3.png",
      afterImg: "/images/success_after_3.png",
      rating: 5,
    },
  ];

  return (
    <section id="successstories" className="py-20 bg-bg border-b border-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionTitle
          title="Transformations & Success Stories"
          subtitle="Real results from real members. Read how students, professionals, and home makers reached their targets."
        />

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {stories.map((story, idx) => (
            <TestimonialCard
              key={idx}
              name={story.name}
              transformation={story.transformation}
              quote={story.quote}
              beforeImg={story.beforeImg}
              afterImg={story.afterImg}
              rating={story.rating}
              delay={idx * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
