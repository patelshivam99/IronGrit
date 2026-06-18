export default function Footer() {
  const handleScrollTo = (e, href) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-bg border-t border-border/80 pt-16 pb-28 md:pb-16 text-left relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Brand Logo & Bio */}
          <div className="space-y-4">
            <a
              href="#home"
              onClick={(e) => handleScrollTo(e, "#home")}
              className="font-display text-3xl font-extrabold tracking-wider text-white flex items-center gap-1"
            >
              <span>IRON</span>
              <span className="text-accent">GRIT</span>
            </a>
            <p className="text-sm font-sans font-light text-muted leading-relaxed">
              India's trusted premium fitness center. Offering state-of-the-art infrastructure, certified coaching guides, and tailored nutrition plans to deliver results.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-sans font-bold text-white uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm font-sans font-light text-muted">
              <li>
                <a href="#home" onClick={(e) => handleScrollTo(e, "#home")} className="hover:text-accent transition-colors duration-200">
                  Home
                </a>
              </li>
              <li>
                <a href="#programs" onClick={(e) => handleScrollTo(e, "#programs")} className="hover:text-accent transition-colors duration-200">
                  Programs
                </a>
              </li>
              <li>
                <a href="#trainers" onClick={(e) => handleScrollTo(e, "#trainers")} className="hover:text-accent transition-colors duration-200">
                  Trainers
                </a>
              </li>
              <li>
                <a href="#pricing" onClick={(e) => handleScrollTo(e, "#pricing")} className="hover:text-accent transition-colors duration-200">
                  Pricing Plans
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Hours */}
          <div className="space-y-4">
            <h4 className="text-sm font-sans font-bold text-white uppercase tracking-wider">
              Operating Hours
            </h4>
            <div className="space-y-2 text-sm font-sans font-light text-muted">
              <div>
                <p className="font-semibold text-white">Monday - Saturday</p>
                <p className="text-xs">6:00 AM - 11:00 PM</p>
              </div>
              <div>
                <p className="font-semibold text-white">Sunday</p>
                <p className="text-xs">7:00 AM - 8:00 PM</p>
              </div>
            </div>
          </div>

          {/* Column 4: Contact & Socials */}
          <div className="space-y-4">
            <h4 className="text-sm font-sans font-bold text-white uppercase tracking-wider">
              Contact Info
            </h4>
            <div className="text-sm font-sans font-light text-muted space-y-2">
              <p>📞 +91 88663 26162</p>
              <p>✉️ support@irongrit.in</p>
              <p>📍 Sector 15, Huda Complex, Gurugram</p>
            </div>
            
            {/* Social icons */}
            <div className="flex gap-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-border/80 hover:border-accent hover:text-accent flex items-center justify-center text-muted transition-all duration-200"
                aria-label="Instagram link"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-border/80 hover:border-accent hover:text-accent flex items-center justify-center text-muted transition-all duration-200"
                aria-label="Facebook link"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-border/30 pt-8 mt-12 text-center text-xs font-sans font-light text-muted">
          <p>© {new Date().getFullYear()} IRON GRIT Gym & Fitness Center. All Rights Reserved. Designed for maximum conversion.</p>
        </div>
      </div>
    </footer>
  );
}
