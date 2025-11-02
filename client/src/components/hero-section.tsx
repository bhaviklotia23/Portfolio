import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Download } from "lucide-react";
import heroImage from "@assets/generated_images/Hero_workspace_setup_image_da69f08c.png";

export function HeroSection() {
  const techStack = [
    "React", "Node.js", "Next.js", "Nest.js", "MongoDB", 
    "PostgreSQL", "AWS", "TypeScript", "Express"
  ];

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-[85vh] w-full flex items-center justify-center overflow-hidden"
      data-testid="section-hero"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/20 animate-gradient-shift bg-[length:200%_200%]" />
      
      <div className="absolute inset-0 opacity-20">
        <img
          src={heroImage}
          alt="Developer workspace"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 lg:px-8 py-24 lg:py-32 text-center">
        <h1
          className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 animate-fade-in"
          data-testid="text-hero-name"
        >
          Full Stack Developer
        </h1>
        
        <p
          className="text-base lg:text-lg leading-relaxed text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in animation-delay-150"
          data-testid="text-hero-description"
          style={{ animationDelay: "150ms" }}
        >
          Specialized in building scalable web applications with the MERN stack, 
          Next.js, Nest.js, and AWS serverless architecture. Delivering high-performance 
          solutions with modern technologies and best practices.
        </p>

        <div
          className="flex flex-wrap justify-center gap-2 mb-8 animate-fade-in"
          style={{ animationDelay: "300ms" }}
          data-testid="container-tech-stack"
        >
          {techStack.map((tech, index) => (
            <Badge
              key={tech}
              variant="secondary"
              className="px-3 py-1 text-xs font-medium font-mono"
              data-testid={`badge-tech-${index}`}
            >
              {tech}
            </Badge>
          ))}
        </div>

        <div
          className="flex flex-wrap justify-center gap-4 animate-fade-in"
          style={{ animationDelay: "450ms" }}
        >
          <Button
            size="lg"
            onClick={scrollToProjects}
            className="gap-2"
            data-testid="button-view-projects"
          >
            View Projects
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="gap-2 backdrop-blur-md"
            data-testid="button-download-resume"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </Button>
        </div>
      </div>
    </section>
  );
}
