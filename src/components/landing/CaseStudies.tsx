import { Button } from "@/components/ui/button";
import caseStudyEcommercePerson from "@/assets/case-study-ecommerce-person.jpg";
import caseStudySaasPerson from "@/assets/case-study-saas-person.jpg";

const caseStudies = [
  {
    id: 1,
    category: "E-Commerce Platform Rebuild",
    title: "High quality, scalable, and blazing-fast e-commerce experiences are now achievable",
    description: "Complete WooCommerce migration with custom payment integrations, resulting in 47% conversion increase and 3x performance improvement for online retailers.",
    image: caseStudyEcommercePerson,
  },
  {
    id: 2,
    category: "SaaS Analytics Dashboard",
    title: "More than 10K daily users served with real-time insights and analytics",
    description: "Built a real-time analytics platform with React and Node.js, achieving 99.9% uptime. Get the insights you need to make data-driven decisions.",
    image: caseStudySaasPerson,
  },
];

const CaseStudies = () => {
  return (
    <section id="case-studies" className="py-20 md:py-32 bg-muted">
      <div className="container-section">
        {/* Case Studies Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
          {caseStudies.map((study, index) => (
            <article
              key={study.id}
              className="group animate-fade-up flex flex-col items-center text-center"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Category Label */}
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-6">
                {study.category}
              </p>

              {/* Circular Image */}
              <div className="w-40 h-40 md:w-52 md:h-52 lg:w-60 lg:h-60 rounded-full overflow-hidden mb-8">
                <img
                  src={study.image}
                  alt={study.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h3 className="font-heading text-xl md:text-2xl lg:text-3xl leading-tight">
                  {study.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                  {study.description}
                </p>
                <Button 
                  variant="outline" 
                  className="rounded-full mt-4"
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
