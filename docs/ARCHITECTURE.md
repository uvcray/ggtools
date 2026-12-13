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
- Vercel static hosting target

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
    developer-tools.ts
  i18n/
    routing.ts
    request.ts
    navigation.ts
  lib/
    file-validation.ts
    seo.ts
  messages/
    en.json
    tr.json
    ru.json
  types/
```

The current implementation groups multiple tools into category workspaces. This is acceptable for the MVP, but should gradually move toward feature-based modules as each tool is refactored.

## Tool inventory

The five category registries in `src/config/*-tools.ts` define tool slugs, localized titles and descriptions. QR, password and UUID generators are part of the developer-tools registry. Category counts are derived from those registries in `src/config/categories.ts`.

Current inventory: **40 tools** across PDF & Documents (11), Images (7), Text (3) and Developer Tools (8), plus Calculators (11).

## Rendering and execution

- Prefer Server Components for static content, metadata and localized guidance.
- Use Client Components only for interactive workspaces.
- Dynamically import large processing libraries only when the corresponding tool runs.
- Move CPU-heavy work to Web Workers where practical.
- Keep file bytes in browser memory; do not upload files to application routes by default.
- Apply shared file, PDF page, image pixel and ZIP expansion limits before expensive processing.
- Revoke Blob URLs and release object references when no longer needed.
- Handle cancellation, malformed files and browser capability gaps explicitly.

## Localization and routing

Supported locale routes are en, tr and ru. Every active page, tool title, description and workspace interface must use the selected locale. Spanish routes and message resources have been removed.

The root HTML element must carry the active locale in `lang`. Locale switching should preserve equivalent routes only when the target page exists.

## SEO

- Use a single canonical production origin.
- Generate page-specific titles, descriptions, canonical and hreflang values.
- Do not advertise a locale as an alternate when its content is not translated.
- Include only indexable URLs in the sitemap.
- Use meaningful last-modified values rather than regenerating timestamps on every sitemap request.
- Add structured data only when it accurately represents visible page content.

## Privacy and file security

- Do not transmit local file contents, passwords, private text or raw JSON to analytics or logs.
- Treat all uploaded files and archive entries as untrusted input.
- Validate size, format, PDF signature, page count, image pixel dimensions and ZIP expansion metadata before processing where supported.
- Do not trust file extensions or MIME types as proof of content.
- Never execute uploaded content.
- Handle encrypted, corrupt and unsupported files with clear errors.
- Keep privacy disclosures aligned with actual implementation and hosting infrastructure.
- Vercel response headers include a baseline Content Security Policy, HSTS, clickjacking protection, MIME sniffing protection and a restrictive permissions policy. CSP allowances must be reviewed when new third-party scripts or assets are introduced.

## Quality gates

Before a commit is considered release-ready:

1. `npm run test` passes.
2. `npm run typecheck` passes.
3. `npm run lint` passes.
4. Dependency audit passes at the configured severity.
5. Production build passes.
6. Representative browser workflows are manually verified before release.
7. Mobile, keyboard and accessibility checks are completed for changed UI.\n8. Use `docs/QA_CHECKLIST.md` to record real-file browser verification; do not treat CI as a substitute.

CI uses Node.js 22, a committed npm lockfile and `npm ci` for deterministic dependency installation.

## Dependency policy

Review security advisories, maintenance, bundle impact and license before adding dependencies. Do not apply breaking dependency upgrades automatically. Investigate each npm audit finding and upgrade the narrowest affected dependency chain.
