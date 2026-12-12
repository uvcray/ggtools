# Explore

A bilingual collection of fast, privacy-conscious utilities for everyday digital tasks.

> Working product name: **Explore**. Public brand identity and domain/trademark clearance remain pending.

## Product direction

- Markets: Türkiye and global
- Languages: Turkish and English
- Theme: hybrid light and dark
- Launch scope: 30 utilities across six categories
- Core principle: tools should work without an account; browser-side processing is preferred for local files.

## Categories

| Category | Tools |
|---|---|
| PDF & Documents | PDF Merger, PDF Splitter, PDF Compressor, PDF Rotate, PDF to Image, Image to PDF |
| Images | Image Compressor, Image Resizer, Image Converter, Image Cropper, Image Rotate & Flip, Color Picker |
| Text | Word Counter, Case Converter, Text Diff, Remove Extra Spaces, Duplicate Line Remover, Slug Generator |
| Calculators | Percentage, Discount, VAT, Tip, Date Difference, Compound Interest |
| Generators | QR Code, Password, UUID |
| Developer | JSON Formatter, Base64 Encoder/Decoder, URL Encoder/Decoder |

## Development principles

1. Correctness before tool count.
2. No registration for basic utilities.
3. Local file processing by default where practical.
4. Clear limits, errors and privacy disclosures.
5. Every tool gets a unique, indexable route and useful localized guidance.
6. Turkish and English experiences must be complete, not placeholder translations.

## Status

Initial repository foundation and product specification. See `docs/PRD.md`, `docs/ARCHITECTURE.md` and `docs/ROADMAP.md`.


## Current implementation status

The first application shell is now committed:
- Next.js App Router with strict TypeScript configuration
- English and Turkish locale routing
- Light, dark and system theme support
- Responsive Explore homepage with localized tool search
- Six text utilities, six calculators, six image utilities and six PDF utilities released in English and Turkish
- Generator and developer categories remain in development; unavailable tools are not presented as functional

## Run locally

```bash
npm install
npm run dev
```

The local development server redirects the root route to the default English locale. Open `/tr` for Turkish.

Available checks:
```bash
npm run lint
npm run typecheck
npm run build
```

These checks have not yet been run in a local environment for this commit.


## Released tools: Text

The first six browser-side text utilities now have localized routes under `/en/tools` and `/tr/tools`:

- Word Counter
- Case Converter
- Text Diff
- Remove Extra Spaces
- Duplicate Line Remover
- Slug Generator

The text workspace runs in the browser. It does not upload the entered text to an application server. The text-diff view currently uses positional line comparison; a more advanced diff algorithm and automated test coverage are follow-up work.


## Released tools: Calculators

Six localized calculators are available under `/en/calculators` and `/tr/calculators`:

- Percentage Calculator
- Discount Calculator
- VAT Calculator (the VAT rate is entered by the user, not assumed)
- Tip Calculator
- Date Difference Calculator
- Compound Interest Calculator

All calculations run in the browser. Compound-interest estimates use a constant nominal annual rate and the selected compounding frequency, with completed compounding periods only. Taxes, fees and additional deposits are excluded.


## Tool discovery

The homepage search now filters the 24 released tools by localized name, description and tool slug. The `Ctrl/⌘ + K` shortcut focuses the search field.


## Continuous integration

GitHub Actions runs dependency installation, TypeScript validation, ESLint and a production build on pushes and pull requests to `main`. The pipeline completed successfully on commit `9f390c14b9adefedcfc33e1a9dfd963889ab8478`, including the image utilities.


## Released tools: Images

Six image utilities are available under `/en/images` and `/tr/images`:

- Image Compressor
- Image Resizer
- Image Converter
- Image Cropper
- Image Rotate & Flip
- Color Picker

Image files are processed in the browser using the Canvas API. The workspace accepts PNG, JPEG, WebP and GIF files up to 20 MB and 40 megapixels. GIF input is processed as a still image using the browser's decoded frame.


## Released tools: PDF & Documents

Six PDF utilities are available under `/en/pdf` and `/tr/pdf`:

- PDF Merger: combines multiple PDFs.
- PDF Splitter: exports each page as an individual PDF inside a ZIP archive.
- PDF Compressor: performs lossless structural optimization with PDF object streams. It does not downsample or recompress embedded images, so image-heavy documents may not become smaller.
- PDF Rotate: rotates every page by 90 degrees.
- PDF to Image: renders up to 30 pages as PNG or JPEG images in a ZIP archive.
- Image to PDF: combines PNG, JPEG and WebP images into one PDF.

PDF processing uses pdf-lib, PDF.js and JSZip in the browser. Files are not uploaded. Input is limited to 20 files, 50 MB per file and 100 MB total; PDF-to-image rendering is limited to 30 pages per document.
