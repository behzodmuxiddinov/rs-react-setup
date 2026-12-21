import type { LoaderFunctionArgs } from 'react-router';
import { getCharacterById } from '../../services/characterService';

export function detailsLoader({ params }: LoaderFunctionArgs) {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id < 1) {
    throw new Response('Character not found', { status: 404 });
  }
  return getCharacterById(id);
}
