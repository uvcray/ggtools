# Release QA Checklist

This checklist is the manual verification record for the 40-tool public catalog. A checked item means the workflow was executed with a real browser and representative files, not merely code-reviewed or built.

## Current verification status

- [x] CI: dependency audit, unit tests, TypeScript, ESLint and static production build.
- [x] Automated inventory test: exactly 40 unique tool slugs and EN/TR/RU titles and descriptions.
- [x] Static export smoke test: all 120 localized tool routes, legal pages, PDF Editor route, 6 MB image default, sitemap and robots.
- [x] Automated file-validation tests: PDF signatures, image signatures, image dimensions, file-count and ZIP metadata limits.
- [x] Automated CSV tests: quoting, malformed quote placement, formula injection and input-size boundaries.
- [ ] Real-file browser testing for every workflow.
- [ ] Android and iOS browser testing.
- [ ] Keyboard-only and screen-reader verification.
- [ ] Cross-browser testing in Chromium, Firefox and Safari.

## Global checks for every tool

For each tool, run the test in English, Turkish and Russian.

- [ ] Page title, description, instructions, controls, status and error messages use the selected locale.
- [ ] The page is usable at 360 px wide and at desktop width without horizontal overflow.
- [ ] All controls are reachable and operable by keyboard; focus is visible.
- [ ] Labels and icon-only buttons have accessible names.
- [ ] Empty input, invalid input, unsupported type and boundary values produce understandable feedback.
- [ ] A successful operation produces a valid downloadable file or result.
- [ ] Reset, retry, remove and cancel controls work where provided.
- [ ] Refreshing or switching locale does not expose stale results or broken routes.
- [ ] No user file or tool input is sent to an application API. Verify through browser Network tools.

## PDF & Documents (11)

| Tool | Representative manual scenario | Expected result | Status |
|---|---|---|---|
| PDF Merger | Merge a 2-page PDF and a 1-page PDF | One valid 3-page PDF, original page order | [ ] |
| PDF Splitter | Split a 3-page PDF | ZIP contains three valid one-page PDFs | [ ] |
| PDF Compressor | Compare an image-heavy 10-20 MB PDF and a text-only PDF at all presets | Eligible images shrink; text-only/no-gain case reports no reduction without corrupting source | [ ] |
| PDF Editor | Reorder pages, remove a page, insert pages from another PDF | Download opens and page sequence matches the requested order | [ ] |
| PDF to Word | Convert a text PDF with multiple pages and columns | DOCX opens; extracted text is present; layout limitations are communicated | [ ] |
| PDF to Excel | Convert a text PDF with multiple lines | XLSX opens and extracted text is present | [ ] |
| Word to PDF | Convert DOCX with Latin, Turkish and Cyrillic text | PDF opens and supported glyphs render | [ ] |
| Excel to PDF | Convert XLSX with multiple sheets, empty cells and non-Latin text | PDF opens and sheet/cell text is present | [ ] |
| PDF Rotate | Rotate a multi-page PDF left and right | Every page has the expected rotation | [ ] |
| PDF to Image | Render a 1-page and a 30-page PDF in PNG and JPEG | ZIP contains one correctly named image per page; page limit is enforced | [ ] |
| Image to PDF | Combine PNG, JPEG and WebP files | Valid PDF with one page per image | [ ] |

PDF negative cases:

- [ ] Empty, renamed non-PDF, damaged and password-protected files.
- [ ] File just below and above the 50 MB limit.
- [ ] Document just below and above the 500-page limit.
- [ ] PDF-to-image page count above the 30-page rendering limit.
- [ ] Cancel each long-running PDF operation and confirm no partial result is presented as complete.

## Images (7)

| Tool | Representative manual scenario | Expected result | Status |
|---|---|---|---|
| Image Compressor | Process a 10-20 MB JPEG with the 6 MB default target | Valid JPEG; output size and target status are accurate | [ ] |
| Image Resizer | Resize a landscape and portrait image with aspect ratio on and off | Exact requested dimensions; invalid or excessive dimensions rejected | [ ] |
| Image Converter | Convert PNG, JPEG, WebP and GIF to PNG/JPEG/WebP | Correct output MIME type and extension; animated GIF uses first frame | [ ] |
| Image Cropper | Drag crop handles and enter boundary pixel values | Output matches selected rectangle; invalid dimensions rejected | [ ] |
| PSD & AI Viewer | Open layered PSD and PDF-compatible AI file | Preview appears where embedded/composite preview is supported; unsupported files show clear feedback | [ ] |
| Color Picker | Pick pixels from a known-color image | HEX and RGB values match source pixels | [ ] |
| QR Code Scanner | Scan a static QR image and use the live camera | Exact payload is shown; permission denial and unsupported browsers are handled | [ ] |

