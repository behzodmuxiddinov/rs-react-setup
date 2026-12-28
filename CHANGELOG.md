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

## 2026-12-25 — Routing skeleton (student-written)

- **Did:** Student implemented the routing layer: `src/app/path.ts` (`ROUTES` const object, `as const`), `src/app/router.tsx` (`createBrowserRouter` with a `RootLayout` parent, index route redirecting to `/catalog?page=1`, catalog / about / splat children, `errorElement`, `hydrateFallbackElement`), `src/layouts/rootLayout.tsx` (`Outlet`), and placeholder `src/components/header.tsx`, `src/components/loader.tsx`, `src/components/error/errorMessage.tsx`, plus `catalogPage` / `aboutPage` / `notFoundPage`. `src/main.tsx` now renders `RouterProvider` instead of `App`. Implements the already-logged React Router decision.
- **Options considered:** Route list and folder layout (feature-folder pages vs flat), and whether the 404 is a splat route or a router-level `errorElement`. Not put to the student as an explicit decision point before they built it.
- **Decision & justification:** Unresolved (not student's call) — the route-structure question was never asked; the student chose a structure while implementing. The library choice it rests on is logged and justified above.
- **Concepts explained:** Reviewed the student's code — orphaned `App.tsx` / `App.test.tsx` after the `RouterProvider` switch, `ROUTES.notFound` declared but `'*'` hard-coded at the use site, commented-out `catalogLoader` import, `hydrateFallbackElement` without SSR hydration, and no `/cart` route yet despite Feature 4 requiring the cart to survive navigation.
- **Verification:** `pnpm lint` clean, `pnpm exec tsc --noEmit` clean, `pnpm test` 1/1 passing. `pnpm format` fails on all 8 new files (4-space indent vs oxfmt's 2) — needs `pnpm format:fix`.
- **TODO:** Store shape and theme-state (Context vs store) still undecided — both blocking. `/cart` route missing. `App.tsx` dead code.

## 2026-12-25 — Theme state and cart item shape

- **Did:** No code. Put two open design decisions to the student: (A) where theme state lives, (B) the cart item shape.
- **Options considered:** (A) React Context vs the Zustand store for the theme value — criteria: how often the value changes, how many components read it, and Context's lack of selective subscription. Reading: `docs/context-api.md`. (B) `{ id, quantity }` vs a full product copy `{ id, title, price, image, quantity }` — criteria: what the cart page can render after a reload before products are fetched, and which shape can show a stale price. Reading: `docs/state-management.md`.
- **Decision & justification:**
  - (A) Student answered "i will use zustand", with no reason given. Coach then surfaced that `docs/TASK.md` Feature 5 (15 pts) _requires_ the theme switch to be implemented with the Context API, so this is constrained by the spec rather than open. Pick pending revision; the graded part (Feature 6, 5 pts — the written why-Context-not-store rationale) is still owed in the student's own words.
  - (B) Deferred by student — "we make decision later". Revisit before any cart store code is written; it blocks the store shape.
- **Concepts explained:** Context has no selective subscription (every consumer re-renders on value change), so it suits rarely-changing cross-cutting values; a store with selectors suits frequently-changing state like the cart. Feature 5 mandates Context for theme; Feature 6 grades the articulated reason.
- **TODO:** (A) confirm theme-in-Context and write the Feature 6 rationale. (B) cart item shape still open — gates the store.

> **2026-12-25 — Note:** `CHANGELOG.md` was edited directly by the student (not through the AI-maintained record) — the three entries covering the product-fetching layer were discarded. At the student's request the log now records the **current state** of a piece of work rather than each successive edit; the discarded work is restated below as one entry.

## 2026-12-25 — Product data loading for the catalog (student-written, current state)

- **Did:** Student built the product-fetching layer:
  - `src/types/product.type.ts` — `Product` interface matching the FakeStore API shape.
  - `src/services/catalogService.ts` — `getProducts(): Promise<Product[]>` fetching `https://fakestoreapi.com/products`; returns `[]` on 404, throws on other non-ok responses.
  - `src/pages/catalogPage/catalogLoader.ts` — route loader calling `getProducts()`, wrapped in try/catch that re-throws an `Error`.
  - `src/app/router.tsx` — `catalogLoader` wired to the `/catalog` route; index redirect simplified to `ROUTES.catalog`.
- **Options considered:** Where product data is fetched — a React Router `loader` vs fetching inside the component vs holding products in the Zustand store. Criteria: products are server data the app does not own, versus the cart which is client state; and the Task 4 pairing (Zustand → TanStack Query) which would replace a loader-based approach.
- **Decision & justification:** Unresolved (not student's call) — the coach flagged the loader during review but never put it as an explicit decision point with criteria beforehand, so there was nothing to justify at the time. The student has settled in practice that products are **not** store state; the one-line reason is still owed.
- **Concepts explained:** Object-spreading an array yields index-keyed properties rather than an array (an earlier `return { ...data }` bug, since fixed); `response.json()` is untyped at runtime so the `Promise<Product[]>` annotation is an assertion, not a guarantee; React Router forwards any thrown value to the route's `errorElement`; mapping 404 to `[]` makes an empty catalog a success path the page must render.
- **Verification:** `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm format` all clean.
- **TODO:** `catalogService.ts` error string still reads "Failed to load characters". Catalog page still renders a placeholder — loader data not consumed yet. Cart item shape deferred (blocking the store). Feature 6 Context-vs-store rationale owed.

## 2026-12-25 — Catalog page and product card (student-written)

- **Did:** Student connected the catalog to its loader and built the card UI:
  - `src/pages/catalogPage/catalogPage.tsx` — reads `useLoaderData<typeof catalogLoader>()` and renders a responsive grid of `ProductCard`.
  - `src/components/productCard.tsx` — image, title, formatted price, a rotating tint class per product id, and either an "add" button or a `QuantityStepper` depending on a `quantity` prop. Takes `quantity`, `onAdd`, `onUpdateQuantity` as optional props.
  - `src/components/quantityStepper.tsx` — increment/decrement control with `min`/`max` guards and aria-labels.
  - `src/pages/catalogPage/catalogLoader.ts` — annotated `Promise<Product[]>`.
- **Options considered:** How the card gets cart data — props passed down from the page vs the card subscribing to the store itself. Criteria: which components re-render when one product's quantity changes, and whether the page must subscribe to the whole cart to pass props down. Raised in review this session; not settled.
- **Decision & justification:** Unresolved — the props-vs-subscription question was put to the student this session and has not been answered. The current prop signature is provisional and no store exists yet to wire it to.
- **Concepts explained:** Typing loader data via `useLoaderData<typeof catalogLoader>()` instead of casting; that a parent passing cart props down must itself subscribe to the cart, which re-renders the whole grid on any quantity change — the opposite of the selective-subscription argument used to choose Zustand.
- **Code review raised:** `QuantityStepper` uses `<details>` as its wrapper with no `<summary>`, so it renders as a collapsed disclosure widget and hides its buttons; `console.log(data)` left in `catalogPage.tsx`; empty-catalog case (`[]` from a 404) renders an empty grid with no message; dead `typeof id === 'number'` branch in `productCard.tsx` since `Product['id']` is typed `number`; `group-hover:scale-105` on the image with no `group` class on the article; UI strings mix English and Uzbek ("Savatga", "miqdori") which will also decide E2E locator text.
- **Verification:** `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm format` all clean.
- **TODO:** Cart item shape still deferred (blocking the store). Feature 6 rationale owed. "Failed to load characters" string still in `catalogService.ts`.

## 2026-12-25 — Review fixes: stepper element, stray log

- **Did:** Student replaced the `<details>` wrapper in `src/components/quantityStepper.tsx` with a `<div>` (the control now renders instead of collapsing) and removed `console.log(data)` from `catalogPage.tsx`. The wrapper's group `aria-label` was dropped in the swap; the individual buttons keep theirs.
- **Decision & justification:** n/a — corrective fixes from code review, no design choice involved.
- **Card props vs store subscription:** still open. Student stated the intent as "functions are for now, we will replace them with actions of store" — a mechanism, not yet a shape: `ProductCard` still declares `quantity`, `onAdd` and `onUpdateQuantity`, which implies the page subscribes and passes data down, while "card calls store actions" implies the card subscribes for itself. Asked the student to say which, and why, in one line.
- **Verification:** `pnpm exec tsc --noEmit` clean; `pnpm format` fails on the two edited files (indentation back to 4 spaces) — needs `pnpm format:fix`.
- **TODO:** Cart item shape still deferred (blocking). Card props-vs-subscription open. Feature 6 rationale owed. "Failed to load characters" string still in `catalogService.ts`.

## 2026-12-25 — Store shape: cart item and component subscription

- **Did:** No code yet — the two decisions that gate the cart store are now settled.
- **Options considered:**
  - Cart item: `{ id, quantity }` vs a copy of the product (`{ id, title, price, image, quantity }`). Criteria: what `/cart` can render after a reload before products are fetched, and which shape can show a price that has since changed on the server.
  - Card data flow: `ProductCard` receives `quantity` + callbacks as props from a subscribing `CatalogPage`, vs the card subscribing to the store itself with its own selector. Criteria: which components re-render when one product's quantity changes (Feature 3 grades partial updates), and testability in isolation.
  - Reading: `docs/state-management.md` (Zustand selectors).
- **Decision & justification:** Student chose **a copy of the product** as the cart item, and **the card subscribes to the store itself**. Declined by student — picks given, no reason offered for either. Justification still owed (one line each).
- **Concepts explained:** A self-contained cart item renders without the catalog loader after a reload but can hold a stale price; a parent that subscribes to the cart in order to pass props down re-renders every card on any quantity change, which is the opposite of the selective-subscription behaviour Zustand was chosen for.
- **TODO:** Justifications owed for both picks. Cart store not yet written. Persistence approach undecided. Feature 6 Context-vs-store rationale owed. Theme not started. `/cart` route missing. "Failed to load characters" string in `catalogService.ts`.

## 2026-12-25 — Cart store (student-written)

- **Did:** Student created `src/store/useCartStore.ts` — a Zustand store with `items: CartItem[]` (`CartItem extends Product` with `quantity`, matching the logged product-copy decision) and actions `addToCart`, `decreaseQuantity` (removes the item at zero), `removeFromCart`, `clearCart`, all via `set` with no mutation. Totals are derived, not stored: `selectTotalCount` and `selectTotalPrice` are exported selector functions. The store is wrapped in Zustand's `persist` middleware under the key `cart`. `CatalogPage` was wired to the store and `ProductCard`'s props changed to `onAdd` / `onDecrease` with a `handleQuantityChange` adapter for the stepper.
- **Options considered:** Persistence — Zustand's `persist` middleware vs a store subscription vs a custom `localStorage` hook. Criteria: where the sync logic lives, rehydration on load, and testability. Not put to the student before implementing.
- **Decision & justification:**
  - Totals derived rather than stored — implements the shape question raised earlier; consistent with avoiding drift between `items` and cached totals.
  - Persistence via `persist` middleware: Unresolved (not student's call) — the persistence decision point was never put to the student with criteria; they chose while implementing. One-line justification owed (Feature 7).
- **Concepts explained / code review raised:**
  - **The wiring contradicts the logged decision.** `CatalogPage` subscribes with `useCartStore((state) => state.items)` and passes `quantity` down as a prop, which is the props-drilling option the student explicitly rejected in favour of "card subscribes to store itself". Because the page subscribes to the whole `items` array, any quantity change re-renders the page and every card in the grid — the behaviour Feature 3 (partial updates, 15 pts) grades against.
  - `items.find(...)` per card is an O(n) lookup inside an O(n) map; a record keyed by id would make each card's lookup O(1).
  - Dead code: the `numericId` block is commented out rather than deleted in `productCard.tsx`; `onAdd?.(product)` keeps optional chaining although `onAdd` is now a required prop.
- **Verification:** `pnpm exec tsc --noEmit` clean; `pnpm test` 1/1 (no store tests yet); `pnpm lint` warns `max-lines-per-function` (54 > 50) on `ProductCard`; `pnpm format` fails on 3 files (indentation back to 4 spaces).
- **TODO:** Reconcile the card wiring with the logged subscription decision. Justifications owed: product-copy, card-subscribes, persistence. No store unit tests yet (Feature 8). `/cart` route and cart page missing. Theme not started (Features 5, 6). "Failed to load characters" string in `catalogService.ts`.

## 2026-12-27 — Header with cart summary and theme toggle (student-written)

- **Did:** Student built `src/components/header.tsx` — sticky header with the shop title, a theme toggle button (sun/moon icons) and a cart button showing item count and total price. Added `src/types/common.type.ts` (`Theme` union + `ThemeTypes` const object) and sun/moon/basket icon components. Exported `CartState` from the store so the header can type its selectors. Theme state is held in `useState` inside `Header`, initialised from `localStorage` under `mini-shop:theme`, and applied to `document.documentElement.dataset.theme` in a `useEffect`.
- **Options considered:** Not a new decision point — the theme implementation was already constrained by `docs/TASK.md` Feature 5, and the Context-vs-store question was logged earlier as still owing the student's rationale.
- **Decision & justification:** Unresolved — the student has not yet confirmed the theme-in-Context decision; the code currently implements neither Context nor the store, but component-local `useState`.
- **Concepts explained / code review raised:**
  - **Theme is local state, not Context.** `useState` inside `Header` means no other component can read or change the theme. Feature 5 (15 pts) requires the switch to be implemented with the Context API, and Feature 6 (5 pts) requires the written rationale. As written, both are unmet.
  - **The card subscription fix from the previous review has not been made.** `ProductCard` still receives `quantity`, `onAdd`, `onDecrease` as props and `CatalogPage` still subscribes to the whole `items` array, so every quantity change re-renders the entire grid — contrary to the student's own logged decision and to Feature 3.
  - The header recomputes the cart totals inline with its own `reduce` calls, duplicating the `selectTotalCount` and `selectTotalPrice` selectors already exported from the store.
  - `onOpenCart` is an optional prop with nothing passing it; the cart button currently does nothing, and there is still no `/cart` route.
  - Applying the theme by writing `document.documentElement.dataset.theme` inside a `useEffect` is the right mechanism and matches the `@custom-variant dark` rule in `index.css`.
- **Verification:** `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm format` all clean; `pnpm test` 1/1 (still no store, component or theme tests).
- **TODO:** Move theme into a Context provider (Feature 5) and write the rationale (Feature 6). Move the cart subscription into `ProductCard` (Feature 3). Reuse the exported total selectors in the header. Justifications owed: product-copy, card-subscribes, persistence middleware. No tests yet (Feature 8), no E2E (Feature 9), `/cart` route missing, "Failed to load characters" string in `catalogService.ts`.

## 2026-12-27 — Theme moved into React Context (student-written)

- **Did:** Student moved the theme out of `Header`'s local state and into a Context: `src/context/themeContext.tsx` holds `ThemeProvider` (owns `theme` state, initialises from `localStorage` under `mini-shop:theme`, applies `document.documentElement.dataset.theme` in a `useEffect`, exposes `theme`, `setTheme`, `toggleTheme`) and a `useTheme` hook that throws when used outside the provider. `src/types/common.type.ts` was renamed to `src/types/theme.type.ts` and gained `ThemeContextValue`. `ThemeProvider` now wraps `RouterProvider` in `main.tsx`. `Header` consumes `useTheme()` and gained an `aria-label` on the toggle that reflects the current theme.
- **Options considered:** Context vs store for the theme — settled earlier: `docs/TASK.md` Feature 5 requires the Context API.
- **Decision & justification:** Theme in React Context, as the spec requires. Student acknowledged the earlier local-state version was a mistake and corrected it unprompted. The Feature 6 written rationale (why theme in Context, cart in the store) is **still owed** in the student's own words.
- **Concepts explained / code review raised:**
  - The context value is a fresh object literal on every `ThemeProvider` render, so every consumer re-renders whenever the provider does, even if `theme` is unchanged — the concrete form of "Context has no selective subscription", and a direct illustration of the Feature 6 argument.
  - `setTheme` is exposed on the context value but nothing uses it; `toggleTheme` covers the use case.
  - React 19 allows `<ThemeContext value={…}>` directly, without `.Provider`.
  - Guarding `useTheme` with a thrown error gives consumers a non-optional type instead of `ThemeContextValue | undefined`.
  - Outstanding from the previous review and **not yet addressed**: `ProductCard` still takes cart props while `CatalogPage` subscribes to the whole `items` array (Feature 3); `Header` still recomputes totals inline instead of using the exported `selectTotalCount` / `selectTotalPrice`.
- **Verification:** `pnpm lint` clean, `pnpm exec tsc --noEmit` clean, `pnpm test` 1/1. `pnpm format` fails on `src/context/themeContext.tsx` (4-space indentation, stray semicolon after the `if` block in `useTheme`).
- **TODO:** Feature 6 rationale. Card subscription (Feature 3). Reuse total selectors in the header. Justifications owed: product-copy, card-subscribes, persistence middleware. No tests yet (Feature 8), no E2E (Feature 9), `/cart` route missing, "Failed to load characters" string in `catalogService.ts`.

## 2026-12-27 — Theme context: memoised value

- **Did:** Student wrapped the context value in `useMemo` and removed the unused `setTheme` from `ThemeContextValue` and the provider's value.
- **Decision & justification:** n/a — refinement following code review, no design choice involved.
- **Concepts explained / code review raised:** `oxlint react(memo-dependencies)` flags the `useMemo` deps as `[theme]` while the value also closes over `toggleTheme`, which is recreated each render. Harmless today because `toggleTheme` only calls `setTheme` with the functional updater, but a stale closure waiting to happen. Two correct fixes offered — `useCallback([])` on `toggleTheme` and list it, or define `toggleTheme` inside the `useMemo` — for the student to choose between.
- **Verification:** `pnpm exec tsc --noEmit` clean; `pnpm lint` one warning (above); `pnpm format` fails on `src/context/themeContext.tsx` (4-space indentation again).
- **TODO:** Unchanged — Feature 6 rationale, card subscription (Feature 3), total selectors in the header, three owed justifications, tests, E2E, `/cart` route, "Failed to load characters" string.

## 2026-12-27 — Cart drawer (student-written)

- **Did:** Student built the cart UI as a slide-over drawer rather than a route: `src/components/cartDrawer.tsx` (native `<dialog>` driven by `showModal()` / `close()` in a `useEffect`, `onCancel` intercepted to call `onClose`), with `drawerHeader.tsx`, `cartItemRow.tsx`, `cartFooter.tsx`, `emptyCartState.tsx` and an `IconX` asset. `QuantityStepper` was reworked to take `onIncrease` / `onDecrease` instead of a single `onChange`. `RootLayout` owns the open/closed state and passes `onOpenCart` to `Header`. Added `src/hooks/useDialogLock.ts` (Escape handler plus `body` scroll lock).
- **Options considered:** Cart surface — a `/cart` route vs an overlay drawer. Criteria: what Feature 4's "cart persists across navigation" needs to demonstrate, and how each is driven in an E2E spec. Chosen by the student while implementing; not put to them as a decision point beforehand.
- **Decision & justification:** Unresolved (not student's call) — the route-vs-drawer question was never asked. Note for the record: a drawer still satisfies Feature 4 because the cart lives in the persisted store, but it changes what an E2E "persists across navigation" spec has to do (navigate catalog ↔ about, then reopen the drawer, rather than visiting `/cart`).
- **Concepts explained / code review raised:**
  - `useDialogLock` is written but never imported anywhere — dead code. Its Escape handling also overlaps with `<dialog>`'s built-in Escape → `cancel` behaviour, which the drawer already handles via `onCancel`.
  - `CartDrawer` returns `null` when closed _and_ calls `dialog.close()` in its effect; since the element is unmounted first, the close branch is unreachable.
  - Cart totals are now computed inline in three places (`Header`, `CartDrawer`, and per-row in `CartItemRow`) while `selectTotalCount` / `selectTotalPrice` sit unused in the store.
  - `TINT_CLASSES` is duplicated between `productCard.tsx` and `cartItemRow.tsx`; the latter's `getTintClass` re-introduces the dead `typeof id === 'number'` branch, since `Product['id']` is typed `number`.
  - **Still not addressed, fourth review running:** `ProductCard` takes `quantity` / `onAdd` / `onDecrease` as props and `CatalogPage` subscribes to the whole `items` array, so every quantity change re-renders the entire grid (Feature 3, 15 pts).
- **Verification:** `pnpm lint` clean, `pnpm exec tsc --noEmit` clean, `pnpm test` 1/1. `pnpm format` fails on 4 files.
- **TODO:** Feature 6 rationale (5 pts, unwritten). Card subscription (Feature 3, 15 pts). Unit tests (Feature 8, 10 pts) and E2E (Feature 9, 15 pts) — nothing written yet. Three owed justifications. Reuse total selectors. "Failed to load characters" string in `catalogService.ts`.

> **2026-12-27 — Correction:** earlier entries in this log repeatedly listed a missing `/cart` route as an outstanding item. That was the coach's error, not a gap in the student's work: `docs/TASK.md` Feature 4 asks for "a cart summary (e.g., sticky flyout)" that shows item count and totals and persists across navigation, and names a flyout as the example. The student's `CartDrawer` plus the sticky header summary satisfies Feature 4 as written; no route is required. The route-vs-drawer item is withdrawn, not unresolved.

## 2026-12-27 — Partial updates: cards subscribe to the store directly (student-written)

- **Did:** Student moved the cart subscription out of `CatalogPage` and into `ProductCard`, implementing the decision logged earlier. `ProductCardProps` is now just `{ product }`. The card selects its own quantity with `useCartStore((s) => s.items.find((i) => i.id === id)?.quantity ?? 0)` and pulls `addToCart` / `decreaseQuantity` in separate selectors. `CatalogPage` no longer imports the store — it maps loader data to cards and nothing else.
- **Options considered:** Settled previously — props drilling from a subscribing page vs per-card subscription, weighed on which components re-render when one quantity changes.
- **Decision & justification:** Card subscribes to the store itself. Justification still owed in the student's own words (outstanding since the shape was chosen).
- **Concepts explained:** A Zustand selector re-renders its component only when the returned value changes by `Object.is`, so returning a primitive (the card's own quantity) isolates each card; actions created inside `create` keep a stable identity, so selecting them individually costs nothing, whereas selecting several into a fresh object literal would re-render on every store change. Confirmed Feature 4 is satisfied by the existing drawer and sticky header summary.
- **Verification:** `pnpm lint` clean, `pnpm exec tsc --noEmit` clean, `pnpm test` 1/1. `pnpm format` fails on 6 files. Behavioural check with React DevTools "highlight updates" not yet run by the student.
- **TODO:** Feature 6 rationale (5 pts). Unit tests (Feature 8, 10 pts) and E2E (Feature 9, 15 pts) — nothing written. Three owed justifications. `Header` and `CartDrawer` still recompute totals inline instead of using `selectTotalCount` / `selectTotalPrice`. Dead `useDialogLock` hook. Duplicated `TINT_CLASSES`. "Failed to load characters" string.

## 2026-12-27 — Extract shared tint classes

- **Did:** Student moved `TINT_CLASSES` into `src/constants/tintClasses.ts`; `productCard.tsx` and `cartItemRow.tsx` now import it instead of each declaring their own copy.
- **Decision & justification:** n/a — refactor following code review, no design choice involved.
- **Concepts explained / code review raised:** The constant is shared but the derivation is not — `productCard` indexes the array inline while `cartItemRow` keeps a `getTintClass` helper (still carrying the unreachable `typeof id === 'number'` branch) exported from a component module. Suggested colocating the helper with the constant so both components call one function.
- **Verification:** `pnpm exec tsc --noEmit` clean, `pnpm format` clean. `pnpm lint` warns `max-lines-per-function` on `CartDrawer` (52 > 50).
- **TODO:** Feature 6 rationale (5 pts) and tests (Features 8 and 9, 25 pts) still unwritten — the only remaining scored work. Three owed justifications. Total selectors unused in `Header` / `CartDrawer`. Dead `useDialogLock`. "Failed to load characters" string.

## 2026-12-28 — Feature 6: Context-vs-store rationale (student's own words)

- **Did:** Student wrote the required rationale for Feature 6.
- **Rationale (student's words, verbatim):**
  > when a context provider's value changes, components consuming that context are notified and may re-render. In Zustand components can subscribe to spesific slices and wont re-render because of changing value of unrelated slice
- **Decision & justification:** Theme in React Context, cart in the Zustand store — justified by the student as above: Context notifies every consumer on any value change, while Zustand lets a component subscribe to a specific slice and skip re-renders caused by unrelated changes. This also supplies the long-outstanding justification for the per-card subscription decision.
- **Concepts explained / feedback given:** The mechanism half is correct and matches the code the student wrote (the memoised context value, and `ProductCard` selecting only its own quantity). Noted that the rationale states why the cart suits a store but does not yet say why the theme is a _good_ fit for Context — the frequency argument (a theme changes on a rare user action and every consumer re-rendering costs nothing, whereas cart quantities change constantly). Left to the student to decide whether to add that half.
- **TODO:** Unit tests (Feature 8, 10 pts) and E2E (Feature 9, 15 pts) still unwritten — the only scored work left. Total selectors unused in `Header` / `CartDrawer`. Dead `useDialogLock`. "Failed to load characters" string.

## 2026-12-28 — Unit and E2E test suites (student-written)

- **Did:** Student wrote the test suites.
  - **Unit (Vitest + RTL):** `src/store/useCartStore.test.ts`, `src/context/themeContext.test.tsx`, `src/services/getProducts.test.ts`, `src/layouts/rootLayout.test.tsx`, `src/pages/catalogPage/catalogPage.test.tsx`, `src/pages/notFoundPage/notFoundPage.test.tsx` and eight component specs under `src/components/tests/`. Added `@types/node` as a devDependency.
  - **E2E (Playwright):** `e2e/shop.ts` — a helper module stubbing `https://fakestoreapi.com/products` via `page.route` with two fixture products and exposing `openShop`, `productCard`, `cartButton`, `addToCart`. `e2e/cart.spec.ts` covers adding products, changing quantity from the card, changing quantity and removing from the drawer, and the cart surviving navigation to the 404 page and back. `e2e/theme.spec.ts` covers toggling the theme and it surviving a reload.
- **Options considered:** E2E network handling — stubbing the API with `page.route` vs hitting the real FakeStore API. Criteria: CI reliability, rate limits, and what the spec actually proves. Spec organisation — a shared helper module vs inline selectors per spec.
- **Decision & justification:** Student chose `page.route` stubbing with fixture data and a shared helper module. Both chosen while implementing; justification not recorded at the time, though the choices match the criteria that were raised.
- **Concepts explained / code review raised:** Specs use role-based locators (`getByRole('article')`, `getByRole('dialog')`, `getByRole('banner')`) rather than CSS selectors, so they assert user-visible behaviour; Playwright's fresh browser context per test keeps `localStorage` clean between tests without explicit teardown. Noted gap: Feature 9 lists "cart persists across navigation **and reload**" — navigation is covered and theme-after-reload is covered, but no spec reloads the page with items in the cart, which is the journey proving Feature 7's `persist` middleware end to end. `e2e/example.spec.ts` is still the starter's smoke test, whose own comment says to replace it.
- **Verification:** `pnpm coverage` — 15 files, 77 tests passing; statements 93.28%, branches 83.33%, functions 91.17%, lines 93.65%, all above the configured thresholds. `pnpm e2e` — 6 tests passing against `pnpm build && pnpm preview`.
- **TODO:** Add an E2E spec for the cart surviving a reload. Remove or replace `e2e/example.spec.ts`. `CartDrawer` is the weakest-covered file (65% lines). Total selectors still unused in `Header` / `CartDrawer`. Dead `useDialogLock`. "Failed to load characters" string.
