import { IconRefresh } from '../../assets/icons/iconRefresh';
import { IconX } from '../../assets/icons/iconX';
import type {
  SavedLocation,
  SavedLocationItemProps,
  Status,
} from '../../types/savedLocations.type';

const statusStyles: Record<
  Status,
  {
    container: string;
    placeholder: string;
    text: string;
    refresh: string;
  }
> = {
  success: {
    container: 'border-border bg-surface',
    placeholder: 'bg-primary-soft',
    text: 'text-text-muted',
    refresh: 'text-text-secondary hover:text-primary',
  },
  loading: {
    container: 'border-primary-border bg-primary-subtle',
    placeholder: 'bg-primary-soft',
    text: 'text-primary',
    refresh: 'text-text-disabled',
  },
  error: {
    container: 'border-danger-border bg-danger-subtle',
    placeholder: 'bg-danger-soft',
    text: 'text-danger',
    refresh: 'text-danger hover:text-danger',
  },
  idle: {
    container: 'border-border-strong border-dashed bg-surface',
    placeholder: 'bg-surface-icon',
    text: 'text-text-muted',
    refresh: 'text-primary hover:text-primary-hover',
  },
};

const getDescription = (location: SavedLocation, itemUnit: string) => {
  switch (location.status) {
    case 'success':
      return `${location.weather?.temp ?? '--'}${itemUnit} · updated at ${
        location.weather?.fetchedAt ? location.weather.fetchedAt : ''
      }`;

    case 'loading':
      return 'Refreshing...';

    case 'error':
      return location.error ?? "Couldn't load weather. Try again.";

    case 'idle':
      return 'Not fetched yet';
  }
};
const SavedLocationItem = ({ location, onRefresh, onRemove }: SavedLocationItemProps) => {
  const styles = statusStyles[location.status];
  const itemUnit = location.units === 'metric' ? '°C' : '°F';

  return (
    <div
      className={`flex min-w-0 items-center gap-space-4 rounded-lg border px-space-5 py-space-4 ${styles.container}`}
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-space-3">
          <h3 className="truncate text-xl font-semibold text-text capitalize">{location.name}</h3>

          <span className="shrink-0 rounded-md bg-surface-sunken px-space-2 py-space-1 text-xs font-semibold text-text-secondary">
            {itemUnit}
          </span>
        </div>

        <p className={`truncate text-base ${styles.text}`}>{getDescription(location, itemUnit)}</p>
      </div>

      <button
        type="button"
        aria-label={`Refresh ${location.name} weather`}
        title="Refresh"
        disabled={location.status === 'loading'}
        onClick={() =>
          onRefresh({
            id: location.id,
            lat: location.latitude,
            lng: location.longitude,
            unit: location.units,
          })
        }
        className={`cursor-pointer shrink-0 rounded-md p-space-2 transition-colors disabled:cursor-not-allowed ${styles.refresh}`}
      >
        <IconRefresh className="h-4 w-4" />
      </button>

      <button
        type="button"
        aria-label={`Remove ${location.name}`}
        title="Remove location"
        onClick={() => onRemove(location.id)}
        className="cursor-pointer shrink-0 rounded-md p-space-2 text-text-secondary disabled:cursor-not-allowed transition-colors hover:bg-surface-sunken hover:text-text"
      >
        <IconX className="h-4 w-4" />
      </button>
    </div>
  );
};

export default SavedLocationItem;
