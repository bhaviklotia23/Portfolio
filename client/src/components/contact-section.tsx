import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, FileText } from "lucide-react";
import { SiGithub, SiLinkedin } from "react-icons/si";

export function ContactSection() {
  const contacts = [
    {
      icon: SiGithub,
      label: "GitHub",
      href: "https://github.com",
      testId: "link-github",
    },
    {
      icon: SiLinkedin,
      label: "LinkedIn",
      href: "https://linkedin.com",
      testId: "link-linkedin",
    },
    {
      icon: Mail,
      label: "Email",
      href: "mailto:developer@example.com",
      testId: "link-email",
    },
    {
      icon: FileText,
      label: "Resume",
      href: "#",
      testId: "link-resume",
    },
  ];

  return (
    <section className="w-full px-4 lg:px-8 py-24 lg:py-32 relative overflow-hidden" data-testid="section-contact">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10 opacity-50" />
      
      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <h2 className="text-3xl lg:text-5xl font-bold mb-6" data-testid="text-contact-heading">
          Let's Work Together
        </h2>
        
        <p className="text-base lg:text-lg leading-relaxed text-muted-foreground mb-12" data-testid="text-contact-description">
          I'm always interested in hearing about new projects and opportunities.
          Feel free to reach out through any of the platforms below.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-md mx-auto">
          {contacts.map((contact) => (
            <Button
              key={contact.label}
              variant="outline"
              size="lg"
              className="gap-3"
              asChild
              data-testid={contact.testId}
            >
              <a href={contact.href} target="_blank" rel="noopener noreferrer">
                <contact.icon className="w-5 h-5" />
                {contact.label}
              </a>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
