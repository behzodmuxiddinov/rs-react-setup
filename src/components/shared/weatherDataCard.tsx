import WeatherHeader from './weatherHeader';
import WeatherDetails from './weatherDetails';
import type { OpenMeteoResponse } from '../../types/weather.type';
import { IconLoading } from '../../assets/icons/iconLoading';
import type { SavedLocation } from '../../types/savedLocations.type';
import { EmptyDataCard } from './emptyDataCard';
import { useSaveLocation } from '../../hooks/useSaveLocation/useSaveLocation';
import { WeatherIndicator } from './weatherIndicator';
import { CrashTestButton } from './crashTestButton';

export const WeatherDataCard = ({
  weather,
  city,
  isLoading,
  handleAdd,
}: {
  weather: OpenMeteoResponse | null;
  city: string;
  isLoading: boolean;
  handleAdd: (arg: SavedLocation) => void;
}) => {
  const { onAddLocationToStorage } = useSaveLocation({
    weather: weather,
    city: city,
    handleAdd: handleAdd,
  });
  if (weather === null) {
    return <EmptyDataCard isLoading={isLoading} />;
  }
  const { current, current_units, latitude, longitude } = weather;
  const unit = weather.current_units.apparent_temperature.includes('C') ? 'metric' : 'imperial';

  return (
    <div className="w-full relative max-w-weather-card rounded-xl border border-border bg-surface p-space-7">
      <WeatherHeader city={city} unit={unit} lat={latitude} lng={longitude} />
      <WeatherIndicator
        temp={Math.round(current.temperature_2m)}
        unit={current_units.temperature_2m}
      />
      <WeatherDetails current={current} />
      <button
        type="button"
        className="cursor-pointer mt-space-6 inline-flex h-input items-center justify-center gap-space-2 rounded-md border border-primary bg-surface px-space-4 text-button font-semibold text-primary transition-colors hover:bg-primary-subtle"
        onClick={onAddLocationToStorage}
      >
        <span className="text-xl font-light leading-none">+</span>
        Save location
      </button>
      {isLoading && (
        <div className="absolute inset-0 flex justify-center items-center bg-black/20 rounded-md pointer-events-none">
          <IconLoading className="w-9 h-9" />
        </div>
      )}
      <div className="w-full absolute -bottom-7">
        <CrashTestButton />
      </div>
    </div>
  );
};
