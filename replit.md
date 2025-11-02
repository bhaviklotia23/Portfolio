# Portfolio Website

## Overview

This is a modern portfolio website built for showcasing a full-stack developer's skills, projects, and professional experience. The application follows a contemporary design approach inspired by developer portfolios like Linear, Vercel, and Stripe Atlas, emphasizing clean professionalism with strategic gradient usage and purposeful animations.

The portfolio is a full-stack web application featuring a React-based frontend with TypeScript and Tailwind CSS, an Express.js backend, and follows a component-driven architecture using shadcn/ui design system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Core Framework**: React 18+ with TypeScript, using Vite as the build tool and development server.

**UI Component System**: The application uses shadcn/ui ("new-york" style variant), a comprehensive component library built on Radix UI primitives. Components are stored in `client/src/components/ui/` and provide accessible, customizable building blocks including buttons, cards, dialogs, forms, and data visualization components.

**Styling Approach**: Tailwind CSS with custom design tokens defined in CSS variables. The design system supports light/dark themes through CSS class-based theme switching. Custom color palettes, spacing primitives, and typography scales are configured in `tailwind.config.ts`.

**State Management**: 
- TanStack Query (React Query) for server state management, with infinite stale time and disabled refetching configured
- React Context API for theme management (light/dark mode toggle)
- No global state management library; components use local state and prop drilling

**Routing**: wouter, a lightweight client-side router. Currently implements a simple single-page application with a home route and 404 fallback.

**Page Structure**: The home page is composed of distinct sections:
- Hero section with gradient background and professional imagery
- Skills section displaying technical expertise categorized by domain
- Projects section showcasing portfolio work with images and technology tags
- Experience section with timeline-based work history
- Contact section with social links and communication channels
- Footer with copyright and social media links

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript.

**API Design**: RESTful API endpoints serving JSON responses:
- `GET /api/skills` - Returns skills data
- `GET /api/projects` - Returns project portfolio
- `GET /api/experience` - Returns work experience

**Data Storage Strategy**: Currently using in-memory storage (`MemStorage` class) with hardcoded seed data. The storage interface (`IStorage`) is designed to be implementation-agnostic, allowing future migration to database persistence without changing API contracts.

**Development Setup**: Custom Vite middleware integration in development mode for hot module replacement. The Express server delegates non-API routes to Vite's development server, enabling seamless full-stack development experience.

**Request Logging**: Custom middleware logs API requests with method, path, status code, duration, and response preview for debugging purposes.

### Data Schema and Validation

**Schema Definition**: Zod schemas defined in `shared/schema.ts` provide runtime type validation and TypeScript type inference:
- `skillSchema`: Categorized technical skills with icon identifiers
- `projectSchema`: Project metadata including title, description, images, technologies, and links
- `experienceSchema`: Work history with company, role, period, achievements, and technologies

**Type Safety**: Shared types between frontend and backend ensure consistency. The `@shared` path alias allows both client and server code to import the same schema definitions.

### External Dependencies

**UI Component Primitives**: Radix UI provides unstyled, accessible component primitives (dialogs, dropdowns, tooltips, etc.) that serve as the foundation for the shadcn/ui components.

**Icon Libraries**: 
- lucide-react for general UI icons
- react-icons (specifically Simple Icons) for brand/technology logos

**Utility Libraries**:
- class-variance-authority (CVA) for variant-based component styling
- clsx and tailwind-merge for conditional className composition
- date-fns for date formatting and manipulation

**Development Tools**:
- Replit-specific plugins for runtime error overlay, cartographer, and dev banner (only in development)
- tsx for TypeScript execution in development
- esbuild for production server bundling

**Database Configuration**: Drizzle ORM is configured with PostgreSQL dialect pointing to `@neondatabase/serverless`. The configuration exists (`drizzle.config.ts`) but the application is not currently using database persistence - this represents planned future functionality rather than active implementation.

**Form Management**: React Hook Form with Zod resolver integration for type-safe form validation (infrastructure present via dependencies, not currently utilized in displayed code).

**Asset Management**: Static assets stored in `attached_assets/` directory, accessible via `@assets` path alias. Currently includes generated hero section imagery.

### Design System Principles

**Typography**: Uses DM Sans as primary font with specific hierarchy (5xl-7xl for hero headlines, 3xl-5xl for section headers, base-lg for body text). Monospace text uses Fira Code/Geist Mono for code snippets.

**Layout System**: Container-based layout with `max-w-7xl` for content sections, `max-w-4xl` for text-heavy content, and responsive padding (`px-4 lg:px-8`). Vertical spacing uses `py-20 lg:py-24` for sections with natural content height (not forced 100vh except hero at 85vh minimum).

**Color System**: HSL-based color tokens with separate values for light/dark modes, supporting gradients, elevation states, and semantic color variants (primary, secondary, destructive, muted, accent). Border colors and shadows adapt to theme context.

**Animation Philosophy**: Subtle animations that enhance rather than distract - gradient background shifts, fade-in effects with staggered delays, and hover elevation states using custom CSS classes (`hover-elevate`, `active-elevate-2`).