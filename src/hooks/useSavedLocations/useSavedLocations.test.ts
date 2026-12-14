import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useSavedLocations } from './useSavedLocations';
import { getWeatherData } from '../../services/weatherService';
import type { SavedLocation } from '../../types/savedLocations.type';
import type { Units } from '../../types/weather.type';

vi.mock('../../services/weatherService', () => ({
  getWeatherData: vi.fn(),
}));

type WeatherResponse = Awaited<ReturnType<typeof getWeatherData>>;

const mockedGetWeatherData = vi.mocked(getWeatherData);

const STORAGE_KEY = 'weather:saved-locations';

const makeLocation = (overrides: Partial<SavedLocation> = {}): SavedLocation =>
  ({
    id: 'tashkent',
    name: 'Tashkent',
    latitude: 41.2995,
    longitude: 69.2401,
    ...overrides,
  }) as SavedLocation;

const makeWeatherResponse = ({
  temp = 12.6,
  time = '2026-12-14T15:30',
  latitude = 41.2995,
  longitude = 69.2401,
} = {}) =>
  ({
    latitude,
    longitude,
    current: { temperature_2m: temp, time },
  }) as WeatherResponse;

const seed = (locations: SavedLocation[]) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(locations));

const stored = (): SavedLocation[] => JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');

const refreshArgs = (location: SavedLocation, unit: Units = 'metric') => ({
  id: location.id,
  lat: location.latitude,
  lng: location.longitude,
  unit,
});

