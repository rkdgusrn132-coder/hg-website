# Repository Guidelines

## Project Structure & Module Organization

This repository is a lightweight static website. Keep the top-level files focused:

- `script.js` contains roadmap data, tab switching, filtering, and other DOM behavior.
- `styles.css` contains global variables, layout, responsive styles, and component styling.
- `assets/` stores image and other binary assets used by the page (for example, `assets/hero-learning-dashboard.png`).
- Place any HTML entry point at the repository root unless the site structure is intentionally reorganized.

When adding features, keep content/data definitions separate from interaction functions where practical, and use `data-*` attributes for UI state hooks.

## Build, Test, and Development Commands

There is currently no package manager, build system, or automated test suite. For local development, serve the repository with any static HTTP server so browser behavior matches deployment:

```text
python -m http.server 8000
```

Then open `http://localhost:8000/`. A direct `file://` preview is acceptable for simple markup checks, but an HTTP server is preferred for reliable asset and navigation behavior. Before submitting changes, reload the page and verify tab selection, content filters, smooth navigation, links, and responsive layouts in a browser.

## Coding Style & Naming Conventions

Use two-space indentation in JavaScript, CSS, and HTML. Prefer `const`, descriptive camelCase JavaScript names, kebab-case CSS classes, and semantic HTML. Keep selectors and functions small and purpose-specific. Reuse existing CSS custom properties in `:root` before introducing new colors or spacing values. Preserve UTF-8 encoding, including any Korean copy in the UI.

## Testing Guidelines

Automated tests and coverage requirements are not configured. Treat browser smoke testing as the required validation: check the initial AI roadmap state, each roadmap tab, every filter category, jump controls, external links, keyboard focus, and narrow viewport behavior. If a test framework is added later, keep tests adjacent to the feature or in a clearly named `tests/` directory and document the command here.

## Commit & Pull Request Guidelines

No Git commit history exists yet, so no repository-specific convention can be inferred. Use short, imperative commit subjects such as `Add roadmap filtering` or `Refine mobile layout`. Pull requests should explain the user-visible change, list manual checks performed, link related issues when applicable, and include before/after screenshots for visual changes.
