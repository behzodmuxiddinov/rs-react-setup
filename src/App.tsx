import { useState } from 'react';
import Header from './components/layout/header';
import { SearchBar } from './components/shared/searchBar';
import type { Units } from './types/weather.type';
import { WeatherDataCard } from './components/shared/weatherDataCard';
import SavedLocations from './components/shared/savedLocations';
import { useWeatherSearch } from './hooks/useWeatherSearch';
import { useSavedLocations } from './hooks/useSavedLocations';
import { ErrorDataCard } from './components/shared/errorDataCard';

export function App() {
  const [city, setCity] = useState('');
  const [unit, setUnit] = useState<Units>('metric');

  const { resolvedCity, weather, isLoading, error, handleSearch } = useWeatherSearch();
  const { locations, handleAdd, handleRefresh, handleRemove } = useSavedLocations();

  return (
    <div className="w-full flex flex-col gap-3 items-center">
      <Header />
      <main className="w-full flex flex-col gap-space-4">
        <SearchBar
          city={city}
          setCity={setCity}
          unit={unit}
          setUnit={setUnit}
          onSearch={handleSearch}
          isLoading={isLoading}
        />
        <div className="grid grid-cols-2 gap-3">
          {error && <ErrorDataCard isLoading={isLoading} error={error} />}
          {!error && (
            <WeatherDataCard
              city={resolvedCity}
              weather={weather}
              isLoading={isLoading}
              handleAdd={handleAdd}
            />
          )}
          <SavedLocations locations={locations} onRefresh={handleRefresh} onRemove={handleRemove} />
        </div>
      </main>
    </div>
  );
}
