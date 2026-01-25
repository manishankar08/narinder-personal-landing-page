import { Button } from "@/components/ui/button";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import narinderCandid from "@/assets/narinder-profile.png";
import content from "@/assets/content.json";

const Hero = () => {
  const { hero } = content;

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,_var(--tw-gradient-stops))] from-[#B993D6]/20 via-transparent to-transparent" />

      <div className="container-section relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-accent text-foreground text-sm font-medium rounded-full animate-fade-up">
            <CheckCircle2 className="w-3.5 h-3.5 text-success" />
            <span>{hero.badge}</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-[1.1] tracking-tight mb-6 animate-fade-up animation-delay-100">
            {hero.headlinePrefix}{" "}
            <span className="italic">{hero.headlineItalic}</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up animation-delay-200">
            {hero.subheading}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up animation-delay-300">
            <Button size="lg" className="group gap-2 rounded-full px-8 h-14 text-base" asChild>
              <a href={hero.primaryCTALink} target="_blank" rel="noopener noreferrer">
                {hero.primaryCTA}
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-8 h-14 text-base border-foreground/20 hover:bg-foreground/5" asChild>
              <a href={hero.secondaryCTALink}>
                {hero.secondaryCTA}
              </a>
            </Button>
          </div>
        </div>

        {/* Hero Image - Candid Profile */}
        <div className="mt-16 md:mt-24 relative animate-fade-up animation-delay-400">
          <div className="relative rounded-2xl md:rounded-3xl overflow-hidden">
            {/* Candid Image */}
            <div className="aspect-[16/9]">
              <img
                src={narinderCandid}
                alt="Narinder working at his desk"
                className="w-full h-full object-cover"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
