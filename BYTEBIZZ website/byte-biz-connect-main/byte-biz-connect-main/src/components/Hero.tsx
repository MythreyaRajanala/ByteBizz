import { Button } from "@/components/ui/button";
import { Lightbulb, Film, Calendar, ArrowRight } from "lucide-react";

const Hero = () => {
  const scrollToEvents = () => {
    document.getElementById("events")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen bg-hero overflow-hidden flex items-center">
      {/* Particle effects */}
      <div className="particles" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--cyan)) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="container relative z-10 pt-12 pb-20 lg:pt-16 lg:pb-32">
        {/* CSBS Large Centered Heading */}
        <div className="text-center mb-8">
          <h2 className="text-7xl md:text-8xl lg:text-9xl font-black text-primary-foreground tracking-wider mb-4" style={{ letterSpacing: '0.1em' }}>
            CSBS
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan/10 border border-cyan/30 text-cyan text-sm font-medium mb-6"
              style={{ animationDelay: '0.1s' }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan"></span>
              </span>
              CSBS Flagship Event 2025
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-primary-foreground leading-tight mb-6">
              BYTEBIZZ
              <span className="block text-gradient mt-2"> Create, Innovate, Communicate</span>
            </h1>

            <p className="text-lg md:text-xl text-primary-foreground/80 mb-4 max-w-xl mx-auto lg:mx-0">
              <span className="font-semibold text-cyan">Bizzovate</span> & <span className="font-semibold text-magenta">InnoReel</span>
              <br />
              Interdisciplinary idea challenge + Creative reel competition
            </p>

            <div className="flex items-center justify-center lg:justify-start gap-3 text-primary-foreground/90 mb-8">
              <Calendar className="w-5 h-5 text-cyan" />
              <span className="text-base md:text-lg">
                <strong>Preliminaries — 26 Dec 2025</strong> · <strong>Finals — 27 Dec 2025</strong>
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                variant="hero"
                size="xl"
                onClick={scrollToEvents}
                className="group"
              >
                Register Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="heroOutline" 
                size="xl"
                onClick={() => document.getElementById("events")?.scrollIntoView({ behavior: "smooth" })}
              >
                View Rules
              </Button>
            </div>

            <p className="text-primary-foreground/60 text-sm mt-6">
              🎯 Limited slots available — Register your team in minutes!
            </p>
          </div>

          {/* Right visual */}
          <div className="relative hidden lg:flex justify-center items-center">
            {/* Glowing orbs */}
            <div className="absolute w-72 h-72 bg-cyan/20 rounded-full blur-3xl animate-pulse-glow" />
            <div className="absolute w-60 h-60 bg-magenta/20 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '-1s' }} />
            
            {/* Main illustration container */}
            <div className="relative z-10 animate-float">
              {/* Lightbulb */}
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-gradient-to-br from-cyan to-cyan-glow rounded-2xl shadow-glow-cyan flex items-center justify-center transform -rotate-12">
                <Lightbulb className="w-16 h-16 text-primary" />
              </div>
              
              {/* Film reel */}
              <div className="absolute -bottom-12 -right-32 w-28 h-28 bg-gradient-to-br from-magenta to-magenta-glow rounded-2xl shadow-glow-magenta flex items-center justify-center transform rotate-12">
                <Film className="w-14 h-14 text-primary-foreground" />
              </div>
              
              {/* Center element */}
              <div className="w-96 h-96 bg-gradient-to-br from-navy-light to-navy rounded-3xl border border-cyan/30 flex items-center justify-center backdrop-blur-sm translate-x-8 lg:translate-x-16">
                <div className="text-center">
                  <img src="BYTEBIZZ.png" alt="BYTEBIZZ" className="w-80 h-auto" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path 
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" 
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
