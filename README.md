# ggtools

A privacy-conscious collection of browser-based utilities for everyday digital tasks.

## Product direction

- Markets: Türkiye and global
- Fully supported interface languages: Turkish and English
- Additional locale routes: Spanish, Arabic, Russian and French (tool content is not yet fully translated in these locales)
- Themes: light, dark and system
- Core principle: no account required for basic tools; local browser processing is preferred for files and text.

## Current tool inventory

The application currently contains **48 tools across six categories**.

| Category | Count | Tools |
|---|---:|---|
| PDF & Documents | 11 | PDF Merger, PDF Splitter, PDF Compressor, PDF Editor, PDF to Word, PDF to Excel, Word to PDF, Excel to PDF, PDF Rotate, PDF to Image, Image to PDF |
| Images | 8 | Image Compressor, Image Resizer, Image Converter, Image Cropper, PSD & AI Viewer, Image Rotate & Flip, Color Picker, QR Code Scanner |
| Text | 10 | Word Counter, Case Converter, Text Diff, Remove Extra Spaces, Duplicate Line Remover, Slug Generator, Markdown Editor, Find & Replace, Line Sorter, Text Reverser |
| Calculators | 11 | Percentage, Discount, VAT, Tip, Date Difference, Compound Interest, Unit Converter, Age, Loan, Business Days, Time Duration |
| Generators | 3 | QR Code, Password, UUID |
| Developer | 5 | JSON Formatter, Base64 Encoder/Decoder, URL Encoder/Decoder, CSV to JSON, JSON to CSV |

The tool registries in `src/config/*-tools.ts` are the source of truth for tool slugs, titles and descriptions.

## Technology

- Next.js App Router and React
- TypeScript strict mode
- Tailwind CSS
- next-intl localization
- pdf-lib and PDF.js for PDF operations
- Canvas APIs for image operations
- ExcelJS Community and docx tooling for document conversion
- Vercel deployment target

## Development

Requirements: Node.js 22 or a compatible supported version.

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run typecheck
npm run lint
npm run build
```

GitHub Actions runs the quality checks on pushes and pull requests to `main`. A successful typecheck, lint and production build are required before considering a commit release-ready.

## Privacy and file handling

- Supported text and file operations are designed to run in the browser.
- Files are not intentionally uploaded to ggtools application servers by these client-side tools.
- Hosting infrastructure may process basic request metadata for delivery, security and reliability.
- Camera access is requested only when the QR scanner's live-camera mode is started.
- File size, format, browser capability and processing limits vary by tool. Check each tool's page before using it for important work.
- Do not enter passwords, confidential information or sensitive documents into any online service unless you understand its privacy and security properties.

## Known product limitations

- PDF-to-Word and PDF-to-Excel currently extract text; they do not guarantee preservation of original page layout or table structure.
- Word-to-PDF and Excel-to-PDF are text-oriented conversions and may not preserve the source document's formatting.
- PDF compression targets eligible embedded images and may not reduce every document's size.
- QR live scanning depends on browser support for the Barcode Detection API.
- Illustrator AI preview depends on a PDF-compatible embedded preview.
- GIF input in the image workspace is handled as a still image, not as an animated sequence.
- Text Diff currently uses positional line comparison rather than a full semantic diff algorithm.
- Spanish, Arabic, Russian and French routes exist, but complete tool-level translations are not yet available. These incomplete tool pages should remain excluded from search indexing until translations are complete.

## Development principles

1. Correctness before tool count.
2. No registration for basic utilities.
3. Local file processing by default where practical.
4. Clear limits, errors and privacy disclosures.
5. Every published tool must have meaningful localized guidance.
6. Automated tests must cover core transformations, calculations and file-processing boundaries.
7. Do not claim full-fidelity document conversion unless it is verified.

## Project documentation

- `docs/PRD.md`: product requirements and scope
- `docs/ARCHITECTURE.md`: technical architecture
- `docs/ROADMAP.md`: implementation priorities

## Brand and domain

The public brand used in the application is **ggtools**. Verify domain ownership, trademark availability and legal requirements before broader commercial use.
