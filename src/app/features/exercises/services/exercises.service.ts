import { Injectable, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import {
  Exercise,
  ExerciseSearchFilters,
  exercises,
  getAssetUrl,
  getExercise,
  normalizeSearchText,
  searchExercises,
} from '@bryllim/workout-guide';
import { EXERCISE_NAME_TRANSLATIONS } from '../constants/exercise-names.constant';

// The catalog lives in the library; ids are normalized to its slugs so plans
// and training rows written before keep resolving (getExercise accepts both).
// Names are shown in Spanish, falling back to the library's English name.
const normalize = (exercise: Exercise): Exercise => ({
  ...exercise,
  id: exercise.slug,
  name: EXERCISE_NAME_TRANSLATIONS[exercise.slug] ?? exercise.name,
});

const CATALOG: Exercise[] = exercises.map(normalize);

const matchesName = (exercise: Exercise, tokens: string[]): boolean =>
  tokens.every((token) => normalizeSearchText(exercise.name).includes(token));

@Injectable({ providedIn: 'root' })
export class ExercisesService {
  private readonly document = inject(DOCUMENT);
  readonly list = CATALOG;

  find(id: string): Exercise | undefined {
    const exercise = getExercise(id);

    return exercise ? normalize(exercise) : undefined;
  }

  search(query = '', filters?: ExerciseSearchFilters): Exercise[] {
    // The library filters and matches English names; add a local match on the
    // translated name so searching in Spanish finds what the UI shows.
    const filtered = new Set(searchExercises('', filters).map((exercise) => exercise.slug));
    const matched = new Set(searchExercises(query, filters).map((exercise) => exercise.slug));
    const tokens = normalizeSearchText(query).split(' ').filter(Boolean);

    return CATALOG.filter(
      (exercise) =>
        filtered.has(exercise.slug) &&
        (matched.has(exercise.slug) || matchesName(exercise, tokens)),
    );
  }

  readonly imagesProgress = signal({ done: 0, total: 0 });

  // Warms the service worker cache with the frame the UI shows. Failures count
  // as done so the caller is never left waiting; the image loads when viewed.
  async prefetchImages(): Promise<void> {
    const urls = this.list
      .map((exercise) => getAssetUrl(exercise.id, 1, { baseUrl: this.document.baseURI }))
      .filter((url): url is string => !!url);

    this.imagesProgress.set({ done: 0, total: urls.length });

    for (let index = 0; index < urls.length; index += 8) {
      await Promise.allSettled(urls.slice(index, index + 8).map((url) => fetch(url)));

      this.imagesProgress.update(({ done, total }) => ({
        done: Math.min(done + 8, total),
        total,
      }));
    }
  }
}
