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

## 2026-12-12 — State ownership: units selector (Feature 2)

- **Did:** No code changed yet. Decided where the `units` value lives, ahead of rewiring
  `src/components/shared/searchBar.tsx`, which currently holds `units` in local `useState` seeded from
  an `initialUnits` prop.
- **Options considered:** (A) `SearchBar` owns `units` in local state and passes it up at submit time
  via `onSearch(city, units)`; (B) the app owns `units` and lends it to the form as a controlled
  `value` + `onChange` pair. Criteria weighed: `SavedLocation.units` is stored per location and
  Feature 4 allows per-item refetch, so the walkthrough of "save London in °C → switch to °F → search
  Paris → refetch London" was used to test which owner can still answer _which units was London saved
  with_; single source of truth vs. a copy that can go stale; the prop-seeds-state trap that `initialUnits`
  currently walks into; and the contrast with `city`, which nothing outside the form needs. Reading
  pointed to: `docs/hooks.md` → _Basic Hooks_ (`useState`), lifting state up.
- **Decision & justification:** Chose **B** — the app owns `units`, the form reports changes. Student:
  "because each saved location will keep its own units for refetch."
- **Concepts explained:** Lifting state up — state belongs at the lowest level that still covers every
  consumer, which is why `units` rises to the app while `city` stays local to the form. Seeding
  `useState` from a prop makes a copy that silently ignores later prop changes; taking the value as a
  prop instead removes the copy and the staleness with it. The controlled `value` + `onChange` shape.
- **TODO:** Apply the rewiring in `SearchBar` (`initialUnits` → required `units` prop, add
  `onUnitsChange`, drop `units` from the `onSearch` signature). Student is deliberately deferring the
  per-location units wiring until the saved-locations collection exists (Feature 4); the ownership call
  above is what makes that possible later.

## 2026-12-12 — Where the fetch lives (Feature 3)

- **Did:** No code yet — decided the mechanism before writing the fetch for Feature 3 (fetch, loading,
  error). Noted that Open-Meteo takes coordinates, not a city name, so one search is two requests
  (geocode → forecast), which is why `SavedLocation` carries `latitude` / `longitude`.
- **Options considered:** (A) fetch directly in the form's `handleSubmit`; (B) submit sets a `query`
  state and a `useEffect` watches it and fetches; (C) wrap either in a custom hook (`useWeather`) —
  flagged as a separate _packaging_ question rather than a competing mechanism. Criteria weighed: what
  actually triggers the fetch (a user event vs. synchronising with something outside React); the
  out-of-order-response race (search London, then Paris, London lands last — what ends up on screen);
  Strict Mode's intentional double-mount in dev and whether it causes duplicate requests; which option
  is easiest to test with the network mocked (Feature 8); and whether the choice still holds for
  Feature 4, where each saved card refetches itself with its own loading state. Reading pointed to:
  `docs/hooks.md` → _Basic Hooks_ (`useEffect`), especially the cleanup function, plus the React docs'
  _You Might Not Need an Effect_.
- **Decision & justification:** Chose **A** — the fetch lives in the submit handler. Student: "because
  the fetch is caused by the user clicking search."
- **Concepts explained:** Effects are for synchronising with systems outside React, not for responding
  to user events — an event handler is the natural home for work a click causes. Open-Meteo's two-step
  geocode-then-forecast flow. That the custom-hook question is about packaging and can be answered
  independently of the mechanism.
- **TODO:** The out-of-order-response race (criterion 2) is **not** solved by choosing A — it still has
  to be handled explicitly, by `AbortController` or by ignoring stale results. Option C (extracting a
  custom hook) is **Deferred by student** — not yet asked as a real choice; revisit once the fetch
  works and Feature 4 creates a second caller. Still owed from earlier steps: the `SearchBar` rewiring
  for app-owned `units`, the `useLocalStorage` unit test, and an `<App />`-level render test.

## 2026-12-13 — Feature 3 implemented; heading fix unblocks the push

