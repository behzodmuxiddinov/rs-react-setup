import { useState } from 'react';
import Header from './components/layout/header';
import { SearchBar } from './components/shared/searchBar';
import type { GeoLocation, Units, OpenMeteoResponse } from './types/weather.type';
import { getLocationCoordinates, getWeatherData } from './services/weatherService';
import { WeatherDataCard } from './components/shared/weatherDataCard';

export function App() {
  const [city, setCity] = useState('');
  const [prevCity, setPrevCity] = useState('');
  const [unit, setUnit] = useState<Units>('metric');
  const [_, setLocation] = useState<GeoLocation | null>(null);
  const [weather, setWeather] = useState<OpenMeteoResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const [error, setError] = useState<string | null>(null);
  async function handleSearch(arg: string) {
    try {
      setIsLoading(true);
      setError(null);
      const locationData = await getLocationCoordinates(arg);
      const { latitude, longitude } = locationData;
      const weatherData = await getWeatherData(latitude, longitude, unit);
      setLocation(locationData);
      setPrevCity(city);
      setWeather(weatherData);
    } catch (err) {
      setLocation(null);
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
        {!error && <WeatherDataCard city={prevCity} weather={weather} isLoading={isLoading} />}
      </main>
    </div>
  );
}
