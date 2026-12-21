import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { ROUTES } from '../app/path';
import { IconSearch } from '../assets/icons/iconSearch';
import { useDebounce } from '../hooks/useDebounce';

export function SearchBar() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const urlSearch = searchParams.get('search') ?? '';
  const [value, setValue] = useState(urlSearch);
  const [prevUrlSearch, setPrevUrlSearch] = useState(urlSearch);
  const debouncedValue = useDebounce(value.trim());
  const urlSearchRef = useRef(urlSearch);

  if (urlSearch !== prevUrlSearch) {
    setPrevUrlSearch(urlSearch);
    if (value.trim() !== urlSearch) setValue(urlSearch);
  }

  useEffect(() => {
    urlSearchRef.current = urlSearch;
  }, [urlSearch]);

  useEffect(() => {
    if (debouncedValue === urlSearchRef.current) return;

    const params = new URLSearchParams({ page: '1' });
    if (debouncedValue) params.set('search', debouncedValue);
    navigate({ pathname: ROUTES.characters, search: params.toString() });
  }, [debouncedValue, navigate]);

  return (
    <div className="flex min-w-search-min flex-1">
      <label htmlFor="search" className="sr-only">
        Search by name
      </label>
      <div className="flex h-input flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-4 transition-colors focus-within:border-accent">
        <IconSearch />
        <input
          id="search"
          type="search"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Search by name, e.g. rick"
          className="min-w-0 flex-1 bg-transparent text-base text-fg outline-none placeholder:text-fg-subtle"
        />
      </div>
    </div>
  );
}
