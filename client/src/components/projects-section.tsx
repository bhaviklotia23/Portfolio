import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import type { Project } from "@shared/schema";

export function ProjectsSection() {
  const { data: projects, isLoading, isError, error } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  if (isLoading) {
    return (
      <section id="projects" className="w-full px-4 lg:px-8 py-20 lg:py-24 bg-muted/30" data-testid="section-projects">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl lg:text-5xl font-bold text-center mb-16">
            Featured Projects
          </h2>
          <div className="space-y-16">
            {[1, 2, 3].map((i) => (
              <div key={i} className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <div className="aspect-video bg-card rounded-lg animate-pulse" />
                <div className="space-y-4">
                  <div className="h-8 bg-card rounded animate-pulse" />
                  <div className="h-24 bg-card rounded animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section id="projects" className="w-full px-4 lg:px-8 py-20 lg:py-24 bg-muted/30" data-testid="section-projects">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">Featured Projects</h2>
          <p className="text-muted-foreground" data-testid="text-projects-error">
            Failed to load projects. {error instanceof Error ? error.message : "Please try again later."}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="w-full px-4 lg:px-8 py-20 lg:py-24 bg-muted/30" data-testid="section-projects">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl lg:text-5xl font-bold text-center mb-16" data-testid="text-projects-heading">
          Featured Projects
        </h2>
        
        <div className="space-y-16">
          {projects?.map((project, index) => {
            const isEven = index % 2 === 0;
            
            return (
              <div
                key={project.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  !isEven ? "lg:flex-row-reverse" : ""
                }`}
                data-testid={`container-project-${index}`}
              >
                <div className={`${!isEven ? "lg:order-2" : ""}`}>
                  <div className="relative group overflow-visible rounded-lg aspect-video shadow-lg hover-elevate transition-shadow">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover rounded-lg"
                      data-testid={`img-project-${index}`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-lg" />
                  </div>
                </div>
                
                <div className={`space-y-4 ${!isEven ? "lg:order-1" : ""}`}>
                  <h3 className="text-xl lg:text-2xl font-semibold" data-testid={`text-project-title-${index}`}>
                    {project.title}
                  </h3>
                  
                  <p className="text-base lg:text-lg leading-relaxed text-muted-foreground" data-testid={`text-project-description-${index}`}>
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2" data-testid={`container-project-techs-${index}`}>
                    {project.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="font-mono text-xs"
                        data-testid={`badge-project-tech-${index}-${techIndex}`}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-4 pt-2">
                    {project.githubUrl && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2"
                        asChild
                        data-testid={`button-project-github-${index}`}
                      >
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4" />
                          View Code
                        </a>
                      </Button>
                    )}
                    {project.liveUrl && (
                      <Button
                        size="sm"
                        className="gap-2"
                        asChild
                        data-testid={`button-project-live-${index}`}
                      >
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
