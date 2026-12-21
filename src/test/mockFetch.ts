import { vi } from 'vitest';
import { fixtureCharacter, fixturePage } from './fixtures';

export const jsonResponse = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

type Override = (url: URL) => Promise<Response | undefined> | Response | undefined;

export function mockFetch(override?: Override) {
  return vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
    const url = new URL(String(input));

    const custom = await override?.(url);
    if (custom) return custom;

    const detail = url.pathname.match(/\/character\/(\d+)$/u);
    if (detail) return jsonResponse(fixtureCharacter(Number(detail[1])));

    if (url.pathname.endsWith('/character')) {
      if (url.searchParams.get('name') === 'nobody') {
        return jsonResponse({ error: 'There is nothing here' }, 404);
      }
      return jsonResponse(fixturePage(Number(url.searchParams.get('page') ?? '1')));
    }

    throw new Error(`Unmocked request: ${url.href}`);
  });
}

export const callsTo = (spy: ReturnType<typeof mockFetch>, path: string) =>
  spy.mock.calls.filter(([input]) => new URL(String(input)).pathname.endsWith(path)).length;
