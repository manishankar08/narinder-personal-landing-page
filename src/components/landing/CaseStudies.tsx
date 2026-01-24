import { Button } from "@/components/ui/button";
import caseStudyEcommercePerson from "@/assets/case-study-ecommerce-person.jpg";
import caseStudySaasPerson from "@/assets/case-study-saas-person.jpg";

const caseStudies = [
  {
    id: 1,
    category: "E-Commerce Platform Rebuild",
    title: "High quality, scalable, and blazing-fast e-commerce experiences",
    description: "Complete WooCommerce migration with custom payment integrations, resulting in 47% conversion increase and 3x performance improvement.",
    image: caseStudyEcommercePerson,
    gradient: "from-purple-500/60 via-pink-500/40 to-orange-400/50",
  },
  {
    id: 2,
    category: "SaaS Analytics Dashboard",
    title: "10K+ daily users served with real-time insights and analytics",
    description: "Built a real-time analytics platform with React and Node.js, achieving 99.9% uptime for data-driven decisions.",
    image: caseStudySaasPerson,
    gradient: "from-cyan-500/60 via-teal-400/40 to-emerald-400/50",
  },
];

const CaseStudies = () => {
  return (
    <section id="case-studies" className="py-20 md:py-32 bg-muted">
      <div className="container-section">
        {/* Case Studies Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {caseStudies.map((study, index) => (
            <article
              key={study.id}
              className="group animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Portrait Card with Gradient Overlay */}
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden mb-6">
                <img
                  src={study.image}
                  alt={study.title}
                  className="w-full h-full object-cover"
                />
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${study.gradient} mix-blend-multiply`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                
                {/* Content inside card */}
                <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
                  {/* Category Label */}
                  <p className="text-xs font-medium text-white/90 uppercase tracking-wider">
                    {study.category}
                  </p>
                  
                  {/* Title at bottom */}
                  <h3 className="font-heading text-xl md:text-2xl lg:text-3xl leading-tight text-white">
                    {study.title}
                  </h3>
                </div>
              </div>

              {/* Description below card */}
              <div className="space-y-4 text-center">
                <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                  {study.description}
                </p>
                <Button 
                  variant="outline" 
                  className="rounded-full"
                >
                  View More
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