Image negative cases:

- [ ] Renamed text file, truncated image, corrupt image and unsupported format.
- [ ] File just below and above the 20 MB image limit.
- [ ] Image just below and above the 40 MP limit.
- [ ] ZIP just below and above compressed size, expanded size, entry count and image count limits.
- [ ] Cancel batch compression during decode and during repeated encoding attempts.
- [ ] Confirm camera tracks stop when scanning is stopped, a QR code is found, or the page unmounts.

## Text (3)

| Tool | Representative manual scenario | Expected result | Status |
|---|---|---|---|
| Word Counter | English, Turkish, Russian, emoji, apostrophes and multi-paragraph text | Counts match the documented counting rules | [ ] |
| Case Converter | Turkish dotted/dotless I, Cyrillic and mixed punctuation | Locale-aware upper/lower/title/sentence case | [ ] |
| Text Diff | Insert, remove, reorder and replace lines in long text | Added/removed lines align correctly; copy output matches display | [ ] |

## Calculators (11)

| Tool | Representative manual scenario | Expected result | Status |
|---|---|---|---|
| Percentage | Calculate a percentage and reverse percentage | Correct values and zero-denominator handling | [ ] |
| Discount | Apply a discount to a price | Correct final price and savings | [ ] |
| VAT | Add VAT and extract VAT from gross price | Correct net, tax and gross values | [ ] |
| Tip | Split bill with tip across multiple people | Correct per-person amount and rounding | [ ] |
| Date Difference | Same day, month boundary, leap day and reversed dates | Correct elapsed days and clear date ordering | [ ] |
| Compound Interest | Zero rate, monthly compounding and multi-year growth | Correct principal, interest and total | [ ] |
| Unit Converter | Convert length, weight, volume, area, speed and digital storage | Correct factors and unit labels | [ ] |
| Age | Birthday today, tomorrow, leap-day birth and past/future dates | Correct years, months and days | [ ] |
| Loan | Zero interest, normal rate, zero term and large principal | Correct installment and safe invalid-input handling | [ ] |
| Business Days | Weekend-only interval, same day and date range | Weekdays counted correctly; holiday exclusion is not implied | [ ] |
| Time Duration | Same-day interval, overnight interval and equal times | Correct duration and documented equal-time behavior | [ ] |

## Developer Tools (8)

| Tool | Representative manual scenario | Expected result | Status |
|---|---|---|---|
| JSON Formatter | Nested JSON, arrays, malformed JSON and empty input | Pretty/minified JSON and clear parse errors | [ ] |
| Base64 Encoder/Decoder | Turkish/Cyrillic text, emoji, invalid Base64 and binary-like input | UTF-8 round-trip; invalid input rejected | [ ] |
| URL Encoder/Decoder | Spaces, reserved characters, Unicode and malformed escape sequences | Correct component encoding and decoding | [ ] |
| CSV to JSON | Commas, semicolons, tabs, quoted delimiters, embedded newlines and formula-like cells | Correct JSON structure; malformed quotes and duplicate headers rejected | [ ] |
| JSON to CSV | Missing keys, nested values, Unicode and formula-like strings | Correct headers/rows and spreadsheet-formula neutralization | [ ] |
| QR Code Generator | URL, Unicode text and long payloads at several sizes | Downloadable QR code scans to the exact payload | [ ] |
| Password Generator | Minimum/maximum length, all character groups and ambiguous-character exclusion | Cryptographically random output satisfies selected groups | [ ] |
| UUID Generator | Generate one and 100 identifiers | UUID v4 format and no duplicates in the sample | [ ] |

## Release sign-off

- [ ] All manual scenarios above completed on desktop.
- [ ] Critical file workflows completed on Android Chrome.
- [ ] Critical file workflows completed on iOS Safari.
- [ ] Keyboard and screen-reader pass completed.
- [ ] No unresolved high-severity security or data-loss issue.
- [ ] Production build and CI checks pass on the exact release commit.
- [ ] Deployment and representative production routes return HTTP 200.
