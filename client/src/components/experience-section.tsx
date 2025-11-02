import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import type { Experience } from "@shared/schema";

export function ExperienceSection() {
  const { data: experiences, isLoading, isError, error } = useQuery<Experience[]>({
    queryKey: ["/api/experience"],
  });

  if (isLoading) {
    return (
      <section className="w-full px-4 lg:px-8 py-20 lg:py-24" data-testid="section-experience">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl lg:text-5xl font-bold text-center mb-16">
            Experience
          </h2>
          <div className="space-y-12">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-8">
                <div className="w-0.5 bg-border" />
                <div className="flex-1 h-48 bg-card rounded-xl animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="w-full px-4 lg:px-8 py-20 lg:py-24" data-testid="section-experience">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">Experience</h2>
          <p className="text-muted-foreground" data-testid="text-experience-error">
            Failed to load experience. {error instanceof Error ? error.message : "Please try again later."}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full px-4 lg:px-8 py-20 lg:py-24" data-testid="section-experience">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl lg:text-5xl font-bold text-center mb-16" data-testid="text-experience-heading">
          Experience
        </h2>
        
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary hidden lg:block" />
          
          <div className="space-y-12">
            {experiences?.map((exp, index) => (
              <div
                key={exp.id}
                className="relative pl-0 lg:pl-12"
                data-testid={`container-experience-${index}`}
              >
                <div className="absolute left-0 top-6 w-4 h-4 rounded-full bg-primary border-4 border-background hidden lg:block -translate-x-[7px]" />
                
                <div className="p-6 lg:p-8 rounded-xl bg-gradient-to-br from-card to-card/50 border border-border hover:shadow-lg transition-all">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl lg:text-2xl font-semibold" data-testid={`text-experience-role-${index}`}>
                        {exp.role}
                      </h3>
                      <p className="text-base lg:text-lg text-muted-foreground" data-testid={`text-experience-company-${index}`}>
                        {exp.company}
                      </p>
                    </div>
                    <span className="text-sm font-medium text-muted-foreground" data-testid={`text-experience-period-${index}`}>
                      {exp.period}
                    </span>
                  </div>
                  
                  <ul className="space-y-2 mb-4" data-testid={`list-experience-achievements-${index}`}>
                    {exp.achievements.map((achievement, achIndex) => (
                      <li
                        key={achIndex}
                        className="text-base leading-relaxed text-muted-foreground flex gap-2"
                        data-testid={`text-experience-achievement-${index}-${achIndex}`}
                      >
                        <span className="text-primary mt-1">•</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex flex-wrap gap-2" data-testid={`container-experience-techs-${index}`}>
                    {exp.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="font-mono text-xs"
                        data-testid={`badge-experience-tech-${index}-${techIndex}`}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
