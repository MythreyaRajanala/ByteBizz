import { Heart, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href: string) => {
    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-navy text-primary-foreground">
      <div className="container py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8">
          {/* Column 1 - Brand & Social */}
          <div className="flex flex-col">
            <div className="mb-6">
              <span className="text-3xl font-extrabold text-gradient">BYTEBIZZ</span>
            </div>
            <p className="text-primary-foreground/70 mb-6 leading-relaxed">
              The flagship innovation fest of CSBS Department. Join us for Bizzovate & InnoReel —
              where ideas meet execution.
            </p>
          </div>

          {/* Column 2 - Contact Us */}
          <div className="flex flex-col">
            <h3 className="text-xl font-extrabold text-gradient mb-6">
              Contact Us
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-cyan/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-cyan" />
                </div>
                <div>
                  <h4 className="font-semibold text-primary-foreground text-sm mb-1">Email</h4>
                  <a href="mailto:cobuss2k19@gmail.com" className="text-primary-foreground/70 hover:text-cyan transition-colors text-sm">
                    cobuss2k19@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-magenta/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-magenta" />
                </div>
                <div>
                  <h4 className="font-semibold text-primary-foreground text-sm mb-1">Phone</h4>
                  <a href="tel:+919398684687" className="text-primary-foreground/70 hover:text-magenta transition-colors text-sm">
                    +91 93986 84687 - B. Vamsi
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-cyan/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-cyan" />
                </div>
                <div>
                  <h4 className="font-semibold text-primary-foreground text-sm mb-1">Venue</h4>
                  <p className="text-primary-foreground/70 text-sm leading-relaxed">
                    CSBS Department, Main Campus<br />
                    Engineering College, City - 600001
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3 - Quick Links */}
          <div className="flex flex-col">
            <h4 className="font-extrabold text-lg mb-6 text-gradient">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("#about");
                  }}
                  className="text-primary-foreground/70 hover:text-cyan transition-colors text-sm block"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#events"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("#events");
                  }}
                  className="text-primary-foreground/70 hover:text-cyan transition-colors text-sm block"
                >
                  Events
                </a>
              </li>
              <li>
                <a
                  href="#events"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("#events");
                  }}
                  className="text-primary-foreground/70 hover:text-cyan transition-colors text-sm block"
                >
                  Register
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection("#faq");
                  }}
                  className="text-primary-foreground/70 hover:text-cyan transition-colors text-sm block"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 - Resources */}
          <div className="flex flex-col">
            <h4 className="font-extrabold text-lg mb-6 text-gradient">Resources</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://drive.google.com/uc?export=download&id=1qDJXoPMoOF95o8kvXDbfVS9Jx67J97IA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/70 hover:text-cyan transition-colors text-sm block"
                >
                  PPT Template
                </a>
              </li>
              <li>
                <a
                  href="https://drive.google.com/uc?export=download&id=1Nymug-WkHFmxzROZDUKuqluUTpqXGYpy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/70 hover:text-cyan transition-colors text-sm block"
                >
                  Concept Note Guide
                </a>
              </li>
              <li>
                <a
                  href="https://drive.google.com/uc?export=download&id=1Sy_xWQYLMUEbBxOiny4T7yHWBaqBVHWf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-foreground/70 hover:text-cyan transition-colors text-sm block"
                >
                  InnoReel Synopsis Template
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/50">
            <p>© {currentYear} BYTEBIZZ. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Built with <Heart className="w-4 h-4 text-magenta fill-magenta" /> for BYTEBIZZ by CSBS Department
            </p>
          </div>
        </div>
      </div>

      {/* Scrolling text animation - Modern CSS alternative to deprecated marquee */}
      <div className="overflow-hidden bg-navy/50 py-2">
        <div className="animate-marquee-right whitespace-nowrap">
          ✨ <span className="font-extrabold text-lg text-gradient"> Designed By Mythreya & Gowtham </span> ✨
        </div>
      </div>
    </footer>
  );
};

export default Footer;
