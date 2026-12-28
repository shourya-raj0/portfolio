# Shourya Rajput — AI Engineer Portfolio

Personal portfolio website for **Shourya Rajput**, showcasing work in **Generative AI**, **Agentic Systems**, **RAG pipelines**, **Computer Vision**, and **Backend Engineering**.

Designed with a minimalist black-and-crimson aesthetic and built around a persistent, scroll-driven procedural **3D blooming lotus floating over real-time dark reflective water**.

---

## Highlights

- **Procedural 3D Lotus Sculpture** — Dense Golden-Angle Fibonacci spiral lotus (`Three.js` + `React Three Fiber`) with custom GLSL velvet, subsurface scattering, analytical crevice AO, infinite-resolution veining, dewdrop highlights, and inward-curving golden-amber stamens.
- **Real-Time Dark Reflective Water** — Custom GLSL pond shader with multi-octave animated waves, concentric circular ripples around the flower, Fresnel reflections, and a real mirrored reflection beneath the lotus (smoothly fading away as the camera enters the bloom).
- **Continuous Rotation & Scroll Transition** — Uninterrupted clockwise rotation independent of scrolling, paired with a smooth `GSAP ScrollTrigger` journey from outside the lotus into the content sections.
- **Interactive Case Studies** — Project cards featuring inline system-flow diagrams and keyboard-accessible case study modals (`Escape` to close).
- **Performance & Accessibility** — Single-draw-call merged petal geometry, instanced stamens, adaptive mobile GPU quality, non-WebGL fallback visual, reduced-motion support, and accessible contrast.

---

## Featured Projects

| Project | Domain | Core Stack |
| --- | --- | --- |
| **AI Career Intelligence Platform** | Generative AI / Agentic Systems | Python, FastAPI, LangGraph, Gemini / OpenRouter, PostgreSQL / SQLite, Tavily, Streamlit |
| **APPROVEX AI** | RAG / Regulatory Intelligence | Python, FastAPI, RAG, LangGraph, Qdrant, Gemini |
| **MedGuard** | Computer Vision / Machine Learning | Python, EfficientNet-B0, EasyOCR, SQLite |

---

## Tech Stack

- **Framework:** Next.js 16 (App Router) · React 19 · TypeScript
- **Styling:** Tailwind CSS 4 · `Space Grotesk` · `Inter` · `JetBrains Mono`
- **3D & Motion:** Three.js · React Three Fiber · Drei · GSAP ScrollTrigger · Custom GLSL
- **Icons:** Lucide React & custom SVG brand icons

---

## Project Structure

```text
src/
├── app/                  # App Router layout, global styles, metadata, favicon
├── components/
│   ├── scene/            # Lotus geometry, GLSL petal shader, dark water shader, lighting, camera rig
│   ├── sections/         # Hero, Projects, Engineering, TechStack, About, Experience, Contact
│   └── ui/               # Navbar, ProjectCard, ProjectModal, ArchitecturePreview, icons
├── hooks/                # Scroll progress & responsive media hooks
└── lib/                  # Typed profile, projects, animation helpers, shared scroll state
public/
└── resume-shourya-rajput.pdf
```

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

```bash
npm run dev     # Start development server
npm run build   # Build production bundle
npm run start   # Serve production build
npm run lint    # Run ESLint
```

---

## Customization

Before deploying, replace the placeholder fields in:

- `src/lib/profile.ts` — email address, GitHub/LinkedIn URLs, university details, and timeline entries.
- `src/lib/projects.ts` — repository URLs and optional live demo links.
- `public/resume-shourya-rajput.pdf` — replace the template PDF with your final resume.

---

## Deployment

Ready to deploy on [Vercel](https://vercel.com/) or any hosting platform supporting Next.js (`npm run build && npm run start`).
