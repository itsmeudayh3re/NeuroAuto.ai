import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[128px]" />

      <div className="container mx-auto px-6 relative z-10 text-center space-y-8">
        <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
          Ready to Automate the Future?
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Join high-performing engineering teams shipping quality software faster with NeuroAuto.Ai.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
           <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold h-14 px-10 text-lg shadow-[0_0_30px_-5px_hsl(var(--primary))]">
              Get Started Now <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-10 text-lg border-primary/20 hover:bg-primary/10">
              Contact Sales
            </Button>
        </div>
      </div>
    </section>
  );
}
