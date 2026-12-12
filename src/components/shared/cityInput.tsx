import { IconSearch } from '../../assets/icons/iconSearch';

interface CityInputProps {
  id: string;
  value: string;
  disabled: boolean;
  onChange: (value: string) => void;
}

export function CityInput({ id, value, disabled, onChange }: CityInputProps) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-space-1">
      <label htmlFor={id} className="text-md">
        City
      </label>

      <div className="relative">
        <IconSearch className="absolute left-icon-inset top-icon-top size-icon" />
        <input
          id={id}
          disabled={disabled}
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="e.g. London"
          autoComplete="off"
          className="h-input w-full rounded-md border border-border-strong bg-surface pr-space-4 pl-space-11 text-button text-text placeholder:text-text-muted focus-visible:border-primary focus-visible:outline-primary"
        />
      </div>
    </div>
  );
}
