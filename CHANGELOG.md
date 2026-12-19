# Decision log — Character Catalog (Task 2)

## 2026-12-19 — Styling approach: Tailwind CSS v4

- **Did:** Added `tailwindcss` + `@tailwindcss/vite` as dependencies, registered the `tailwindcss()` plugin in `vite.config.ts`, created `src/index.css` with `@import 'tailwindcss'` and imported it from `src/main.tsx`. Defined a design-token layer in an `@theme` block (colors for surfaces/text/status, a spacing scale, radii, a type scale, shadows) plus base `body` / `#root` rules.
- **Options considered:** Tailwind utility classes vs. CSS Modules vs. plain/vanilla CSS files. Criteria weighed: how styling scales as the component tree grows (list → card → detail), readability of the JSX the student has to defend, authoring speed, build/tooling cost, and whether the choice affects test selectors (it does not — RTL and Playwright select on roles/text, not classes). Scope note: component libraries (MUI/AntD/Chakra and Tailwind component kits) are out for this task; Tailwind as a utility CSS framework is not one.
- **Decision & justification:** Chose Tailwind — "utility classes keep styles next to markup, faster than writing css files."
- **Concepts explained:** The utility-framework vs. component-library distinction and why only the latter is excluded here; `@theme` as the place custom tokens become usable utilities; why class names should stay out of test selectors.
- **TODO:** `--layout-max-width` in `:root` is unused — `#root` reads `--container-layout` from `@theme`, so the same value (1448px) is declared twice; student to pick a single source. Remove the `className="text-red-600"` smoke-test class from the placeholder `App.tsx`. Router choice (React Router vs. TanStack Router) still open — next decision point.
