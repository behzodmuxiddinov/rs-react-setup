import { generatePath, Link, useLocation } from 'react-router';
import { ROUTES } from '../app/path';
import type { Character } from '../types/character.type';
import { StatusBadge } from './statusBadge';

interface CharacterCardProps {
  character: Character;
  isActive: boolean;
}

export function CharacterCard({ character, isActive }: CharacterCardProps) {
  const { search } = useLocation();

  return (
    <Link
      to={{ pathname: generatePath(ROUTES.characterDetails, { id: String(character.id) }), search }}
      aria-current={isActive ? 'true' : undefined}
      className={[
        'h-full flex flex-col  gap-3 rounded-xl border-2 bg-surface p-2.5 text-fg no-underline transition-colors hover:text-fg',
        isActive ? 'border-accent' : 'border-transparent hover:border-line-strong',
      ].join(' ')}
    >
      <img
        src={character.image}
        alt=""
        loading="lazy"
        className="aspect-square w-full rounded-lg bg-surface-active object-cover"
      />
      <div className="flex flex-col justify-between h-full gap-1 px-1 pb-1">
        <span className="text-base font-semibold">{character.name}</span>{' '}
        <span className="text-sm text-fg-muted">
          <StatusBadge status={character.status} /> · {character.species}
        </span>
      </div>
    </Link>
  );
}
