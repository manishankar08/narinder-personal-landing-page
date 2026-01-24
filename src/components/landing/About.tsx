import { Button } from "@/components/ui/button";
import { ArrowUpRight, Code2, Sparkles, Zap, CheckCircle } from "lucide-react";

const highlights = [
  "9+ years building production applications",
  "100% job success on Upwork",
  "Enterprise clients across 15+ countries",
  "Active WordPress core contributor",
];

const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 overflow-hidden bg-background">
      <div className="container-section">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Content - 7 cols */}
          <div className="lg:col-span-7 space-y-8">
            <div className="badge-pill inline-flex">About Me</div>
            
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl leading-[1.1]">
              I Turn Complex Problems Into{" "}
              <span className="relative">
                <span className="italic">Elegant</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path d="M2 10C50 4 150 4 198 10" stroke="hsl(var(--primary))" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </span>{" "}
              Solutions
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
              I believe in delivering more than just a website—I deliver the best solution to your specific problem. Whether it's custom PHP/WordPress development, third-party API integrations, or building modern stacks with React and Node.js.
            </p>

            {/* Highlights */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />
                  <span className="text-foreground/80">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="group gap-2 rounded-full">
                View My Work History
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
              <Button variant="ghost" size="lg" className="rounded-full">
                Download Resume
              </Button>
            </div>
          </div>

          {/* Right - Bento Grid - 5 cols */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              {/* Large Card */}
              <div className="col-span-2 card-elevated p-8 bg-primary text-primary-foreground hover:scale-[1.02] transition-transform">
                <Code2 className="w-10 h-10 mb-6" />
                <h3 className="font-heading text-2xl mb-2">Clean Code Philosophy</h3>
                <p className="text-primary-foreground/70">Every line written with maintainability and scalability in mind.</p>
              </div>

              {/* Smaller Cards */}
              <div className="card-elevated p-6 hover:scale-[1.02] transition-transform">
                <Zap className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-heading text-lg mb-1">Performance First</h3>
                <p className="text-sm text-muted-foreground">Optimized solutions that scale.</p>
              </div>

              <div className="card-elevated p-6 hover:scale-[1.02] transition-transform">
                <Sparkles className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-heading text-lg mb-1">Modern Stack</h3>
                <p className="text-sm text-muted-foreground">React, Next.js, Node.js & more.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
