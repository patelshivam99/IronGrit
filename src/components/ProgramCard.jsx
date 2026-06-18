import { motion } from "framer-motion";

export default function ProgramCard({ icon: Icon, title, description, delay = 0 }) {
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
      whileHover={{ scale: 1.03, borderColor: "rgba(255, 122, 0, 0.5)" }}
      className="group relative bg-surface border border-border/40 p-8 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-accent/5 cursor-pointer"
    >
      {/* Accent Corner Glow */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 blur-2xl rounded-full group-hover:bg-accent/25 transition-all duration-300"></div>

      {/* Icon Wrapper */}
      <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform duration-300">
        {Icon && <Icon className="w-6 h-6 stroke-[1.5]" />}
      </div>

      {/* Content */}
      <h3 className="text-xl font-display tracking-wide uppercase text-white mb-3 group-hover:text-accent transition-colors duration-200">
        {title}
      </h3>
      <p className="text-sm font-sans font-light text-muted leading-relaxed">
        {description}
      </p>

      {/* Decorative Border Bottom Slide */}
      <div className="absolute bottom-0 left-0 w-0 h-[3px] bg-accent transition-all duration-300 group-hover:w-full"></div>
    </motion.div>
  );
}
