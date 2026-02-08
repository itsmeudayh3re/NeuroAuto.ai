import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-primary/10">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <span className="font-display font-bold text-lg text-foreground">
                NeuroAuto<span className="text-primary">.Ai</span>
              </span>
            </div>
            <p className="text-xs text-muted-foreground/60">
              AI-powered automation with SOC 2 trust
            </p>
          </div>
          
          <div className="flex gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Documentation</a>
            <a href="#" className="hover:text-primary transition-colors">Support</a>
          </div>

          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} NeuroAuto.Ai. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
