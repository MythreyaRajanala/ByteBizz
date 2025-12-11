import { Trophy, Medal, Award } from "lucide-react";

const Prizes = () => {
  const bizzovateWinners = [
    { position: "1st Place", amount: "₹3,000", icon: Trophy, color: "text-yellow-500", bg: "bg-yellow-500/10" },
    { position: "2nd Place", amount: "₹2,000", icon: Medal, color: "text-gray-400", bg: "bg-gray-400/10" },
    { position: "3rd Place", amount: "₹1,000", icon: Award, color: "text-amber-600", bg: "bg-amber-600/10" },
  ];

  const innoreelWinners = [
    { position: "1st Place", amount: "₹3,000", icon: Trophy, color: "text-yellow-500", bg: "bg-yellow-500/10" },
    { position: "2nd Place", amount: "₹2,000", icon: Medal, color: "text-gray-400", bg: "bg-gray-400/10" },
    { position: "3rd Place", amount: "₹1,000", icon: Award, color: "text-amber-600", bg: "bg-amber-600/10" },
  ];

  return (
    <section id="prizes" className="py-20 lg:py-28 bg-background">
      <div className="container">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-yellow-500/10 text-yellow-600 text-sm font-semibold mb-4">
            Prizes & Awards
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Win Amazing <span className="text-gradient">Prizes</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Compete for exciting cash prizes, certificates, and recognition. 
            Top performers in both events will be rewarded for their innovation and creativity.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Bizzovate Prizes */}
          <div className="bg-card rounded-3xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-cyan/10 flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-8 h-8 text-cyan" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">Bizzovate Prizes</h3>
              <p className="text-muted-foreground">Innovation Challenge Winners</p>
            </div>

            <div className="space-y-4">
              {bizzovateWinners.map((winner, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary/70 transition-colors">
                  <div className={`w-12 h-12 rounded-xl ${winner.bg} flex items-center justify-center`}>
                    <winner.icon className={`w-6 h-6 ${winner.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-foreground">{winner.position}</div>
                    <div className="text-sm text-muted-foreground">Cash Prize</div>
                  </div>
                  <div className="text-xl font-bold text-cyan">{winner.amount}</div>
                </div>
              ))}
            </div>
          </div>

          {/* InnoReel Prizes */}
          <div className="bg-card rounded-3xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-magenta/10 flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-8 h-8 text-magenta" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">InnoReel Prizes</h3>
              <p className="text-muted-foreground">Short Film Contest Winners</p>
            </div>

            <div className="space-y-4">
              {innoreelWinners.map((winner, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary/70 transition-colors">
                  <div className={`w-12 h-12 rounded-xl ${winner.bg} flex items-center justify-center`}>
                    <winner.icon className={`w-6 h-6 ${winner.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-foreground">{winner.position}</div>
                    <div className="text-sm text-muted-foreground">Cash Prize</div>
                  </div>
                  <div className="text-xl font-bold text-magenta">{winner.amount}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Benefits */}
        <div className="mt-12 text-center">
          <h4 className="text-xl font-bold text-foreground mb-4">Additional Benefits</h4>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-4 rounded-xl bg-secondary/50">
              <div className="text-lg font-semibold text-foreground mb-2">🏆 Certificates</div>
              <p className="text-sm text-muted-foreground">All participants receive participation certificates. Winners get special achievement certificates.</p>
            </div>
            <div className="p-4 rounded-xl bg-secondary/50">
              <div className="text-lg font-semibold text-foreground mb-2">🤝 Networking</div>
              <p className="text-sm text-muted-foreground">Connect with industry experts, mentors, and like-minded innovators.</p>
            </div>
            <div className="p-4 rounded-xl bg-secondary/50">
              <div className="text-lg font-semibold text-foreground mb-2">🚀 Recognition</div>
              <p className="text-sm text-muted-foreground">Showcase your work to industry professionals and potential collaborators.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Prizes;