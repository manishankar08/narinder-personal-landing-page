import { Quote } from "lucide-react";
import content from "@/assets/content.json";

const Testimonials = () => {
  const { testimonials } = content;

  return (
    <section id="testimonials" className="py-20 md:py-32">
      <div className="container-section">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="badge-pill inline-flex mb-6">{testimonials.badge}</div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl leading-tight">
            {testimonials.headline}<br />
            <span className="italic">{testimonials.subheading}</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.items.map((testimonial, index) => (
            <div
              key={index}
              className="card-elevated p-8 flex flex-col justify-between aspect-[3/4] hover:scale-[1.02] transition-transform"
            >
              <div>
                <Quote className="w-10 h-10 text-muted-foreground/30 mb-8" />
                <blockquote className="text-xl leading-relaxed text-foreground/90 italic">
                  "{testimonial.quote}"
                </blockquote>
              </div>

              <div className="flex items-center gap-4 pt-8 border-t border-border mt-auto">
                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center text-3xl shadow-sm">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-heading text-lg font-medium">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
