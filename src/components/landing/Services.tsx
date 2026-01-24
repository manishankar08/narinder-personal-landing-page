import { ArrowUpRight } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Custom WordPress Development",
    description: "From Gutenberg and Elementor to complex WooCommerce setups and ACF migrations. Full customization for your unique needs.",
    tags: ["WordPress", "WooCommerce", "Elementor", "ACF"],
    gradient: "from-purple-400/80 via-violet-500/70 to-purple-600/80",
  },
  {
    number: "02",
    title: "Full-Stack Engineering",
    description: "Expertise in PHP, Laravel, React, Next.js, and Node.js for scalable web applications that grow with your business.",
    tags: ["React", "Node.js", "PHP", "Laravel"],
    gradient: "from-cyan-400/80 via-teal-500/70 to-emerald-500/80",
  },
  {
    number: "03",
    title: "API & System Integration",
    description: "Specialising in REST APIs, payment gateways, and custom plugin development. Connect any system seamlessly.",
    tags: ["REST API", "Stripe", "PayPal", "Webhooks"],
    gradient: "from-orange-400/80 via-amber-500/70 to-yellow-500/80",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 md:py-32 bg-primary text-primary-foreground">
      <div className="container-section">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-foreground/10 text-primary-foreground border border-primary-foreground/20 mb-6">
              Core Services
            </div>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl leading-tight">
              What I Can Build<br />
              <span className="italic">For You</span>
            </h2>
          </div>
          <p className="md:max-w-md text-primary-foreground/70">
            Comprehensive solutions tailored to your needs, from simple WordPress sites to complex enterprise applications.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.number}
              className={`group p-8 rounded-2xl bg-gradient-to-br ${service.gradient} border border-white/20 hover:scale-[1.02] transition-all duration-300 cursor-pointer shadow-lg`}
            >
              <div className="flex items-start justify-between mb-6">
                <span className="text-sm font-medium text-primary-foreground/50">
                  {service.number}
                </span>
                <ArrowUpRight className="w-5 h-5 text-primary-foreground/50 group-hover:text-primary-foreground transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>

              <h3 className="font-heading text-2xl mb-4">{service.title}</h3>
              <p className="text-primary-foreground/70 mb-6 leading-relaxed">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-primary-foreground/10 text-primary-foreground/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
