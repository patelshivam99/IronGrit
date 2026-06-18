import { motion } from "framer-motion";

export default function TrainerCard({ name, role, experience, image, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        y: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
        opacity: { duration: 0.8, delay },
        scale: { type: "spring", stiffness: 350, damping: 25 },
        borderColor: { duration: 0.25 }
      }}
      whileHover={{ scale: 1.025, borderColor: "rgba(255, 122, 0, 0.5)" }}
      className="group bg-surface border border-border/30 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-accent/5 cursor-pointer"
    >
      {/* Image container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-bg">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out grayscale group-hover:grayscale-0"
        />
        
        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
      </div>

      {/* Info container */}
      <div className="p-6 relative">
        {/* Decorative corner mark */}
        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-accent/0 group-hover:border-accent/80 group-hover:top-4 group-hover:right-4 transition-all duration-300"></div>

        <p className="text-accent text-xs font-sans font-semibold uppercase tracking-widest mb-1.5">
          {role}
        </p>
        <h3 className="text-xl font-display uppercase tracking-wider text-white mb-2">
          {name}
        </h3>
        <p className="text-xs font-sans font-medium text-muted">
          ⚡ {experience}
        </p>
      </div>
    </motion.div>
  );
}
