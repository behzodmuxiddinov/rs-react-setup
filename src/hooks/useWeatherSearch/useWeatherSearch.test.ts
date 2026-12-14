import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useWeatherSearch } from './useWeatherSearch';
import { getLocationCoordinates, getWeatherData } from '../../services/weatherService';
import type { OpenMeteoResponse } from '../../types/weather.type';

vi.mock('../../services/weatherService', () => ({
  getLocationCoordinates: vi.fn(),
  getWeatherData: vi.fn(),
}));

type LocationResponse = Awaited<ReturnType<typeof getLocationCoordinates>>;

const mockedGetLocationCoordinates = vi.mocked(getLocationCoordinates);
const mockedGetWeatherData = vi.mocked(getWeatherData);

const makeLocation = (overrides: Partial<LocationResponse> = {}) =>
  ({
    latitude: 41.2995,
    longitude: 69.2401,
    name: 'Tashkent',
    ...overrides,
  }) as LocationResponse;

const makeWeather = (temp = 12.6) =>
  ({
    latitude: 41.3,
    longitude: 69.25,
    current: {
      time: '2026-12-14T15:30',
      temperature_2m: temp,
      apparent_temperature: temp,
    },
    current_units: {
      time: 'iso8601',
      temperature_2m: '°C',
      apparent_temperature: '°C',
    },
  }) as OpenMeteoResponse;

const mockSuccess = (location = makeLocation(), weather = makeWeather()) => {
  mockedGetLocationCoordinates.mockResolvedValueOnce(location);
  mockedGetWeatherData.mockResolvedValueOnce(weather);
};

describe('useWeatherSearch', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('starts with an empty, idle state', () => {
    const { result } = renderHook(() => useWeatherSearch());

    expect(result.current).toMatchObject({
      resolvedCity: '',
      weather: null,
      isLoading: false,
      error: null,
    });
  });

  describe('successful search', () => {
    it('geocodes the city, then fetches weather for its coordinates and unit', async () => {
      mockSuccess(makeLocation({ latitude: 39.65, longitude: 66.96, name: 'Samarkand' }));
      const { result } = renderHook(() => useWeatherSearch());

      await act(() => result.current.handleSearch('samarkand', 'imperial'));

      expect(mockedGetLocationCoordinates).toHaveBeenCalledWith('samarkand');
      expect(mockedGetWeatherData).toHaveBeenCalledWith(39.65, 66.96, 'imperial');
    });

    it('stores the weather and the city name returned by the API', async () => {
      const weather = makeWeather();
      mockSuccess(makeLocation({ name: 'Tashkent' }), weather);
      const { result } = renderHook(() => useWeatherSearch());

      await act(() => result.current.handleSearch('tashkent', 'metric'));

      expect(result.current).toMatchObject({
        resolvedCity: 'Tashkent',
        weather,
        isLoading: false,
        error: null,
      });
    });

    it('sets isLoading while the search is pending', async () => {
      const { promise, resolve } = Promise.withResolvers<LocationResponse>();
      mockedGetLocationCoordinates.mockReturnValueOnce(promise);
      mockedGetWeatherData.mockResolvedValueOnce(makeWeather());
      const { result } = renderHook(() => useWeatherSearch());

      let pending!: Promise<void>;
      act(() => {
        pending = result.current.handleSearch('tashkent', 'metric');
      });

      expect(result.current.isLoading).toBe(true);

      await act(async () => {
        resolve(makeLocation());
        await pending;
      });

      expect(result.current.isLoading).toBe(false);
    });

    it('clears the previous error when a new search starts', async () => {
      mockedGetLocationCoordinates.mockRejectedValueOnce(new Error('City not found'));
      const { result } = renderHook(() => useWeatherSearch());
      await act(() => result.current.handleSearch('nowhere', 'metric'));
      expect(result.current.error).toBe('City not found');

      mockSuccess();
      await act(() => result.current.handleSearch('tashkent', 'metric'));

      expect(result.current.error).toBeNull();
    });
  });

  describe('failed search', () => {
    it('sets the error and skips the weather request when geocoding fails', async () => {
      mockedGetLocationCoordinates.mockRejectedValueOnce(new Error('City not found'));
      const { result } = renderHook(() => useWeatherSearch());

      await act(() => result.current.handleSearch('nowhere', 'metric'));

      expect(mockedGetWeatherData).not.toHaveBeenCalled();
      expect(result.current).toMatchObject({
        weather: null,
        isLoading: false,
        error: 'City not found',
      });
    });

    it('sets the error when the weather request fails', async () => {
      mockedGetLocationCoordinates.mockResolvedValueOnce(makeLocation());
      mockedGetWeatherData.mockRejectedValueOnce(new Error('Weather service unavailable'));
      const { result } = renderHook(() => useWeatherSearch());

      await act(() => result.current.handleSearch('tashkent', 'metric'));

      expect(result.current).toMatchObject({
        weather: null,
        isLoading: false,
        error: 'Weather service unavailable',
      });
    });

    it('clears the weather from a previous successful search', async () => {
      mockSuccess();
      const { result } = renderHook(() => useWeatherSearch());
      await act(() => result.current.handleSearch('tashkent', 'metric'));
      expect(result.current.weather).not.toBeNull();

      mockedGetLocationCoordinates.mockRejectedValueOnce(new Error('City not found'));
      await act(() => result.current.handleSearch('nowhere', 'metric'));

      expect(result.current.weather).toBeNull();
    });

    it('uses a fallback message when the thrown value is not an Error', async () => {
      mockedGetLocationCoordinates.mockRejectedValueOnce('oops');
      const { result } = renderHook(() => useWeatherSearch());

      await act(() => result.current.handleSearch('tashkent', 'metric'));

      expect(result.current.error).toBe('Something went wrong');
    });
  });
});
