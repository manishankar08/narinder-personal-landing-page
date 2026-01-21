import { Button } from "@/components/ui/button";
import { ArrowUpRight, Code2, Sparkles, Zap } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container-section">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="badge-pill inline-flex">About Me</div>
            
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl leading-tight">
              Solving Complex Code Problems with Clean, Well-Documented Solutions
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              I believe in delivering more than just a website; I deliver the best solution to your specific problem. Whether it's custom PHP/WordPress development, third-party API integrations, or building modern stacks with React and Node.js, I focus on performance and maintainability.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button variant="outline" className="group gap-2 rounded-full">
                View My Work History
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
            </div>
          </div>

          {/* Right - Visual Cards */}
          <div className="grid gap-4">
            <div className="card-elevated p-6 flex items-start gap-4 hover:scale-[1.02] transition-transform">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
                <Code2 className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-heading text-xl mb-2">Clean Code Philosophy</h3>
                <p className="text-muted-foreground">Every line of code is written with maintainability and scalability in mind.</p>
              </div>
            </div>

            <div className="card-elevated p-6 flex items-start gap-4 hover:scale-[1.02] transition-transform">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
                <Zap className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-heading text-xl mb-2">Performance First</h3>
                <p className="text-muted-foreground">Optimized solutions that load fast and scale with your business needs.</p>
              </div>
            </div>

            <div className="card-elevated p-6 flex items-start gap-4 hover:scale-[1.02] transition-transform">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-heading text-xl mb-2">Modern Technologies</h3>
                <p className="text-muted-foreground">Staying current with React, Next.js, Node.js, and cutting-edge tools.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
