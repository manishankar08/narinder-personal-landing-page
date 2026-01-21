import { TrendingUp, Award, Clock, Calendar } from "lucide-react";

const stats = [
  { 
    value: "100%", 
    label: "Job Success Score",
    icon: Award,
    description: "Top-rated on Upwork"
  },
  { 
    value: "84+", 
    label: "Completed Projects",
    icon: TrendingUp,
    description: "Delivered on time"
  },
  { 
    value: "1,500+", 
    label: "Professional Hours",
    icon: Clock,
    description: "Logged on Upwork"
  },
  { 
    value: "9+", 
    label: "Years Experience",
    icon: Calendar,
    description: "Building for the web"
  },
];

const TrustBar = () => {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent/30 via-background to-background" />
      
      <div className="container-section relative">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-2xl md:text-3xl mb-3">Trusted by Global Clients</h2>
          <p className="text-muted-foreground">Proven track record of delivering exceptional results</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div 
              key={stat.label} 
              className="group relative animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="card-elevated p-6 md:p-8 text-center h-full hover:scale-[1.02] transition-all duration-300">
                {/* Icon */}
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <stat.icon className="w-6 h-6" />
                </div>
                
                {/* Value */}
                <div className="font-heading text-4xl md:text-5xl text-foreground mb-2">
                  {stat.value}
                </div>
                
                {/* Label */}
                <div className="font-medium text-foreground mb-1">
                  {stat.label}
                </div>
                
                {/* Description */}
                <div className="text-sm text-muted-foreground">
                  {stat.description}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-8 mt-12 pt-8 border-t border-border/50">
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="w-8 h-8 rounded-full bg-[#6FDA44] flex items-center justify-center">
              <span className="text-white font-bold text-xs">Up</span>
            </div>
            <span className="text-sm font-medium">Top Rated Plus</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xs">WP</span>
            </div>
            <span className="text-sm font-medium">WordPress Expert</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="w-8 h-8 rounded-full bg-[#61DAFB] flex items-center justify-center">
              <span className="text-foreground font-bold text-xs">⚛</span>
            </div>
            <span className="text-sm font-medium">React Certified</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
