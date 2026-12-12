# Technical Architecture

## Current stack

- Next.js App Router and React
- TypeScript strict mode
- Tailwind CSS
- next-intl locale routing
- next-themes for theme persistence
- pdf-lib and PDF.js for PDF operations
- Canvas APIs for image operations
- JSZip for ZIP input/output
- ExcelJS Community, docx and Mammoth for document conversions
- Lucide icons
- Vercel deployment target

Supabase and server-side file processing are intentionally deferred. Do not add an account or backend dependency until a concrete product requirement justifies it.

## Current repository structure

```
src/
  app/
    [locale]/
      page.tsx
      tools/
      calculators/
      images/
      pdf/
      generators/
      developer/
      about/
      privacy/
      terms/
    sitemap.ts
    robots.ts
  components/
    *-workspace.tsx
    site-header.tsx
    site-footer.tsx
    tool-search.tsx
    theme-provider.tsx
  config/
    categories.ts
    text-tools.ts
    calculator-tools.ts
    image-tools.ts
    pdf-tools.ts
    generator-tools.ts
    developer-tools.ts
  i18n/
    routing.ts
    request.ts
    navigation.ts
  lib/
    seo.ts
  messages/
    en.json
    tr.json
    es.json
    ar.json
    ru.json
    fr.json
  types/
```

The current implementation groups multiple tools into category workspaces. This is acceptable for the MVP, but should gradually move toward feature-based modules as each tool is refactored.

## Tool inventory

The six files in `src/config/*-tools.ts` define tool slugs, localized titles and descriptions. The category counts in `src/config/categories.ts` must match those registries. Avoid duplicating tool counts in UI copy; derive totals from the registries where practical.

Current inventory: 48 tools across PDF & Documents (11), Images (8), Text (10), Calculators (11), Generators (3) and Developer (5).

## Rendering and execution

- Prefer Server Components for static content, metadata and localized guidance.
- Use Client Components only for interactive workspaces.
- Dynamically import large processing libraries only when the corresponding tool runs.
- Move CPU-heavy work to Web Workers where practical.
- Keep file bytes in browser memory; do not upload files to application routes by default.
- Validate file size, format and content before processing.
- Revoke Blob URLs and release object references when no longer needed.
- Handle cancellation, malformed files and browser capability gaps explicitly.

## Localization and routing

Supported locale routes are en, tr, es, ar, ru and fr. Tool-level copy is currently complete only in English and Turkish. Until each localized page is genuinely translated, keep incomplete tool pages noindex and exclude them from hreflang and sitemap entries.

The root HTML element must carry the active locale in `lang`; Arabic uses RTL direction. Locale switching should preserve equivalent routes only when the target page exists.

## SEO

- Use a single canonical production origin.
- Generate page-specific titles, descriptions, canonical and hreflang values.
- Do not advertise a locale as an alternate when its content is not translated.
- Include only indexable URLs in the sitemap.
- Use meaningful last-modified values rather than regenerating timestamps on every sitemap request.
- Add structured data only when it accurately represents visible page content.

## Privacy and file security

- Do not transmit local file contents, passwords, private text or raw JSON to analytics or logs.
- Validate extension, MIME type, file signature, size and relevant page/pixel limits.
- Treat all uploaded files as untrusted input.
- Never execute uploaded content.
- Handle encrypted, corrupt and unsupported files with clear errors.
- Keep privacy disclosures aligned with actual implementation and hosting infrastructure.

## Quality gates

Before a commit is considered release-ready:

1. `npm run typecheck` passes.
2. `npm run lint` passes.
3. Automated unit tests cover core transformations and calculations.
4. Production build passes.
5. Representative browser workflows are manually verified before release.
6. Mobile, keyboard and accessibility checks are completed for changed UI.

CI should run deterministic dependency installation from a committed lockfile. Until a lockfile is committed, dependency resolution is not fully reproducible.

## Dependency policy

Review security advisories, maintenance, bundle impact and license before adding dependencies. Do not apply breaking dependency upgrades automatically. Investigate each npm audit finding and upgrade the narrowest affected dependency chain.
