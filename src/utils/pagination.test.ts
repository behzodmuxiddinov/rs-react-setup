import { describe, expect, it } from 'vitest';
import { getPageItems } from './pagination';

describe('getPageItems', () => {
  describe('few pages (7 or less)', () => {
    it('lists every page', () => {
      expect(getPageItems(3, 5)).toEqual([1, 2, 3, 4, 5]);
    });

    it('lists every page at the limit of 7', () => {
      expect(getPageItems(1, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    });

    it('handles a single page', () => {
      expect(getPageItems(1, 1)).toEqual([1]);
    });

    it('returns nothing when there are no pages', () => {
      expect(getPageItems(1, 0)).toEqual([]);
    });
  });

  describe('many pages', () => {
    it.each([
      { current: 1, total: 42, expected: [1, 2, 'ellipsis', 42] },
      { current: 2, total: 42, expected: [1, 2, 3, 'ellipsis', 42] },
      { current: 3, total: 42, expected: [1, 2, 3, 4, 'ellipsis', 42] },
      {
        current: 5,
        total: 42,
        expected: [1, 'ellipsis', 4, 5, 6, 'ellipsis', 42],
      },
      { current: 40, total: 42, expected: [1, 'ellipsis', 39, 40, 41, 42] },
      { current: 42, total: 42, expected: [1, 'ellipsis', 41, 42] },
      {
        current: 4,
        total: 8,
        expected: [1, 'ellipsis', 3, 4, 5, 'ellipsis', 8],
      },
    ])('page $current of $total', ({ current, total, expected }) => {
      expect(getPageItems(current, total)).toEqual(expected);
    });
  });

  describe('always holds', () => {
    const cases = Array.from({ length: 13 }, (_, i) => i + 8).flatMap((total) =>
      Array.from({ length: total }, (_, i) => ({ current: i + 1, total })),
    );

    it.each(cases)('page $current of $total', ({ current, total }) => {
      const items = getPageItems(current, total);
      const numbers = items.filter((item): item is number => item !== 'ellipsis');

      expect(numbers).toContain(1);
      expect(numbers).toContain(total);
      expect(numbers).toContain(current);
      expect(numbers).toEqual(numbers.toSorted((a, b) => a - b));
      expect(new Set(numbers).size).toBe(numbers.length);
      expect(items.at(0)).not.toBe('ellipsis');
      expect(items.at(-1)).not.toBe('ellipsis');
      items.forEach((item, i) => {
        if (item === 'ellipsis') expect(items[i + 1]).not.toBe('ellipsis');
      });
    });
  });
});
