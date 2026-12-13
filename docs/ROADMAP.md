# ggtools Development Roadmap

## Phase 0: Stabilization

- [x] Correct PDF compressor TypeScript typed-array compatibility.
- [x] Align README with the implemented 40-tool inventory and known limitations.
- [x] Derive category counts from the tool registries.
- [x] Keep the text category focused on three core tools.
- [x] Consolidate generator utilities into Developer Tools and reduce the category model to five groups.
- [x] Remove Spanish routing and translation resources.
- [x] Add Russian translations to tool registries and core workspace interfaces.
- [x] Add CI concurrency so newer commits cancel superseded runs.
- [x] Commit the npm lockfile and use deterministic `npm ci` installation.
- [x] Run dependency audit, tests, typecheck, lint and production build in CI.
- [x] Add shared file-validation limits and unit tests.\n- [x] Add automated checks for the 40-tool inventory, unique slugs and EN/TR/RU tool metadata.
- [x] Add a post-build smoke test for all 120 localized tool routes, legal pages, PDF Editor, image-compressor default, sitemap and robots.\n- [x] Add malformed CSV quoting, formula-injection and input-size regression tests.

## Phase 1: Reliability and security

- [x] Add baseline CSP, HSTS, clickjacking, MIME sniffing and permissions headers.
- [x] Apply PDF size, signature and page-count validation to the PDF workspaces.
- [x] Apply image pixel limits and ZIP compressed/expanded size and entry-count limits to the batch image compressor.
- [ ] Apply signature and validation checks consistently to every image, document and archive workflow.
- [ ] Review PDF object manipulation against representative complex documents and independent fixtures.
- [x] Add cooperative cancellation checkpoints to PDF page/image workflows and batch image compression.\n- [x] Release PDF.js pages/documents, ImageBitmap instances and temporary canvas backing stores on completed, failed and cancelled paths where supported.\n- [ ] Extend cancellation and deterministic cleanup to every remaining long-running workflow; cancellation cannot interrupt a currently executing browser API call.
- [ ] Add boundary and malformed-input tests for all calculators and document converters; current automated coverage includes file-validation, CSV parsing and inventory regression tests.
- [ ] Complete accessibility checks for keyboard and screen readers.
- [ ] Enable main-branch protection and require pull-request CI checks (repository owner action may be required).

## Phase 2: Maintainable architecture

- [x] Derive category counts from central tool registries.
- [ ] Gradually move category workspaces into feature-based modules.
- [ ] Create shared file upload, processing status and download components.
- [ ] Add common error types and localized error mapping.
- [x] Dynamically import heavy processing dependencies when the corresponding tool runs.
- [ ] Move CPU-heavy image/PDF processing to dedicated Web Workers where practical; current cancellation checkpoints remain cooperative on the main thread for these paths.

## Phase 3: Product experience

- [x] Connect localized tool search to the homepage with keyboard navigation and diacritic-insensitive matching.
- [ ] Improve search with task-intent synonyms and aliases.
- [ ] Standardize before/after result comparisons.
- [ ] Add related tools and contextual next steps.
- [ ] Improve mobile file selection and large-file feedback.
- [ ] Add cancellation and retry where appropriate.
- [ ] Manually verify representative desktop and Android workflows.

## Phase 4: SEO and growth

- [x] Complete English, Turkish and Russian page and tool-interface localization.
- [ ] Review Russian copy and verify locale consistency in browser-based end-to-end checks.
- [ ] Add unique tool instructions, FAQs and examples.
- [ ] Validate canonical, hreflang, sitemap and robots behavior.
- [ ] Add accurate structured data where eligible.
- [ ] Measure Core Web Vitals and privacy-conscious aggregate usage.

## Release gate

Do not consider a release complete until typecheck, lint, tests, dependency audit and production build pass. Manually verify changed workflows on representative desktop and mobile browsers. Never claim a feature is tested or deployed unless that verification actually occurred.