- **Did:** Student built out Feature 3 across ~20 commits: `src/services/weatherService.ts`
  (`getLocationCoordinates` → geocoding API, `getWeatherData` → forecast API, with a `WEATHER_UNITS`
  map translating `metric`/`imperial` into Open-Meteo's `temperature_unit` / `wind_speed_unit` /
  `precipitation_unit`); `src/types/weather.type.ts`; and the presentation components
  `weatherDataCard`, `weatherHeader`, `weatherDetails`, plus `cityInput`, `unitSelector` and
  `ui/segment` split out of the original `SearchBar`. `App` now owns `city`, `unit`, `weather`,
  `isLoading` and `error`, and `handleSearch` runs geocode-then-forecast in a `try/catch/finally`.
  The `SearchBar` rewiring decided on 2026-12-12 was applied (`unit` + `setUnit` passed down).
  Separately, `git push` was failing: the `.husky/pre-push` hook runs `pnpm test`, and the starter's
  `src/App.test.tsx` asserts `getByRole('heading', …)` while `Header` rendered the title as a styled
  `<p>`. Student changed it to `<h1>` (`b139ec6`); suite green, 22 commits pushed.
- **Options considered:** For the failing test — (A) change the component to render a real heading
  element; (B) change the test to query by text instead of by role. Criteria weighed: what a user
  navigating by headings with a screen reader actually finds on the page, and which fix improves that
  versus which one conceals it. Noted that `git push --no-verify` would bypass the hook but only
  defers the problem, since Feature 8 requires a green suite regardless.
- **Decision & justification:** Chose **A** — `<p>` → `<h1 className="text-2xl capitalize font-semibold">`.
  Student identified the fix from the accessibility framing and applied it directly.
- **Concepts explained:** CSS size is not semantics — `text-2xl` makes a paragraph look like a heading
  without giving it the heading role, which is exactly what RTL's role query refused to match. The
  accessible name comes from DOM text, not from CSS, so `capitalize` does not change what is announced.
  Why a pre-push hook failure looks like a git problem but is not one. Noted that this validated the
  student's own 2026-12-11 rule: the App-level test caught a real defect in `Header` that an isolated
  `Header` test, written against the existing markup, would have missed.
- **TODO:** Review pending on the Feature 3 code — the out-of-order-response race is still unhandled
  (open since 2026-12-12); `getWeatherData` guards coordinates with `if (!lat || !lng)`, which rejects
  the valid value `0`; `response.json()` is typed `any` and cast with `as`, so the API boundary is
  unvalidated; `location` state is stored but never read; `prevCity` is set from `city` rather than
  from the resolved result. Still owed: `useLocalStorage` unit test, tests for the service and the
  error path, and the custom-hook packaging question (deferred 2026-12-12).

## 2026-12-13 — Feature 3 review fixes

- **Did:** Student worked through the review of the Feature 3 code. In `weatherService.ts`, the
  coordinate guard `if (!lat || !lng)` became `if (isNaN(lat) || isNaN(lng))` — the original rejected
  the valid value `0`, i.e. the equator and the prime meridian — and the thrown `Error` became a
  `TypeError`, clearing an `unicorn(prefer-type-error)` lint warning. The `as GeoLocation` assertion on
  the geocoding result was dropped. In `App.tsx`, the write-only `location` state was deleted, and
  `prevCity` was renamed `resolvedCity` and is now set from the geocoder's `name` rather than from the
  untrimmed `city` input. Lint, format, typecheck and tests all green.
- **Options considered:** For the card's label — (A) show the text the user typed; (B) show the name
  the geocoder resolved. Criteria weighed: a fuzzy match means `londn` can return London, so A can
  label real weather with a typo; B tells the user _which_ Paris they got, since `GeoLocation` carries
  `name` and usually `country` / `admin1`; and Feature 4 persists `SavedLocation.name`, so mislabelled
  entries would outlive the search. Student first explained and defended A on predictability grounds —
  it matches what is still in the input — then moved to B.
- **Decision & justification:** Chose **B** — label from the resolved `name`. Student's earlier
  reasoning for A ("hold the city name we already have, show it in the input and the card") was sound
  for predictability; the mismatch and trimming cases moved them.
- **Concepts explained:** `0` is falsy, so `!x` is the wrong test for "this number is missing" when `0`
  is in range. Global `isNaN` coerces its argument (`isNaN(undefined)` is `true`) while `Number.isNaN`
  does not (`Number.isNaN(undefined)` is `false`) — which matters because these values arrive from
  `response.json()` and are untyped at runtime. Dropping an `as` assertion silences the compiler
  without making the value safer. Naming state for what it holds rather than for when it was set.
