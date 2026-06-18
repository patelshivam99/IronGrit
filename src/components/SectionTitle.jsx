import { motion } from "framer-motion";

export default function SectionTitle({ title, subtitle, align = "center" }) {
  const isLeft = align === "left";
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-12 md:mb-16 max-w-3xl ${isLeft ? "text-left" : "mx-auto text-center"}`}
    >
      {/* Decorative Accent Line/Dot */}
      <div className={`flex items-center gap-2 mb-3 ${isLeft ? "justify-start" : "justify-center"}`}>
        <motion.span 
          initial={{ width: 0 }}
          whileInView={{ width: 32 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="h-[2px] bg-accent"
        ></motion.span>
        <span className="h-2 w-2 rounded-full bg-accent animate-pulse"></span>
      </div>

      <h2 className="text-4xl md:text-5xl font-display font-bold tracking-wider text-white uppercase mb-4">
        {title}
      </h2>
      
      {subtitle && (
        <p className="text-muted text-base md:text-lg font-sans font-light leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
