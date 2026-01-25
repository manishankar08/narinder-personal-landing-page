import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import content from "@/assets/content.json";

const CTA = () => {
  const { cta } = content;

  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container-section">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
            {cta.headline}{" "}
            <span className="italic">{cta.headlineItalic}</span>
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-10">
            {cta.description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="group gap-2 rounded-full px-8 h-14 text-base" asChild>
              <a href={cta.primaryCTALink} target="_blank" rel="noopener noreferrer">
                {cta.primaryCTA}
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-8 h-14 text-base border-foreground/20 hover:bg-foreground/5" asChild>
              <a href={cta.secondaryCTALink} target="_blank" rel="noopener noreferrer">
                {cta.secondaryCTA}
              </a>
            </Button>
          </div>

          {/* Availability indicator */}
          <div className="mt-12 inline-flex items-center gap-3 text-sm text-muted-foreground">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            {cta.availability}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
