import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "../utils/whatsappLink";

export default function StickyMobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-surface/90 backdrop-blur-md border-t border-border py-3 px-4 z-40 md:hidden flex gap-3 shadow-2xl">
      <a
        href="#freetrial"
        className="flex-1 bg-accent hover:bg-accent-hover text-bg py-3 px-4 rounded-xl font-sans text-sm font-bold uppercase tracking-wider text-center flex items-center justify-center transition-all duration-300"
      >
        Book Free Trial
      </a>
      <a
        href={getWhatsAppLink("trial")}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 bg-whatsapp hover:bg-whatsapp-hover text-white py-3 px-4 rounded-xl font-sans text-sm font-bold uppercase tracking-wider text-center flex items-center justify-center gap-1.5 transition-all duration-300"
      >
        <MessageCircle className="w-4 h-4 text-white" />
        WhatsApp
      </a>
    </div>
  );
}
