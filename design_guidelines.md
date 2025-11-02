# Portfolio Website Design Guidelines

## Design Approach: Reference-Based (Portfolio Category)

Drawing inspiration from modern developer portfolios (Linear careers, Vercel showcase, Stripe Atlas) with emphasis on clean professionalism, strategic gradient usage, and purposeful animation.

**Core Principles:**
- Tech-forward aesthetics with gradient accents
- Content hierarchy through spacing and typography
- Subtle animations that enhance, not distract
- Professional credibility over flashy effects

---

## Typography System

**Font Stack:**
- Primary: Inter or DM Sans (Google Fonts CDN)
- Monospace: JetBrains Mono for code snippets/tech labels

**Hierarchy:**
- Hero Headline: text-5xl lg:text-7xl, font-bold, tracking-tight
- Section Headers: text-3xl lg:text-5xl, font-bold
- Subsection Titles: text-xl lg:text-2xl, font-semibold
- Body Text: text-base lg:text-lg, leading-relaxed
- Labels/Tags: text-sm, font-medium, uppercase tracking-wide

---

## Layout System

**Spacing Primitives:** Tailwind units of 4, 8, 12, 16, 20, 24 (p-4, gap-8, my-12, py-16, py-20, py-24)

**Container Strategy:**
- Outer wrapper: w-full with px-4 lg:px-8
- Inner content: max-w-7xl mx-auto for most sections
- Text content: max-w-4xl for readability

**Viewport Management:**
- Hero: 85vh minimum, not forced 100vh
- Content sections: Natural height with py-20 lg:py-24
- Mobile spacing: py-12 to py-16

---

## Section-by-Section Layout

### 1. Hero Section
**Structure:** Full-width gradient background with large professional headshot or coding environment image
- Layout: Centered content with max-w-4xl
- Content Stack: Name/title → 2-line elevator pitch → Tech stack tags → CTA buttons
- CTA Group: Primary "View Projects" + Secondary "Download Resume" (buttons with backdrop-blur-md when over image)
- Visual: Large circular or rounded headshot (w-48 h-48 lg:w-64 lg:h-64) or wide coding setup image
- Spacing: py-24 lg:py-32

### 2. Skills Showcase
**Structure:** 3-column grid on desktop, 2-column tablet, 1-column mobile
- Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Cards: Rounded (rounded-xl), padding p-8, with gradient borders
- Each Card: Icon (from Heroicons) + Title + Tech list
- Categories: "Frontend" (React, Next.js), "Backend" (Node, Nest.js, Express), "Cloud/DB" (AWS, SQL, NoSQL)
- Card Count: 6 total (2 rows on desktop)
- Spacing: py-20 lg:py-24

### 3. Featured Projects
**Structure:** Alternating 2-column layouts (image left/right alternates per project)
- Project Count: 4-5 projects minimum
- Layout Pattern: grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12
- Left Side: Project screenshot/mockup image (aspect-video, rounded-lg)
- Right Side: Project title + description + tech stack tags grid + GitHub/Live demo links
- Tech Tags: Inline flex-wrap gap-2, small pills
- Spacing: py-20 lg:py-24, space-y-16 between projects

### 4. Experience Timeline
**Structure:** Vertical timeline with 3-4 positions
- Desktop: 2-column (timeline on left, content on right)
- Mobile: Single column stacked
- Timeline Visual: Gradient line connector with circular nodes
- Each Entry: Company/Role title + Date range + 3-4 bullet achievements + Tech stack used
- Spacing: py-20 lg:py-24

### 5. Contact Section
**Structure:** Centered content with gradient background treatment
- Layout: max-w-2xl mx-auto text-center
- Content: Heading + Subtext + Multi-column link grid
- Links Grid: 2-column (md:grid-cols-2) containing GitHub, LinkedIn, Email, Resume download
- Each Link: Icon + Label in card format with hover effect
- Spacing: py-24 lg:py-32

### 6. Footer
**Structure:** Full-width with max-w-7xl container
- Layout: 2-column split (left: copyright + quick nav, right: social links)
- Content: "© 2024 Your Name" + "Built with Next.js, Tailwind, TypeScript"
- Spacing: py-12

---

## Component Library

**Gradient Accent Cards:**
- Border gradient via border border-transparent bg-gradient-to-r
- Content background with slight transparency
- Padding: p-6 lg:p-8
- Rounded: rounded-xl

**Tech Stack Pills/Tags:**
- Small rounded badges: px-3 py-1, rounded-full
- Font: text-xs font-medium
- Display: inline-flex items-center gap-1

**Buttons:**
- Primary: px-6 py-3, rounded-lg, font-semibold
- Secondary: Similar sizing with border variant
- Icon support: Leading/trailing icons from Heroicons

**Project Cards (Alternative Layout):**
- If using card grid instead of alternating: 2-column grid
- Each card: Vertical stack with image top, content bottom
- Hover: Subtle lift effect (hover:-translate-y-1)

**Timeline Components:**
- Connector line: h-full w-0.5 gradient background
- Node circles: w-4 h-4 rounded-full positioned absolutely
- Content cards: Standard gradient accent card treatment

---

## Animation Strategy

**Hero Animations:**
- Fade in + slide up for name/title (delay-75)
- Fade in for description (delay-150)
- Fade in for CTA buttons (delay-300)
- Stagger duration: 150ms between elements

**Scroll Animations:**
- Projects: Fade in as they enter viewport (intersection observer)
- Timeline entries: Slide in from left (timeline) and right (content) on scroll
- Skills cards: Subtle stagger fade-in (50ms delay per card)

**Hover Effects:**
- Skill cards: Scale slightly (hover:scale-105) + shadow increase
- Project cards: Shadow deepens, subtle lift
- Buttons: Standard button hover states
- Links: Underline animation

**Gradient Animation:**
- Hero background: Slow 8-10s gradient position shift
- Section dividers: Subtle animated gradient borders

---

## Images

**Required Images:**
1. **Hero Image:** Large professional headshot or workspace setup (1200x800px minimum)
   - Placement: Hero section background or prominent circle/rounded position
   - Treatment: Subtle overlay for text readability

2. **Project Screenshots:** 4-5 project mockups/screenshots (1280x720px)
   - Placement: Featured Projects section
   - Treatment: Rounded corners, subtle shadow

3. **Icons:** Use Heroicons for all UI icons (skills, social, navigation)

**Image Style Consistency:**
- Modern, clean screenshots with consistent aspect ratios
- Professional headshot with neutral/blurred background
- All images should have rounded corners (rounded-lg to rounded-xl)

---

## Accessibility

- All interactive elements have focus states with visible outlines
- Gradient backgrounds maintain sufficient contrast for text
- Form inputs (if contact form added) use consistent styling with labels
- Skip navigation link for keyboard users
- Semantic HTML throughout (header, main, section, footer)