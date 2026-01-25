import { Button } from "@/components/ui/button";
import { ArrowUpRight, Code2, Sparkles, Zap } from "lucide-react";
import content from "@/assets/content.json";

const About = () => {
  const { about } = content;

  return (
    <section id="about" className="py-20 md:py-32 overflow-hidden bg-background border-y border-border/50">
      <div className="container-section">
        <div className="space-y-20">
          {/* Header Section - Two Columns */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-accent text-foreground text-sm font-medium rounded-full animate-fade-up">
                {about.badge}
              </div>
              <h2 className="font-heading text-4xl md:text-5xl lg:text-7xl leading-[1.1]">
                {about.headlinePrefix}{" "}
                <span className="relative">
                  <span className="italic">{about.headlineItalic}</span>
                  <svg className="absolute -bottom-2 left-0 w-full h-2" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none">
                    <path d="M2 10C50 4 150 4 198 10" stroke="hsl(var(--primary))" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </span>{" "}
                {about.headlineSuffix}
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pt-14">
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                {about.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="group gap-2 rounded-full px-8 h-12 text-base" asChild>
                  <a href={about.ctas.primaryLink} target="_blank" rel="noopener noreferrer">
                    {about.ctas.primary}
                    <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </Button>
                <Button variant="outline" size="lg" className="rounded-full px-8 h-12 text-base border-foreground/20 hover:bg-foreground/5" asChild>
                  <a href={about.ctas.secondaryLink}>
                    {about.ctas.secondary}
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Bottom Section - Features and Mockup Parallel */}
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start border-t border-border/50 pt-16">
            {/* Feature List */}
            <div className="lg:col-span-6 space-y-12">
              {about.features.map((feature, index) => (
                <div key={feature.title} className="group">
                  <h3 className="font-heading text-xl mb-3 flex items-center gap-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  {index < about.features.length - 1 && (
                    <div className="h-px w-full bg-border mt-8 opacity-50" />
                  )}
                </div>
              ))}
            </div>

            {/* Right - UI Mockup */}
            <div className="lg:col-span-6 relative lg:mt-0">
              {/* Grid Background */}
              <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_2px,transparent_2px)] [background-size:24px_24px] rounded-3xl -m-6 lg:-m-10 pointer-events-none opacity-40" />

              <div className="relative card-elevated p-1 bg-background border-border/50 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] overflow-hidden aspect-[4/3] flex flex-col scale-95 lg:scale-100">
                {/* Mockup Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-border/50 bg-muted/30">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-border" />
                    <div className="w-2.5 h-2.5 rounded-full bg-border" />
                    <div className="w-2.5 h-2.5 rounded-full bg-border" />
                  </div>
                  <div className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground/60">{about.mockup.subtitle}</div>
                  <div className="w-8" />
                </div>

                {/* Mockup Content */}
                <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center rotate-3 shadow-inner">
                    <Code2 className="w-8 h-8 text-primary -rotate-3" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-heading text-2xl">{about.mockup.mainRole}</h4>
                    <p className="text-sm text-muted-foreground max-w-xs mx-auto leading-relaxed">
                      {about.mockup.mainDescription}
                    </p>
                  </div>

                  {/* Floating Elements */}
                  <div className="grid grid-cols-2 gap-4 w-full max-w-sm pt-6">
                    {about.mockup.badges.map((badge, idx) => (
                      <div key={badge} className="p-4 rounded-2xl bg-background border border-border/50 shadow-sm flex items-center gap-3 hover:translate-y-[-2px] transition-transform">
                        {idx === 0 ? <Zap className="w-4 h-4 text-primary" /> : <Sparkles className="w-4 h-4 text-primary" />}
                        <span className="text-xs font-semibold">{badge}</span>
                      </div>
                    ))}
                  </div>

                  <div className="absolute bottom-10 right-10">
                    <div className="badge-pill bg-primary text-primary-foreground border-transparent px-5 py-2.5 text-xs font-bold shadow-2xl animate-bounce">
                      {about.mockup.bottomBadge}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
