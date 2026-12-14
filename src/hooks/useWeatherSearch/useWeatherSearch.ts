import { useState } from 'react';
import type { Units, OpenMeteoResponse } from '../../types/weather.type';
import { getLocationCoordinates, getWeatherData } from '../../services/weatherService';

export function useWeatherSearch() {
  const [resolvedCity, setResolvedCity] = useState('');
  const [weather, setWeather] = useState<OpenMeteoResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSearch(arg: string, unit: Units) {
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

  return {
    resolvedCity,
    weather,
    isLoading,
    error,
    handleSearch,
  };
}
