type DrawerHeaderProps = {
  title: string;
  onClose: () => void;
};

export const DrawerHeader = ({ title, onClose }: DrawerHeaderProps) => {
  return (
    <div className="flex items-center justify-between border-b border-line px-space-5 py-space-4">
      <h2 className="text-lg font-semibold text-fg">{title}</h2>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close drawer"
        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-bg hover:text-fg"
      >
        <svg
          className="h-icon w-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </button>
    </div>
  );
};