- **TODO:** `TypeError('Geolocation expected')` still reaches the user, because `App`'s `catch` puts
  `err.message` straight on screen — programmer-error messages vs. human-readable ones is unresolved
  (Feature 3 asks for the latter). Two review items still open and both unaddressed: the
  **out-of-order-response race** (open since 2026-12-12) and the **untyped API boundary**
  (`response.json()` is `any` in both service functions). Still owed: `useLocalStorage` unit test,
  service and error-path tests, custom-hook packaging question (deferred 2026-12-12).

## 2026-12-14 — Saved-locations collection: `useState` vs `useReducer` (Feature 4)

- **Did:** Student built the Feature 4 scaffolding — `useSavedLocations` (add / remove / per-item
  refresh over a `SavedLocation[]` persisted through `useLocalStorage`), `useSaveLocation`,
  `useWeatherSearch`, `savedLocations` / `savedLocationItem` / `emptyDataCard` / `errorDataCard` /
  `weatherIndicator` components, and `types/savedLocations.type.ts`. Two problems were then worked
  through. First a hard `react-hooks(rules-of-hooks)` **error**: `WeatherDataCard` called
  `useSaveLocation` _after_ an early `return <EmptyDataCard/>` for `weather === null`, so the hook
  count changed between renders; fixed by moving the call above the early return, with the null guard
  kept inside the handler. Second, `max-lines-per-function` (74 lines) on `useSavedLocations`: the bulk
  was four inline copies of "walk the array and patch one item", three of them inside `handleRefresh`
  alone. Student extracted a curried `updateByCoords(lat, lng, patch)` helper and reduced the hook to
  ~50 lines. Lint exits 0, typecheck and tests green.
- **Options considered:** (A) `useState` for the collection, with update logic inline or in helpers;
  (B) `useReducer`, with a reducer function outside the component. Criteria weighed: whether the option
  collapses the repeated array-patching into one place; how the per-item `idle → loading →
success/error` lifecycle is expressed; whether `useReducer` can coexist with `useLocalStorage`,
  which hands back `[value, setValue]` rather than owning its own state; and — flagged as the heaviest
  criterion, since Feature 8 requires it — what each option demands in order to unit-test _"a failed
  refresh marks that one item `error` and leaves the others untouched"_ without rendering anything.
  Reading pointed to: `docs/hooks.md` → _Basic Hooks_ (`useState`) and _Advanced Hooks_ (`useReducer`),
  in particular the reducer's signature and its being a plain function outside the component.
- **Decision & justification:** Chose **A** — stay on `useState` via `useLocalStorage`, with the
  `updateByCoords` helper. Student: "the helper fixed the duplication and i didn't need a reducer."
- **Concepts explained:** Rules of Hooks and why an early `return` above a hook call breaks hook
  ordering — the linter's complaint was about call _order_, not about the hook itself. That a `use`
  prefix is a promise to the linter: `useSaveLocation` calls no hooks at all and is a plain function
  wearing the name, which is why calling it conditionally was flagged. That a `max-lines-per-function`
  warning is a symptom — the duplication, not the line count, was the thing worth fixing.
- **TODO:** The testability criterion above was not part of the student's stated reasoning and is still
  to be demonstrated — the Feature 8 test of the update logic will show whether `updateByCoords` and
  the inline `setLocations` callbacks can be exercised without rendering. Carried: the **coordinate
  lookup bug** — `handleRefresh` patches `loading` and `error` by the _requested_ `lat`/`lng` but
  `success` by the API's _returned_ `latitude`/`longitude`, which Open-Meteo snaps to its grid cell, so
  a successful refresh can match no item and strand it on `loading` (an `id` lookup is available and
  unused); `SavedLocation` still diverges from the spec's fixed `weather?: { tempC; code; fetchedAt:
