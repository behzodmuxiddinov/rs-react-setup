import type { Character, CharactersResponse } from '../types/character.type';

export const fixtureCharacter = (id: number): Character => ({
  id,
  name: `Character ${id}`,
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth (C-137)' },
  location: { name: 'Citadel of Ricks' },
  image: `https://rickandmortyapi.com/api/character/avatar/${id}.jpeg`,
});

export const fixturePage = (page: number, pages = 3): CharactersResponse => ({
  info: { count: pages * 4, pages },
  results: Array.from({ length: 4 }, (_, i) => fixtureCharacter((page - 1) * 4 + i + 1)),
});
