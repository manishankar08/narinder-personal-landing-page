const stats = [
  { 
    value: "100", 
    suffix: "%",
    label: "Job success score on Upwork with consistent 5-star reviews"
  },
  { 
    value: "84", 
    suffix: "+",
    label: "Projects delivered on time with exceptional quality standards"
  },
  { 
    value: "9", 
    suffix: "+",
    label: "Years of professional experience building for the web"
  },
];

const TrustBar = () => {
  return (
    <section className="py-16 md:py-24 bg-foreground">
      <div className="container-section">
        <div className="bg-background rounded-3xl p-8 md:p-12 lg:p-16">
          <div className="grid lg:grid-cols-[1fr,2fr] gap-12 lg:gap-16 items-start">
            {/* Left Side - Headline */}
            <div className="space-y-4">
              <span className="inline-block px-4 py-1.5 bg-accent text-foreground text-sm font-medium rounded-full">
                Proven Track Record
              </span>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight">
                Delivering Excellence with Every Project
              </h2>
            </div>

            {/* Right Side - Stats */}
            <div className="grid sm:grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <div 
                  key={index}
                  className="space-y-6 animate-fade-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Stat Number */}
                  <div className="border-l-2 border-primary pl-4">
                    <div className="flex items-start">
                      <span className="font-heading text-5xl md:text-6xl text-foreground">
                        {stat.value}
                      </span>
                      <span className="font-heading text-2xl md:text-3xl text-foreground mt-1">
                        {stat.suffix}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm mt-2 leading-relaxed">
                      {stat.label}
                    </p>
                  </div>

                  {/* Decorative Element */}
                  <div className="relative aspect-square max-w-[140px]">
                    {/* Outer dashed border */}
                    <div className="absolute inset-0 rounded-[2rem] border-2 border-dashed border-primary/30" />
                    {/* Inner gradient shape */}
                    <div 
                      className="absolute inset-3 rounded-[1.5rem] opacity-80"
                      style={{
                        background: `radial-gradient(circle at 50% 50%, hsl(var(--primary) / 0.6) 0%, hsl(var(--primary) / 0.2) 50%, transparent 70%)`,
                      }}
                    >
                      {/* Dot pattern overlay */}
                      <div 
                        className="absolute inset-0 rounded-[1.5rem]"
                        style={{
                          backgroundImage: `radial-gradient(circle, hsl(var(--primary)) 1px, transparent 1px)`,
                          backgroundSize: '8px 8px',
                          opacity: 0.4,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
