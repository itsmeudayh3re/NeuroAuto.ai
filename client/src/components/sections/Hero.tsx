import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import heroImage from "@/assets/hero-ai-network.png";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] -z-10" />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Gen-AI Powered QA Platform
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Autonomous Testing for the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent text-glow">Future</span>
          </h1>

          <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
            Generate, maintain, and heal test scripts automatically using natural language. 
            NeuroAuto.Ai integrates with your pipeline to deliver zero-touch QA.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold h-12 px-8 text-lg shadow-[0_0_20px_-5px_hsl(var(--primary))]">
              Start Free Trial <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 text-lg border-primary/20 hover:bg-primary/10 hover:text-primary">
              <PlayCircle className="mr-2 w-5 h-5" /> Watch Demo
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden border border-primary/20 box-glow bg-card/50 backdrop-blur-sm">
            <img 
              src={heroImage} 
              alt="AI Neural Network" 
              className="w-full h-auto object-cover"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent pointer-events-none" />
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-full h-full border border-primary/10 rounded-2xl -z-10" />
          <div className="absolute -bottom-10 -left-10 w-full h-full border border-secondary/10 rounded-2xl -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
