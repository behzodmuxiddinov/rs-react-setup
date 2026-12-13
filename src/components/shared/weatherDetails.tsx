import type { WeatherDetailsProps } from '../../types/weather.type';

const WeatherDetails = ({ current, source = 'Open-Meteo' }: WeatherDetailsProps) => {
  const details = [
    {
      label: 'Weather code',
      value: `${current.weather_code} (WMO)`,
    },
    {
      label: 'Observed at',
      value: current.time.split('T')[1] ?? current.time,
    },
    {
      label: 'Source',
      value: source,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-space-2 sm:grid-cols-3 sm:gap-space-3">
      {details.map(({ label, value }) => (
        <div
          key={label}
          className="flex h-weather-detail min-w-0 flex-col justify-center gap-space-1 rounded-lg bg-surface-muted px-space-4 py-space-3"
        >
          <span className="text-sm text-text-muted">{label}</span>

          <strong className="break-words text-button font-bold text-text">{value}</strong>
        </div>
      ))}
    </div>
  );
};

export default WeatherDetails;
