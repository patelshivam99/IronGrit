import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";

export default function InsideOurGym() {
  const images = [
    {
      url: "/images/gym_inside_1.png",
      title: "Strength & Heavy Weights",
      category: "Free Weight Zone",
    },
    {
      url: "/images/gym_inside_2.png",
      title: "Premium Cardio Suite",
      category: "Endurance Center",
    },
    {
      url: "/images/gym_inside_3.png",
      title: "Dumbbell & Free Weights",
      category: "Barbell Section",
    },
    {
      url: "/images/gym_inside_4.png",
      title: "Recovery & Locker Room",
      category: "Premium Amenities",
    },
    {
      url: "/images/gym_inside_5.png",
      title: "Functional Fitness Turf",
      category: "Cross Training",
    },
    {
      url: "/images/gym_inside_6.png",
      title: "Group Cycling Studio",
      category: "Spin & Classes",
    },
  ];

  return (
    <section id="insideourgym" className="py-20 bg-bg border-b border-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <SectionTitle
          title="Inside Our Gym"
          subtitle="Take a virtual tour of our premium training facilities, recovery areas, and state-of-the-art power racks."
        />

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] bg-surface border border-border/30 cursor-pointer"
            >
              {/* Image with zoom effect */}
              <img
                src={img.url}
                alt={img.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />

              {/* Dynamic Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Caption */}
              <div className="absolute bottom-0 left-0 w-full p-6 text-left transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-[10px] font-sans font-bold text-accent uppercase tracking-widest bg-accent/10 border border-accent/20 px-2.5 py-1 rounded-md">
                  {img.category}
                </span>
                <h3 className="text-xl font-display uppercase tracking-wider text-white mt-3 mb-1">
                  {img.title}
                </h3>
                <p className="text-xs font-sans text-muted opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Click to check booking details
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
