import Header from './components/layout/header';
import { SearchBar } from './components/shared/searchBar';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  return (
    <div className="w-full flex flex-col gap-3 items-center">
      <Header />
      <main className="w-full">
        <SearchBar onSearch={() => {}} />
      </main>
    </div>
  );
}
