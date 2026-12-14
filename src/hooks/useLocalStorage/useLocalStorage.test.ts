import { renderHook, act } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import useLocalStorage from './useLocalStorage';

const KEY = 'test-key';

describe('useLocalStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('initial value', () => {
    it('returns initialValue when nothing is stored', () => {
      const { result } = renderHook(() => useLocalStorage(KEY, 'default'));

      expect(result.current[0]).toBe('default');
    });

    it('reads and parses an existing stored value', () => {
      localStorage.setItem(KEY, JSON.stringify({ name: 'Tashkent' }));

      const { result } = renderHook(() => useLocalStorage(KEY, { name: '' }));

      expect(result.current[0]).toEqual({ name: 'Tashkent' });
    });

    it('falls back to initialValue when the stored JSON is invalid', () => {
      localStorage.setItem(KEY, '[{');

      const { result } = renderHook(() => useLocalStorage(KEY, []));

      expect(result.current[0]).toEqual([]);
    });

    it('falls back to initialValue when localStorage.getItem throws', () => {
      vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
        throw new Error('SecurityError');
      });

      const { result } = renderHook(() => useLocalStorage(KEY, 'default'));

      expect(result.current[0]).toBe('default');
    });

    it('reads storage only once, not on every render', () => {
      const getItem = vi.spyOn(Storage.prototype, 'getItem');

      const { rerender } = renderHook(() => useLocalStorage(KEY, 'default'));
      rerender();
      rerender();

      expect(getItem).toHaveBeenCalledTimes(1);
    });
  });

  describe('writing', () => {
    it('writes the initial value to storage on mount', () => {
      renderHook(() => useLocalStorage(KEY, ['a']));

      expect(localStorage.getItem(KEY)).toBe(JSON.stringify(['a']));
    });

    it('updates state and storage when setValue gets a value', () => {
      const { result } = renderHook(() => useLocalStorage(KEY, 0));

      act(() => result.current[1](5));

      expect(result.current[0]).toBe(5);
      expect(localStorage.getItem(KEY)).toBe('5');
    });

    it('supports a functional updater', () => {
      const { result } = renderHook(() => useLocalStorage<string[]>(KEY, []));

      act(() => result.current[1]((prev) => [...prev, 'a']));
      act(() => result.current[1]((prev) => [...prev, 'b']));

      expect(result.current[0]).toEqual(['a', 'b']);
      expect(JSON.parse(localStorage.getItem(KEY)!)).toEqual(['a', 'b']);
    });

    it('keeps the value after unmount and a fresh mount', () => {
      const first = renderHook(() => useLocalStorage(KEY, 'default'));
      act(() => first.result.current[1]('saved'));
      first.unmount();

      const second = renderHook(() => useLocalStorage(KEY, 'default'));

      expect(second.result.current[0]).toBe('saved');
    });

    it('keeps different keys independent', () => {
      const a = renderHook(() => useLocalStorage('key-a', 'a'));
      const b = renderHook(() => useLocalStorage('key-b', 'b'));

      act(() => a.result.current[1]('changed'));

      expect(b.result.current[0]).toBe('b');
      expect(localStorage.getItem('key-b')).toBe('"b"');
    });
  });
});
