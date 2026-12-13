import type { Units } from '../../types/weather.type';

interface Props {
  city: string;
  lat: number;
  lng: number;
  unit: string;
}

const WeatherHeader = ({ city, unit, lat, lng }: Props) => {
  const tempUnit: Units = unit.includes('C') ? 'metric' : 'imperial';
  return (
    <div className="flex items-start justify-between gap-space-3">
      <div>
        <span className="mb-space-2 block text-xs font-bold tracking-wide text-text-tertiary">
          CURRENT WEATHER
        </span>

        <h1 className="text-3xl font-bold leading-tight text-text uppercase">{city}</h1>

        <div className="mt-space-1 text-base text-text-muted flex gap-2">
          <div className="bg-primary-soft px-2 rounded-xl">{lat}</div>
          <div className="bg-primary-soft px-2 rounded-xl">{lng}</div>
        </div>
      </div>

      <span className="whitespace-nowrap rounded-pill bg-primary-soft px-space-4 py-space-2 text-md font-semibold text-primary">
        {tempUnit === 'metric' ? <span>Metric · °C</span> : <span>Imperial · °F</span>}
      </span>
    </div>
  );
};

export default WeatherHeader;
