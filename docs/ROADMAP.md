# ggtools Development Roadmap

## Phase 0: Stabilization

- [x] Correct PDF compressor TypeScript typed-array compatibility.
- [x] Correct category counts and displayed tool total (48).
- [x] Align README with the implemented tool inventory and known limitations.
- [x] Add CI concurrency so newer commits cancel superseded runs.
- [ ] Achieve a green typecheck, lint and production build on the latest commit.
- [ ] Investigate and resolve npm audit vulnerabilities.
- [ ] Commit a dependency lockfile and switch CI to deterministic installation.
- [ ] Add automated unit tests for core calculations and transformations.

## Phase 1: Reliability and security

- [ ] Add a shared file validation layer for format, signature, size, pages and pixels.
- [ ] Review PDF object manipulation against representative complex documents.
- [ ] Add robust cancellation and memory cleanup to long-running tasks.
- [ ] Add boundary and malformed-input tests for all calculators and converters.
- [ ] Review browser capability detection and graceful fallback behavior.
- [ ] Complete accessibility checks for keyboard and screen readers.

## Phase 2: Maintainable architecture

- [ ] Gradually move category workspaces into feature-based modules.
- [ ] Create shared file upload, processing status and download components.
- [ ] Centralize tool metadata and derive counts, sitemap entries and search from registries.
- [ ] Add common error types and localized error mapping.
- [ ] Dynamically load heavy processing dependencies and move CPU-heavy tasks to workers.

## Phase 3: Product experience

- [ ] Improve search with task-intent synonyms and aliases.
- [ ] Standardize before/after result comparisons.
- [ ] Add related tools and contextual next steps.
- [ ] Improve mobile file selection and large-file feedback.
- [ ] Add cancellation and retry where appropriate.

## Phase 4: SEO and growth

- [ ] Complete tool translations for es, ar, ru and fr.
- [ ] Verify RTL layouts across every relevant workspace.
- [ ] Add unique tool instructions, FAQs and examples.
- [ ] Validate canonical, hreflang, sitemap and robots behavior.
- [ ] Add accurate structured data where eligible.
- [ ] Measure Core Web Vitals and privacy-conscious aggregate usage.

## Release gate

Do not consider a release complete until typecheck, lint, tests and production build pass. Manually verify changed workflows on representative desktop and mobile browsers. Never claim a feature is tested or deployed unless that verification actually occurred.
