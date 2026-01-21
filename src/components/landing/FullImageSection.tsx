import { Button } from "@/components/ui/button";
import { ArrowUpRight, Play } from "lucide-react";
import heroWorkspace from "@/assets/hero-workspace.jpg";

const FullImageSection = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center">
      {/* Full Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroWorkspace}
          alt="Developer workspace"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      </div>

      {/* Content */}
      <div className="container-section relative z-10 py-20 md:py-32">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background/10 backdrop-blur-sm border border-background/20 mb-8">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-sm font-medium text-background">Available for Q1 2026 Projects</span>
          </div>

          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-background leading-[1.1] mb-6">
            Let's Build Something{" "}
            <span className="italic">Exceptional</span> Together
          </h2>

          <p className="text-lg md:text-xl text-background/80 mb-10 max-w-xl">
            From complex integrations to performant web applications—I bring your vision to life with clean, maintainable code.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="group gap-2 rounded-full px-8 h-14 text-base bg-background text-foreground hover:bg-background/90"
            >
              Start Your Project
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-8 h-14 text-base border-background/30 text-background hover:bg-background/10 gap-2"
            >
              <Play className="w-5 h-5" />
              Watch Process Video
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FullImageSection;
