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
- [ ] Complete route wiring and remove every stale tool reference.
- [ ] Complete PDF Editor signature, watermark and page-number features.
- [ ] Implement image metadata/GPS removal and robust HEIC decoding.
- [ ] Finish all new developer utility workflows and tests.
- [ ] Implement shared drag-and-drop upload behavior across all file tools.
- [ ] Remove unused dependencies and regenerate the lockfile from the package manager.
- [ ] Update all documentation, SEO metadata, static route checks and legacy URL behavior.
- [ ] Run complete CI and fix all failures.
- [ ] Complete real-file desktop and Android browser testing.
- [ ] Review accessibility and keyboard operation.
- [ ] Present final change summary and test report for approval before any production release.

## Release gate

Do not merge or deploy until typecheck, lint, tests, dependency audit, production build and static export checks pass. Manually verify changed workflows on representative desktop and mobile browsers. No feature is considered complete solely because its route or registry entry exists.
