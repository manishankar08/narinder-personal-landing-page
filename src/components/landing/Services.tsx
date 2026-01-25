import { ArrowUpRight } from "lucide-react";
import content from "@/assets/content.json";

const Services = () => {
  const { services } = content;

  return (
    <section id="services" className="py-20 md:py-32 bg-background text-foreground">
      <div className="container-section">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-accent text-foreground text-sm font-medium rounded-full animate-fade-up">
              {services.badge}
            </div>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl leading-tight">
              {services.headline}<br />
              <span className="italic">{services.headlineItalic}</span>
            </h2>
          </div>
          <p className="md:max-w-md text-muted-foreground">
            {services.description}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.items.map((service, index) => (
            <div
              key={service.number}
              className={`group p-8 rounded-2xl bg-gradient-to-br ${service.colors.gradient} card-elevated border border-transparent bg-clip-padding relative hover:scale-[1.02] transition-all duration-300 cursor-pointer overflow-hidden aspect-[3/4] flex flex-col justify-between`}
            >
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br [mask-image:linear-gradient(white,white)] [-webkit-mask-image:linear-gradient(white,white)] [mask-clip:padding-box] [-webkit-mask-clip:padding-box] pointer-events-none opacity-50`}
              />

              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-start justify-between mb-8">
                  <span className="text-sm font-medium text-foreground/50">
                    {service.number}
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-foreground/50 group-hover:text-foreground transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>

                <div className="flex-grow">
                  <h3 className="font-heading text-2xl mb-4 text-foreground">{service.title}</h3>
                  <p className="text-foreground/70 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-foreground/10 text-foreground/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
