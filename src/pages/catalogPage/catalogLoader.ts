import { redirect, type LoaderFunctionArgs } from 'react-router';
import { getCharacters } from '../../services/characterService';

export async function catalogLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get('page'));
  const search = url.searchParams.get('search') ?? '';

  if (!Number.isInteger(page) || page < 1) {
    url.searchParams.set('page', '1');
    throw redirect(`${url.pathname}?${url.searchParams}`);
  }

  const data = await getCharacters(page, search);
  return { ...data, page, search };
}
