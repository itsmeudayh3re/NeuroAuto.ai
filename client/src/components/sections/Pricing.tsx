import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const tiers = [
  {
    name: "Starter",
    price: "$49",
    description: "Perfect for small teams and startups.",
    features: ["Up to 100 tests/month", "Standard AI Healing", "Basic Email Support", "GitHub Integration"]
  },
  {
    name: "Professional",
    price: "$199",
    description: "Best for growing engineering orgs.",
    features: ["Unlimited tests", "Advanced NLP Engine", "Priority Support", "Full CI/CD Suite", "Detailed Analytics"],
    popular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Dedicated resources for large scale.",
    features: ["Custom AI Training", "SLA Guarantee", "Dedicated Success Manager", "SSO & Audit Logs", "On-premise Options"]
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Predictable Pricing</h2>
          <p className="text-muted-foreground text-lg">Choose the plan that fits your testing needs.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {tiers.map((tier, i) => (
            <Card key={i} className={`bg-card/40 border-primary/10 relative ${tier.popular ? 'border-primary/40 ring-1 ring-primary/20' : ''}`}>
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full">
                  MOST POPULAR
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl">{tier.name}</CardTitle>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  {tier.price !== "Custom" && <span className="text-muted-foreground">/mo</span>}
                </div>
                <p className="text-sm text-muted-foreground mt-2">{tier.description}</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {tier.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button className={`w-full ${tier.popular ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-muted/80'}`}>
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
