import { ArrowUpRight, Heart } from "lucide-react";

const Community = () => {
  return (
    <section className="py-20 md:py-32 bg-background border-y border-border/50">
      <div className="container-section">
        <div className="card-elevated p-8 md:p-12 lg:p-16 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 badge-pill mb-6">
            <Heart className="w-3.5 h-3.5 text-destructive" />
            <span>Community Contribution</span>
          </div>

          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl leading-tight mb-6">
            Giving Back to the Community
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Developer of the <strong className="text-foreground">'Country & Phone Field Contact Form 7'</strong> plugin on WordPress.org, helping thousands of users improve their lead generation.
          </p>

          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:opacity-70 transition-opacity link-underline"
          >
            View on WordPress.org
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Community;
