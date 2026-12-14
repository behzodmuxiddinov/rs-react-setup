import { useId, useState } from 'react';
import type { Units } from '../../types/weather.type';
import { UnitSelector } from './unitSelector';
import { CityInput } from './cityInput';

interface SearchBarProps {
  city: string;
  unit?: Units;
  setCity: (arg: string) => void;
  onSearch: (city: string, unit: Units) => void;
  setUnit: (arg: Units) => void;
  isLoading?: boolean;
}

export function SearchBar({
  city,
  setCity,
  onSearch,
  setUnit,
  isLoading = false,
  unit = 'metric',
}: SearchBarProps) {
  const inputId = useId();
  const trimmed = city.trim();
  const canSubmit = trimmed.length > 0 && !isLoading;
  const [lastSearchedCity, setLastSearchedCity] = useState('');
  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!canSubmit) return;
    setLastSearchedCity(trimmed);
    onSearch(trimmed, unit);
  }

  function handleUnitChange(next: Units) {
    setUnit(next);
    if (lastSearchedCity) onSearch(lastSearchedCity, next);
  }

  return (
    <search>
      <form
        className="flex flex-wrap items-end gap-space-4 rounded-xl border border-border bg-surface p-space-4"
        onSubmit={handleSubmit}
      >
        <CityInput id={inputId} value={city} disabled={isLoading} onChange={setCity} />
        <UnitSelector unit={unit} onChange={handleUnitChange} />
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
