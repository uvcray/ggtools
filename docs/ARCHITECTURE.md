# Technical Architecture

## Stack
- Next.js App Router, TypeScript strict, Tailwind CSS
- shadcn/ui primitives where useful, next-intl, Zod, Lucide
- Vitest and Playwright
- Vercel deployment target

Do not add Supabase until a real feature requires accounts, persistence or server data.

## Application structure

```
src/
  app/[locale]/
    layout.tsx
    page.tsx
    tools/page.tsx
    tools/[slug]/page.tsx
    categories/[category]/page.tsx
    about/page.tsx
    contact/page.tsx
    privacy/page.tsx
    terms/page.tsx
  components/
    layout/ navigation/ search/ tools/ theme/ ui/
  features/
    pdf/ images/ text/ calculators/ generators/ developer/
  config/
    tools.ts
    categories.ts
  i18n/
  lib/
    seo/ validation/ formatting/
  messages/
    en.json
    tr.json
  styles/
    globals.css
tests/
  unit/
  e2e/
```

## Tool registry

The registry is the source of truth for navigation, search, category pages and metadata. Keep executable logic inside feature modules.

```ts
type Locale = "en" | "tr";
type ToolCategory =
  | "pdf"
  | "images"
  | "text"
  | "calculators"
  | "generators"
  | "developer";

type LocalizedText = Record<Locale, string>;

type ToolDefinition = {
  id: string;
  category: ToolCategory;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  keywords: Record<Locale, string[]>;
  featured?: boolean;
};
```

Keep serializable metadata separate from React component references. Use an explicit renderer map or dynamic imports.

## Rendering and execution
- Prefer server components for static layout and localized SEO content.
- Use client components only for interactive tools.
- Dynamically import expensive PDF/image processing modules.
- Use Web Workers for CPU-heavy tasks when supported.
- Keep file bytes in browser memory; do not send them to application routes.
- Use Blob/object URLs for downloads and revoke URLs after use.

## Locale and routing
Use locale-prefixed routes: `/en` and `/tr`. Locale switching must navigate to the equivalent translated route. Set canonical and alternate links for equivalent pages.

## Theme
- Values: light, dark, system.
- Default to system preference.
- Persist explicit preference in localStorage.
- Use semantic CSS variables; avoid hard-coded colors in components.
- Verify contrast in both themes.

## File-processing security
- Validate file size and accepted formats before parsing.
- Handle encrypted/corrupt documents gracefully.
- Never execute uploaded content.
- No server upload by default.
- Clear references and object URLs on unmount.
- Publish maximum file/page limits and browser compatibility.

## Quality
- Unit test calculations and transformations.
- Component test upload, validation and result states.
- E2E smoke test all routes and representative workflows.
- Test keyboard navigation.
- CI runs lint, typecheck, tests and production build.

## Dependency policy
Add packages only when they materially reduce risk or complexity. Review licenses and maintenance activity before adoption.
