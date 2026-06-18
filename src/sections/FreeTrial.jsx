import { useState } from "react";
import { Check, MessageCircle, ArrowRight, User, Target, Clock, Phone } from "lucide-react";

const DEFAULT_PHONE = "+918866326162";

export default function FreeTrial() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    goal: "",
    time: "",
  });

  const benefits = [
    { title: "Gym Tour", desc: "Check out our state-of-the-art facilities and equipment." },
    { title: "Fitness Assessment", desc: "Get a free BMI and body composition analysis." },
    { title: "Trainer Consultation", desc: "Discuss your goals with a certified expert." },
  ];

  const goals = [
    "Weight Loss",
    "Muscle Gain",
    "General Fitness",
    "Strength Training",
    "Cardio & Endurance",
    "Body Transformation",
  ];

  const timeSlots = [
    "Early Morning (6–9 AM)",
    "Morning (9 AM–12 PM)",
    "Afternoon (12–4 PM)",
    "Evening (4–7 PM)",
    "Night (7–10 PM)",
  ];

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const isFormValid = form.name.trim() && form.goal && form.time;

  const buildMessage = () => {
    const lines = [
      `Hi, I would like to book a *Free Trial Session* at IRON GRIT.`,
      ``,
      `*Name:* ${form.name.trim() || "Not provided"}`,
      form.phone ? `*Phone:* ${form.phone.trim()}` : null,
      `*Goal:* ${form.goal || "Not specified"}`,
      `*Preferred Time:* ${form.time || "Not specified"}`,
      ``,
      `Please confirm my trial slot. Thank you!`,
    ]
      .filter((l) => l !== null)
      .join("\n");

    return `https://wa.me/${DEFAULT_PHONE.replace(/[^\d+]/g, "")}?text=${encodeURIComponent(lines)}`;
  };

  // Live chat preview text
  const previewName = form.name.trim() || "Your Name";
  const previewPhone = form.phone.trim() || "";
  const previewGoal = form.goal || "e.g. Weight Loss";
  const previewTime = form.time || "e.g. Evening (4–7 PM)";

  return (
    <section id="freetrial" className="py-20 bg-bg border-b border-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Copy & Bullets */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div>
              <span className="text-accent text-xs font-sans font-bold uppercase tracking-widest px-3 py-1 rounded-md bg-accent/10 border border-accent/20">
                Start Today
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold uppercase tracking-wide text-white mt-4 mb-6">
                Book Your <span className="text-accent">Free Trial</span> Today
              </h2>
              <p className="text-muted text-base md:text-lg font-sans font-light leading-relaxed max-w-xl">
                Fill in your details below and we'll send your info directly to our trainers on WhatsApp — instant confirmation guaranteed.
              </p>
            </div>

            {/* Bullets */}
            <div className="space-y-5">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center text-accent flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-display uppercase tracking-wider text-white">
                      {benefit.title}
                    </h3>
                    <p className="text-sm font-sans font-light text-muted">
                      {benefit.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Form Card */}
          <div className="lg:col-span-5">
            <div className="bg-surface border border-border/85 rounded-3xl shadow-2xl relative overflow-hidden text-left">
              {/* Top accent bar */}
              <div className="absolute top-0 left-0 w-full h-[4px] bg-whatsapp"></div>

              {/* Form Header */}
              <div className="px-7 pt-8 pb-5 border-b border-border/30">
                <span className="text-whatsapp text-xs font-sans font-bold uppercase tracking-widest px-3 py-1 rounded-md bg-whatsapp/10 border border-whatsapp/20">
                  Free Trial Booking
                </span>
                <h3 className="text-2xl font-display uppercase tracking-wider text-white mt-3 mb-1">
                  Your Details
                </h3>
                <p className="text-xs font-sans text-muted leading-relaxed">
                  Fill the form — your details get sent directly via WhatsApp.
                </p>
              </div>

              {/* Form Fields */}
              <div className="px-7 py-6 space-y-4">

                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-sans font-bold text-white/60 uppercase tracking-widest flex items-center gap-1.5">
                    <User className="w-3 h-3" /> Full Name <span className="text-accent">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full bg-bg border border-border/60 focus:border-accent rounded-xl px-4 py-3 text-sm font-sans text-white placeholder:text-muted/40 outline-none transition-all duration-200 focus:ring-1 focus:ring-accent/30"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-sans font-bold text-white/60 uppercase tracking-widest flex items-center gap-1.5">
                    <Phone className="w-3 h-3" /> Phone Number <span className="text-muted/40 text-[10px] normal-case">(optional)</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full bg-bg border border-border/60 focus:border-accent rounded-xl px-4 py-3 text-sm font-sans text-white placeholder:text-muted/40 outline-none transition-all duration-200 focus:ring-1 focus:ring-accent/30"
                  />
                </div>

                {/* Goal */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-sans font-bold text-white/60 uppercase tracking-widest flex items-center gap-1.5">
                    <Target className="w-3 h-3" /> Fitness Goal <span className="text-accent">*</span>
                  </label>
                  <select
                    name="goal"
                    value={form.goal}
                    onChange={handleChange}
                    className="w-full bg-bg border border-border/60 focus:border-accent rounded-xl px-4 py-3 text-sm font-sans text-white outline-none transition-all duration-200 focus:ring-1 focus:ring-accent/30 appearance-none cursor-pointer"
                    style={{ color: form.goal ? "white" : "rgba(255,255,255,0.3)" }}
                  >
                    <option value="" disabled hidden>Select your goal</option>
                    {goals.map((g) => (
                      <option key={g} value={g} className="bg-surface text-white">{g}</option>
                    ))}
                  </select>
                </div>

                {/* Preferred Time */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-sans font-bold text-white/60 uppercase tracking-widest flex items-center gap-1.5">
                    <Clock className="w-3 h-3" /> Preferred Time Slot <span className="text-accent">*</span>
                  </label>
                  <select
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    className="w-full bg-bg border border-border/60 focus:border-accent rounded-xl px-4 py-3 text-sm font-sans text-white outline-none transition-all duration-200 focus:ring-1 focus:ring-accent/30 appearance-none cursor-pointer"
                    style={{ color: form.time ? "white" : "rgba(255,255,255,0.3)" }}
                  >
                    <option value="" disabled hidden>Select preferred time</option>
                    {timeSlots.map((t) => (
                      <option key={t} value={t} className="bg-surface text-white">{t}</option>
                    ))}
                  </select>
                </div>

                {/* Live WhatsApp Preview */}
                <div className="bg-bg rounded-2xl p-4 border border-border/40 space-y-2 relative">
                  <p className="text-[10px] font-sans font-bold text-muted/60 uppercase tracking-widest">
                    WhatsApp Preview
                  </p>
                  <div className="text-xs font-sans font-light text-white/90 space-y-1 bg-surface p-3 rounded-xl border border-border/20 leading-relaxed">
                    <p className="text-whatsapp font-semibold">Hi,</p>
                    <p>I would like to book a <strong>Free Trial Session</strong> at IRON GRIT.</p>
                    <p className="text-white/70">
                      <span className="font-semibold text-white/90">Name:</span>{" "}
                      <span className={form.name ? "text-white" : "text-white/30 italic"}>{previewName}</span>
                    </p>
                    {form.phone && (
                      <p className="text-white/70">
                        <span className="font-semibold text-white/90">Phone:</span>{" "}
                        <span className="text-white">{previewPhone}</span>
                      </p>
                    )}
                    <p className="text-white/70">
                      <span className="font-semibold text-white/90">Goal:</span>{" "}
                      <span className={form.goal ? "text-white" : "text-white/30 italic"}>{previewGoal}</span>
                    </p>
                    <p className="text-white/70">
                      <span className="font-semibold text-white/90">Time:</span>{" "}
                      <span className={form.time ? "text-white" : "text-white/30 italic"}>{previewTime}</span>
                    </p>
                  </div>
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-whatsapp rounded-full animate-ping"></div>
                </div>

                {/* Submit Button */}
                <a
                  href={isFormValid ? buildMessage() : undefined}
                  target={isFormValid ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  onClick={(e) => { if (!isFormValid) e.preventDefault(); }}
                  className={`w-full inline-flex items-center justify-center py-4 px-6 rounded-full text-sm font-sans font-bold uppercase tracking-widest gap-2.5 transition-all duration-300 text-center shadow-lg ${
                    isFormValid
                      ? "bg-whatsapp hover:bg-whatsapp-hover text-white hover:scale-[1.02] shadow-whatsapp/20 cursor-pointer"
                      : "bg-whatsapp/30 text-white/40 cursor-not-allowed"
                  }`}
                >
                  <MessageCircle className="w-5 h-5" />
                  {isFormValid ? "Send & Book on WhatsApp" : "Fill required fields"}
                  {isFormValid && <ArrowRight className="w-4 h-4 text-white/80" />}
                </a>

                <p className="text-center text-[10px] text-muted/50 font-sans">
                  ✓ 100% Free &nbsp;·&nbsp; ✓ No commitment &nbsp;·&nbsp; ✓ Instant reply
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
