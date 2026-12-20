import type { CharacterStatus } from '../types/character.type';

const dotClass: Record<CharacterStatus, string> = {
  Alive: 'bg-alive',
  Dead: 'bg-dead',
  unknown: 'bg-unknown',
};

export function StatusBadge({ status }: { status: CharacterStatus }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`size-2 rounded-full ${dotClass[status]}`} aria-hidden="true" />
      {status}
    </span>
  );
}
