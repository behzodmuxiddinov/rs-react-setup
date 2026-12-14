import SavedLocationItem from './savedLocationItem';
import type { SavedLocationsProps } from '../../types/savedLocations.type';

const SavedLocations = ({ locations, onRefresh, onRemove }: SavedLocationsProps) => {
  return (
    <section className="w-full rounded-xl border border-border bg-surface p-space-7">
      <header className="mb-space-6 flex items-center justify-between gap-space-4">
        <div className="flex items-center gap-space-3">
          <h2 className="text-2xl font-bold text-text">Saved locations</h2>

          <span className="flex size-count-badge items-center justify-center rounded-pill bg-surface-sunken text-base font-semibold text-text-secondary">
            {locations.length}
          </span>
        </div>

        <span className="shrink-0 text-base text-text-muted">Saved on this device</span>
      </header>

      <div className="flex flex-col gap-space-4 max-h-[400px] overflow-y-auto">
        {locations.map((location) => (
          <SavedLocationItem
            key={location.id}
            location={location}
            onRefresh={onRefresh}
            onRemove={onRemove}
          />
        ))}
      </div>
    </section>
  );
};

export default SavedLocations;
