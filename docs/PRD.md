# Explore Product Requirements Document

**Version:** 1.1  
**Status:** Build baseline  
**Markets:** Türkiye and global  
**Locales:** Turkish (tr) and English (en)  
**Launch scope:** 30 tools, six categories

## 1. Product vision

Explore is a practical, privacy-conscious web utility platform. A visitor should be able to discover a tool, complete a task and retrieve the result with minimal friction, ideally without creating an account or uploading files to a remote server.

The repository slug is `ggtools`. The selected working public brand is Explore. This is not confirmation that the domain or trademark is available; complete domain and trademark screening before public launch.

## 2. Audiences and jobs to be done

- General users completing a one-off digital task.
- Students and office workers handling documents and text.
- Creators preparing and optimizing images.
- Small-business users calculating prices, VAT and discounts.
- Developers formatting or encoding data.

Primary job: “Help me finish this small task quickly, accurately and safely.”

## 3. Product principles

- Utility over decoration.
- No account required for core tools.
- Local-first processing for user files when technically feasible.
- Do not upload or retain user files without a clear, disclosed need and explicit consent.
- Transparent limits and failure states.
- Mobile-first responsive behavior.
- Accessible keyboard and screen-reader interactions.
- Useful localized SEO content, never thin doorway pages.

## 4. Information architecture

Six categories:

1. PDF & Documents
2. Image Tools
3. Text Tools
4. Calculators
5. Generators
6. Developer Tools

Each tool has a localized, stable route, metadata, description, instructions, input interface, result state, error state, reset action where applicable, and links to related tools.

Suggested route pattern:
- `/[locale]` for the home page
- `/[locale]/tools` for the directory
- `/[locale]/tools/[slug]` for tool details
- `/[locale]/categories/[category]` for categories
- `/[locale]/about`, `/[locale]/contact`, `/[locale]/privacy`, `/[locale]/terms`

Use stable tool slugs across locales where possible. If localized slugs are introduced, maintain explicit alternate URL mappings and canonical/hreflang metadata.

## 5. Launch tool inventory

### PDF & Documents (6)
1. PDF Merger: combine multiple valid PDFs in a user-defined order.
2. PDF Splitter: extract page ranges or selected pages.
3. PDF Compressor: reduce file size with honest disclosure of achievable limits; never claim lossless compression unless it is.
4. PDF Rotate: rotate selected or all pages and export.
5. PDF to Image: render selected pages to supported image formats.
6. Image to PDF: combine images into a PDF with page size, orientation and margin options.

### Image Tools (6)
7. Image Compressor: compress supported raster formats and show before/after size.
8. Image Resizer: dimensions, aspect-ratio lock and output format.
9. Image Converter: convert supported formats with clear transparency handling.
10. Image Cropper: crop by free selection or preset aspect ratios.
11. Image Rotate & Flip: rotate and mirror images.
12. Color Picker: select a color and copy HEX, RGB and HSL values.

### Text Tools (6)
13. Word Counter: words, characters, characters excluding spaces, sentences and paragraphs.
14. Case Converter: upper, lower, title and sentence case.
15. Text Diff: compare two text inputs and highlight additions/removals.
16. Remove Extra Spaces: trim and normalize whitespace with configurable behavior.
17. Duplicate Line Remover: remove duplicate lines while preserving first occurrence and optionally case sensitivity.
18. Slug Generator: create URL-safe slugs with explicit Turkish character transliteration.

### Calculators (6)
19. Percentage Calculator: percentage of a value, percentage change and difference.
20. Discount Calculator: original price, discount rate and final price.
21. VAT Calculator: add or extract VAT; rates editable rather than hard-coded as universal defaults.
22. Tip Calculator: tip amount and split total among people.
23. Date Difference Calculator: difference between dates with inclusive/exclusive mode clearly defined.
24. Compound Interest Calculator: principal, rate, compounding frequency and period; disclose assumptions.

### Generators (3)
25. QR Code Generator: text/URL QR with safe export formats.
26. Password Generator: cryptographically secure randomness using the Web Crypto API; no password logging or transmission.
27. UUID Generator: generate UUIDs with documented version/format.

### Developer Tools (3)
28. JSON Formatter: parse, format, minify and validate JSON with useful error location.
29. Base64 Encoder/Decoder: encode/decode text and handle Unicode correctly.
30. URL Encoder/Decoder: encode/decode URI components and explain reserved-character behavior.

## 6. Functional requirements

### Global
- Search tools by localized name, aliases, keywords and category.
- Browse all tools and category pages.
- Switch locale and preserve the equivalent page where available.
- Switch light/dark theme and respect system preference on first visit.
- Responsive navigation and accessible focus management.
- Tool cards show category, concise purpose and launch action.

### Tool contract
Each tool must expose:
- Stable id and category.
- Localized title, description and keywords.
- Route slug and SEO metadata.
- Component or renderer.
- Client-side validation.
- Processing state and result state.
- Error and empty states.
- Unit tests for core logic.

### File tools
- Drag/drop and file picker.
- Validate MIME type, extension and size; never trust client metadata alone.
- State file limits before processing.
- Keep processing in the browser when feasible.
- Revoke object URLs and release memory when finished.
- Provide clear errors for encrypted, malformed, oversized or unsupported files.
- Never transmit files silently.

### Calculators
- Use decimal-safe arithmetic or controlled precision where financial calculations require it.
- Label assumptions, units and rounding.
- Do not imply tax/legal advice. VAT rate is a user-selected input and defaults must be locale-configured and maintained.

### Generators and developer utilities
- Passwords use `crypto.getRandomValues`, not `Math.random`.
- JSON parsing errors should be actionable.
- Text and URL operations must handle Unicode correctly.

## 7. Non-functional requirements

- Performance: avoid shipping heavy libraries to pages that do not need them; dynamically load PDF/image engines.
- Reliability: handle malformed input and browser capability differences.
- Privacy: local-first processing; minimal analytics; transparent policy.
- Accessibility: target WCAG 2.2 AA patterns, including keyboard operation, labels, contrast and reduced motion.
- Compatibility: current evergreen desktop and mobile browsers.
- SEO: server-rendered localized content, canonical URLs, hreflang, sitemap, robots and structured data only when valid.
- Observability: report aggregate application errors without collecting file contents or sensitive inputs.

## 8. Out of scope for initial release

- User accounts and cloud storage.
- Shared workspaces.
- Paid subscription and advertising.
- Server-side file processing.
- AI processing of user content.
- Claims of guaranteed compression ratios.

These may be evaluated after usage evidence and privacy/security review.

## 9. Success metrics

Instrument only necessary, privacy-conscious aggregate events:
- Tool page views.
- Tool started and completed.
- Processing failure category.
- Search query category or anonymized search terms where appropriate.
- Return visits and locale distribution.

Establish baseline targets after launch rather than inventing traffic forecasts. Never capture file contents, passwords, private text or raw JSON payloads in analytics.

## 10. Acceptance criteria

- All 30 listed tools have a discoverable route and localized page.
- Every published tool performs its advertised function; no placeholder or fake-result tools.
- Core logic tests cover valid, invalid and boundary inputs.
- File processing has documented limits and robust cleanup.
- Turkish and English content is complete.
- Theme and locale switches work across routes.
- Mobile and keyboard flows are tested.
- Metadata, canonical and hreflang are correct.
- Privacy and terms pages accurately describe actual processing behavior.
- Production build and end-to-end smoke tests pass.
