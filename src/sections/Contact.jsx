import { MapPin, Clock, Phone, MessageSquare } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import { getWhatsAppLink } from "../utils/whatsappLink";

export default function Contact() {
  const addressQuery = "Iron+Grit+Gym+Sector+15+Gurugram";
  const googleMapsUrl = `https://maps.google.com/?q=${addressQuery}`;

  return (
    <section id="contact" className="py-20 bg-bg border-b border-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionTitle
          title="Contact & Location"
          subtitle="Stop by for a personal consultation, call us, or navigate to our physical facility."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left Block: Contact Details */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Address */}
            <div className="bg-surface border border-border/60 p-6 rounded-2xl flex gap-4 text-left">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-sans font-bold text-white uppercase tracking-wider mb-1">
                  Gym Address
                </h4>
                <p className="text-sm font-sans font-light text-muted leading-relaxed">
                  Plot 42, Sector 15, Huda Complex, Gurugram, Haryana - 122001
                </p>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="bg-surface border border-border/60 p-6 rounded-2xl flex gap-4 text-left">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div className="w-full">
                <h4 className="text-sm font-sans font-bold text-white uppercase tracking-wider mb-2">
                  Operating Hours
                </h4>
                <div className="grid grid-cols-2 gap-4 text-sm font-sans font-light text-muted">
                  <div>
                    <p className="font-bold text-white">Mon - Sat</p>
                    <p className="text-xs">6:00 AM - 11:00 PM</p>
                  </div>
                  <div>
                    <p className="font-bold text-white">Sunday</p>
                    <p className="text-xs">7:00 AM - 8:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="bg-surface border border-border/60 p-6 rounded-2xl flex gap-4 text-left">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent flex-shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-sans font-bold text-white uppercase tracking-wider mb-1">
                  Phone Number
                </h4>
                <p className="text-sm font-sans font-medium text-white">
                  +91 88663 26162
                </p>
              </div>
            </div>

          </div>

          {/* Right Block: Action Panel */}
          <div className="lg:col-span-6 bg-surface border border-border/60 p-8 rounded-3xl text-left space-y-6">
            <div>
              <h3 className="text-2xl font-display uppercase tracking-wider text-white mb-2">
                Get Directions & Get Started
              </h3>
              <p className="text-sm font-sans font-light text-muted leading-relaxed">
                We are conveniently located in the center of Gurugram. Click below to launch Google Maps navigation or send us a WhatsApp message to book a personal tour.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center py-4 px-6 rounded-full bg-accent hover:bg-accent-hover text-bg text-sm font-sans font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 text-center shadow-lg shadow-accent/15"
              >
                Open Google Maps
              </a>
              <a
                href={getWhatsAppLink("trial")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center py-4 px-6 rounded-full bg-whatsapp hover:bg-whatsapp-hover text-white text-sm font-sans font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 text-center flex gap-2 shadow-lg shadow-whatsapp/10"
              >
                <MessageSquare className="w-4 h-4 text-white" />
                Chat on WhatsApp
              </a>
            </div>

            {/* Quick Note */}
            <p className="text-[10px] font-sans text-muted/60 leading-relaxed text-center sm:text-left">
              * Valet parking is available. Shower rooms, lockers, and clean towels are provided for guests.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
