import { Button } from "@/components/ui/button";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--accent)/0.4),transparent_50%)]" />
      
      <div className="container-section relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 badge-pill mb-6 animate-fade-up">
            <CheckCircle2 className="w-3.5 h-3.5 text-success" />
            <span>Top-Rated on Upwork • 100% Job Success</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] tracking-tight mb-6 animate-fade-up animation-delay-100">
            Top-Rated Full Stack & WordPress Expert for{" "}
            <span className="italic">Complex Web Solutions</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up animation-delay-200">
            9+ years of experience delivering clean, semantic code and 100% job success for global clients.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up animation-delay-300">
            <Button size="lg" className="group gap-2 rounded-full px-8 h-14 text-base">
              Start Your Project
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-8 h-14 text-base border-foreground/20 hover:bg-foreground/5">
              View My Work
            </Button>
          </div>
        </div>

        {/* Hero Image/Illustration Area */}
        <div className="mt-16 md:mt-24 relative animate-fade-up animation-delay-400">
          <div className="card-elevated p-6 md:p-8 mx-auto max-w-5xl">
            <div className="bg-gradient-to-br from-accent to-secondary rounded-xl aspect-[16/9] flex items-center justify-center">
              <div className="text-center p-8">
                <div className="inline-flex items-center gap-3 mb-4">
                  <div className="w-3 h-3 rounded-full bg-success animate-pulse" />
                  <span className="text-sm font-medium text-muted-foreground">Available for new projects</span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-8">
                  {[
                    { icon: "⚛️", label: "React" },
                    { icon: "🔷", label: "TypeScript" },
                    { icon: "📦", label: "WordPress" },
                    { icon: "🚀", label: "Node.js" },
                  ].map((tech) => (
                    <div key={tech.label} className="flex flex-col items-center gap-2">
                      <span className="text-3xl">{tech.icon}</span>
                      <span className="text-sm font-medium text-muted-foreground">{tech.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
