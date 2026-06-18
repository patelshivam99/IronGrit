import SectionTitle from "../components/SectionTitle";
import PricingCard from "../components/PricingCard";

export default function Pricing() {
  const plans = [
    {
      name: "Basic Plan",
      price: "1,499",
      features: [
        { text: "Gym Access & Floor Workouts", included: true },
        { text: "Free Fitness Assessment", included: true },
        { text: "Cardio & Strength Equipment", included: true },
        { text: "Customized Diet Plan", included: false },
        { text: "Dedicated Personal Trainer", included: false },
        { text: "Locker Room & Shower Access", included: false },
      ],
      isPopular: false,
    },
    {
      name: "Transformation Plan",
      price: "2,999",
      features: [
        { text: "Gym Access & Floor Workouts", included: true },
        { text: "Free Fitness Assessment", included: true },
        { text: "Cardio & Strength Equipment", included: true },
        { text: "Customized Diet Plan", included: true },
        { text: "Personal Trainer Guidance", included: true },
        { text: "Locker Room & Shower Access", included: true },
      ],
      isPopular: true,
    },
    {
      name: "Elite Plan",
      price: "4,999",
      features: [
        { text: "Gym Access & Floor Workouts", included: true },
        { text: "Free Fitness Assessment", included: true },
        { text: "Cardio & Strength Equipment", included: true },
        { text: "Advanced Customized Diet Plan", included: true },
        { text: "1-on-1 Dedicated Personal Trainer", included: true },
        { text: "Premium Private Locker Access", included: true },
      ],
      isPopular: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-surface border-b border-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Urgency Banner */}
        <div className="mb-12 max-w-2xl mx-auto bg-accent/10 border border-accent/35 rounded-2xl py-4 px-6 text-center">
          <p className="text-white font-sans text-sm font-semibold tracking-wide">
            <span className="text-accent font-bold uppercase mr-2 animate-pulse">🔥 Limited-Time Offer</span>
            Join this month and get a free fitness assessment worth ₹999.
          </p>
        </div>

        {/* Section Header */}
        <SectionTitle
          title="Affordable Membership Plans"
          subtitle="Choose the membership package that fits your lifestyle. No contract required, cancel anytime."
        />

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-12 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <PricingCard
              key={idx}
              name={plan.name}
              price={plan.price}
              features={plan.features}
              isPopular={plan.isPopular}
              delay={idx * 0.1}
            />
          ))}
        </div>

        {/* Trust Badge Row */}
        <div className="max-w-4xl mx-auto border-t border-border/30 pt-8 mt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="flex items-center justify-center gap-1.5 text-xs font-sans font-bold text-white uppercase tracking-wider">
              <span className="text-accent text-sm">✓</span> No Hidden Charges
            </div>
            <div className="flex items-center justify-center gap-1.5 text-xs font-sans font-bold text-white uppercase tracking-wider">
              <span className="text-accent text-sm">✓</span> Certified Trainers
            </div>
            <div className="flex items-center justify-center gap-1.5 text-xs font-sans font-bold text-white uppercase tracking-wider">
              <span className="text-accent text-sm">✓</span> Flexible Timings
            </div>
            <div className="flex items-center justify-center gap-1.5 text-xs font-sans font-bold text-white uppercase tracking-wider">
              <span className="text-accent text-sm">✓</span> Secure Payments
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
