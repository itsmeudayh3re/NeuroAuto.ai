import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const steps = [
  {
    id: "01",
    title: "Describe Flow",
    desc: "Type 'Login as admin and verify dashboard loads' into the prompt.",
  },
  {
    id: "02",
    title: "AI Generation",
    desc: "NeuroAuto parses requirements and generates robust, selector-resilient code.",
  },
  {
    id: "03",
    title: "Execute & Heal",
    desc: "Tests run in the cloud. If UI changes, AI self-heals the script in runtime.",
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-muted/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-background to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">From Prompt to Pipeline</h2>
          <p className="text-muted-foreground text-lg">Automation has never been this intuitive.</p>
        </div>

        <div className="relative grid md:grid-cols-3 gap-12">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-primary/10 via-primary/50 to-primary/10" />

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative text-center group"
            >
              <div className="w-24 h-24 mx-auto bg-card border border-primary/30 rounded-full flex items-center justify-center mb-6 relative z-10 shadow-[0_0_20px_-5px_hsl(var(--primary)/0.3)] group-hover:border-primary transition-colors">
                <span className="text-3xl font-display font-bold text-primary">{step.id}</span>
              </div>
              
              <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed px-4">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
