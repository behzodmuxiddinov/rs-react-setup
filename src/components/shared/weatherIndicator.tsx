export const WeatherIndicator = ({ temp, unit }: { temp: number; unit: string }) => {
  return (
    <div className="my-space-6 flex items-center gap-space-6">
      <div>
        <div className="text-display font-normal leading-none tracking-tight text-text">
          {temp}

          <sup className="relative -top-icon-top ml-space-1 text-2xl font-medium tracking-normal">
            {unit}
          </sup>
        </div>
      </div>
    </div>
  );
};
