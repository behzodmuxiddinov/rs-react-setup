type CartFooterProps = {
  subtotal: number;
  onClear: () => void;
  onCheckout: () => void;
};

export const CartFooter = ({ subtotal, onClear, onCheckout }: CartFooterProps) => {
  return (
    <div className="border-t border-line bg-surface px-space-5 py-space-4">
      <div className="flex items-center justify-between text-sm">
        <span className="text-fg-muted">Subtotal</span>
        <span className="text-base font-semibold tabular-nums text-fg">${subtotal.toFixed(2)}</span>
      </div>

      <div className="mt-space-4 flex items-center gap-space-2">
        <button
          type="button"
          onClick={onClear}
          className="h-control cursor-pointer rounded-md border border-line bg-surface px-space-4 text-sm font-medium text-fg transition-colors hover:bg-bg"
        >
          Clear
        </button>
        <button
          type="button"
          onClick={onCheckout}
          className="h-control flex-1 cursor-pointer rounded-md bg-accent px-space-4 text-sm font-medium text-on-accent transition-colors hover:bg-accent-hover"
        >
          Checkout
        </button>
      </div>
    </div>
  );
};
