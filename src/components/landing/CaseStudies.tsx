import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import caseStudyEcommerce from "@/assets/case-study-ecommerce.jpg";
import caseStudySaas from "@/assets/case-study-saas.jpg";
import caseStudyWordpress from "@/assets/case-study-wordpress.jpg";

const caseStudies = [
  {
    id: 1,
    title: "E-Commerce Platform Rebuild",
    category: "WooCommerce",
    description: "Complete WooCommerce migration with custom payment integrations and 3x performance improvement.",
    image: caseStudyEcommerce,
    stats: [
      { label: "Conversion Increase", value: "+47%" },
      { label: "Load Time", value: "1.2s" },
    ],
    tags: ["WooCommerce", "Stripe", "Performance"],
  },
  {
    id: 2,
    title: "SaaS Analytics Dashboard",
    category: "Full-Stack",
    description: "Built a real-time analytics platform with React and Node.js serving 10k+ daily active users.",
    image: caseStudySaas,
    stats: [
      { label: "Daily Users", value: "10K+" },
      { label: "Uptime", value: "99.9%" },
    ],
    tags: ["React", "Node.js", "PostgreSQL"],
  },
  {
    id: 3,
    title: "Enterprise WordPress Network",
    category: "WordPress",
    description: "Multi-site WordPress network with custom ACF blocks and automated deployment pipeline.",
    image: caseStudyWordpress,
    stats: [
      { label: "Sites Managed", value: "25+" },
      { label: "Monthly Traffic", value: "2M+" },
    ],
    tags: ["WordPress", "ACF", "DevOps"],
  },
];

const CaseStudies = () => {
  return (
    <section id="case-studies" className="py-20 md:py-32 bg-muted">
      <div className="container-section">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="badge-pill inline-flex mb-6">Featured Work</div>
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl leading-tight">
              Case Studies That<br />
              <span className="italic">Speak Results</span>
            </h2>
          </div>
          <Button variant="outline" className="group gap-2 rounded-full self-start md:self-auto">
            View All Projects
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Button>
        </div>

        {/* Case Studies Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <article
              key={study.id}
              className="group cursor-pointer animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-2xl mb-6">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="flex gap-4">
                    {study.stats.map((stat) => (
                      <div key={stat.label} className="text-background">
                        <div className="font-heading text-2xl">{stat.value}</div>
                        <div className="text-xs text-background/70">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {study.category}
                  </span>
                </div>
                <h3 className="font-heading text-xl md:text-2xl group-hover:text-muted-foreground transition-colors">
                  {study.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {study.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {study.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
