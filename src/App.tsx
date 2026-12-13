import { useState } from 'react';
import Header from './components/layout/header';
import { SearchBar } from './components/shared/searchBar';
import type { Units, OpenMeteoResponse } from './types/weather.type';
import { getLocationCoordinates, getWeatherData } from './services/weatherService';
import { WeatherDataCard } from './components/shared/weatherDataCard';

export function App() {
  const [city, setCity] = useState('');
  const [resolvedCity, setResolvedCity] = useState('');
  const [unit, setUnit] = useState<Units>('metric');
  const [weather, setWeather] = useState<OpenMeteoResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const [error, setError] = useState<string | null>(null);
  async function handleSearch(arg: string) {
    try {
      setIsLoading(true);
      setError(null);
      const locationData = await getLocationCoordinates(arg);
      const { latitude, longitude, name } = locationData;
      const weatherData = await getWeatherData(latitude, longitude, unit);
      setResolvedCity(name);
      setWeather(weatherData);
    } catch (err) {
      setWeather(null);
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  }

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
        {error && <p className="text-danger">{error}</p>}
        {!error && <WeatherDataCard city={resolvedCity} weather={weather} isLoading={isLoading} />}
      </main>
    </div>
  );
}
