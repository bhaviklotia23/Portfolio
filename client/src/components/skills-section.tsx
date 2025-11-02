import { useQuery } from "@tanstack/react-query";
import { Code, Server, Cloud, Database, Layout, Cpu } from "lucide-react";
import type { Skill } from "@shared/schema";

const iconMap: Record<string, typeof Code> = {
  Code,
  Server,
  Cloud,
  Database,
  Layout,
  Cpu,
};

export function SkillsSection() {
  const { data: skills, isLoading, isError, error } = useQuery<Skill[]>({
    queryKey: ["/api/skills"],
  });

  if (isLoading) {
    return (
      <section className="w-full px-4 lg:px-8 py-20 lg:py-24" data-testid="section-skills">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl lg:text-5xl font-bold text-center mb-12">
            Skills & Expertise
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-64 bg-card rounded-xl animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="w-full px-4 lg:px-8 py-20 lg:py-24" data-testid="section-skills">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">Skills & Expertise</h2>
          <p className="text-muted-foreground" data-testid="text-skills-error">
            Failed to load skills. {error instanceof Error ? error.message : "Please try again later."}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full px-4 lg:px-8 py-20 lg:py-24" data-testid="section-skills">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl lg:text-5xl font-bold text-center mb-12" data-testid="text-skills-heading">
          Skills & Expertise
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills?.map((skill, index) => {
            const Icon = iconMap[skill.icon] || Code;
            return (
              <div
                key={skill.id}
                className="group relative p-8 rounded-xl bg-gradient-to-br from-card to-card/50 border border-border hover-elevate hover:shadow-lg transition-shadow duration-300"
                style={{ animationDelay: `${index * 50}ms` }}
                data-testid={`card-skill-${index}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative z-10">
                  <div className="w-12 h-12 mb-4 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" data-testid={`icon-skill-${index}`} />
                  </div>
                  
                  <h3 className="text-xl lg:text-2xl font-semibold mb-4" data-testid={`text-skill-category-${index}`}>
                    {skill.category}
                  </h3>
                  
                  <div className="flex flex-wrap gap-2">
                    {skill.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 rounded-full bg-muted text-xs font-medium font-mono"
                        data-testid={`badge-skill-tech-${index}-${techIndex}`}
                      >
                        {tech}
                      </span>
                    ))}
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
