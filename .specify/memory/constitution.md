# Static Web App Constitution

## Core Principles

### I. Simplicity First
Keep the codebase minimal and maintainable. Use vanilla HTML, CSS, and JavaScript unless a framework is explicitly justified. No unnecessary dependencies or abstractions.

### II. Performance
Assets must be optimized for fast loading. Minimize bundle size; lazy-load resources; compress images; avoid blocking operations.

### III. Semantic HTML
Use semantic HTML5 markup. Structure ensures accessibility, SEO, and maintainability without CSS dependencies.

### IV. Progressive Enhancement
Build with progressive enhancement: core functionality works without JavaScript. JavaScript enhances the experience, not requires it.

## Technology Stack

- **Markup**: HTML5
- **Styling**: CSS3 (or minimal preprocessor if needed)
- **JavaScript**: Vanilla JS or minimal framework
- **Build**: Static file generation (no runtime server required)
- **Testing**: Automated unit tests for any JS logic
- **Deployment**: CDN or static host (no database/backend)

## Development Workflow

1. Features must include automated tests before merge
2. CSS must not contain unused rules
3. Images must be optimized (WebP where supported, with fallbacks)
4. All static assets must have proper caching headers
5. Code review required for all changes

## Governance

Constitution supersedes all other practices. All PRs must verify compliance with these principles. Start simple; justify any deviations.

**Version**: 1.0.0 | **Ratified**: 2026-02-19 | **Last Amended**: 2026-02-19
