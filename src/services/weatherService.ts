import type { GeoLocation, OpenMeteoResponse, Units, WeatherUnits } from '../types/weather.type';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';

const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

const WEATHER_UNITS: Record<Units, WeatherUnits> = {
  metric: {
    temperature_unit: 'celsius',
    wind_speed_unit: 'kmh',
    precipitation_unit: 'mm',
  },
  imperial: {
    temperature_unit: 'fahrenheit',
    wind_speed_unit: 'mph',
    precipitation_unit: 'inch',
  },
};

export async function getLocationCoordinates(location: string): Promise<GeoLocation> {
  const params = new URLSearchParams({
    name: location,
    count: '1',
    language: 'en',
    format: 'json',
  });

  const response = await fetch(GEOCODING_URL + '?' + params);
  if (!response.ok) {
    throw new Error('Failed to search city');
  }
  const data = await response.json();
  if (!data?.results?.length) {
    throw new Error('City not found');
  }
  return data?.results?.[0];
}

export async function getWeatherData(
  lat: number,
  lng: number,
  unit: Units,
): Promise<OpenMeteoResponse> {
  if (isNaN(lat) || isNaN(lng)) {
    throw new TypeError('Geolocation expected');
  }
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lng),
    ...WEATHER_UNITS[unit],

    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'weather_code',
      'wind_speed_10m',
    ].join(','),

    hourly: ['temperature_2m', 'precipitation_probability'].join(','),

    daily: ['weather_code', 'temperature_2m_max', 'temperature_2m_min', 'sunrise', 'sunset'].join(
      ',',
    ),

    timezone: 'auto',
  });
  const response = await fetch(FORECAST_URL + '?' + params);
  if (!response.ok) {
    throw new Error('Failed to fetch weather data');
  }

  return response.json();
}
