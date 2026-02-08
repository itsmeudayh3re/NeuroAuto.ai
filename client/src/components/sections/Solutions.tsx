import { motion } from "framer-motion";
import { 
  Building2, 
  Smartphone, 
  Globe, 
  Settings2 
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const solutions = [
  {
    icon: Building2,
    title: "Enterprise Web Apps",
    description: "Scale your automation across complex internal portals and customer-facing dashboards with AI that understands business logic."
  },
  {
    icon: Smartphone,
    title: "Mobile Automation",
    description: "One prompt to test both iOS and Android. Our cross-platform AI ensures your mobile experience is flawless."
  },
  {
    icon: Globe,
    title: "E-commerce & Retail",
    description: "Automate checkout flows, inventory updates, and dynamic pricing tests without maintaining thousands of lines of code."
  },
  {
    icon: Settings2,
    title: "Legacy Systems",
    description: "Modernize your testing stack. Our AI bridges the gap between old architectures and modern DevOps pipelines."
  }
];

export function Solutions() {
  return (
    <section id="solutions" className="py-24 bg-muted/10 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Tailored Solutions for Every Stack</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From nimble startups to global enterprises, we provide the intelligence needed to ship with confidence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {solutions.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-card/30 border-primary/5 hover:border-primary/20 transition-all group h-full">
                <CardHeader>
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2 group-hover:bg-primary/20 transition-colors">
                    <s.icon className="w-5 h-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{s.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {s.description}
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
