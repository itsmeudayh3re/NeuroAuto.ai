import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    quote: "NeuroAuto reduced our regression testing time by 70%. The auto-healing feature is basically magic.",
    author: "Sarah Chen",
    role: "QA Lead @ TechFlow",
    initials: "SC"
  },
  {
    quote: "Finally, a tool that lets our product managers write tests without bothering the devs. A game changer.",
    author: "Mark Davis",
    role: "CTO @ InnovateInc",
    initials: "MD"
  },
  {
    quote: "The CI/CD integration was flawless. We're shipping to production with more confidence than ever.",
    author: "Elena Rodriguez",
    role: "DevOps Engineer @ CloudScale",
    initials: "ER"
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16">Trusted by Engineering Teams</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <Card key={i} className="bg-card/50 border-primary/10 hover:border-primary/30 transition-colors">
              <CardContent className="pt-8 space-y-6">
                <p className="text-lg text-muted-foreground italic">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <Avatar className="h-10 w-10 border border-primary/20">
                    <AvatarFallback className="bg-primary/10 text-primary font-bold">{t.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-bold text-foreground">{t.author}</p>
                    <p className="text-sm text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
