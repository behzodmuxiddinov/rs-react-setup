import { useParams } from 'react-router';
import type { Character } from '../types/character.type';
import { CharacterCard } from './characterCard';

export function CharacterList({ characters }: { characters: Character[] }) {
  const { id } = useParams();

  if (characters.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-line-strong px-6 py-12 text-center">
        <p className="m-0 text-lg font-semibold">No characters found</p>
        <p className="m-0 mt-1.5 text-fg-muted">Try a different name.</p>
      </div>
    );
  }

  return (
    <ul className="m-0 grid list-none grid-cols-2 gap-4 p-0 sm:grid-cols-3 xl:grid-cols-4">
      {characters.map((character) => (
        <li key={character.id}>
          <CharacterCard character={character} isActive={String(character.id) === id} />
        </li>
      ))}
    </ul>
  );
}
