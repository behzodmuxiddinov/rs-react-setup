# Decision log — Mini-shop (Task 3)

## 2026-12-25 — State library choice: Zustand

- **Did:** Added `zustand@^5.1.1` to `dependencies` (`package.json`, `pnpm-lock.yaml`). No store code written yet.
- **Options considered:** Redux Toolkit vs Zustand. Criteria weighed: how each provides selective subscriptions (needed for the partial-update requirement), structure vs boilerplate, immutability model (Immer reducers vs `set`), built-in persistence for the cart, and how the store is reset between tests. Reading pointed to: `docs/state-management.md` — _Theory_ (both paths) and _Questions to weigh_. Noted the Task 4 pairing (Redux Toolkit → RTK Query, Zustand → TanStack Query) as a consequence of the choice.
- **Decision & justification:** Zustand — "I picked zustand because it has less boilerplate and selective subscriptions."
- **Concepts explained:** Selective subscription and why it matters for cart updates; the library pairing with the Task 4 data-fetching layer.
- **TODO:** Store shape / slices not yet decided (cart item shape, what is derived vs stored, which selectors). Context vs store split, persistence approach, router, testing strategy and E2E scope still open.
