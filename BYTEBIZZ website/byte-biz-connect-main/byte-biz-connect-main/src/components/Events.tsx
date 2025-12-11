import { useState } from "react";
import {
  Lightbulb,
  Film,
  Calendar,
  FileText,
  Award,
  CheckCircle2,
  Download,
  Users,
  MapPin,
  MessageCircle,
  Trophy
} from "lucide-react";

const Events = () => {
  const [activeTab, setActiveTab] = useState<"bizzovate" | "innoreel">("bizzovate");

  return (
    <section id="events" className="py-20 lg:py-28 bg-secondary/50">
      <div className="container">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-magenta/10 text-magenta text-sm font-semibold mb-4">
            Our Events
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Event Details & <span className="text-gradient">Rules</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about participating in BYTEBIZZ 2025
          </p>
        </div>

        {/* Tab buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-6 mb-12">
          <button
            onClick={() => setActiveTab("bizzovate")}
            className={`group flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
              activeTab === "bizzovate"
                ? "bg-gradient-to-r from-cyan to-cyan-glow text-primary shadow-glow-cyan scale-105"
                : "bg-card text-muted-foreground hover:bg-cyan/10 hover:text-cyan border-2 border-cyan/20 hover:border-cyan/50"
            }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
              activeTab === "bizzovate"
                ? "bg-primary/20"
                : "bg-cyan/10 group-hover:bg-cyan/20"
            }`}>
              <Lightbulb className="w-6 h-6" />
            </div>
            <span>Bizzovate</span>
          </button>
          <button
            onClick={() => setActiveTab("innoreel")}
            className={`group flex items-center justify-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
              activeTab === "innoreel"
                ? "bg-gradient-to-r from-magenta to-magenta-glow text-primary-foreground shadow-glow-magenta scale-105"
                : "bg-card text-muted-foreground hover:bg-magenta/10 hover:text-magenta border-2 border-magenta/20 hover:border-magenta/50"
            }`}
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
              activeTab === "innoreel"
                ? "bg-primary-foreground/20"
                : "bg-magenta/10 group-hover:bg-magenta/20"
            }`}>
              <Film className="w-6 h-6" />
            </div>
            <span>InnoReel</span>
          </button>
        </div>

        {/* Bizzovate Content */}
        {activeTab === "bizzovate" && (
          <div className="grid lg:grid-cols-2 gap-8 animate-fade-in">
            {/* Left - Details */}
            <div className="space-y-6">
              <div className="bg-card rounded-2xl p-6 shadow-card">
                <h3 className="flex items-center gap-3 text-xl font-bold text-foreground mb-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan/10 flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-cyan" />
                  </div>
                  About Bizzovate
                </h3>
                <div className="space-y-3">
                  <p className="text-muted-foreground leading-relaxed">
                    <span className="font-semibold text-cyan">Innovate • Inspire • Impact</span>
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Bizzovate is an idea-pitching and innovation challenge designed to encourage students to identify real-world problems and transform them into creative, feasible, and impactful solutions.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    A platform for young minds to think boldly, experiment freely, and develop solutions that address genuine societal, technological, and industrial challenges.
                  </p>

                  {/* WhatsApp Group Link */}
                  <a
                    href="https://chat.whatsapp.com/FnIAm6NG9V927COd1zZTK0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full mt-4 px-4 py-3 bg-cyan text-primary rounded-xl font-semibold hover:bg-cyan-glow transition-all shadow-button"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Join Bizzovate WhatsApp Group
                  </a>
                </div>
              </div>

              <div className="bg-card rounded-2xl p-6 shadow-card">
                <h3 className="flex items-center gap-3 text-xl font-bold text-foreground mb-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan/10 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-cyan" />
                  </div>
                  Event Timeline
                </h3>
                <div className="space-y-3">
                  {[
                    { date: "Dec 22, 2025", event: "Registration Closes", time: "6:00 PM" },
                    { date: "Dec 26, 2025", event: "Spot Registration", time: "Before 2:00 PM" },
                    { date: "Dec 26, 2025", event: "Preliminary Round", time: "2:00 PM onwards" },
                    { date: "Dec 27, 2025", event: "Final Presentation", time: "10:00 AM - 2:00 PM" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50">
                      <div className="w-2 h-2 rounded-full bg-cyan" />
                      <div className="flex-1">
                        <span className="font-medium text-foreground">{item.date}</span>
                        <div className="text-sm text-muted-foreground">{item.event} - {item.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-card rounded-2xl p-6 shadow-card">
                <h3 className="flex items-center gap-3 text-xl font-bold text-foreground mb-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-cyan" />
                  </div>
                  Venue & Coordinators
                </h3>
                <div className="space-y-4">
                  <div className="p-3 rounded-lg bg-secondary/50">
                    <div className="font-semibold text-foreground">Venue</div>
                    <div className="text-muted-foreground">C1 & C2 Lab, Cyber Block, RVR&JC</div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-secondary/50">
                      <div className="font-semibold text-foreground text-sm">Faculty Coordinators</div>
                      <div className="text-xs text-muted-foreground">Dr. G. Jai Deep - 99123 72371</div>
                      <div className="text-xs text-muted-foreground">Mr. N. Srinivasarao - 98488 46988</div>
                    </div>
                    <div className="p-3 rounded-lg bg-secondary/50">
                      <div className="font-semibold text-foreground text-sm">Student Coordinators</div>
                      <div className="text-xs text-muted-foreground">J. Gowtham - 92953 56222</div>
                      <div className="text-xs text-muted-foreground">K. Grapy - 93922 89475</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Registration Card */}
              <div className="bg-gradient-to-br from-cyan/30 via-cyan/15 to-cyan/5 border-2 border-cyan/60 rounded-2xl p-8 shadow-glow-cyan">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan/30 flex items-center justify-center">
                    <Trophy className="w-8 h-8 text-cyan" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Ready to Innovate?</h3>
                  <p className="text-muted-foreground">
                    Register for Bizzovate and showcase your innovative ideas!
                  </p>
                  <div className="pt-2">
                    <a
                      href="https://docs.google.com/forms/d/e/1FAIpQLSckgC02qmglFFc-xcUquGOe0TYwFWIGCm4MXJ0QcI4M86YoUg/viewform?usp=publish-editor"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan to-cyan-glow text-primary rounded-xl font-bold text-lg hover:-translate-y-1 hover:scale-105 hover:shadow-[0_0_40px_hsl(193_100%_50%/0.4)] transition-all duration-300 transform-gpu shadow-button"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Register for Bizzovate
                    </a>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Join our WhatsApp group for registration details and updates
                  </p>
                </div>
              </div>
            </div>

            {/* Right - Requirements & Criteria */}
            <div className="space-y-6">
              <div className="bg-card rounded-2xl p-6 shadow-card">
                <h3 className="flex items-center gap-3 text-xl font-bold text-foreground mb-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan/10 flex items-center justify-center">
                    <Users className="w-5 h-5 text-cyan" />
                  </div>
                  Eligibility & Team Rules
                </h3>
                <ul className="space-y-3">
                  {[
                    "Teams: 1-4 UG/PG students from any department",
                    "Each student can join only one team",
                    "Team composition cannot be changed after registration",
                    "Original ideas only - no plagiarism",
                    "Ideas must be feasible and realistic",
                    "Must address real-world needs with measurable impact",
                    "Must follow the given template (download link provided)"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-cyan mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-card rounded-2xl p-6 shadow-card">
                <h3 className="flex items-center gap-3 text-xl font-bold text-foreground mb-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan/10 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-cyan" />
                  </div>
                  Submission Requirements
                </h3>
                <div className="space-y-4">
                  <div className="p-3 rounded-lg bg-cyan/10 border border-cyan/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Download className="w-4 h-4 text-cyan" />
                      <span className="font-semibold text-foreground text-sm">Required Template</span>
                    </div>
                    <a 
                      href="https://drive.google.com/uc?export=download&id=1qDJXoPMoOF95o8kvXDbfVS9Jx67J97IA"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan hover:text-cyan-glow text-sm underline"
                    >
                      Download Bizzovate Template
                    </a>
                  </div>
                  <ul className="space-y-3">
                    {[
                      "1-2 page Concept Note (PDF/DOC format)",
                      "PPT with 6-7 core slides (MS PowerPoint)",
                      "File naming: TeamName_IdeaName",
                      "Include: Problem Statement, Solution, Customer Value",
                      "Technical Approach & Feasibility Analysis",
                      "Budget/Revenue/Sustainability Plan"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-cyan mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-card rounded-2xl p-6 shadow-card">
                <h3 className="flex items-center gap-3 text-xl font-bold text-foreground mb-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan/10 flex items-center justify-center">
                    <Award className="w-5 h-5 text-cyan" />
                  </div>
                  Evaluation Criteria
                </h3>
                <div className="space-y-4">
                  {[
                    { criteria: "Novelty & Creativity", weight: "25%" },
                    { criteria: "Feasibility & Scalability", weight: "25%" },
                    { criteria: "Social/Economic/Environmental Impact", weight: "25%" },
                    { criteria: "Financial & Implementation Clarity", weight: "15%" },
                    { criteria: "Presentation Skills & Communication", weight: "10%" },
                  ].map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between mb-1">
                        <span className="text-muted-foreground text-sm">{item.criteria}</span>
                        <span className="font-semibold text-cyan text-sm">{item.weight}</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-cyan to-cyan-glow rounded-full"
                          style={{ width: item.weight }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-navy rounded-2xl p-6 text-primary-foreground">
                <h4 className="font-bold text-lg mb-2">Presentation Guidelines</h4>
                <ul className="space-y-2 text-sm text-primary-foreground/80">
                  <li>• 5 minutes presentation + 2 minutes Q&A</li>
                  <li>• Exceeding time limit may affect evaluation</li>
                  <li>• Carry PPT files (USB/Email backup)</li>
                  <li>• Valid college ID required for presentation</li>
                  <li>• Judges' decisions are final</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* InnoReel Content */}
        {activeTab === "innoreel" && (
          <div className="grid lg:grid-cols-2 gap-8 animate-fade-in">
            {/* Left - Details */}
            <div className="space-y-6">
              <div className="bg-card rounded-2xl p-6 shadow-card">
                <h3 className="flex items-center gap-3 text-xl font-bold text-foreground mb-4">
                  <div className="w-10 h-10 rounded-xl bg-magenta/10 flex items-center justify-center">
                    <Film className="w-5 h-5 text-magenta" />
                  </div>
                  About InnoReel
                </h3>
                <div className="space-y-3">
                  <p className="text-muted-foreground leading-relaxed">
                    <span className="font-semibold text-magenta">Capture • Create • Communicate</span>
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    InnoReel is a short-film innovation challenge designed to celebrate creativity, storytelling, and impactful communication through original 5–8 minute short films.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Combines cinematic storytelling, technical skill, and purpose-driven content to explore how visuals, sound, and narrative can inform, inspire, and leave lasting impact.
                  </p>

                  {/* WhatsApp Group Link */}
                  <a
                    href="https://chat.whatsapp.com/HAKZgWArTGL3QWVCyAmyDD"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full mt-4 px-4 py-3 bg-magenta text-primary-foreground rounded-xl font-semibold hover:bg-magenta-glow transition-all shadow-glow-magenta"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Join InnoReel WhatsApp Group
                  </a>
                </div>
              </div>

              <div className="bg-card rounded-2xl p-6 shadow-card">
                <h3 className="flex items-center gap-3 text-xl font-bold text-foreground mb-4">
                  <div className="w-10 h-10 rounded-xl bg-magenta/10 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-magenta" />
                  </div>
                  Technical Specifications
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Duration", value: "5-8 minutes" },
                    { label: "Format", value: "HD MP4" },
                    { label: "Language", value: "Any Indian/English" },
                    { label: "Subtitles", value: "English Required" },
                  ].map((item, i) => (
                    <div key={i} className="p-4 rounded-xl bg-secondary/50 text-center">
                      <div className="text-sm text-muted-foreground">{item.label}</div>
                      <div className="font-bold text-foreground text-sm">{item.value}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 rounded-lg bg-secondary/50">
                  <div className="text-sm font-semibold text-foreground">File Naming</div>
                  <div className="text-xs text-muted-foreground">TeamName_FilmTitle.mp4</div>
                </div>
              </div>

              <div className="bg-card rounded-2xl p-6 shadow-card">
                <h3 className="flex items-center gap-3 text-xl font-bold text-foreground mb-4">
                  <div className="w-10 h-10 rounded-xl bg-magenta/10 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-magenta" />
                  </div>
                  Important Dates
                </h3>
                <div className="space-y-3">
                  {[
                    { date: "Dec 12-24, 2025", event: "Registration Window" },
                    { date: "Dec 24, 2025", event: "Film Submission Deadline" },
                    { date: "Dec 26, 2025", event: "Spot Registration", time: "Before 2:00 PM" },
                    { date: "Dec 27, 2025", event: "Final Screening & Presentation", time: "1:00 PM - 5:00 PM" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-secondary/50">
                      <div className="w-2 h-2 rounded-full bg-magenta" />
                      <div className="flex-1">
                        <span className="font-medium text-foreground">{item.date}</span>
                        <div className="text-sm text-muted-foreground">{item.event} {item.time && `- ${item.time}`}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-card rounded-2xl p-6 shadow-card">
                <h3 className="flex items-center gap-3 text-xl font-bold text-foreground mb-4">
                  <div className="w-10 h-10 rounded-xl bg-magenta/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-magenta" />
                  </div>
                  Venue & Coordinators
                </h3>
                <div className="space-y-4">
                  <div className="p-3 rounded-lg bg-secondary/50">
                    <div className="font-semibold text-foreground">Venue</div>
                    <div className="text-muted-foreground">C1 & C2 Lab, Cyber Block, RVR&JC</div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-secondary/50">
                      <div className="font-semibold text-foreground text-sm">Faculty Coordinators</div>
                      <div className="text-xs text-muted-foreground">Mrs. A. Mahalakshmi - 88863 62889</div>
                      <div className="text-xs text-muted-foreground">Dr. T. Anuradha - 92487 87120</div>
                    </div>
                    <div className="p-3 rounded-lg bg-secondary/50">
                      <div className="font-semibold text-foreground text-sm">Student Coordinators</div>
                      <div className="text-xs text-muted-foreground">B. Vamsi - 93986 84687</div>
                      <div className="text-xs text-muted-foreground">Yasaswani - 90594 12866</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Categories & Criteria */}
            <div className="space-y-6">
              <div className="bg-card rounded-2xl p-6 shadow-card">
                <h3 className="flex items-center gap-3 text-xl font-bold text-foreground mb-4">
                  <div className="w-10 h-10 rounded-xl bg-magenta/10 flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-magenta" />
                  </div>
                  Film Themes
                </h3>
                <ul className="space-y-3">
                  {[
                    "Social Awareness",
                    "Innovation & Technology",
                    "Environmental Sustainability",
                    "Campus Life & Values",
                    "Mental Health & Well-being",
                    "Other themes are also allowed"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-magenta mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-muted-foreground mt-4">
                  Films can align with any of these themes or explore other creative themes
                </p>
              </div>

              <div className="bg-card rounded-2xl p-6 shadow-card">
                <h3 className="flex items-center gap-3 text-xl font-bold text-foreground mb-4">
                  <div className="w-10 h-10 rounded-xl bg-magenta/10 flex items-center justify-center">
                    <Users className="w-5 h-5 text-magenta" />
                  </div>
                  Team & Submission Rules
                </h3>
                <ul className="space-y-3">
                  {[
                    "Team Size: 1–4 members from any department/college",
                    "Each student can participate in only one team",
                    "100% original content only - no copyrighted material",
                    "Must include mandatory title card with team details",
                    "Late submissions will not be accepted",
                    "10-15 shortlisted teams for final presentation"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-magenta mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-card rounded-2xl p-6 shadow-card">
                <h3 className="flex items-center gap-3 text-xl font-bold text-foreground mb-4">
                  <div className="w-10 h-10 rounded-xl bg-magenta/10 flex items-center justify-center">
                    <Award className="w-5 h-5 text-magenta" />
                  </div>
                  Evaluation Criteria
                </h3>
                <div className="space-y-4">
                  {[
                    { criteria: "Creativity & Originality", weight: "25%" },
                    { criteria: "Relevance to Theme", weight: "20%" },
                    { criteria: "Technical Quality", weight: "20%" },
                    { criteria: "Storytelling & Narrative Flow", weight: "20%" },
                    { criteria: "Team Collaboration & Execution", weight: "15%" },
                  ].map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between mb-1">
                        <span className="text-muted-foreground text-sm">{item.criteria}</span>
                        <span className="font-semibold text-magenta text-sm">{item.weight}</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-magenta to-magenta-glow rounded-full"
                          style={{ width: item.weight }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-navy rounded-2xl p-6 text-primary-foreground">
                <h4 className="font-bold text-lg mb-2">Awards & Recognition</h4>
                <ul className="space-y-2 text-sm text-primary-foreground/80">
                  <li>• 1st, 2nd, and 3rd place winners receive certificates & cash prizes</li>
                  <li>• All valid submissions receive Participation Certificates</li>
                  <li>• Selected films may be used for institutional campaigns</li>
                  <li>• 2-3 minute verbal introduction during final presentation</li>
                </ul>
              </div>

              {/* Registration Card */}
              <div className="bg-gradient-to-br from-magenta/10 via-magenta/5 to-transparent border-2 border-magenta/30 rounded-2xl p-8 shadow-glow-magenta">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-magenta/20 flex items-center justify-center">
                    <Trophy className="w-8 h-8 text-magenta" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">Ready to Create?</h3>
                  <p className="text-muted-foreground">
                    Register for InnoReel and bring your creative vision to life!
                  </p>
                  <div className="pt-2">
                    <a
                      href="https://docs.google.com/forms/d/e/1FAIpQLSfxsTBYoccbDV6OsALVSySStvZRly0_eK9DGfcSozphAI_8Ow/viewform?usp=header"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-magenta to-magenta-glow text-primary-foreground rounded-xl font-bold text-lg hover:-translate-y-1 hover:scale-105 hover:shadow-[0_0_40px_hsl(330_100%_65%/0.4)] transition-all duration-300 transform-gpu shadow-button"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Register for InnoReel
                    </a>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Join our WhatsApp group for registration details and updates
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Events;