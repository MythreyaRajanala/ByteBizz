import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Who can participate in BYTEBIZZ?",
    answer: "Engineering students across all branches from any recognized institution can participate. Both undergraduate and postgraduate students are welcome to join. You don't need prior hackathon or competition experience."
  },
  {
    question: "What is the team size for Bizzovate?",
    answer: "Teams can have 1-4 members. You can participate solo or form a team with friends from any department or even different institutions. At least one member must be designated as the Team Lead."
  },
  {
    question: "What do I need to submit for Bizzovate?",
    answer: "You need to submit a Concept Note (1-2 pages in PDF format) explaining your idea, problem statement, and proposed solution. If shortlisted, you'll need to prepare a PPT (using our official template) for the presentation round."
  },
  {
    question: "Can I participate in both Bizzovate and InnoReel?",
    answer: "Yes! You can participate in both events. However, you'll need to register separately for each event and submit the required materials for both."
  },
  {
    question: "What are the InnoReel video specifications?",
    answer: "Videos should be 5-8 minutes long, in MP4 format, minimum 1080p resolution. The video must be original content with English subtitles required. Team size: 1-4 members."
  },
  {
    question: "What happens if I'm selected for the preliminary round?",
    answer: "If selected, you'll be notified via email with details about the preliminary round on December 26th. You'll need to present your idea/project to our panel of judges. Top teams advance to the finals on December 27th."
  },
  {
    question: "Are there any registration fees?",
    answer: "Registration is currently free for early birds! We may introduce a nominal fee closer to the deadline. Follow our social media for updates on registration costs and any early-bird benefits."
  },
  {
    question: "What are the prizes and awards?",
    answer: "Bizzovate prizes: 1st - ₹20,000, 2nd - ₹15,000, 3rd - ₹10,000. InnoReel prizes: 1st - ₹10,000, 2nd - ₹7,500, 3rd - ₹5,000. Plus special awards for Best Innovation, Social Impact, and Viral Reel!"
  },
  {
    question: "Will I get a certificate for participating?",
    answer: "Yes! All registered participants who attend the event will receive participation certificates. Winners and finalists will receive special certificates and badges."
  },
  {
    question: "Can I modify my submission after registering?",
    answer: "You can update your submission until the deadline (December 20th, 2025). After the deadline, no modifications will be accepted. Contact us at cobuss2k19@gmail.com if you face any issues."
  }
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20 lg:py-28 bg-secondary/50">
      <div className="container max-w-3xl">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan/10 text-cyan text-sm font-semibold mb-4">
            Got Questions?
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about BYTEBIZZ 2025
          </p>
        </div>

        <div className="bg-card rounded-2xl shadow-card p-6 md:p-8">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border-none"
              >
                <AccordionTrigger className="text-left hover:no-underline p-4 rounded-xl bg-secondary/50 hover:bg-secondary data-[state=open]:bg-gradient-glow data-[state=open]:rounded-b-none transition-all">
                  <div className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-cyan mt-0.5 flex-shrink-0" />
                    <span className="font-semibold text-foreground">{faq.question}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4 pt-2 bg-secondary/30 rounded-b-xl">
                  <p className="text-muted-foreground pl-8 leading-relaxed">
                    {faq.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="text-center mt-8">
          <p className="text-muted-foreground">
            Still have questions?{" "}
            <a 
              href="#contact" 
              className="text-cyan hover:underline font-medium"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Contact us
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
