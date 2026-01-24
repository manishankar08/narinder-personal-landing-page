import { ArrowUpRight } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Custom WordPress Development",
    description: "From Gutenberg and Elementor to complex WooCommerce setups and ACF migrations. Full customization for your unique needs.",
    tags: ["WordPress", "WooCommerce", "Elementor", "ACF"],
    gradient: "from-[#FF9E6F]/20 via-[#FFCAB0]/10 to-background",
    borderGradient: "from-[#FF9E6F]/40 to-[#FF9E6F]/10",
  },
  {
    number: "02",
    title: "Full-Stack Engineering",
    description: "Expertise in PHP, Laravel, React, Next.js, and Node.js for scalable web applications that grow with your business.",
    tags: ["React", "Node.js", "PHP", "Laravel"],
    gradient: "from-[#B993D6]/20 via-[#DBC6EB]/10 to-background",
    borderGradient: "from-[#B993D6]/40 to-[#B993D6]/10",
  },
  {
    number: "03",
    title: "API & System Integration",
    description: "Specialising in REST APIs, payment gateways, and custom plugin development. Connect any system seamlessly.",
    tags: ["REST API", "Stripe", "PayPal", "Webhooks"],
    gradient: "from-[#8ECAE6]/20 via-[#BEE9E8]/10 to-background",
    borderGradient: "from-[#8ECAE6]/40 to-[#8ECAE6]/10",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 md:py-32 bg-background text-foreground">
      <div className="container-section">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-accent text-foreground text-sm font-medium rounded-full animate-fade-up">
              Core Services
            </div>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl leading-tight">
              What I Can Build<br />
              <span className="italic">For You</span>
            </h2>
          </div>
          <p className="md:max-w-md text-muted-foreground">
            Comprehensive solutions tailored to your needs, from simple WordPress sites to complex enterprise applications.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.number}
              className={`group p-8 rounded-2xl bg-gradient-to-br ${service.gradient} card-elevated border border-transparent bg-clip-padding relative hover:scale-[1.02] transition-all duration-300 cursor-pointer overflow-hidden aspect-[3/4] flex flex-col justify-between`}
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
