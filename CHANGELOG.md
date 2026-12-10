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
