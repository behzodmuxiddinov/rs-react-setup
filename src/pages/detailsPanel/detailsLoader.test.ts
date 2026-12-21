import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { LoaderFunctionArgs } from 'react-router';
import { detailsLoader } from './detailsLoader';
import { getCharacterById } from '../../services/characterService';

vi.mock('../../services/characterService', () => ({
  getCharacterById: vi.fn(),
}));

const mockedGetCharacterById = vi.mocked(getCharacterById);

function makeArgs(id?: string): LoaderFunctionArgs {
  return {
    params: id === undefined ? {} : { id },
    request: new Request(`http://localhost/characters/${id ?? ''}`),
    context: {},
  } as LoaderFunctionArgs;
}

function catchThrown(fn: () => unknown): unknown {
  try {
    fn();
  } catch (error) {
    return error;
  }
  throw new Error('Expected the function to throw');
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe('detailsLoader with a valid id', () => {
  it('calls getCharacterById with a number and returns its result', async () => {
    const character = { id: 5, name: 'Rick Sanchez' };
    mockedGetCharacterById.mockResolvedValue(character as never);

    const result = await detailsLoader(makeArgs('5'));

    expect(mockedGetCharacterById).toHaveBeenCalledTimes(1);
    expect(mockedGetCharacterById).toHaveBeenCalledWith(5);
    expect(result).toEqual(character);
  });

  it('accepts 1 as the smallest valid id', async () => {
    mockedGetCharacterById.mockResolvedValue({ id: 1 } as never);

    await detailsLoader(makeArgs('1'));

    expect(mockedGetCharacterById).toHaveBeenCalledWith(1);
  });
});

describe('detailsLoader with an invalid id', () => {
  it.each([
    ['not a number', 'abc'],
    ['an empty string', ''],
    ['zero', '0'],
    ['a negative number', '-3'],
    ['a decimal', '1.5'],
    ['NaN', 'NaN'],
    ['Infinity', 'Infinity'],
  ])('throws a 404 Response for %s ("%s")', async (_label, id) => {
    const thrown = catchThrown(() => detailsLoader(makeArgs(id)));

    expect(thrown).toBeInstanceOf(Response);
    const response = thrown as Response;
    expect(response.status).toBe(404);
    expect(await response.text()).toBe('Character not found');
    expect(mockedGetCharacterById).not.toHaveBeenCalled();
  });

  it('throws a 404 Response when params.id is missing', () => {
    const thrown = catchThrown(() => detailsLoader(makeArgs()));

    expect(thrown).toBeInstanceOf(Response);
    expect((thrown as Response).status).toBe(404);
    expect(mockedGetCharacterById).not.toHaveBeenCalled();
  });
});

describe('detailsLoader when the service fails', () => {
  it('passes the error through', async () => {
    mockedGetCharacterById.mockRejectedValue(new Error('Network error'));

    await expect(detailsLoader(makeArgs('7'))).rejects.toThrow('Network error');
  });
});
