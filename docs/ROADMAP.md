# Development Roadmap

## Milestone 0: Repository foundation
- [x] Product direction and scope documented.
- [ ] Establish Next.js project and lockfile.
- [ ] Configure TypeScript strict mode and linting.
- [ ] Add CI checks.
- [ ] Add environment variable example and contribution guidance.

## Milestone 1: Brand and design system
- [ ] Confirm public brand after domain/trademark screening.
- [ ] Create wordmark and favicon.
- [ ] Define semantic color tokens for light/dark.
- [ ] Select typography and spacing scale.
- [ ] Build accessible UI primitives.
- [ ] Validate contrast and keyboard focus.

## Milestone 2: Core platform
- [ ] Locale routing (en/tr).
- [ ] Responsive header, footer and mobile navigation.
- [ ] Tool registry and category configuration.
- [ ] Homepage and tool directory.
- [ ] Search and category filters.
- [ ] Reusable tool page template.
- [ ] Theme switcher (light/dark/system).

## Milestone 3: Tool implementation
1. Calculators and text tools.
2. Generators and developer tools.
3. Image tools.
4. PDF tools.

For every tool: implementation, localized instructions, validation, tests, empty/loading/success/error states and accessibility review.

## Milestone 4: SEO, privacy and QA
- [ ] Per-route metadata and canonical/hreflang.
- [ ] Sitemap and robots.
- [ ] Structured data only where appropriate.
- [ ] Privacy and terms reflect actual behavior.
- [ ] Performance and bundle review.
- [ ] Cross-browser, responsive and accessibility testing.

## Milestone 5: Launch
- [ ] Production deployment.
- [ ] Custom domain and HTTPS.
- [ ] Search Console and privacy-conscious analytics.
- [ ] Error monitoring without sensitive payload capture.
- [ ] Smoke test and rollback plan.

## Release gate
No tool is complete until its core function passes tests, localized content is reviewed, error paths work and mobile use is verified.
