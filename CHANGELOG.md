# Decision log — Weather Dashboard (Task 1)

## 2026-12-10 — Custom hook `useLocalStorage` (Feature 5)

- **Did:** Added `src/hooks/useLocalStorage.ts`. First draft was an operations-style utility
  (`{ method: 'get' | 'set' | 'remove' | 'clear', key, parse, stringify, value }`) with standalone
  `getLocalStorage` / `setLocalStorage` / `removeLocalStorage` / `clearLocalStorage` helpers and a
  `TLocalStorage` type. Student then reshaped it into a generic `useLocalStorage<T>(key, initialValue)`
  that holds the value in `useState` with a lazy initializer reading `localStorage` once on mount,
  persists via `useEffect` on `[key, value]`, falls back to `initialValue` on a JSON parse failure,
  and returns `[value, setValue] as const`.
- **Options considered:** (A) `useState`-shaped `useLocalStorage<T>(key, initialValue)` returning
  `[value, setValue]`; (B) operations-object entry point taking `{ method, key, value }`; (C) hook
  returning named helpers `{ value, set, remove }`; (D) plain non-hook storage module plus a thin hook
  on top. Criteria weighed: Rules of Hooks (can each operation be invoked where it is needed — render
  vs. event handler), what causes the re-render, reusability across components and keys, type safety
  with no `any`, testability under `renderHook`, and robustness against corrupt or unavailable storage.
  Reading pointed to: `docs/hooks.md` → _Custom Hooks_ (Reusing Logic with Custom Hooks) and
  _Basic Hooks_ (`useState` lazy initializer, `useEffect`); React Rules of Hooks.
- **Decision & justification:** Chose **A**. Student: "shape A returns the current state and function
  which updates the state, it allows custom hook encapsulates reusable stateful logic."
- **Concepts explained:** A custom hook is a function that calls other hooks — reusable _stateless_
  logic only needs a plain function; hooks exist for logic that plugs into React's render cycle.
  Custom hooks share logic, not state: two components calling the same hook each get their own
  independent `useState`. Rules of Hooks (top level of a component or another hook only — which is
  why option B could not work, since `remove` is only meaningful from an event handler). Why
  `useState` takes a lazy initializer function rather than a computed value. `JSON.parse` returns
  `any`, so an inferred return type can silently become `any` without the keyword ever being written
  — demonstrated against the first draft, fixed by the generic in A.
- **TODO:** Fix outstanding `pnpm lint` errors (empty `src/hooks/index.ts`, negated condition) and
  `pnpm format` issues; decide whether the now-unused `TLocalStorage` type is removed; decide whether
  to validate the parsed shape (a successful `JSON.parse` of the wrong shape is still accepted as `T`);
  consider the mount-time write and the `key`-change behaviour of the persist effect; unit test for the
  hook still owed (Feature 8).

## 2026-12-10 — Styling approach: Tailwind CSS

- **Did:** Added Tailwind v4 via the `@tailwindcss/vite` plugin — registered in `vite.config.ts`, `@import 'tailwindcss'` in `src/index.css`, imported from `src/main.tsx`. No styles written yet; this is setup only. Committed as `build: tailwindcss`.
- **Options considered:** plain CSS files, CSS Modules (built into Vite, zero config), Tailwind utility classes. Criteria weighed: setup cost vs. payoff at this app size; effect on Feature 8 tests (RTL queries by role/text, so class names stay implementation detail unless asserted on); where remaining learning time goes, given the task is graded on React fundamentals rather than CSS; whether named scopes help or hinder; build and deploy impact. Noted that Tailwind is a CSS framework and not a component library — it ships no components — so the MUI/AntD prohibition does not cover it, though it is not part of the declared stack either. Reading pointed to: Vite — CSS & CSS Modules; Tailwind — install with Vite.
- **Decision & justification:** Chose Tailwind. Student: "i know tailwind already so it's faster for me."
- **Concepts explained:** Component library vs. CSS framework — Tailwind ships no components, so every element is still built by hand. Build-time vs. runtime dependencies and which section of `package.json` each belongs in.
- **Skills used:** /log-decision
- **TODO:** Move `tailwindcss` and `@tailwindcss/vite` from `dependencies` to `devDependencies`.

## 2026-12-11 — Testing strategy: zero-branch presentational components (Feature 8)

- **Did:** No test written for `src/components/layout/header.tsx`. Established the general rule for
  presentational components rather than deciding this one component in isolation; no code changed.
- **Options considered:** (A) dedicated unit test rendering `Header` and asserting the heading and
  tagline are visible; (B) skip it entirely and spend the test budget on the update logic, the custom
  hook, loading/error UI and the boundary fallback; (C) no isolated test, but let it be covered
  incidentally by a higher-level `<App />` render test. Criteria weighed: what realistic bug the test
  would catch (vs. failing only on a deliberate copy edit); user-visible behavior vs. an implementation
  detail / snapshot of today's copy; the coverage math against the task's ≥80% statement and ≥50%
  branch-function-line thresholds, and where effort buys the most of it; maintenance cost per test;
  and the fact that the answer here sets a rule applying to every component of this shape. Reading
  pointed to: `docs/README.md` → the Vitest and React Testing Library links, specifically RTL's guiding
  principle on tests resembling how software is used.
- **Decision & justification:** Chose **C**. Student: "skip it — zero-branch presentational components
  get covered by App tests."
- **Concepts explained:** A test whose only failure mode is an intentional copy change is a maintenance
  cost without a payoff. Incidental coverage from an integration-level render vs. coverage bought one
  isolated unit test at a time. Framed the question as a reusable rule so it is decided once rather
  than per component.
- **TODO:** The rule only holds if an `<App />`-level render test actually exists — that test is now
  owed, and until it lands `Header` has no coverage at all. Carried over from the previous step:
  outstanding `pnpm lint` / `pnpm format` errors, the unused `TLocalStorage` type, and the still-owed
  unit test for `useLocalStorage`.
