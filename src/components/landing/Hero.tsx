import { Button } from "@/components/ui/button";
import { ArrowUpRight, Star } from "lucide-react";

const stats = [
  { value: "100", suffix: "%", label: "Job Success" },
  { value: "84", suffix: "+", label: "Projects" },
  { value: "9", suffix: "+", label: "Years Exp" },
];

const logos = [
  { name: "React", icon: "⚛️" },
  { name: "TypeScript", icon: "🔷" },
  { name: "WordPress", icon: "📦" },
  { name: "Node.js", icon: "🚀" },
  { name: "Tailwind", icon: "🎨" },
];

const Hero = () => {
  return (
    <section className="relative pt-32 pb-8 md:pt-40 md:pb-12 overflow-hidden bg-accent/30">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.08),transparent_50%)]" />
      
      <div className="container-section relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 text-sm animate-fade-up">
              <div className="flex items-center gap-1 bg-foreground text-background px-3 py-1.5 rounded-full">
                <span className="font-medium">Top Rated</span>
              </div>
              <span className="text-muted-foreground">Read Our</span>
              <span className="text-primary font-medium underline underline-offset-2 cursor-pointer hover:text-primary/80">Success Stories</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] tracking-tight animate-fade-up animation-delay-100">
              Grow<sup className="text-3xl md:text-4xl lg:text-5xl align-super">+</sup>
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-md animate-fade-up animation-delay-200">
              Drive Business Growth, And Harness Full-Stack Web Development — Up To 50× Faster.
            </p>

            {/* Trust indicators */}
            <div className="flex items-center gap-6 animate-fade-up animation-delay-250">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-primary/20 border-2 border-background flex items-center justify-center text-xs">👤</div>
                  <div className="w-8 h-8 rounded-full bg-secondary border-2 border-background flex items-center justify-center text-xs">👨</div>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Loved the work</span>
                  <span className="text-muted-foreground"> / </span>
                  <span className="font-medium">100% Satisfied</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <span className="font-medium">4.9</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-start gap-4 animate-fade-up animation-delay-300">
              <Button size="lg" className="group gap-2 rounded-full px-8 h-14 text-base">
                Start Your Project
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
              <Button variant="ghost" size="lg" className="gap-2 h-14 text-base hover:bg-transparent group">
                View My Work
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
            </div>
          </div>

          {/* Right Side - Stats Cards */}
          <div className="relative animate-fade-up animation-delay-400">
            {/* Main image placeholder with gradient */}
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-muted to-accent">
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
              
              {/* Floating stat card */}
              <div className="absolute top-8 right-8 bg-background/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                <div className="text-xs text-muted-foreground mb-1">— UP TO</div>
                <div className="font-heading text-4xl text-foreground">60%</div>
                <div className="text-sm text-muted-foreground">More efficiency<br />this quarter</div>
              </div>

              {/* Checklist cards */}
              <div className="absolute left-1/2 top-1/3 -translate-x-1/2 space-y-2">
                <div className="bg-background rounded-full px-4 py-2 flex items-center gap-2 shadow-md">
                  <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-background text-xs">✓</span>
                  </div>
                  <span className="text-sm font-medium">Clean, semantic code?</span>
                </div>
                <div className="bg-background rounded-full px-4 py-2 flex items-center gap-2 shadow-md">
                  <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-background text-xs">✓</span>
                  </div>
                  <span className="text-sm font-medium">On-time delivery?</span>
                </div>
              </div>

              {/* Bottom product card */}
              <div className="absolute bottom-8 right-8 bg-background/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                    <span className="text-2xl">🚀</span>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Full Stack</div>
                    <div className="font-heading text-lg">Expert</div>
                    <div className="flex items-center gap-1 text-xs">
                      <Star className="w-3 h-3 fill-primary text-primary" />
                      <span>4.9</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="mt-16 pt-8 border-t border-border/50 animate-fade-up animation-delay-500">
          <div className="flex flex-wrap items-center justify-between gap-8">
            {/* Stats */}
            <div className="flex items-center gap-8 md:gap-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="flex items-baseline justify-center">
                    <span className="font-heading text-3xl md:text-4xl text-foreground">{stat.value}</span>
                    <span className="font-heading text-xl text-foreground">{stat.suffix}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Logo Bar */}
            <div className="flex items-center gap-6 md:gap-10">
              {logos.map((logo) => (
                <div key={logo.name} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                  <span className="text-xl">{logo.icon}</span>
                  <span className="hidden md:inline text-sm font-medium">{logo.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
