import { useId } from 'react';
import { IconSearch } from '../../assets/icons/iconSearch';

interface SearchBarProps {
  city: string;
  setCity: (arg: string) => void;
  onSearch: (city: string) => void;
  isLoading?: boolean;
}

export function SearchBar({ city, setCity, onSearch, isLoading = false }: SearchBarProps) {
  const inputId = useId();

  const trimmed = city.trim();
  const canSubmit = trimmed.length > 0 && !isLoading;

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!canSubmit) return;
    onSearch(trimmed);
  }

  return (
    <search>
      <form
        className="flex flex-wrap items-end gap-space-4 rounded-xl border border-border bg-surface p-space-4"
        onSubmit={handleSubmit}
      >
        <div className="flex min-w-0 flex-1 flex-col gap-space-1">
          <label htmlFor={inputId} className="text-md">
            City
          </label>

          <div className="relative">
            <IconSearch className="absolute left-icon-inset top-icon-top size-icon" />
            <input
              id={inputId}
              disabled={isLoading}
              type="text"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              placeholder="e.g. London"
              autoComplete="off"
              className="h-input w-full rounded-md border border-border-strong bg-surface pr-space-4 pl-space-11 text-button text-text placeholder:text-text-muted focus-visible:border-primary focus-visible:outline-primary"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className="h-input cursor-pointer rounded-md bg-primary px-space-7 text-button font-semibold text-on-primary hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-primary"
        >
          {isLoading ? 'Searching…' : 'Search'}
        </button>
      </form>
    </search>
  );
}
