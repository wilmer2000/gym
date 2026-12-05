import { TestBed } from '@angular/core/testing';
import { ExercisesService } from './exercises.service';

describe('ExercisesService', () => {
  let service: ExercisesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExercisesService);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('exposes the catalog with its slug as id', () => {
    expect(service.list.length).toBeGreaterThan(0);
    expect(service.list.every((exercise) => exercise.id === exercise.slug)).toBe(true);
  });

  it('finds an exercise by slug', () => {
    const first = service.list[0];

    expect(service.find(first.slug)?.slug).toBe(first.slug);
  });

  it('returns normalized results from the catalog search', () => {
    const results = service.search('');

    expect(results.length).toBe(service.list.length);
    expect(results.every((exercise) => exercise.id === exercise.slug)).toBe(true);
  });

  it('shows Spanish names and finds them by Spanish search', () => {
    expect(service.find('bench-press')?.name).toBe('Press de banca');
    expect(
      service.search('press de banca').some((exercise) => exercise.slug === 'bench-press'),
    ).toBe(true);
  });

  it('prefetches every catalog image and reports progress', async () => {
    const fetch = vi.fn().mockResolvedValue({});
    vi.stubGlobal('fetch', fetch);

    await service.prefetchImages();

    const progress = service.imagesProgress();
    expect(progress.total).toBeGreaterThan(0);
    expect(progress.done).toBe(progress.total);
    expect(fetch).toHaveBeenCalledTimes(progress.total);
  });
});
