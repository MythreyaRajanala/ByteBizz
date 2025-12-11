import { Button } from "@/components/ui/button";
import { Lightbulb, Film, Users, Trophy, Sparkles } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-background">
      <div className="container">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan/10 text-cyan text-sm font-semibold mb-4">
            About BYTEBIZZ
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Where Innovation Meets{" "}
            <span className="text-gradient">Creativity</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            BYTEBIZZ is the flagship fest of CSBS, bringing together cross-disciplinary 
            student teams to pitch, prototype, and present ideas that solve real problems. 
            Compete in <span className="font-semibold text-cyan">Bizzovate</span> (idea challenge) 
            or <span className="font-semibold text-magenta">InnoReel</span> (short-film contest).
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-6 mb-16">
          {[
            { value: "2", label: "Flagship Events", icon: Sparkles },
            { value: "2", label: "Days of Innovation", icon: Lightbulb },
          ].map((stat, i) => (
            <div 
              key={i} 
              className="bg-card rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 text-center group hover-lift"
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                <stat.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Creative Visual Element */}
        <div className="relative mb-16">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan/20 via-magenta/20 to-cyan/20 rounded-3xl blur-3xl" />
          <div className="relative bg-card/50 backdrop-blur-sm rounded-3xl p-8 border border-cyan/20">
            <div className="text-center">
              <div className="flex justify-center items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-2xl bg-cyan/10 flex items-center justify-center">
                  <Trophy className="w-8 h-8 text-cyan" />
                </div>
                <div className="text-2xl font-bold text-foreground">Exciting Prizes Await!</div>
                <div className="w-16 h-16 rounded-2xl bg-magenta/10 flex items-center justify-center">
                  <Users className="w-8 h-8 text-magenta" />
                </div>
              </div>
              <p className="text-muted-foreground">
                Join us for an incredible journey of innovation and creativity. 
                Compete with talented minds and showcase your skills!
              </p>
            </div>
          </div>
        </div>

        {/* Event Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Bizzovate Card */}
          <div className="group relative bg-card rounded-3xl p-8 shadow-card hover:shadow-card-hover transition-all duration-500 overflow-hidden hover-lift">
            <div className="absolute top-0 right-0 w-40 h-40 bg-cyan/10 rounded-full blur-3xl group-hover:bg-cyan/20 transition-colors" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-cyan/10 flex items-center justify-center mb-6 group-hover:bg-cyan/20 transition-colors">
                <Lightbulb className="w-8 h-8 text-cyan" />
              </div>
              
              <h3 className="text-2xl font-bold text-foreground mb-3">Bizzovate</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                The ultimate interdisciplinary idea challenge. Present your innovative solutions 
                to real-world problems and compete for mentorship, prizes, and recognition.
              </p>
              
              <ul className="space-y-2 mb-6 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
                  Team size: 1-4 members
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
                  Submit Concept Note + PPT
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
                  Open to all engineering branches
                </li>
              </ul>
              
              <Button 
                variant="accent" 
                onClick={() => document.getElementById("events")?.scrollIntoView({ behavior: "smooth" })}
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* InnoReel Card */}
          <div className="group relative bg-card rounded-3xl p-8 shadow-card hover:shadow-card-hover transition-all duration-500 overflow-hidden hover-lift">
            <div className="absolute top-0 right-0 w-40 h-40 bg-magenta/10 rounded-full blur-3xl group-hover:bg-magenta/20 transition-colors" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-magenta/10 flex items-center justify-center mb-6 group-hover:bg-magenta/20 transition-colors">
                <Film className="w-8 h-8 text-magenta" />
              </div>
              
              <h3 className="text-2xl font-bold text-foreground mb-3">InnoReel</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Showcase your creativity through short-form video content. Create compelling 
                reels that demonstrate innovation, UX concepts, or technical ideas.
              </p>
              
              <ul className="space-y-2 mb-6 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-magenta" />
                  Duration: 5–8 minutes
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-magenta" />
                  MP4 format, 1080p minimum
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-magenta" />
                  Team Size: 1–4 members
                </li>
              </ul>
              
              <Button 
                variant="magenta"
                onClick={() => document.getElementById("events")?.scrollIntoView({ behavior: "smooth" })}
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
