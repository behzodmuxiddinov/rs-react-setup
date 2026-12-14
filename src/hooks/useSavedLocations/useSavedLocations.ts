import useLocalStorage from '../useLocalStorage/useLocalStorage';
import type { SavedLocation } from '../../types/savedLocations.type';
import type { Units } from '../../types/weather.type';
import { getWeatherData } from '../../services/weatherService';

type Updater = (prev: SavedLocation[]) => SavedLocation[];

const upsertByName =
  (location: SavedLocation): Updater =>
  (prev) => {
    const name = location.name.toLowerCase();
    const index = prev.findIndex((item) => item.name.toLowerCase() === name);
    return index === -1
      ? [...prev, location]
      : prev.map((item, i) => (i === index ? location : item));
  };

const removeById =
  (id: string): Updater =>
  (prev) =>
    prev.filter((item) => item.id !== id);

const updateById =
  (id: string, patch: Partial<SavedLocation>): Updater =>
  (prev) =>
    prev.map((item) => (item.id === id ? { ...item, ...patch } : item));

const toErrorMessage = (err: unknown) =>
  err instanceof Error ? err.message : 'Something went wrong';

export function useSavedLocations() {
  const [locations, setLocations] = useLocalStorage<SavedLocation[]>('weather:saved-locations', []);

  function handleAdd(location: SavedLocation) {
    setLocations(upsertByName(location));
  }

  function handleRemove(id: string) {
    setLocations(removeById(id));
  }

  async function handleRefresh({
    id,
    lat,
    lng,
    unit,
  }: {
    id: string;
    lat: number;
    lng: number;
    unit: Units;
  }) {
    setLocations(updateById(id, { status: 'loading', error: undefined }));

    try {
      const { current } = await getWeatherData(lat, lng, unit);
      setLocations(
        updateById(id, {
          units: unit,
          weather: {
            temp: Math.round(current.temperature_2m),
            fetchedAt: current.time.split('T')[1] ?? current.time,
          },
          status: 'success',
          error: undefined,
        }),
      );
    } catch (err) {
      setLocations(updateById(id, { status: 'error', error: toErrorMessage(err) }));
    }
  }

  return { locations, handleAdd, handleRemove, handleRefresh };
}
