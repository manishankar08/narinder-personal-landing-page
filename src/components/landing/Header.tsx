import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import content from "@/assets/content.json";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container-section">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <span className="font-heading text-xl md:text-2xl text-foreground">
              {content.personalInfo.name}
            </span>
          </a>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {content.nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors link-underline"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Button & Theme Toggle */}
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Button size="lg" className="group gap-2 rounded-full px-5" asChild>
              <a href={content.personalInfo.hireMeLink} target="_blank" rel="noopener noreferrer">
                Hire Me
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
