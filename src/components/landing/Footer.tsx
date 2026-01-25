import { ArrowUpRight } from "lucide-react";
import content from "@/assets/content.json";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { personalInfo, footer } = content;

  return (
    <footer className="py-12 md:py-16 border-t border-border/50">
      <div className="container-section">
        <div className="grid md:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="/" className="inline-block mb-4">
              <span className="font-heading text-2xl text-foreground">
                {personalInfo.name}
              </span>
            </a>
            <p className="text-muted-foreground max-w-sm">
              {personalInfo.role} {personalInfo.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-medium mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {content.nav.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-medium mb-4">Connect</h4>
            <ul className="space-y-3">
              {footer.social.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors group"
                  >
                    {social.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} {personalInfo.name} {footer.copyright}</p>
          <div className="flex items-center gap-6">
            {footer.legal.map((item) => (
              <a key={item.label} href={item.href} className="hover:text-foreground transition-colors">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
