const stats = [
  { value: "100%", label: "Job Success Score" },
  { value: "84+", label: "Completed Jobs" },
  { value: "1,500+", label: "Professional Hours" },
  { value: "9+", label: "Years Experience" },
];

const TrustBar = () => {
  return (
    <section className="py-16 md:py-20 border-y border-border/50 bg-card/50">
      <div className="container-section">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div 
              key={stat.label} 
              className="text-center animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground mb-2">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
