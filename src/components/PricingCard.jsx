import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { getWhatsAppLink } from "../utils/whatsappLink";

export default function PricingCard({
  name,
  price,
  period = "month",
  features,
  isPopular = false,
  ctaText = "Join Now",
  inquiryText = "WhatsApp Inquiry",
  delay = 0
}) {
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
      whileHover={{ scale: isPopular ? 1.07 : 1.03, borderColor: "rgba(255, 122, 0, 0.5)" }}
      className={`relative rounded-3xl p-8 bg-surface border flex flex-col justify-between cursor-pointer ${
        isPopular
          ? "border-accent shadow-2xl shadow-accent/5 scale-105 z-10"
          : "border-border/40 hover:shadow-2xl hover:shadow-black/50"
      }`}
    >
      {/* Popular Badge */}
      {isPopular && (
        <span className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-accent text-bg text-xs font-sans font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-md z-20">
          Most Popular
        </span>
      )}

      {/* Plan Header */}
      <div>
        <h3 className="text-xl font-display uppercase tracking-widest text-white mb-2">
          {name}
        </h3>
        <div className="flex items-baseline mb-6">
          <span className="text-4xl md:text-5xl font-display font-bold text-white">
            ₹{price}
          </span>
          <span className="text-muted text-sm font-sans font-light ml-2">
            /{period}
          </span>
        </div>

        {/* Feature List */}
        <ul className="space-y-4 mb-8">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-center gap-3">
              {feature.included ? (
                <span className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
              ) : (
                <span className="w-5 h-5 rounded-full bg-border/20 flex items-center justify-center text-muted/40">
                  <span className="text-xs">✗</span>
                </span>
              )}
              <span
                className={`text-sm font-sans ${
                  feature.included ? "text-white/95" : "text-muted/40 line-through"
                }`}
              >
                {feature.text}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Action CTA Buttons */}
      <div className="space-y-3 mt-auto">
        <a
          href={getWhatsAppLink("join", name, price)}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full inline-flex items-center justify-center py-3.5 rounded-full text-sm font-sans font-bold uppercase tracking-widest transition-all duration-300 hover:scale-[1.02] ${
            isPopular
              ? "bg-accent hover:bg-accent-hover text-bg shadow-lg shadow-accent/20"
              : "bg-white hover:bg-neutral-100 text-bg"
          }`}
        >
          {ctaText}
        </a>
        <a
          href={getWhatsAppLink("plan", name)}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center py-3.5 rounded-full text-sm font-sans font-bold uppercase tracking-widest border border-border/60 text-white hover:bg-border/30 hover:border-white transition-all duration-200"
        >
          {inquiryText}
        </a>
      </div>
    </motion.div>
  );
}
