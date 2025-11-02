import { SiGithub, SiLinkedin, SiX } from "react-icons/si";

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    { icon: SiGithub, href: "https://github.com", label: "GitHub" },
    { icon: SiLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: SiX, href: "https://x.com", label: "X" },
  ];

  return (
    <footer className="w-full px-4 lg:px-8 py-12 border-t border-border" data-testid="footer">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-sm text-muted-foreground" data-testid="text-footer-copyright">
              © {currentYear} Full Stack Developer. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground mt-1" data-testid="text-footer-built-with">
              Built with React, Node.js, and Tailwind CSS
            </p>
          </div>
          
          <div className="flex gap-4" data-testid="container-footer-social">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors hover-elevate p-2 rounded-md"
                aria-label={social.label}
                data-testid={`link-footer-${social.label.toLowerCase()}`}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
