import { IconLoading } from '../../assets/icons/iconLoading';

export const EmptyDataCard = ({ isLoading }: { isLoading: boolean }) => {
  return (
    <div className="w-full relative max-w-weather-card rounded-xl border border-border bg-surface p-space-7 flex justify-center items-center">
      <h3>No weather data</h3>
      {isLoading && (
        <div className="absolute inset-0 flex justify-center items-center bg-black/20 rounded-md pointer-events-none">
          <IconLoading className="w-9 h-9" />
        </div>
      )}
    </div>
  );
};
