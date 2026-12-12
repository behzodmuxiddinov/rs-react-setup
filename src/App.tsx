import { useState } from 'react';
import Header from './components/layout/header';
import { SearchBar } from './components/shared/searchBar';
import type { GeoLocation, WeatherData } from './types/weather.type';
import { getLocationCoordinates, getWeatherData } from './services/weatherService';

export function App() {
  const [city, setCity] = useState('');
  const [location, setLocation] = useState<GeoLocation | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const [error, setError] = useState<string | null>(null);
  async function handleSearch(arg: string) {
    try {
      setIsLoading(true);
      setLocation(null);
      setWeather(null);
      setError(null);
      const locationData = await getLocationCoordinates(arg);
      const { latitude, longitude } = locationData;
      const weatherData = await getWeatherData(latitude, longitude);
      setLocation(locationData);
      setWeather(weatherData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="w-full flex flex-col gap-3 items-center">
      <Header />
      <main className="w-full flex flex-col gap-space-4">
        <SearchBar city={city} setCity={setCity} onSearch={handleSearch} isLoading={isLoading} />
        {error && <p className="text-danger">{error}</p>}
        {location && weather && (
          <section>
            <span>{location.name}</span>
            <span>{weather.current.apparent_temperature}</span>
          </section>
        )}
      </main>
    </div>
  );
}
