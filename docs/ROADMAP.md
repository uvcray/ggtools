# Raykit Development Roadmap

## Approved revision: active

- [x] Create an isolated feature branch and draft pull request.
- [x] Rebuild tool registries for the revised 41-tool catalog.
- [x] Replace the four office/PDF conversion entries with PDF text extraction and plain-text PDF creation.
- [x] Retire the PSD & AI Viewer while retaining PSD Editor.
- [x] Consolidate the CSV and JSON converters in the tool registry.
- [x] Consolidate percentage, discount, VAT and tip into one financial calculator entry.
- [x] Restrict locale routing and translation resources to English and Turkish.
- [x] Add the searchable, category-filtered `/tools` directory foundation.
- [x] Add first-pass PDF, financial, developer and text-cleaner workspaces.
- [x] Complete route wiring and remove stale tool implementations, imports and dependencies.
- [x] Complete PDF Editor page management, drawn/typed visual signatures, watermark and page numbers.
- [x] Implement image metadata/GPS removal and browser-side HEIC decoding.
- [x] Implement SHA-256 text/file hashing, JWT decoding, timestamp conversion and regex testing; add browser coverage.
- [x] Implement shared drag-and-drop for file-capable workspaces and add text-file/CSV file inputs.
- [x] Remove unused Office conversion dependencies and validate the updated lockfile with `npm ci`.
- [x] Update product docs, SEO metadata, sitemap and static route checks; retired routes are no longer generated.
- [ ] Run complete CI and fix all failures.
- [ ] Complete real-file desktop and Android browser testing.
- [ ] Review accessibility and keyboard operation.
- [ ] Present final change summary and test report for approval before any production release.

## Release gate

Do not merge or deploy until typecheck, lint, tests, dependency audit, production build and static export checks pass. Manually verify changed workflows on representative desktop and mobile browsers. No feature is considered complete solely because its route or registry entry exists.
