import type { OpenMeteoResponse } from '../../types/weather.type';
import type { SavedLocation } from '../../types/savedLocations.type';

interface UseSaveLocationProps {
  weather: OpenMeteoResponse | null;
  city: string;
  handleAdd: (location: SavedLocation) => void;
}

export function useSaveLocation({ weather, city, handleAdd }: UseSaveLocationProps) {
  function onAddLocationToStorage() {
    if (!weather) return;
    const { current, current_units, latitude, longitude } = weather;

    const unit = current_units.apparent_temperature.includes('C') ? 'metric' : 'imperial';

    const location: SavedLocation = {
      id: crypto.randomUUID(),
      name: city,
      latitude,
      longitude,
      units: unit,
      weather: {
        temp: Math.round(current.temperature_2m),
        fetchedAt: current.time.split('T')[1] ?? current.time,
      },
      status: 'success',
    };

    handleAdd(location);
  }

  return { onAddLocationToStorage };
}
