# ODflow — Landing Page

Marketing site for ODflow, a B2G platform that surfaces public transit coverage gaps for municipalities and transit authorities.

Built with Vite, React, TypeScript and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

| Script            | Description                         |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Dev server at http://localhost:5173 |
| `npm run build`   | Typecheck and build to `dist/`      |
| `npm run preview` | Serve the production build locally  |

## Project structure

```
src/
├── content/           Copy and data for the page (edit text here, not in components)
│   ├── home.ts        Hero, problem, solution, early access, trust
│   └── site.ts        Site metadata, nav, footer links
├── types/content.ts   Types shared by content and components
├── components/
│   ├── layout/        Header, Footer, SiteLayout, Logo
│   ├── sections/      One file per page section
│   └── ui/            Container, Section, ButtonLink, TextField
├── pages/Home.tsx     Composes the sections
└── styles/globals.css Design tokens as CSS variables
```

### Content

All page copy lives in `src/content/`. Sections read from it, so changing text, coverage-zone
figures, or callout stats does not require touching a component.

### Design tokens

Colors, fonts and radii are defined once as CSS variables in `src/styles/globals.css` and mapped to
Tailwind names in `tailwind.config.ts` — use `bg-background`, `text-primary`, `bg-light-card` and so
on rather than hardcoded values. The `light-*` scale covers the two light sections (Problem and
Early Access); everything else uses the dark scale.

## Early access form

`src/components/sections/EarlyAccess.tsx` is a controlled form that accepts an optional `onSubmit`
prop. Wire up the backend by passing a handler:

```tsx
<EarlyAccess onSubmit={async (values) => { await api.requestAccess(values); }} />
```

Without a handler it validates input and shows the success state, but sends nothing.
