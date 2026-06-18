import { Star } from "lucide-react";
import { motion } from "framer-motion";

export default function TestimonialCard({
  name,
  transformation,
  quote,
  beforeImg,
  afterImg,
  rating = 5,
  delay = 0
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: delay, ease: "easeOut" }}
      className="bg-surface border border-border/40 p-6 md:p-8 rounded-3xl flex flex-col justify-between"
    >
      <div>
        {/* Before / After Images */}
        <div className="grid grid-cols-2 gap-3 mb-6 rounded-2xl overflow-hidden relative aspect-[4/3] bg-bg">
          {/* Before */}
          <div className="relative h-full w-full">
            <img
              src={beforeImg}
              alt="Before transformation"
              loading="lazy"
              className="w-full h-full object-cover grayscale brightness-90"
            />
            <span className="absolute bottom-2 left-2 bg-black/70 backdrop-blur-sm text-[10px] font-sans font-bold uppercase tracking-widest px-2.5 py-1 rounded-md text-red-500">
              Before
            </span>
          </div>

          {/* After */}
          <div className="relative h-full w-full">
            <img
              src={afterImg}
              alt="After transformation"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <span className="absolute bottom-2 left-2 bg-accent text-bg text-[10px] font-sans font-bold uppercase tracking-widest px-2.5 py-1 rounded-md">
              After
            </span>
          </div>
        </div>

        {/* Rating Stars */}
        <div className="flex items-center gap-1 mb-4 text-accent">
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star
              key={idx}
              className={`w-4 h-4 fill-current ${
                idx < rating ? "text-accent" : "text-border/40"
              }`}
            />
          ))}
        </div>

        {/* Quote */}
        <p className="text-sm md:text-base font-sans font-light italic text-white/90 leading-relaxed mb-6">
          "{quote}"
        </p>
      </div>

      {/* Profile Details */}
      <div className="border-t border-border/30 pt-4 mt-auto flex items-center justify-between">
        <div>
          <h4 className="text-base font-display uppercase tracking-widest text-white">
            {name}
          </h4>
          <p className="text-xs font-sans text-muted">IRON GRIT Member</p>
        </div>
        <span className="text-xs font-sans font-bold uppercase tracking-wider bg-accent/10 border border-accent/20 px-3 py-1 rounded-full text-accent">
          {transformation}
        </span>
      </div>
    </motion.div>
  );
}
