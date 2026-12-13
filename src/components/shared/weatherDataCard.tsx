import WeatherHeader from './weatherHeader';
import WeatherDetails from './weatherDetails';
import type { OpenMeteoResponse } from '../../types/weather.type';
import { IconLoading } from '../../assets/icons/iconLoading';

export const WeatherDataCard = ({
  weather,
  city,
  isLoading,
}: {
  weather: OpenMeteoResponse | null;
  city: string;
  isLoading: boolean;
}) => {
  if (weather === null) {
    return (
      <div className="w-full max-w-weather-card rounded-xl border border-border bg-surface p-space-7 flex justify-center">
        <h3>No weather data</h3>
      </div>
    );
  }
  const { current, current_units, latitude, longitude } = weather;
  const unit = weather.current_units.apparent_temperature;

  return (
    <div className="w-full relative max-w-weather-card rounded-xl border border-border bg-surface p-space-7">
      <WeatherHeader city={city} unit={unit} lat={latitude} lng={longitude} />

      <div className="my-space-6 flex items-center gap-space-6">
        <div>
          <div className="text-display font-normal leading-none tracking-tight text-text">
            {Math.round(current.temperature_2m)}

            <sup className="relative -top-icon-top ml-space-1 text-2xl font-medium tracking-normal">
              {current_units.temperature_2m}
            </sup>
          </div>
        </div>
      </div>
      <WeatherDetails current={current} />
      <button
        type="button"
        className="cursor-pointer mt-space-6 inline-flex h-input items-center justify-center gap-space-2 rounded-md border border-primary bg-surface px-space-4 text-button font-semibold text-primary transition-colors hover:bg-primary-subtle"
      >
        <span className="text-xl font-light leading-none">+</span>
        Save location
      </button>
      {isLoading && (
        <div className="absolute inset-0 flex justify-center items-center bg-black/20 rounded-md pointer-events-none">
          <IconLoading className="w-9 h-9" />
        </div>
      )}
    </div>
  );
};
