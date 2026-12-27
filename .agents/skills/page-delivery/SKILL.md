---
name: page-delivery
description: Add a content page to this Next.js Pages Router site and connect it to the shared navigation while preserving existing routes.
---

# Page delivery

Use this skill when adding or extending a content page in this project.

## Workflow

1. Read the project `AGENTS.md` and inspect a nearby route, `components/ContentPage.tsx`, and `components/Navbar.tsx`.
2. Add the route as `pages/<route>.tsx`. Reuse `ContentPage` for the title, description, main content area, and footer. Use semantic headings to organize content and `next/link` for internal links.
3. Add the route and a clear label to the `navLinks` list in `components/Navbar.tsx`. Keep the existing links and router-based active state intact.
4. Run `pnpm lint` and `pnpm typecheck`. If either fails, report the exact failure and compare it with the accepted baseline before proceeding.
5. Smoke-check the new route, its page title and headings, its navigation link and active state, and the existing routes that share the navigation and page layout.

Keep the change scoped to the requested page and navigation. Do not duplicate the shared page shell or replace the site's existing route conventions.
