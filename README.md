# ggtools

A privacy-first collection of useful tools that process user inputs locally in the browser.

## Product direction

- Markets: Türkiye and global
- Supported interface and tool languages: Turkish, English and Russian
- Spanish has been removed
- Themes: light and dark
- Core principle: no accounts, no application backend, no uploads of user inputs.

## Current tool inventory

The application currently contains **40 tools across five categories**.

| Category | Count | Tools |
|---|---:|---|
| PDF & Documents | 11 | PDF Merger, PDF Splitter, PDF Compressor, PDF Editor, PDF to Word, PDF to Excel, Word to PDF, Excel to PDF, PDF Rotate, PDF to Image, Image to PDF |
| Images | 7 | Image Compressor, Image Resizer, Image Converter, Image Cropper, PSD & AI Viewer, Color Picker, QR Code Scanner |
| Text | 3 | Word Counter, Case Converter, Text Diff |
| Calculators | 11 | Percentage, Discount, VAT, Tip, Date Difference, Compound Interest, Unit Converter, Age, Loan, Business Days, Time Duration |
| Developer Tools | 8 | JSON Formatter, Base64 Encoder/Decoder, URL Encoder/Decoder, CSV to JSON, JSON to CSV, QR Code Generator, Password Generator, UUID Generator |

The tool registries in `src/config/*-tools.ts` are the source of truth for tool slugs, titles and descriptions. The product has five categories: PDF, Images, Text, Calculators and Developer Tools.

## Architecture and technology

- Next.js App Router with static export
- TypeScript strict mode and React
- Tailwind CSS
- next-intl localization with statically generated locale-prefixed routes
- pdf-lib and PDF.js for PDF operations
- Browser Canvas APIs for image operations
- ag-psd for local PSD parsing
- ExcelJS Community and docx tooling for document conversion
- Vercel static hosting target

**No application API routes, database, account system or server-side file processing are used.** The production build is exported as static files. User files, text, passwords, camera frames and calculator inputs are processed in the browser and are not uploaded to a ggtools application server. The hosting provider still handles ordinary connection metadata required to deliver the website.

## Development

Requirements: Node.js 22 or a compatible supported version.

```bash
npm ci
npm run dev
```

Quality checks:

```bash
npm run test
npm run typecheck
npm run lint
npm run build
```

GitHub Actions runs the dependency audit, unit tests, typecheck, lint and production build. Automated tests cover calculator logic, the 40-tool inventory, file-validation boundaries and CSV parsing. The static-export smoke test checks all 120 localized tool routes and key legal/compressor routes after the build. The npm lockfile is committed and CI uses `npm ci` for reproducible dependency installation.\n\nManual browser testing is tracked separately in [`docs/QA_CHECKLIST.md`](docs/QA_CHECKLIST.md). CI success does not mean that every file workflow has been manually verified.

## Privacy and file handling

- Tool inputs and generated results remain in the browser.
- No file, text, password or calculation input is sent to a ggtools application server.
- Hosting infrastructure may process basic request metadata such as IP address, browser information and request logs for delivery, security and reliability.
- Camera access is requested only when the QR scanner's live-camera mode is started. Camera frames are processed locally.
- File size, format, browser capability and processing limits vary by tool. Check each tool's page before using it for important work.

## Known product limitations

- PDF-to-Word and PDF-to-Excel currently extract text; they do not guarantee preservation of original page layout or table structure.
- Word-to-PDF and Excel-to-PDF are text-oriented conversions and may not preserve the source document's formatting.
- PDF compression targets eligible embedded images and may not reduce every document's size.
- QR live scanning depends on browser support for the Barcode Detection API.
- Illustrator AI preview depends on a PDF-compatible embedded preview.
- GIF input in the image workspace is handled as a still image, not as an animated sequence.
- Text Diff uses a Myers line-diff algorithm to preserve alignment after insertions and deletions.
- All public pages and tool interfaces are localized in English, Turkish and Russian. Spanish routes and translation resources have been removed.

## Development principles

1. Correctness before tool count.
2. No registration for basic utilities.
3. User content is processed locally, not uploaded.
4. Clear limits, errors and privacy disclosures.
5. Every published tool must have meaningful guidance.
6. Automated tests must cover core transformations, calculations and file-processing boundaries.
7. Do not claim full-fidelity document conversion unless it is verified.

## Project documentation

- `docs/PRD.md`: product requirements and scope
- `docs/ARCHITECTURE.md`: technical architecture
- `docs/ROADMAP.md`: implementation priorities\n- `docs/QA_CHECKLIST.md`: manual test scenarios and release sign-off

## Brand and domain

The public brand used in the application is **ggtools**. Verify domain ownership, trademark availability and legal requirements before broader commercial use.
