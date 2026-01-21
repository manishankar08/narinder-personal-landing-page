import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

const CTA = () => {
  return (
    <section id="contact" className="py-20 md:py-32">
      <div className="container-section">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
            Ready to build something{" "}
            <span className="italic">exceptional?</span>
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-10">
            Available for contract-to-hire or as-needed project support. Let's discuss your next project.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="group gap-2 rounded-full px-8 h-14 text-base">
              Hire Narinder S.
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-8 h-14 text-base border-foreground/20 hover:bg-foreground/5">
              Schedule a Call
            </Button>
          </div>

          {/* Availability indicator */}
          <div className="mt-12 inline-flex items-center gap-3 text-sm text-muted-foreground">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            Currently accepting new projects
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
