# Suraj Sharma — Interactive Developer Portfolio

An interactive, 3D-enhanced personal developer portfolio for **Suraj Sharma** (Full Stack / MEAN Stack Developer with 8.5+ years of production experience), built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, **Three.js (WebGL)**, **GSAP ScrollTrigger**, and **Lenis**.

## Key Features

- **Interactive 3D Hero Stage**: Custom Three.js WebGL geometric core + particle field with mouse-driven parallax, automatic visibility pausing, and a lightweight CSS fallback for reduced-motion or non-WebGL devices.
- **Cinematic Scroll Choreography**: Lenis smooth scrolling synchronized with GSAP ScrollTrigger section reveals, pinned/sticky timeline storytelling, and scroll progress indicators.
- **Editorial Project Showcase**: Alternating flagship project bands with browser-framed live previews and an interactive hover-preview archive across 27+ production apps (MEAN/CRM, E-Commerce, Business, and Editorial/Blog).
- **Technical Architecture Constellation**: Interactive technology ecosystem showcasing MEAN Stack, Node.js, TypeScript, Shopify (Liquid + Remix), WordPress, and AI Agent automation without generic skill bars.
- **Responsive & Accessible**: Dedicated mobile simplification, `prefers-reduced-motion` support, keyboard navigation, and WCAG-compliant contrast.

## Local Development

### Prerequisites

- Node.js 20+
- npm 10+

### Setup & Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Production Build

```bash
npm run build
npm run start
```

## Updating Content

All portfolio content is stored in modular TypeScript files under `data/`:

- `data/personal.ts` — Name, headline, bio summary, stats, phone, LinkedIn, and GitHub links.
- `data/projects.ts` — All featured and archived portfolio projects (`title`, `url`, `category`, `tags`, `featured`).
- `data/skills.ts` — Technology categories and expertise items.
- `data/experience.ts` — Career timeline entries and highlights.
- `data/services.ts` — Service offerings and deliverables.
- `data/education.ts` — Education history and awards.
