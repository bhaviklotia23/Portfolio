import { z } from "zod";

export const skillSchema = z.object({
  id: z.string(),
  category: z.string(),
  icon: z.string(),
  technologies: z.array(z.string()),
});

export const projectSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  image: z.string(),
  technologies: z.array(z.string()),
  githubUrl: z.string().optional(),
  liveUrl: z.string().optional(),
});

export const experienceSchema = z.object({
  id: z.string(),
  company: z.string(),
  role: z.string(),
  period: z.string(),
  achievements: z.array(z.string()),
  technologies: z.array(z.string()),
});

export const portfolioDataSchema = z.object({
  skills: z.array(skillSchema),
  projects: z.array(projectSchema),
  experience: z.array(experienceSchema),
});

export type Skill = z.infer<typeof skillSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type PortfolioData = z.infer<typeof portfolioDataSchema>;
