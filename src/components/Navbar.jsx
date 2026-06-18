import { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "../utils/whatsappLink";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { name: "Home", href: "#home", id: "home" },
    { name: "Programs", href: "#programs", id: "programs" },
    { name: "Trainers", href: "#trainers", id: "trainers" },
    { name: "Pricing", href: "#pricing", id: "pricing" },
    { name: "Contact", href: "#contact", id: "contact" },
  ];

  // Scroll shadow effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  // Intersection Observer — track active section
  useEffect(() => {
    const observers = [];
    const callback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    };
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(callback, {
        rootMargin: "-15% 0px -60% 0px",
        threshold: 0,
      });
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const handleScrollTo = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const isActive = (id) => activeSection === id;

  return (
    <>
      {/* ── Main Navbar Bar ── */}
      <nav
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? "bg-bg/90 backdrop-blur-md border-b border-border py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12">

            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => handleScrollTo(e, "#home")}
              className="font-display text-2xl md:text-3xl font-extrabold tracking-wider text-white flex items-center gap-1"
            >
              <span>IRON</span>
              <span className="text-accent">GRIT</span>
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className={`relative text-sm font-sans font-medium uppercase tracking-widest ${
                    isActive(link.id) ? "text-white" : "text-muted hover:text-white"
                  }`}
                  style={{ transition: "color 250ms cubic-bezier(0.16, 1, 0.3, 1)" }}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] bg-accent rounded-full ${
                      isActive(link.id) ? "w-full" : "w-0"
                    }`}
                    style={{ transition: "width 500ms cubic-bezier(0.16, 1, 0.3, 1)" }}
                  />
                </a>
              ))}
            </div>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={(e) => handleScrollTo(e, "#freetrial")}
                className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-accent hover:bg-accent-hover text-bg text-xs font-sans font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-md shadow-accent/10 cursor-pointer"
              >
                Book Free Trial
              </button>
              <a
                href={getWhatsAppLink("trial")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-whatsapp hover:bg-whatsapp-hover text-white text-xs font-sans font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 shadow-md shadow-whatsapp/10"
              >
                <MessageCircle className="w-4 h-4 mr-1.5" />
                WhatsApp
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsOpen(true)}
              className="lg:hidden text-white hover:text-accent focus:outline-none p-2"
              aria-label="Open navigation menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* ── Full-Screen Mobile Drawer ── */}
      <div
        className={`fixed inset-0 z-50 flex flex-col lg:hidden transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ backgroundColor: "#0B0D12" }}
      >
        {/* Drawer Header: Logo + X */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-border/30">
          <a
            href="#home"
            onClick={(e) => handleScrollTo(e, "#home")}
            className="font-display text-2xl font-extrabold tracking-wider text-white flex items-center gap-1"
          >
            <span>IRON</span>
            <span className="text-accent">GRIT</span>
          </a>
          <button
            onClick={() => setIsOpen(false)}
            className="w-9 h-9 flex items-center justify-center rounded-full border border-border/60 text-white hover:text-accent hover:border-accent transition-colors duration-200"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav Links */}
        <div className="flex flex-col flex-1 px-5 pt-4 overflow-y-auto">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className={`flex items-center justify-between py-5 border-b border-border/20 font-sans text-base font-semibold uppercase tracking-widest transition-colors duration-200 ${
                isActive(link.id) ? "text-accent" : "text-muted hover:text-white"
              }`}
            >
              {link.name}
              {isActive(link.id) && (
                <span className="w-2 h-2 rounded-full bg-accent" />
              )}
            </a>
          ))}

          {/* CTA Buttons */}
          <div className="flex flex-col gap-3 mt-8">
            <button
              onClick={(e) => handleScrollTo(e, "#freetrial")}
              className="w-full py-4 rounded-full bg-accent hover:bg-accent-hover text-bg text-sm font-sans font-bold uppercase tracking-widest transition-all duration-200 cursor-pointer"
            >
              Book Free Trial
            </button>
            <a
              href={getWhatsAppLink("trial")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-4 rounded-full bg-whatsapp hover:bg-whatsapp-hover text-white text-sm font-sans font-bold uppercase tracking-widest transition-all duration-200"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Backdrop — tap outside to close */}
      {isOpen && (
        <div
          className="fixed inset-0 z-49 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
