import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Narinder has done a great job... he is really reliable and involved. Communication was efficient and work was successfully done.",
    author: "Client",
    role: "WordPress Project",
    avatar: "👨‍💼",
  },
  {
    quote: "I recommend Narinder to anyone in need of help with anything related to WordPress, WooCommerce, or PHP.",
    author: "Client",
    role: "WooCommerce Integration",
    avatar: "👩‍💻",
  },
  {
    quote: "Narinder solved my problem great! Quick turnaround and excellent communication throughout the project.",
    author: "Client",
    role: "Custom Development",
    avatar: "👨‍🎨",
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 md:py-32">
      <div className="container-section">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="badge-pill inline-flex mb-6">Testimonials</div>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl leading-tight">
            What Clients Say<br />
            <span className="italic">About My Work</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="card-elevated p-8 flex flex-col hover:scale-[1.02] transition-transform"
            >
              <Quote className="w-10 h-10 text-muted-foreground/30 mb-6" />
              
              <blockquote className="text-lg leading-relaxed mb-8 flex-grow">
                "{testimonial.quote}"
              </blockquote>

              <div className="flex items-center gap-4 pt-6 border-t border-border">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-medium">{testimonial.author}</div>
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
