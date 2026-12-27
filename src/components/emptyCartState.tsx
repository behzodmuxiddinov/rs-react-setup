export const EmptyCartState = () => {
  return (
    <div className="flex h-full flex-col items-center justify-center py-space-10 text-center">
      <p className="text-sm font-medium text-fg">Your cart is empty</p>
      <p className="mt-space-1 text-sm text-fg-muted">
        Add items from the catalog to see them here.
      </p>
    </div>
  );
};
