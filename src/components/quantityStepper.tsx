type QuantityStepperProps = {
  value: number;
  label: string;
  onIncrease: () => void;
  onDecrease: () => void;
  min?: number;
  max?: number;
};

export const QuantityStepper = ({
  value,
  label,
  onIncrease,
  onDecrease,
  min = 0,
  max,
}: QuantityStepperProps) => {
  const canDecrement = value > min;
  const canIncrement = max === undefined || value < max;

  return (
    <div className="flex h-control shrink-0 items-center gap-space-2 rounded-md border border-line bg-bg px-space-2 text-sm font-medium text-fg">
      <button
        type="button"
        onClick={onDecrease}
        disabled={!canDecrement}
        aria-label={`decrement ${label}`}
        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-surface hover:text-fg disabled:cursor-not-allowed disabled:opacity-40"
      >
        −
      </button>
      <span className="min-w-5 text-center tabular-nums">{value}</span>
      <button
        type="button"
        onClick={onIncrease}
        disabled={!canIncrement}
        aria-label={`increase ${label}`}
        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-surface hover:text-fg disabled:cursor-not-allowed disabled:opacity-40"
      >
        +
      </button>
    </div>
  );
};
