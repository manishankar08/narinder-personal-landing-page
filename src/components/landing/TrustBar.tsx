import content from "@/assets/content.json";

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
  const { stats } = content;

  return (
    <section id="trust-bar" className="py-16 md:py-24">
      <div className="container-section">
        <div className="grid lg:grid-cols-[1fr,2fr] gap-12 lg:gap-16 items-start">
          {/* Left Side - Headline */}
          <div className="space-y-4">
            <span className="inline-block px-4 py-1.5 bg-accent text-foreground text-sm font-medium rounded-full">
              {stats.badge}
            </span>
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl text-foreground leading-tight">
              {stats.headline}
            </h2>
          </div>

          {/* Right Side - Stats */}
          <div className="grid sm:grid-cols-3 gap-8">
            {stats.items.map((stat, index) => (
              <div
                key={index}
                className="flex flex-col justify-between aspect-[3/4] animate-fade-up group hover:scale-[1.02] transition-transform"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Stat Content */}
                <div className="border-l-2 border-dashed border-primary/10 group-hover:border-primary/20 pl-6 pb-32">
                  <div className="flex items-start">
                    <span className="font-heading text-5xl md:text-6xl text-foreground">
                      {stat.value}
                    </span>
                    <span className="font-heading text-2xl md:text-3xl text-foreground mt-1">
                      {stat.suffix}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm mt-4 leading-relaxed max-w-[180px]">
                    {stat.label}
                  </p>
                </div>

                {/* Decorative Element - Pushed to Bottom */}
                <div className="relative aspect-square w-full max-w-[140px]">
                  <div className="absolute inset-0 rounded-[2.5rem] border-2 border-dashed border-primary/10 group-hover:border-primary/20 transition-colors" />
                  <div
                    className="absolute inset-4 rounded-[2rem] opacity-60 bg-[radial-gradient(circle_at_50%_50%,_var(--tw-gradient-stops))] from-[#8ECAE6]/70 via-[#8ECAE6]/10 to-transparent"

                  >
                    <div
                      className="absolute inset-0 rounded-[2rem]"
                      style={{
                        backgroundImage: `radial-gradient(circle, hsl(var(--primary)) 1px, transparent 1px)`,
                        backgroundSize: '10px 10px',
                        opacity: 0.2,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
