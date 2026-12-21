import type { Page, Route } from '@playwright/test';
import { fixtureCharacter } from '../../src/test/fixtures';

const PAGE_SIZE = 4;
const CHARACTERS = Array.from({ length: 12 }, (_, i) => fixtureCharacter(i + 1));

function json(route: Route, body: unknown, status = 200) {
  return route.fulfill({
    status,
    contentType: 'application/json',
    body: JSON.stringify(body),
  });
}

function handleDetail(route: Route, id: number) {
  const character = CHARACTERS.find((item) => item.id === id);
  return character ? json(route, character) : json(route, { error: 'Character not found' }, 404);
}

function handleList(route: Route, url: URL) {
  const name = (url.searchParams.get('name') ?? '').toLowerCase();
  const page = Number(url.searchParams.get('page') ?? '1');
  const matches = CHARACTERS.filter((item) => item.name.toLowerCase().includes(name));

  if (matches.length === 0) return json(route, { error: 'There is nothing here' }, 404);

  const pages = Math.ceil(matches.length / PAGE_SIZE);
  const results = matches.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  return json(route, {
    info: { count: matches.length, pages, next: null, prev: null },
    results,
  });
}

function handle(route: Route) {
  const url = new URL(route.request().url());

  if (url.pathname.includes('/avatar/')) return route.abort();

  const detail = /\/character\/(\d+)$/u.exec(url.pathname);
  if (detail) return handleDetail(route, Number(detail[1]));

  return handleList(route, url);
}

export async function mockApi(page: Page) {
  await page.route('**/api/character**', handle);
}
