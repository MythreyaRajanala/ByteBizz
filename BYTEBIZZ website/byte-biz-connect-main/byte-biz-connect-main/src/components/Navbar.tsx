import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Events", href: "#events" },
    { label: "Prizes", href: "#prizes" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth", block: "start" });
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Main Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ease-out ${
        isScrolled
          ? "bg-rvrjc-exact backdrop-blur-lg shadow-[0_8px_32px_rgba(0,0,0,0.15)]"
          : "bg-rvrjc-exact"
      }`}>
        <div className="container">
          <div className={`flex items-center justify-between transition-all duration-500 ease-out ${
            isScrolled ? "h-14 md:h-16" : "h-16 md:h-20"
          }`}>
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2 transition-all duration-500"
          >
            <span className={`font-extrabold text-gradient transition-all duration-500 ${
              isScrolled ? "text-xl md:text-2xl" : "text-2xl md:text-3xl"
            }`}>
              BYTEBIZZ
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="font-medium text-primary-foreground transition-colors hover:text-cyan"
              >
                {link.label}
              </a>
            ))}
            <Button
              variant="hero"
              size="default"
              onClick={() => scrollToSection("#events")}
            >
              Register Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-primary-foreground" />
            ) : (
              <Menu className="w-6 h-6 text-primary-foreground" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-4 animate-fade-in bg-rvrjc-exact">
            <div className="container">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="block py-2 font-medium text-primary-foreground hover:text-cyan transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <Button
                variant="hero"
                size="lg"
                className="w-full mt-4"
                onClick={() => scrollToSection("#events")}
              >
                Register Now
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>

      {/* College Header Banner - Perfect seamless match */}
      <div className="w-full bg-rvrjc-exact pt-16 md:pt-20">
        <img
          src="RVRJC logo.png"
          alt="R.V.R. & J.C. College of Engineering - AUTONOMOUS - Affiliated to Acharya Nagarjuna University"
          className="w-full h-auto block"
        />
      </div>
    </>
  );
};

export default Navbar;