describe('useSavedLocations', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('initial state', () => {
    it('starts with an empty list', () => {
      const { result } = renderHook(() => useSavedLocations());

      expect(result.current.locations).toEqual([]);
    });

    it('loads saved locations from localStorage', () => {
      const tashkent = makeLocation();
      seed([tashkent]);

      const { result } = renderHook(() => useSavedLocations());

      expect(result.current.locations).toEqual([tashkent]);
    });
  });

  describe('handleAdd', () => {
    it('appends a new location and persists it', () => {
      const { result } = renderHook(() => useSavedLocations());
      const tashkent = makeLocation();

      act(() => result.current.handleAdd(tashkent));

      expect(result.current.locations).toEqual([tashkent]);
      expect(stored()).toEqual([tashkent]);
    });

    it('replaces an existing location with the same name, ignoring case, in place', () => {
      const tashkent = makeLocation();
      const samarkand = makeLocation({ id: 'samarkand', name: 'Samarkand' });
      seed([tashkent, samarkand]);
      const { result } = renderHook(() => useSavedLocations());

      const updated = makeLocation({
        id: 'tashkent-2',
        name: 'TASHKENT',
        latitude: 41.3,
      });
      act(() => result.current.handleAdd(updated));

      expect(result.current.locations).toEqual([updated, samarkand]);
    });
  });

  describe('handleRemove', () => {
    it('removes the location with the given id', () => {
      const tashkent = makeLocation();
      const samarkand = makeLocation({ id: 'samarkand', name: 'Samarkand' });
      seed([tashkent, samarkand]);
      const { result } = renderHook(() => useSavedLocations());

      act(() => result.current.handleRemove('tashkent'));

      expect(result.current.locations).toEqual([samarkand]);
      expect(stored()).toEqual([samarkand]);
    });

    it('does nothing for an unknown id', () => {
      const tashkent = makeLocation();
      seed([tashkent]);
      const { result } = renderHook(() => useSavedLocations());

      act(() => result.current.handleRemove('unknown'));

      expect(result.current.locations).toEqual([tashkent]);
    });
  });

  describe('handleRefresh', () => {
    it('calls the API with the requested coordinates and unit', async () => {
      const tashkent = makeLocation();
      seed([tashkent]);
      mockedGetWeatherData.mockResolvedValue(makeWeatherResponse());
      const { result } = renderHook(() => useSavedLocations());

      await act(() => result.current.handleRefresh(refreshArgs(tashkent, 'imperial')));

      expect(mockedGetWeatherData).toHaveBeenCalledWith(41.2995, 69.2401, 'imperial');
    });

    it('sets status to loading while the request is pending and clears the old error', async () => {
      const tashkent = makeLocation({ status: 'error', error: 'old error' });
      seed([tashkent]);
      const { promise, resolve } = Promise.withResolvers<WeatherResponse>();
      mockedGetWeatherData.mockReturnValue(promise);
      const { result } = renderHook(() => useSavedLocations());

      let pending!: Promise<void>;
      act(() => {
        pending = result.current.handleRefresh(refreshArgs(tashkent));
      });

      expect(result.current.locations[0]).toMatchObject({
        status: 'loading',
        error: undefined,
      });

      await act(async () => {
        resolve(makeWeatherResponse());
        await pending;
      });
    });

    it('stores the weather on success: rounded temp, time only, unit', async () => {
      const tashkent = makeLocation();
      seed([tashkent]);
      mockedGetWeatherData.mockResolvedValue(
        makeWeatherResponse({ temp: 12.6, time: '2026-12-14T15:30' }),
      );
      const { result } = renderHook(() => useSavedLocations());

      await act(() => result.current.handleRefresh(refreshArgs(tashkent, 'imperial')));

      expect(result.current.locations[0]).toMatchObject({
        status: 'success',
        error: undefined,
        units: 'imperial',
        weather: { temp: 13, fetchedAt: '15:30' },
      });
    });

    it('uses the full time string when it has no "T" separator', async () => {
      const tashkent = makeLocation();
      seed([tashkent]);
      mockedGetWeatherData.mockResolvedValue(makeWeatherResponse({ time: '15:30' }));
      const { result } = renderHook(() => useSavedLocations());

      await act(() => result.current.handleRefresh(refreshArgs(tashkent)));

      expect(result.current.locations[0].weather?.fetchedAt).toBe('15:30');
    });

    // Regression: the API snaps coordinates to its grid, so the response
    // coordinates differ from the requested ones. Matching is by id.
    it('updates the item even when the API returns different coordinates', async () => {
      const tashkent = makeLocation();
      seed([tashkent]);
      mockedGetWeatherData.mockResolvedValue(
        makeWeatherResponse({ latitude: 41.3, longitude: 69.25 }),
      );
      const { result } = renderHook(() => useSavedLocations());

      await act(() => result.current.handleRefresh(refreshArgs(tashkent)));

      expect(result.current.locations[0].status).toBe('success');
    });

    it('updates only the refreshed location', async () => {
      const tashkent = makeLocation();
      const samarkand = makeLocation({
        id: 'samarkand',
        name: 'Samarkand',
        latitude: 39.65,
        longitude: 66.96,
      });
      seed([tashkent, samarkand]);
      mockedGetWeatherData.mockResolvedValue(makeWeatherResponse());
      const { result } = renderHook(() => useSavedLocations());

      await act(() => result.current.handleRefresh(refreshArgs(tashkent)));

      expect(result.current.locations[1]).toEqual(samarkand);
    });

    it('sets status to error with the error message when the request fails', async () => {
      const tashkent = makeLocation();
      seed([tashkent]);
      mockedGetWeatherData.mockRejectedValue(new Error('Network down'));
      const { result } = renderHook(() => useSavedLocations());

      await act(() => result.current.handleRefresh(refreshArgs(tashkent)));

      expect(result.current.locations[0]).toMatchObject({
        status: 'error',
        error: 'Network down',
      });
    });

    it('uses a fallback message when the thrown value is not an Error', async () => {
      const tashkent = makeLocation();
      seed([tashkent]);
      mockedGetWeatherData.mockRejectedValue('oops');
      const { result } = renderHook(() => useSavedLocations());

      await act(() => result.current.handleRefresh(refreshArgs(tashkent)));

      expect(result.current.locations[0]).toMatchObject({
        status: 'error',
        error: 'Something went wrong',
      });
    });

    it('does not bring back a location removed while its refresh was pending', async () => {
      const tashkent = makeLocation();
      seed([tashkent]);
      const { promise, resolve } = Promise.withResolvers<WeatherResponse>();
      mockedGetWeatherData.mockReturnValue(promise);
      const { result } = renderHook(() => useSavedLocations());

      let pending!: Promise<void>;
      act(() => {
        pending = result.current.handleRefresh(refreshArgs(tashkent));
      });
      act(() => result.current.handleRemove('tashkent'));
      await act(async () => {
        resolve(makeWeatherResponse());
        await pending;
      });

      expect(result.current.locations).toEqual([]);
    });
  });
});
