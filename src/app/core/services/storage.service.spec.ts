import { StorageService } from './storage.service';

// Node 25 exposes an experimental global localStorage without methods, which
// shadows the jsdom one; a simple in-memory Storage is enough for this service.
function createStorage(): Storage {
  const items = new Map<string, string>();

  return {
    get length() {
      return items.size;
    },
    clear: () => items.clear(),
    getItem: (key: string) => items.get(key) ?? null,
    key: (index: number) => [...items.keys()][index] ?? null,
    removeItem: (key: string) => void items.delete(key),
    setItem: (key: string, value: string) => void items.set(key, value),
  };
}

describe('StorageService', () => {
  let service: StorageService;

  beforeEach(() => {
    vi.stubGlobal('localStorage', createStorage());
    service = new StorageService();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('stores and reads back an object', () => {
    service.setItem('filters', { name: 'press', active: true });

    expect(service.getItem('filters')).toEqual({ name: 'press', active: true });
  });

  it('returns null for a missing key', () => {
    expect(service.getItem('missing')).toBeNull();
  });

  it('returns null and logs when the stored value is not JSON', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    localStorage.setItem('broken', '{not json');

    expect(service.getItem('broken')).toBeNull();
    expect(error).toHaveBeenCalled();

    error.mockRestore();
  });

  it('removes one key and clears all of them', () => {
    service.setItem('a', 1);
    service.setItem('b', 2);

    service.removeItem('a');
    expect(service.getItem('a')).toBeNull();
    expect(service.getItem('b')).toBe(2);

    service.clear();
    expect(service.getItem('b')).toBeNull();
  });
});
