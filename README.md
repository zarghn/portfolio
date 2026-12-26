# Zahra Qorbany — Four Worlds, One Mind

Interactive 3D portfolio built around a custom Blender character rig and four live creative worlds: **Programming**, **Marketing**, **Graphic & UI/UX**, and **Video & 3D**.

## Stack

**Core**
- Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4

**Creative & 3D**
- Three.js (WebGL2, custom studio PMREM lighting, gaze & lid rig)
- GSAP + Motion (scroll choreography & GPU opacity dissolve intro)
- Blender (`.glb` protagonist asset in `public/models/zahra-head.glb`)
- Rive (`@rive-app/react-canvas` micro-interaction slot)

**Engineering & QA**
- Vite + Vitest (unit tests for choreography & world registry)
- Playwright (desktop & mobile E2E checks)
- Lighthouse CI & GitHub Actions workflow (`.github/workflows/ci.yml`)

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality Checks

```bash
npm run typecheck
npm test
npm run build
npm run test:e2e
```

## Project Structure

```text
├── .github/workflows/ci.yml   # Typecheck, Vitest, Build, Playwright & Lighthouse CI
├── docs/blender-pipeline.md   # Blender rig & WebGL optimization notes
├── public/
│   ├── experience.html        # Self-contained WebGL + GSAP interactive stage
│   └── models/zahra-head.glb  # Exported Blender protagonist model
├── src/
│   ├── app/                   # Next.js App Router entry & metadata
│   ├── components/            # PortfolioStage (Motion) & RiveBadge
│   ├── hooks/                 # useScrollChoreography
│   └── lib/                   # Typed worlds registry, scene config & easing math
└── tests/
    ├── unit/                  # Vitest specs
    └── e2e/                   # Playwright desktop + mobile specs
```
