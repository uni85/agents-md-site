---
name: add-new-page
description: Add a bounded content page to this Next.js Pages Router project using its shared ContentPage and navigation. Use for a new route with clear content and navigation requirements.
---

# Add a new page

## Purpose

Add one content route that follows the existing page and navigation patterns, while preserving the other routes.

## Suitable requests

- A new content page, such as Resources or Guides.
- A new route with a clear title, purpose, content, and navigation label.
- A new page that can use `components/ContentPage.tsx` without changing the shared layout.

## Exclusions and stop conditions

- Do not use this workflow for an existing-route redesign, application architecture refactor, or replacement of `ContentPage`.
- Stop if the requested route already exists; ask whether to update that route instead.
- Stop if implementation requires a new dependency, unrelated changes, or work owned by multiple teams. Explain the issue and ask for a narrower or coordinated request.
- Stop when required page inputs are missing or ambiguous: route slug, title, purpose or description, content, or navigation label. Ask for the missing decisions instead of inventing product requirements.
- Keep changes limited to the requested page and shared navigation. Do not edit other files unless the user expands the scope.

## Required page inputs

Confirm the route slug, page title, purpose or description, main content and sections, navigation label, and any internal destinations the page should link to. Use supplied copy when provided. If a nonessential detail can be inferred from nearby pages, follow their conventions.

## Workflow

1. Read the project `AGENTS.md`. Inspect a nearby page, `components/ContentPage.tsx`, and `components/Navbar.tsx`. Confirm the route does not already exist.
2. Create `pages/<slug>.tsx`, reuse `ContentPage` for the shared layout and metadata, and organize the requested content with semantic headings. Use `next/link` for internal links.
3. Add the page's label and route to the `navLinks` list in `components/Navbar.tsx`. Preserve existing links and router-based active navigation.
4. Run `pnpm lint` and `pnpm typecheck`. Report failures and compare them with any accepted baseline; do not hide or silently fix unrelated failures.
5. Smoke-check the new route, title, headings, links, and navigation, plus affected existing routes when the shared navigation or layout changed.

## Handoff

Report the changed files, both validation results, remaining risks, and anything unverified. If a stop condition applies, report it and leave implementation files unchanged.
