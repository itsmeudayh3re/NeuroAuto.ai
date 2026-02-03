import { 
  MessageSquare, 
  ShieldCheck, 
  GitBranch, 
  Zap, 
  BarChart, 
  Code2 
} from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: MessageSquare,
    title: "NLP Scripting",
    description: "Write test cases in plain English. Our AI converts natural language into executable Cypress/Playwright scripts instantly."
  },
  {
    icon: ShieldCheck,
    title: "Auto-Healing",
    description: "Never worry about brittle selectors. The AI detects UI changes and updates test scripts automatically to prevent flakiness."
  },
  {
    icon: GitBranch,
    title: "CI/CD Integration",
    description: "Seamlessly plug into Jenkins, GitHub Actions, and GitLab. Run comprehensive suites on every pull request."
  },
  {
    icon: Zap,
    title: "10x Faster Execution",
    description: "Parallel execution on our cloud grid drastically reduces build times, giving developers faster feedback loops."
  },
  {
    icon: BarChart,
    title: "Smart Analytics",
    description: "Get deep insights into test coverage, flake rate, and failure root causes with our AI-powered dashboard."
  },
  {
    icon: Code2,
    title: "No-Code & Low-Code",
    description: "Empower manual testers to contribute to automation without learning complex frameworks."
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-background relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-bold">
            Built for <span className="text-primary">Speed</span> and <span className="text-secondary">Resilience</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            The only platform that combines generative AI with robust test infrastructure.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-card/40 border-primary/10 hover:border-primary/40 hover:bg-card/60 transition-all duration-300 group overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
