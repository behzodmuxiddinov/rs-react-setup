# Decision log — Mini-shop (Task 3)

## 2026-12-25 — State library choice: Zustand

- **Did:** Added `zustand@^5.1.1` to `dependencies` (`package.json`, `pnpm-lock.yaml`). No store code written yet.
- **Options considered:** Redux Toolkit vs Zustand. Criteria weighed: how each provides selective subscriptions (needed for the partial-update requirement), structure vs boilerplate, immutability model (Immer reducers vs `set`), built-in persistence for the cart, and how the store is reset between tests. Reading pointed to: `docs/state-management.md` — _Theory_ (both paths) and _Questions to weigh_. Noted the Task 4 pairing (Redux Toolkit → RTK Query, Zustand → TanStack Query) as a consequence of the choice.
- **Decision & justification:** Zustand — "I picked zustand because it has less boilerplate and selective subscriptions."
- **Concepts explained:** Selective subscription and why it matters for cart updates; the library pairing with the Task 4 data-fetching layer.
- **TODO:** Store shape / slices not yet decided (cart item shape, what is derived vs stored, which selectors). Context vs store split, persistence approach, router, testing strategy and E2E scope still open.

## 2026-12-25 — Router choice: React Router

- **Did:** Added `react-router@^8.5.5` to `dependencies` (`package.json`, `pnpm-lock.yaml`). No routes defined yet.
- **Options considered:** React Router vs TanStack Router vs no router (view state only). Criteria weighed: what "cart persists across navigation" (Feature 4 in `docs/TASK.md`) actually requires, setup cost vs prior familiarity, and fit with the rest of the stack. Reading pointed to: `docs/router.md`. Noted that from v7 the `react-router` package replaces `react-router-dom`.
- **Decision & justification:** React Router — "i chose react-router because i already know it from routing task."
- **Concepts explained:** `react-router` vs `react-router-dom` packaging change in v7+.
- **TODO:** Route list not yet decided (products / cart / 404). Store shape still the open blocker.

## 2026-12-25 — Styling choice: Tailwind CSS

- **Did:** Added `tailwindcss@^4.3.5` and `@tailwindcss/vite@^4.3.5` (devDependencies), wired the plugin into `vite.config.ts`, imported `src/index.css` from `src/main.tsx`. `src/index.css` imports Tailwind, defines a theme token layer under `@theme`, and declares a custom `dark` variant keyed to a `data-theme` attribute.
- **Options considered:** Tailwind vs plain CSS vs CSS modules. Criteria weighed: authoring speed, where theme tokens live, and keeping clear of component libraries (MUI/AntD/Chakra are out; a utility CSS framework is not one). Styling is not graded on this task.
- **Decision & justification:** Tailwind — "i picked tailwind because it's faster than writing plain css."
- **Concepts explained:** Utility CSS framework vs component library and why only the latter is excluded; that the `@custom-variant dark (&:where([data-theme='dark'] ...))` rule presupposes a `data-theme` attribute and therefore anticipates — but does not settle — the theme-state decision.
- **TODO:** Theme state (Context vs Zustand store) still undecided and now partially implied by the CSS — must be decided and justified explicitly, as it is the graded written rationale for Feature 6. Store shape still undecided.
