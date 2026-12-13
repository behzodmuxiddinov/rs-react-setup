import type { Units } from '../../types/weather.type';
import { Segment } from '../../ui/segment';

interface UnitSelectorProps {
  unit: Units;
  onChange: (unit: Units) => void;
}

const UNIT_OPTIONS: { value: Units; label: string }[] = [
  { value: 'metric', label: 'Metric °C' },
  { value: 'imperial', label: 'Imperial °F' },
];

export function UnitSelector({ unit, onChange }: UnitSelectorProps) {
  return (
    <fieldset className="m-0 min-w-0 border-0 p-0">
      <legend className="mb-2 p-0 text-md font-medium text-text">Units</legend>

      <div className="flex h-12 gap-1 rounded-md bg-surface-sunken p-1">
        <Segment options={UNIT_OPTIONS} value={unit} onChange={onChange} />
      </div>
    </fieldset>
  );
}
