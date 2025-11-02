import { type Skill, type Project, type Experience } from "@shared/schema";

export interface IStorage {
  getSkills(): Promise<Skill[]>;
  getProjects(): Promise<Project[]>;
  getExperience(): Promise<Experience[]>;
}

export class MemStorage implements IStorage {
  private skills: Skill[];
  private projects: Project[];
  private experience: Experience[];

  constructor() {
    this.skills = [
      {
        id: "1",
        category: "Frontend Development",
        icon: "Layout",
        technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux"],
      },
      {
        id: "2",
        category: "Backend Development",
        icon: "Server",
        technologies: ["Node.js", "Nest.js", "Express", "GraphQL", "REST APIs"],
      },
      {
        id: "3",
        category: "Databases",
        icon: "Database",
        technologies: ["MongoDB", "PostgreSQL", "MySQL", "Redis", "DynamoDB"],
      },
      {
        id: "4",
        category: "Cloud & DevOps",
        icon: "Cloud",
        technologies: ["AWS Lambda", "S3", "EC2", "CloudFormation", "Docker"],
      },
      {
        id: "5",
        category: "Serverless Architecture",
        icon: "Cpu",
        technologies: ["AWS SAM", "API Gateway", "Step Functions", "EventBridge"],
      },
      {
        id: "6",
        category: "Tools & Practices",
        icon: "Code",
        technologies: ["Git", "CI/CD", "Jest", "Webpack", "Microservices"],
      },
    ];

    this.projects = [
      {
        id: "1",
        title: "E-Commerce Platform",
        description: "Full-stack e-commerce solution with real-time inventory management, payment integration, and admin dashboard. Built with Next.js for optimal SEO and performance, featuring server-side rendering and API routes.",
        image: "/attached_assets/generated_images/E-commerce_project_screenshot_71d7b38d.png",
        technologies: ["Next.js", "Node.js", "MongoDB", "Stripe", "AWS S3"],
        githubUrl: "https://github.com",
        liveUrl: "https://demo.example.com",
      },
      {
        id: "2",
        title: "Real-Time Chat Application",
        description: "Scalable messaging platform supporting WebSocket connections, group chats, file sharing, and end-to-end encryption. Implemented with NestJS microservices architecture and Redis for session management.",
        image: "/attached_assets/generated_images/Chat_app_project_screenshot_c97d4966.png",
        technologies: ["NestJS", "Socket.io", "PostgreSQL", "Redis", "AWS EC2"],
        githubUrl: "https://github.com",
        liveUrl: "https://demo.example.com",
      },
      {
        id: "3",
        title: "Task Management Dashboard",
        description: "Collaborative project management tool with drag-and-drop interface, real-time updates, and team collaboration features. Utilizes React Query for efficient state management and optimistic updates.",
        image: "/attached_assets/generated_images/Task_manager_project_screenshot_a23ad070.png",
        technologies: ["React", "Express", "PostgreSQL", "TanStack Query", "Docker"],
        githubUrl: "https://github.com",
      },
      {
        id: "4",
        title: "Analytics Dashboard",
        description: "Business intelligence platform with interactive data visualizations, custom reporting, and automated insights. Built serverless with AWS Lambda for cost-effective scaling and optimal performance.",
        image: "/attached_assets/generated_images/Analytics_dashboard_screenshot_8fb9a9c5.png",
        technologies: ["React", "AWS Lambda", "DynamoDB", "Recharts", "API Gateway"],
        liveUrl: "https://demo.example.com",
      },
      {
        id: "5",
        title: "Food Delivery App",
        description: "Mobile-first food ordering platform with real-time order tracking, restaurant management system, and driver dispatch. Implements GraphQL for efficient data fetching and optimized mobile performance.",
        image: "/attached_assets/generated_images/Food_delivery_app_screenshot_45885c7c.png",
        technologies: ["React Native", "GraphQL", "MongoDB", "Node.js", "Google Maps API"],
        githubUrl: "https://github.com",
        liveUrl: "https://demo.example.com",
      },
    ];

    this.experience = [
      {
        id: "1",
        company: "Tech Solutions Inc.",
        role: "Senior Full Stack Developer",
        period: "2022 - Present",
        achievements: [
          "Led development of microservices architecture reducing system latency by 40%",
          "Implemented AWS serverless solutions cutting infrastructure costs by 60%",
          "Mentored team of 5 junior developers and established code review practices",
          "Migrated legacy monolith to Next.js improving SEO performance by 85%",
        ],
        technologies: ["Next.js", "NestJS", "AWS", "PostgreSQL", "Docker"],
      },
      {
        id: "2",
        company: "Digital Innovations Co.",
        role: "Full Stack Developer",
        period: "2020 - 2022",
        achievements: [
          "Built real-time analytics dashboard processing 1M+ events daily",
          "Developed RESTful APIs serving 100k+ daily active users",
          "Optimized database queries reducing response times by 70%",
          "Implemented comprehensive testing strategy achieving 90% code coverage",
        ],
        technologies: ["React", "Node.js", "MongoDB", "Redis", "AWS Lambda"],
      },
      {
        id: "3",
        company: "StartUp Ventures",
        role: "Software Engineer",
        period: "2018 - 2020",
        achievements: [
          "Developed MVP for SaaS platform acquired by major tech company",
          "Implemented payment processing system handling $2M+ in transactions",
          "Built automated deployment pipeline reducing release time by 80%",
          "Designed and documented API architecture for third-party integrations",
        ],
        technologies: ["MERN Stack", "TypeScript", "Stripe", "CI/CD", "Docker"],
      },
    ];
  }

  async getSkills(): Promise<Skill[]> {
    return this.skills;
  }

  async getProjects(): Promise<Project[]> {
    return this.projects;
  }

  async getExperience(): Promise<Experience[]> {
    return this.experience;
  }
}

export const storage = new MemStorage();
