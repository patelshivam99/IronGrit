import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "../utils/whatsappLink";

export default function ReadyToTransform() {
  return (
    <section className="relative py-24 overflow-hidden bg-bg border-b border-border/30">
      {/* Background graphic */}
      <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent z-0"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8 animate-fade-in">
        <span className="text-accent text-xs font-sans font-bold uppercase tracking-[0.25em] px-4 py-1.5 rounded-full bg-accent/5 border border-accent/10">
          Make Your Move
        </span>

        <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-wide uppercase text-white max-w-3xl mx-auto leading-none">
          Ready To Start Your <span className="text-accent">Fitness Journey?</span>
        </h2>

        <p className="text-muted text-base sm:text-lg font-sans font-light max-w-xl mx-auto leading-relaxed">
          Book your free trial today and experience the difference yourself. No credit cards, no commitments.
        </p>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 w-full sm:w-auto">
          <a
            href="#freetrial"
            className="w-full sm:w-auto inline-flex items-center justify-center bg-accent hover:bg-accent-hover text-bg px-8 py-4 rounded-full font-sans text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:scale-105 shadow-lg shadow-accent/20"
          >
            Book Free Trial
          </a>
          
          <a
            href={getWhatsAppLink("trial")}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-whatsapp hover:bg-whatsapp-hover text-white px-8 py-4 rounded-full font-sans text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300 hover:scale-105 shadow-lg shadow-whatsapp/15 text-center"
          >
            <MessageCircle className="w-4 h-4 text-white" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
