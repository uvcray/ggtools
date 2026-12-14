# Technical Architecture

## Current stack

- Next.js App Router and React
- TypeScript strict mode
- Tailwind CSS
- next-intl locale routing (English and Turkish)
- next-themes for theme persistence
- pdf-lib and PDF.js for PDF operations
- Canvas APIs for image operations
- heic-to for on-demand browser-side HEIC/HEIF decoding (LGPL-3.0; see `THIRD_PARTY_NOTICES.md`)
- JSZip for ZIP input/output
- Web Crypto API for cryptographic hashing
- Lucide icons
- Vercel static hosting target

Supabase and server-side file processing are intentionally deferred. Do not add an account or backend dependency until a concrete product requirement justifies it.

## Repository structure

```
src/
  app/[locale]/
    tools/
    calculators/
    images/
    pdf/
    developer/
    about/
    privacy/
    terms/
  components/
    *-workspace.tsx
    site-header.tsx
    site-footer.tsx
    tool-search.tsx
    tool-directory.tsx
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
```

## Tool inventory

The five registries in `src/config/*-tools.ts` define tool slugs, localized titles and descriptions. Counts are derived from those registries.

Target inventory: **41 tools** across PDF & Documents (9), Images (9), Text (4), Calculators (8) and Developer Tools (11).

## Rendering and execution

- Prefer Server Components for static content, metadata and localized guidance.
- Use Client Components only for interactive workspaces.
- Mount the shared `GlobalFileDropzone` at the locale layout so file-capable workspaces share the same drag-and-drop interaction.
- Dynamically import large processing libraries only when the corresponding tool runs.
- Move CPU-heavy work to Web Workers where practical.
- Keep file bytes in browser memory; do not upload files to application routes by default.
- Apply shared file, PDF page, image pixel and ZIP expansion limits before expensive processing.
- Revoke Blob URLs and release object references when no longer needed.
- Handle cancellation, malformed files and browser capability gaps explicitly.

## Localization and routing

Supported locale routes are `en` and `tr`. Every active page, tool title, description and workspace interface must use the selected locale. No additional locale resources or routes should be introduced without an explicit product decision.

The root HTML element must carry the active locale in `lang`. Locale switching should preserve equivalent routes only when the target page exists.

## Navigation

The product has three navigation layers:
1. Home page.
2. `/tools`, a searchable and category-filtered directory.
3. Category listings and individual tool pages.

## Privacy and file security

- Do not transmit local file contents, passwords, private text or raw JSON to analytics or logs.
- Treat all uploaded files and archive entries as untrusted input.
- Validate size, format, PDF signature, page count, image pixel dimensions and ZIP expansion metadata before processing where supported.
- Do not trust file extensions or MIME types as proof of content.
- Never execute uploaded content.
- Handle encrypted, corrupt and unsupported files with clear errors.
- Keep privacy disclosures aligned with actual implementation and hosting infrastructure.

## Quality gates

Before a commit is release-ready:
1. `npm run test` passes.
2. `npm run i18n:check` passes.
3. `npm run security:audit` passes.
4. `npm run typecheck` passes.
5. `npm run lint` passes.
6. Dependency audit passes at the configured severity.
7. Production build and static-export smoke tests pass.
8. Representative browser workflows, mobile, keyboard and accessibility checks are completed.

CI uses Node.js 22, a committed npm lockfile and `npm ci` for deterministic installation.
