# ggtools Product Requirements

**Product:** ggtools  
**Status:** Active MVP  
**Markets:** Türkiye and global  
**Complete tool UI locales:** Turkish and English  
**Additional locale routes:** Spanish, Arabic, Russian and French; tool detail pages remain non-indexable until their translations are complete.

## 1. Product vision

ggtools is a collection of focused browser-based utilities that help people complete everyday digital tasks quickly, accurately and with minimal friction.

The primary job to be done is: “Help me complete this small task safely, without installing software or creating an account.”

## 2. Target audiences

- General users completing one-off tasks
- Students and office workers handling documents and text
- Creators preparing and optimizing images
- Small-business users performing everyday calculations
- Developers formatting and converting data

## 3. Product principles

- Correctness before tool count
- No account required for basic tools
- Local-first file and text processing where practical
- Clear limits, assumptions, errors and privacy disclosures
- Mobile-responsive and keyboard-accessible interfaces
- No misleading claims about conversion fidelity or compression results
- Useful localized pages rather than thin translated placeholders

## 4. Current tool scope

The current application contains **40 tools** in six categories. The registries in `src/config/*-tools.ts` are the source of truth; category counts are derived from registry lengths.

| Category | Count |
|---|---:|
| PDF & Documents | 11 |
| Images | 7 |
| Text | 3 |
| Calculators | 11 |
| Generators | 3 |
| Developer | 5 |
| **Total** | **40** |

## 5. Functional requirements

### Global experience

- Discover tools through categories and search.
- Search by localized title, description, slug and task intent.
- Use tools without registration.
- Switch language and theme.
- Preserve the equivalent route when a translated equivalent exists.
- Provide clear empty, processing, success and error states.
- Provide related-tool links where relevant.

### Tool requirements

Every tool should have:

- Stable route and registry entry
- Accurate localized title and description
- Clear instructions and supported input formats
- Input validation and meaningful error messages
- Processing and result states
- Reset or clear action where appropriate
- Download/copy action where relevant
- Core logic tests and boundary-case coverage
- Mobile and keyboard accessibility

### File-processing requirements

- Validate file size, type and content before parsing.
- Do not trust the extension or browser MIME type alone.
- Publish file-size, page-count and pixel limits.
- Process locally by default where technically practical.
- Do not silently upload or retain user files.
- Revoke object URLs and release memory after use.
- Handle encrypted, malformed, oversized and unsupported files.
- Provide progress and cancellation for long operations where practical.

### Calculator requirements

- Validate finite numeric input and valid ranges.
- Make units and rounding visible.
- Disclose assumptions and excluded fees/taxes.
- Avoid implying professional financial, tax or legal advice.
- Add tests for zero, negative, boundary and invalid values.

## 6. Known product limitations

- PDF-to-Word and PDF-to-Excel extract text; they do not guarantee original layout or table structure.
- Word-to-PDF and Excel-to-PDF are text-oriented conversions and may not preserve source formatting.
- PDF compression only recompresses eligible embedded images; not every PDF will shrink.
- QR live scanning depends on browser support for the Barcode Detection API.
- Illustrator AI preview depends on an embedded PDF-compatible preview.
- GIF input in the image workspace is processed as a still image.
- Text Diff currently compares lines positionally rather than using a full diff algorithm.
- Spanish, Arabic, Russian and French tool pages are not yet fully translated and must remain non-indexable until completed.

## 7. Privacy and analytics

- Never collect file contents, passwords, private text or raw JSON in analytics.
- Keep analytics aggregate and privacy-conscious if introduced.
- Disclose hosting infrastructure request metadata and any future third-party services.
- Update the privacy policy whenever data collection or processing behavior changes.

## 8. Success measures

After launch, measure only what is needed:

- Tool page views
- Tool start and completion rates
- Failure categories
- Search success
- Locale usage
- Return visits

Establish baselines from real usage rather than inventing targets.

## 9. Release acceptance

A release is ready only when typecheck, lint, tests and production build pass; changed workflows are manually checked; file limits and privacy disclosures are accurate; and no known critical defect remains.
