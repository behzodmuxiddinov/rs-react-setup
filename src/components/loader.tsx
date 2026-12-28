export function Loader({ label = 'Loading…' }: { label?: string }) {
  return (
    <output className="flex flex-col items-center justify-center gap-3.5 py-24 text-fg-muted">
      <span
        aria-hidden="true"
        className="size-9 rounded-full border-3 border-line-strong border-t-accent motion-safe:animate-spin"
      />
      <span>{label}</span>
    </output>
  );
}
