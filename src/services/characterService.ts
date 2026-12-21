import type { Character, CharactersResponse } from '../types/character.type';

const BASE_URL = 'https://rickandmortyapi.com/api/character';

const EMPTY_RESPONSE: CharactersResponse = {
  info: { count: 0, pages: 0 },
  results: [],
};

export async function getCharacters(page: number, search = ''): Promise<CharactersResponse> {
  const params = new URLSearchParams({ page: String(page) });
  if (search) params.set('name', search);

  const response = await fetch(`${BASE_URL}?${params}`);

  if (response.status === 404) return EMPTY_RESPONSE;
  if (!response.ok) throw new Error(`Failed to load characters: ${response.status}`);

  return response.json();
}

export async function getCharacterById(id: number): Promise<Character> {
  const response = await fetch(`${BASE_URL}/${id}`);

  if (!response.ok) throw new Error(`Failed to load character: ${response.status}`);

  return response.json();
}
