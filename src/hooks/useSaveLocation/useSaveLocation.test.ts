import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useSaveLocation } from './useSaveLocation';
import type { OpenMeteoResponse } from '../../types/weather.type';
import type { SavedLocation } from '../../types/savedLocations.type';

const makeWeather = ({
  temp = 12.6,
  time = '2026-12-14T15:30',
  unitLabel = '°C',
  latitude = 41.3,
  longitude = 69.25,
} = {}) =>
  ({
    latitude,
    longitude,
    current: { time, temperature_2m: temp, apparent_temperature: temp },
    current_units: {
      time: 'iso8601',
      temperature_2m: unitLabel,
      apparent_temperature: unitLabel,
    },
  }) as OpenMeteoResponse;

const setup = ({ weather = makeWeather() as OpenMeteoResponse | null, city = 'Tashkent' } = {}) => {
  const handleAdd = vi.fn<(location: SavedLocation) => void>();
  const { result, rerender } = renderHook(
    (props: { weather: OpenMeteoResponse | null; city: string }) =>
      useSaveLocation({ ...props, handleAdd }),
    { initialProps: { weather, city } },
  );

  const save = () => act(() => result.current.onAddLocationToStorage());
  const savedLocation = () => handleAdd.mock.lastCall?.[0];

  return { handleAdd, save, savedLocation, rerender };
};

describe('useSaveLocation', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('does nothing when there is no weather data', () => {
    const { handleAdd, save } = setup({ weather: null });

    save();

    expect(handleAdd).not.toHaveBeenCalled();
  });

  it('builds a full location from the weather response and the city name', () => {
    vi.spyOn(crypto, 'randomUUID').mockReturnValue('11111111-1111-1111-1111-111111111111');
    const { handleAdd, save } = setup({
      weather: makeWeather({
        temp: 12.6,
        time: '2026-12-14T15:30',
        latitude: 41.3,
        longitude: 69.25,
      }),
      city: 'Tashkent',
    });

    save();

    expect(handleAdd).toHaveBeenCalledTimes(1);
    expect(handleAdd).toHaveBeenCalledWith({
      id: '11111111-1111-1111-1111-111111111111',
      name: 'Tashkent',
      latitude: 41.3,
      longitude: 69.25,
      units: 'metric',
      weather: { temp: 13, fetchedAt: '15:30' },
      status: 'success',
    });
  });

  describe('unit detection', () => {
    it('detects metric from °C', () => {
      const { save, savedLocation } = setup({
        weather: makeWeather({ unitLabel: '°C' }),
      });

      save();

      expect(savedLocation()?.units).toBe('metric');
    });

    it('detects imperial from °F', () => {
      const { save, savedLocation } = setup({
        weather: makeWeather({ unitLabel: '°F' }),
      });

      save();

      expect(savedLocation()?.units).toBe('imperial');
    });
  });

  describe('weather snapshot', () => {
    it.each([
      [12.4, 12],
      [12.5, 13],
      [-3.6, -4],
    ])('rounds temperature %d to %d', (temp, expected) => {
      const { save, savedLocation } = setup({ weather: makeWeather({ temp }) });

      save();

      expect(savedLocation()?.weather?.temp).toBe(expected);
    });

    it('keeps only the time part of an ISO timestamp', () => {
      const { save, savedLocation } = setup({
        weather: makeWeather({ time: '2026-12-14T09:45' }),
      });

      save();

      expect(savedLocation()?.weather?.fetchedAt).toBe('09:45');
    });

    it('uses the full time string when it has no "T" separator', () => {
      const { save, savedLocation } = setup({
        weather: makeWeather({ time: '09:45' }),
      });

      save();

      expect(savedLocation()?.weather?.fetchedAt).toBe('09:45');
    });
  });

  it('gives every saved location a new id', () => {
    const { handleAdd, save } = setup();

    save();
    save();

    const [first, second] = handleAdd.mock.calls.map(([location]) => location.id);
    expect(first).not.toBe(second);
  });

  it('uses the latest weather and city after a rerender', () => {
    const { save, savedLocation, rerender } = setup({
      weather: makeWeather({ temp: 10 }),
      city: 'Tashkent',
    });

    rerender({ weather: makeWeather({ temp: 20 }), city: 'Samarkand' });
    save();

    expect(savedLocation()).toMatchObject({
      name: 'Samarkand',
      weather: { temp: 20 },
    });
  });
});