number }`; the search race; the untyped `response.json()` boundary. Two files fail `pnpm format`.

## 2026-12-14 — Note: add / remove / refresh behaviour was not put to the student as a decision

Reconciling the log against the code: `handleAdd`, `handleRemove` and `handleRefresh` are recorded as
_implemented_ in the entry above, but the design choices inside them were never presented as choices.
That is a gap in the coaching, not a skip by the student.

- **Did:** No code change — a record of what was built without an accompanying decision. Confirmed one
  behaviour that is correct and traceable to an earlier decision: `savedLocationItem.tsx` refreshes with
  `unit: location.units`, the item's own stored units rather than the app's current selector, which is
  what the 2026-12-12 units-ownership decision was for and what `SavedLocation.units` exists to carry.
- **Options considered:** Not presented at the time. The open questions are (a) **how an item is
  identified** — the hook currently uses three different rules: `handleRemove` matches on `id`,
  `handleRefresh` on a `latitude`/`longitude` pair, `handleAdd` dedupes on lowercased `name`;
  (b) **what `handleAdd` does on a duplicate** — it currently replaces the existing entry, where
  ignoring it or surfacing a message were alternatives; (c) **the `handleRefresh` signature** —
  `{ lat, lng, unit }` versus an `id`, which also decides whether the caller or the hook reads the
  stored units.
- **Decision & justification:** Unresolved (not student's call) — these were never asked. Question (a)
  is being put to the student now, since it is also the fix for the coordinate-matching bug carried in
  the entry above.
- **Concepts explained:** None this step.
- **TODO:** Resolve (a) first — it subsumes the coordinate bug. Then (b) and (c), which are cheaper
  once identity is settled.

## 2026-12-14 — Item identity in the saved-locations collection (Feature 4)

- **Did:** Decided the identity rule before rewriting `handleRefresh`. The hook currently uses three
  different rules — `handleRemove` on `id`, `handleRefresh` on a `latitude`/`longitude` pair,
  `handleAdd` on lowercased `name`.
- **Options considered:** (A) by `id`; (B) by coordinates; (C) by name. Criteria weighed: whether the
  key is stable across a round trip (an `id` is minted once by `crypto.randomUUID()`, whereas
  Open-Meteo snaps coordinates to its grid cell and returns different numbers from those sent, and
  names come from both user input and the geocoder); the reliability of `===` on floats that have
  passed through a URL, JSON and `localStorage`; whether two saved items could collide on the key;
  what `id` is in the spec's fixed `SavedLocation` shape for; and whether different operations using
  different rules is defensible or merely how the code grew. Noted that `handleAdd` is a separate
  question — "is this the same place the user already saved?" is identity-in-the-world, and a new item
  has no `id` to match on yet. Reading pointed to: `docs/TASK.md` → Feature 4 and the `SavedLocation`
  shape.
- **Decision & justification:** Chose **A** — identify by `id`. Student: "by id, it never changes."
- **Concepts explained:** A lookup key has to be stable across the round trip; the coordinate bug was
  a direct consequence of keying on a value the API is free to change. Identity-in-the-list (`id`) vs.
  identity-in-the-world (same place already saved), and why the two can legitimately use different
  rules.
- **TODO:** Apply it — `updateByCoords` → `updateById`, and `handleRefresh` keyed on `id`. Open
  follow-on: whether `handleRefresh` takes `id` alone and reads `latitude` / `longitude` / `units` from
  the stored item, or continues to receive them from the caller. `handleAdd`'s duplicate rule (b) and
  the refresh signature (c) from the previous note are still unresolved.

## 2026-12-14 — Error Boundary design & placement (Feature 7)

- **Did:** Student wrote `src/components/common/errorBoundary.tsx` — a class component (the one place
  a class is allowed, since hooks cannot catch render errors) with `getDerivedStateFromError`
  normalising a thrown value to an `Error`, an injectable `fallback` render prop, an optional
  `onReset`, and `resetKeys` compared with `Object.is` in `componentDidUpdate` so the boundary clears
  itself when the underlying data changes. The default fallback carries `role="alert"`, a "Try again"
  button wired to `reset`, and `error.message` shown only under `import.meta.env.DEV`. Mounted in
  three places: one at the root in `main.tsx`, and two scoped inside `App` — around the weather card
  (`resetKeys={[weather, error]}`) and around the saved list (`resetKeys={[locations]}`).
- **Options considered:** Placement — a single root boundary, per-subtree boundaries, or both.
  Recovery — a reset button, automatic reset on data change, or no recovery path. Fallback content —
  full error detail, a generic message, or environment-dependent. Criteria weighed: which subtree each
  boundary can actually catch (a boundary never catches errors thrown by the component it renders
  inside, only by its children); whether one failing subtree should take down the whole page; what
  stops "Try again" from looping straight back into the fallback when the cause persists; and what is
  safe to show a user versus useful to a developer. Reading pointed to: `docs/README.md` → the Error
  Boundary link.
- **Decision & justification:** Root **plus** scoped boundaries. Student: "the root catches everything
  they can't: Header and SearchBar, which sit outside both; errors in App's own render, including both
  hooks, since useSavedLocations and useLocalStorage run in App." On the retry loop: "nothing stops it
  but it isn't an infinite loop: each click is one render, and resetKeys only resets when the keys
  actually change between renders." On the DEV-only error detail: "hiding `error.message` is
  deliberate: it's written for developers, means nothing to users, and can leak internals such as
  field names or API details."
- **Concepts explained:** Why the Error Boundary is the single permitted class component — hooks have
  no equivalent of `getDerivedStateFromError`/`componentDidCatch`. The split between those two: the
  first runs in the render phase and must stay pure, the second runs in the commit phase and is where
  side effects such as logging belong, and is the only place `errorInfo.componentStack` is available.
- **TODO:** Two Feature 7 requirements are not met yet — **nothing is logged** (no `componentDidCatch`;
  `getDerivedStateFromError` only sets state), and there is **no test-trigger button** anywhere in the
  app. Two files fail `pnpm format` — the boundary is 4-space indented, oxfmt wants 2.

## 2026-12-14 — Error Boundary logging & test trigger complete (Feature 7)

- **Did:** Added `componentDidCatch(error, info)` to `ErrorBoundary` — it calls an optional `onError`
  prop if supplied, otherwise logs `console.error('[ErrorBoundary]', error, info.componentStack)`.
  Added `src/components/shared/crashTestButton.tsx`: a "Simulate crash" button whose `onClick` sets
  `shouldCrash` state, so the _re-render_ throws rather than the handler. First mounted as a sibling of
  the two scoped boundaries in `App`, then moved inside `WeatherDataCard` and `EmptyDataCard`, which
  both sit under the card boundary.
- **Options considered:** Trigger placement — outside the scoped boundaries (caught only by the root
  boundary in `main.tsx`), or inside one of them. Criteria weighed: which claim about the boundary
  architecture a reviewer actually gets to see proved. Mounted outside, the whole page is replaced by
  the root fallback and the scoped boundaries are never exercised; mounted inside, the failure is
  visibly contained to one panel while the saved-locations list beside it keeps working — which is the
  design the student argued for when choosing root-plus-scoped placement.
- **Decision & justification:** Moved the trigger inside the card subtree, so the demonstration matches
  the containment claim rather than contradicting it.
- **Concepts explained:** Error boundaries catch render-phase errors only — a `throw` inside an
  `onClick` handler escapes to the console uncaught, because handlers run outside React's rendering.
  The working shape is therefore _set state → re-render → throw_. `componentDidCatch` runs in the
  commit phase, which is why logging belongs there and not in `getDerivedStateFromError`, and why
  `info.componentStack` (the React tree path to the thrower) is only available there.
- **TODO:** `App.tsx` still imports `CrashTestButton` after the move — a `no-unused-vars` lint **error**
  and `TS6133`, so the build is currently red. Four files fail `pnpm format`. Unverified in the
  browser: whether "Try again" actually recovers, since `shouldCrash` lives in the trigger's own state
  and `resetKeys={[weather, error]}` may not clear it.

## 2026-12-14 — `useLocalStorage` unit tests; coverage baseline (Feature 8)

- **Did:** Student wrote `src/hooks/useLocalStorage/useLocalStorage.test.ts` — 10 tests under two
  `describe` blocks, using `renderHook` and `act`. Covers: returning `initialValue` when nothing is
  stored; reading and parsing an existing value; falling back to `initialValue` on invalid JSON;
  falling back when `getItem` itself throws (mocked via `vi.spyOn(Storage.prototype, …)`); reading
  storage only once across re-renders; writing the initial value on mount; updating state and storage
  through `setValue`; the functional-updater form; the value surviving unmount and a fresh mount; and
  two keys staying independent. Suite is 11 passing across 2 files. First coverage run recorded the
  baseline: **statements 42.28%, branches 23.07%, functions 32.25%, lines 43.71%** against the task's
  80 / 50 / 50 / 80 thresholds — largest gaps are `weatherService.ts` (16.6%), `useSavedLocations.ts`
  (23.1%), `savedLocationItem.tsx` (23.1%), `useWeatherSearch.ts` (31.3%), `searchBar.tsx` (38.5%).
- **Options considered:** `max-lines-per-function` warns on the file (the outer `describe` callback
  counts as a 100-line function). Student's first instinct was to delete test cases to satisfy it.
  Options put instead: (A) an `overrides` entry in `.oxlintrc.json` disabling the rule for
  `**/*.test.{ts,tsx}`; (B) splitting the file along its two inner `describe` blocks; (C) leaving the
  warning in place, since `pnpm lint` exits 0 and nothing is blocked. Criteria weighed: whether the
  rule says anything true about a test file, whether production code would lose protection, and how a
  reviewer would read a disabled rule in the config. Deleting tests was set aside as the one option
  that trades a 20-point coverage requirement for a cosmetic warning.
- **Decision & justification:** Chose **C** — keep every test, change no configuration. Student: "no we
  dont turn anything off, just log it."
- **Concepts explained:** A linter encodes defaults someone else chose, not a specification —
  `max-lines-per-function` targets production functions that have grown too many responsibilities,
  while a long `describe` means a unit has many behaviours worth checking. Reading what a rule is for
  and deciding whether it applies is part of the work. Also discussed: `keeps the value after unmount
and a fresh mount` is the strongest test in the file because it asserts user-visible behaviour
  rather than mechanism, whereas `reads storage only once` asserts a `getItem` call count — a claim
  about implementation that would break under an equivalent `useMemo` rewrite, which sits awkwardly
  with the student's own 2026-12-11 behaviour-not-implementation rule.
- **TODO:** No test yet for `setItem` throwing (quota exceeded / Safari private mode), which happens
  inside an effect. Next coverage targets: `useSavedLocations` update logic — which will also settle
  whether the 2026-12-14 `useState` choice allows _"a failed refresh marks one item error and leaves
  the others alone"_ to be tested without rendering — and `weatherService` with `fetch` mocked.

## 2026-12-14 — Tests for the remaining custom hooks (Feature 8)

- **Did:** Student added `useSavedLocations.test.ts`, `useSaveLocation.test.ts` and
  `useWeatherSearch.test.ts`, each alongside its hook, and moved the hooks into per-hook folders. Suite
  is now **46 passing across 5 files**; coverage rose from the 42.28% baseline to **statements 63.42%,
  branches 40.38%, functions 58.06%, lines 63.47%** — functions now clears its 50% threshold.
  `useSavedLocations.test.ts` mocks the service module with `vi.mock('../../services/weatherService')`
  so no real request runs, and covers initial state from `localStorage`, add (append and
  case-insensitive in-place replace), remove (including an unknown id), and refresh across the full
  lifecycle: the API being called with the requested coordinates and unit, `loading` set while pending
  with the previous error cleared, success storing rounded temp / time / unit, the no-`T` fallback
  branch, the error path, the non-`Error` thrown-value fallback, that only the refreshed item changes,
  and that a location removed mid-flight is not resurrected when its response lands.
  Also confirmed: the coordinate-matching bug is fixed — `updateByCoords` is now `updateById` and
  `handleRefresh` keys every patch on `id`, implementing the 2026-12-14 identity decision.
- **Options considered:** Not a decision point — this was the student applying the earlier testing
  strategy (2026-12-11) and identity decision (2026-12-14) to the remaining hooks.
- **Decision & justification:** n/a — implementation of decisions already logged.
- **Concepts explained:** Module mocking with `vi.mock` plus `vi.mocked` for typed access to the
  stubbed function, as the spec's "no real network in tests" requires. Noted that two of these tests
  are regression tests rather than coverage filler: _"updates the item even when the API returns
  different coordinates"_ pins the behaviour that the coordinate bug violated, and _"does not bring
  back a location removed while its refresh was pending"_ pins a race the student was not asked to
  handle.
- **TODO:** This settles the criterion left open when `useState` was chosen over `useReducer` on
  2026-12-14 — the per-item update logic proved testable in isolation through `renderHook`, without a
  component tree, a DOM or a network, though not as a standalone importable function. Remaining
  coverage gaps: `weatherService.ts` 16.6% (needs `fetch` mocked), `savedLocationItem.tsx` 23.1%,
  `errorBoundary.tsx` 25%, `weatherDetails.tsx` 25%, `searchBar.tsx` 38.5%. Branches at 40.38% is the
  nearest failing threshold (needs 50%); statements and lines need 80%.
